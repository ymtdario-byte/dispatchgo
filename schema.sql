-- =========================================================
-- DispatchGo · Base de datos (pegar completo en Supabase → SQL Editor → Run)
-- =========================================================

-- ---------- Tablas ----------
create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists drivers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name text not null,
  phone text,
  truck_model text,
  truck_plate text,
  truck_type text default 'plataforma',
  invite_code text unique not null default upper(substr(md5(random()::text), 1, 6)),
  user_id uuid unique references auth.users(id) on delete set null,
  last_lat double precision,
  last_lng double precision,
  last_seen timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid not null references companies(id) on delete cascade,
  role text not null check (role in ('admin','driver')),
  name text not null,
  driver_id uuid references drivers(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists trips (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  driver_id uuid references drivers(id) on delete set null,
  service text not null default 'remolque',
  pickup text not null,
  dropoff text not null,
  pickup_lat double precision, pickup_lng double precision,
  dropoff_lat double precision, dropoff_lng double precision,
  leg_start_lat double precision, leg_start_lng double precision,
  vehicle text,
  notes text,
  price numeric(10,2),
  status text not null default 'asignado'
    check (status in ('asignado','en_camino_recogida','recogido','en_camino_entrega','terminado')),
  times jsonb not null default '{}'::jsonb,
  miles numeric(10,2) not null default 0,
  created_at timestamptz not null default now(),
  done_at timestamptz
);
create index if not exists trips_company_idx on trips(company_id, created_at desc);
create index if not exists trips_driver_idx on trips(driver_id, status);

create table if not exists trip_photos (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  company_id uuid not null references companies(id) on delete cascade,
  kind text not null check (kind in ('pick','drop')),
  slot int not null,
  path text not null,
  lat double precision, lng double precision,
  taken_at timestamptz not null default now(),
  unique (trip_id, kind, slot)
);

create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  trip_id uuid references trips(id) on delete cascade,
  status text,
  text text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notif_company_idx on notifications(company_id, created_at desc);

-- ---------- Funciones de ayuda ----------
create or replace function my_company() returns uuid
language sql stable security definer set search_path = public as
$$ select company_id from profiles where id = auth.uid() $$;

create or replace function my_role() returns text
language sql stable security definer set search_path = public as
$$ select role from profiles where id = auth.uid() $$;

create or replace function my_driver() returns uuid
language sql stable security definer set search_path = public as
$$ select driver_id from profiles where id = auth.uid() $$;

-- Distancia en millas entre dos puntos
create or replace function miles_between(lat1 float8, lng1 float8, lat2 float8, lng2 float8)
returns float8 language sql immutable as $$
  select 3958.8 * 2 * asin(sqrt(
    power(sin(radians(lat2 - lat1) / 2), 2) +
    cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lng2 - lng1) / 2), 2)))
$$;

-- ---------- Registro ----------
-- El administrador crea su empresa
create or replace function create_company(p_company text, p_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'Debes iniciar sesión'; end if;
  if exists (select 1 from profiles where id = auth.uid()) then raise exception 'Esta cuenta ya tiene empresa'; end if;
  insert into companies(name, owner) values (trim(p_company), auth.uid()) returning id into cid;
  insert into profiles(id, company_id, role, name) values (auth.uid(), cid, 'admin', trim(p_name));
  return cid;
end $$;

-- El chofer entra con el código que le dio el administrador
create or replace function join_as_driver(p_code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare d drivers;
begin
  if auth.uid() is null then raise exception 'Debes iniciar sesión'; end if;
  if exists (select 1 from profiles where id = auth.uid()) then raise exception 'Esta cuenta ya está registrada'; end if;
  select * into d from drivers where invite_code = upper(trim(p_code)) and user_id is null;
  if d.id is null then raise exception 'Código no válido o ya usado'; end if;
  update drivers set user_id = auth.uid() where id = d.id;
  insert into profiles(id, company_id, role, name, driver_id) values (auth.uid(), d.company_id, 'driver', d.name, d.id);
  return d.id;
end $$;

-- ---------- Avance del viaje (lo usa el chofer) ----------
-- Las fotos NO son obligatorias: el chofer puede avanzar sin tomarlas.
create or replace function advance_trip(p_trip uuid, p_status text, p_lat float8 default null, p_lng float8 default null)
returns trips language plpgsql security definer set search_path = public as $$
declare t trips; ord text[] := array['asignado','en_camino_recogida','recogido','en_camino_entrega','terminado'];
        dname text; msg text;
begin
  select * into t from trips where id = p_trip;
  if t.id is null then raise exception 'Viaje no encontrado'; end if;
  if not ((my_role() = 'driver' and t.driver_id = my_driver()) or (my_role() = 'admin' and t.company_id = my_company())) then
    raise exception 'No tienes permiso para este viaje';
  end if;
  if array_position(ord, p_status) is distinct from array_position(ord, t.status) + 1 then
    raise exception 'Paso no válido';
  end if;

  update trips set
    status = p_status,
    times = times || jsonb_build_object(p_status, now()),
    leg_start_lat = case when p_status in ('en_camino_recogida','en_camino_entrega') then coalesce(p_lat, leg_start_lat) else leg_start_lat end,
    leg_start_lng = case when p_status in ('en_camino_recogida','en_camino_entrega') then coalesce(p_lng, leg_start_lng) else leg_start_lng end,
    pickup_lat = case when p_status = 'recogido' and p_lat is not null and pickup_lat is null then p_lat else pickup_lat end,
    pickup_lng = case when p_status = 'recogido' and p_lng is not null and pickup_lng is null then p_lng else pickup_lng end,
    done_at = case when p_status = 'terminado' then now() else done_at end
  where id = p_trip returning * into t;

  select name into dname from drivers where id = t.driver_id;
  msg := coalesce(dname, 'El chofer') || ' ' || case p_status
    when 'en_camino_recogida' then 'va en camino a la recogida'
    when 'recogido' then 'recogió el carro'
    when 'en_camino_entrega' then 'va en camino al drop-off'
    when 'terminado' then 'terminó el viaje' end || ' · ' || split_part(t.pickup, ',', 1);
  insert into notifications(company_id, trip_id, status, text) values (t.company_id, t.id, p_status, msg);
  return t;
end $$;

-- ---------- Ubicación GPS del chofer (suma millas sola) ----------
create or replace function update_location(p_lat float8, p_lng float8) returns void
language plpgsql security definer set search_path = public as $$
declare d drivers; add_mi float8 := 0;
begin
  select * into d from drivers where id = my_driver();
  if d.id is null then return; end if;
  if d.last_lat is not null then
    add_mi := miles_between(d.last_lat, d.last_lng, p_lat, p_lng);
    if add_mi > 50 then add_mi := 0; end if;  -- ignora saltos raros del GPS
  end if;
  update drivers set last_lat = p_lat, last_lng = p_lng, last_seen = now() where id = d.id;
  if add_mi > 0.005 then
    update trips set miles = miles + add_mi
     where driver_id = d.id and status in ('en_camino_recogida','recogido','en_camino_entrega');
  end if;
end $$;

-- ---------- Seguridad (cada empresa solo ve lo suyo) ----------
alter table companies enable row level security;
alter table drivers enable row level security;
alter table profiles enable row level security;
alter table trips enable row level security;
alter table trip_photos enable row level security;
alter table notifications enable row level security;

drop policy if exists c_sel on companies;
create policy c_sel on companies for select using (id = my_company());
drop policy if exists c_upd on companies;
create policy c_upd on companies for update using (id = my_company() and my_role() = 'admin');

drop policy if exists p_sel on profiles;
create policy p_sel on profiles for select using (id = auth.uid() or company_id = my_company());

drop policy if exists d_sel on drivers;
create policy d_sel on drivers for select using (company_id = my_company());
drop policy if exists d_ins on drivers;
create policy d_ins on drivers for insert with check (company_id = my_company() and my_role() = 'admin');
drop policy if exists d_upd on drivers;
create policy d_upd on drivers for update using (company_id = my_company() and my_role() = 'admin');
drop policy if exists d_del on drivers;
create policy d_del on drivers for delete using (company_id = my_company() and my_role() = 'admin');

drop policy if exists t_sel on trips;
create policy t_sel on trips for select using (
  company_id = my_company() and (my_role() = 'admin' or driver_id = my_driver()));
drop policy if exists t_ins on trips;
create policy t_ins on trips for insert with check (company_id = my_company() and my_role() = 'admin');
drop policy if exists t_upd on trips;
create policy t_upd on trips for update using (company_id = my_company() and my_role() = 'admin');
drop policy if exists t_del on trips;
create policy t_del on trips for delete using (company_id = my_company() and my_role() = 'admin');

drop policy if exists ph_sel on trip_photos;
create policy ph_sel on trip_photos for select using (company_id = my_company());
drop policy if exists ph_ins on trip_photos;
create policy ph_ins on trip_photos for insert with check (
  company_id = my_company() and exists (
    select 1 from trips t where t.id = trip_id and (my_role() = 'admin' or t.driver_id = my_driver())));
drop policy if exists ph_upd on trip_photos;
create policy ph_upd on trip_photos for update using (company_id = my_company());

drop policy if exists n_sel on notifications;
create policy n_sel on notifications for select using (company_id = my_company() and my_role() = 'admin');
drop policy if exists n_upd on notifications;
create policy n_upd on notifications for update using (company_id = my_company() and my_role() = 'admin');

-- ---------- Fotos (Storage) ----------
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', false)
on conflict (id) do nothing;

drop policy if exists fotos_sel on storage.objects;
create policy fotos_sel on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = my_company()::text);
drop policy if exists fotos_ins on storage.objects;
create policy fotos_ins on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = my_company()::text);
drop policy if exists fotos_upd on storage.objects;
create policy fotos_upd on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = my_company()::text);

-- ---------- Permisos de la API ----------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on all functions in schema public to authenticated;

-- ---------- Tiempo real (avisos y grúas en vivo) ----------
do $$ begin
  begin alter publication supabase_realtime add table trips; exception when others then null; end;
  begin alter publication supabase_realtime add table notifications; exception when others then null; end;
  begin alter publication supabase_realtime add table drivers; exception when others then null; end;
end $$;
