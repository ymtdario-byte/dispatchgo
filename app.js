// =========================================================
// DispatchGo · app (administrador + chofer) conectada a Supabase
// =========================================================
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

// ---------- Íconos ----------
const IP={
 list:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
 live:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 chart:'<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 note:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
 nav:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 dollar:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
 gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
 phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
 car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
 left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',
 trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
 battery:'<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>',
 key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
 fuel:'<path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M2 22h14M15 13h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 4"/><path d="M6 8h6"/>',
 disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',
 send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
 brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
 apple:'<path d="M12 7c-1-2-3-2.5-4.5-2C5 5.8 4 8.5 4.5 11.5 5.2 16 8 20 10 20c1 0 1.2-.5 2-.5s1 .5 2 .5c2 0 4.8-4 5.5-8.5.5-3-.5-5.7-3-6.5C15 4.5 13 5 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
 gmap:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 sat:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8"/>'
};
const ic=(n)=>`<svg class="i" viewBox="0 0 24 24">${IP[n]||''}</svg>`;
const SERV={remolque:'Remolque',bateria:'Batería',llanta:'Cambio de llanta',cerrajeria:'Cerrajería',gasolina:'Gasolina',otro:'Otro'};
const SERV_IC={remolque:'truck',bateria:'battery',llanta:'disc',cerrajeria:'key',gasolina:'fuel',otro:'wrench'};
const STATUS={asignado:'Asignado',en_camino_recogida:'En camino a recogida',recogido:'Carro recogido',en_camino_entrega:'En camino al drop-off',terminado:'Terminado'};
const ST_IC={asignado:'clock',en_camino_recogida:'nav',recogido:'check',en_camino_entrega:'nav',terminado:'flag'};
const ORDER=['asignado','en_camino_recogida','recogido','en_camino_entrega','terminado'];
const PICK=['Frente','Atrás','Lado izq.','Lado der.','Tablero','Millaje'];
const DROP=['Frente','Atrás','Lado izq.','Lado der.','Carro en el sitio'];
const TOW=`<svg viewBox="0 0 64 34" width="56" height="30"><path d="M6 7 L20 15" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/><path d="M6 7 v5 a2.2 2.2 0 1 1 -3.4 1.8" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/><rect x="4" y="15" width="34" height="8" rx="2" fill="#ff7a1a"/><rect x="4" y="15" width="34" height="2.5" rx="1" fill="#ffa149"/><path d="M38 8h11.5a3 3 0 0 1 2.4 1.2l5.6 7.3a3 3 0 0 1 .6 1.8V23H38z" fill="#ff8f33"/><path d="M41 10.5h8l4.6 6H41z" fill="#bfdbfe" opacity=".9"/><rect x="56" y="18.5" width="3" height="2" rx="1" fill="#fde68a"/><g class="wheel"><circle cx="13" cy="26" r="5" fill="#0b1220" stroke="#e2e8f0" stroke-width="1.6"/><path d="M13 22.5v7M9.5 26h7" stroke="#64748b" stroke-width="1.3"/></g><g class="wheel"><circle cx="48" cy="26" r="5" fill="#0b1220" stroke="#e2e8f0" stroke-width="1.6"/><path d="M48 22.5v7M44.5 26h7" stroke="#64748b" stroke-width="1.3"/></g></svg>`;

// ---------- Utilidades ----------
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ms=v=>v?(typeof v==='number'?v:Date.parse(v)):0;
const fmtT=t=>{t=ms(t);if(!t)return'';const d=new Date(t);return d.toLocaleDateString('es',{weekday:'short',day:'numeric',month:'short'})+' · '+d.toLocaleTimeString('es',{hour:'numeric',minute:'2-digit'})};
const fmtH=t=>{t=ms(t);return t?new Date(t).toLocaleTimeString('es',{hour:'numeric',minute:'2-digit'}):''};
const initials=n=>esc((n||'?').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase());
const pill=s=>`<span class="pill s-${s}">${ic(ST_IC[s])}${STATUS[s]}</span>`;
const demoBox=t=>`<div class="demo">${ic('info')}<div>${t}</div></div>`;
const empty=(i,t)=>`<div class="empty">${ic(i)}${t}</div>`;
const kv=(i,c,l,v)=>`<div class="kv"><span class="ib ${c}">${ic(i)}</span><div><small>${l}</small>${v}</div></div>`;
function milesBetween(a,b,c,d){const R=3958.8,r=x=>x*Math.PI/180,dl=r(c-a),dn=r(d-b);const h=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function toast(m,icon='bell'){const b=$('toastBox');b.innerHTML='<div class="toast"><span class="ib">'+ic(icon)+'</span><span>'+esc(m)+'</span></div>';clearTimeout(toast.t);toast.t=setTimeout(()=>b.innerHTML='',3600)}
let openM=null; // {type,id}
function modal(html,m=null){
  const old=$('modalBox').querySelector('.modal'),same=old&&openM&&m&&openM.type===m.type&&openM.id===m.id,top=same?old.scrollTop:0;
  openM=m;$('modalBox').innerHTML='<div class="modal" data-close="1"><div class="card">'+html+'</div></div>';
  if(same)$('modalBox').querySelector('.modal').scrollTop=top;
}
function closeModal(){openM=null;$('modalBox').innerHTML=''}
$('modalBox').addEventListener('click',e=>{if(e.target.dataset&&e.target.dataset.close)closeModal()});
const xBtn=`<button class="x ghost" data-act="close" aria-label="Cerrar">${ic('x')}</button>`;
function confirmBox(msg,fn,label='Sí, borrar'){window.__cf=fn;modal(`<p style="margin:4px 0 16px;font-weight:600">${esc(msg)}</p><div class="row"><button data-act="close">Cancelar</button><button class="danger" data-act="cfok">${ic('trash')}${label}</button></div>`)}
function sysNotify(title,body){try{if('Notification' in window&&Notification.permission==='granted'&&document.visibilityState!=='visible'){navigator.serviceWorker?.ready.then(r=>r.showNotification(title,{body,icon:'/icon-192.png',badge:'/icon-192.png'}))}}catch(e){}if(navigator.vibrate)navigator.vibrate(120)}
const errMsg=e=>{const m=(e&&(e.message||e.error_description))||String(e);
  if(/Invalid login/i.test(m))return 'Correo o contraseña incorrectos.';
  if(/already registered/i.test(m))return 'Ese correo ya tiene cuenta. Entra en "Entrar".';
  if(/Password should/i.test(m))return 'La contraseña debe tener al menos 6 caracteres.';
  return m};

// ---------- Supabase ----------
const configured=!SUPABASE_URL.includes('PEGA_AQUI');
const sb=configured?createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const S={me:null,company:null,drivers:[],trips:[],notifs:[],photos:{},urls:{},tab:null,weekOff:0};
const driver=id=>S.drivers.find(d=>d.id===id);
const trip=id=>S.trips.find(t=>t.id===id);
const isAdmin=()=>S.me&&S.me.role==='admin';

// ---------- Arranque ----------
function applyTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('dg_theme',t)}catch(_){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#f2f2f7':'#000000'}
let THEME='dark';try{THEME=localStorage.getItem('dg_theme')||'dark'}catch(_){}applyTheme(THEME);
const LOGO=`<svg viewBox="0 0 32 32" width="20" height="20" fill="none"><path d="M9 7h7.5a9 9 0 0 1 0 18H9" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M9 7v18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="0.1 5.6"/><circle cx="16.5" cy="16" r="3" fill="#fff"/></svg>`;
$('markIc').innerHTML=LOGO;
async function boot(){
  if(!configured){$('app').innerHTML=`<div class="card"><h2>Falta conectar Supabase</h2><p class="sub">Abre <b>config.js</b> y pega tu Project URL y tu anon key de Supabase. Los pasos están en LEEME.md.</p></div>`;return}
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return authView();
  const {data:prof,error}=await sb.from('profiles').select('*').eq('id',session.user.id).maybeSingle();
  if(error){$('app').innerHTML=`<div class="card"><h2>Error</h2><p class="sub">${esc(error.message)}</p><p class="sub">¿Corriste el archivo schema.sql en Supabase?</p></div>`;return}
  if(!prof)return onboardView(session.user);
  S.me=prof;S.tab=S.tab||(isAdmin()?'viajes':'mis');
  await loadAll();subscribe();render();
  if(!isAdmin())gpsAuto();
}
sb?.auth.onAuthStateChange((ev)=>{if(ev==='SIGNED_OUT')location.reload()});

async function loadAll(){
  const [c,d,t]=await Promise.all([
    sb.from('companies').select('*').eq('id',S.me.company_id).maybeSingle(),
    sb.from('drivers').select('*').order('name'),
    sb.from('trips').select('*').order('created_at',{ascending:false}).limit(400)
  ]);
  S.company=c.data;S.drivers=d.data||[];S.trips=t.data||[];
  if(isAdmin()){const n=await sb.from('notifications').select('*').order('created_at',{ascending:false}).limit(80);S.notifs=n.data||[]}
}
function upsert(arr,row){const i=arr.findIndex(x=>x.id===row.id);if(i<0)arr.unshift(row);else arr[i]=row}
function subscribe(){
  const f=`company_id=eq.${S.me.company_id}`;
  sb.channel('co-'+S.me.company_id)
   .on('postgres_changes',{event:'*',schema:'public',table:'trips',filter:f},p=>{
      if(p.eventType==='DELETE'){S.trips=S.trips.filter(x=>x.id!==p.old.id)}
      else{
        const t=p.new;
        if(!isAdmin()&&t.driver_id!==S.me.driver_id){S.trips=S.trips.filter(x=>x.id!==t.id)}
        else{
          const isNew=!trip(t.id);upsert(S.trips,t);
          if(!isAdmin()&&isNew){toast('Nuevo viaje: '+locLabel(t.pickup),'send');sysNotify('Nuevo viaje','Recogida: '+locLabel(t.pickup));gpsAuto()}
        }
      }
      refresh();
   })
   .on('postgres_changes',{event:'*',schema:'public',table:'drivers',filter:f},p=>{
      if(p.eventType==='DELETE')S.drivers=S.drivers.filter(x=>x.id!==p.old.id);else upsert(S.drivers,p.new);
      if(S.tab==='vivo'||(openM&&openM.type==='trip'))updateTrackers();else if(S.tab==='choferes')render();
   })
   .on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:f},p=>{
      if(!isAdmin())return;upsert(S.notifs,p.new);toast(cleanTxt(p.new.text),ST_IC[p.new.status]||'bell');sysNotify('DispatchGo',cleanTxt(p.new.text));refresh();
   })
   .subscribe();
}
// Refresca sin cerrar el formulario abierto
function refresh(){
  render(true);
  if(openM&&openM.type==='trip'){if(trip(openM.id))tripDetail(openM.id,true);else closeModal()}
  if(openM&&openM.type==='dtrip'){if(trip(openM.id))driverTrip(openM.id,true);else closeModal()}
}

// ---------- Registro y entrada ----------
let authTab='entrar';
function authView(){
  $('nav').innerHTML='';$('userW').style.display='none';
  const f={
    entrar:`<label>Correo</label><input name="email" type="email" required autocomplete="email"><label>Contraseña</label><input name="pass" type="password" required autocomplete="current-password"><br><br><button class="pri full">${ic('user')}Entrar</button>`,
    empresa:`<label>Tu nombre</label><input name="name" required placeholder="Ej. Carlos"><label>Nombre de la empresa</label><input name="company" required placeholder="Ej. Miami Express Towing"><label>Correo</label><input name="email" type="email" required><label>Contraseña (mínimo 6)</label><input name="pass" type="password" required minlength="6" autocomplete="new-password"><br><br><button class="pri full">${ic('brief')}Crear empresa</button>`,
    chofer:`<label>Código que te dio tu empresa</label><input name="code" required placeholder="Ej. A1B2C3" style="text-transform:uppercase;letter-spacing:3px;font-weight:700"><label>Correo</label><input name="email" type="email" required><label>Contraseña (mínimo 6)</label><input name="pass" type="password" required minlength="6" autocomplete="new-password"><br><br><button class="pri full">${ic('truck')}Entrar como chofer</button>`
  }[authTab];
  document.body.classList.add('is-auth');
  const feat=(i,t,d)=>`<div class="feat"><span class="ib">${ic(i)}</span><div><b>${t}</b><span>${d}</span></div></div>`;
  $('app').innerHTML=`<div class="auth"><div class="auth-hero">
    <div class="brand-xl"><div class="mark">${LOGO}</div><span>Dispatch<em>Go</em></span></div>
    <h1>El despacho de tu flota, <span class="grad">en tiempo real.</span></h1>
    <p class="sub">Crea viajes, mándalos a tus choferes y sigue cada paso con GPS, fotos y avisos al instante.</p>
    <div class="feats">${feat('send','Despacho en segundos','El viaje le llega al chofer al momento.')}${feat('live','Seguimiento en vivo','Mira dónde va cada grúa en todo momento.')}${feat('camera','Fotos de cada carro','Prueba del estado al recoger y al entregar.')}${feat('chart','Resumen semanal','Viajes, millas, horas e ingresos por chofer.')}</div>
  </div>
  <div class="card auth-card"><h2 class="auth-t">${{entrar:'Bienvenido de nuevo',empresa:'Crea tu empresa',chofer:'Únete a tu empresa'}[authTab]}</h2><p class="sub">${{entrar:'Entra con tu correo y contraseña.',empresa:'Gratis. Empieza a despachar hoy mismo.',chofer:'Usa el código que te mandó tu empresa.'}[authTab]}</p><div class="tabs">${[['entrar','Entrar'],['empresa','Crear empresa'],['chofer','Soy chofer']].map(([k,l])=>`<button data-act="atab" data-k="${k}" class="${authTab===k?'on':''}">${l}</button>`).join('')}</div>
  <form id="fAuth">${f}<div class="err" id="aErr"></div></form></div></div>`;
  $('fAuth').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));const btn=e.target.querySelector('button.pri');btn.disabled=true;$('aErr').textContent='';
    try{
      if(authTab==='entrar'){const {error}=await sb.auth.signInWithPassword({email:v.email.trim(),password:v.pass});if(error)throw error}
      else{
        const {data,error}=await sb.auth.signUp({email:v.email.trim(),password:v.pass});if(error)throw error;
        try{localStorage.setItem('dg_pending',JSON.stringify(authTab==='empresa'?{k:'empresa',name:v.name,company:v.company}:{k:'chofer',code:v.code}))}catch(_){}
        if(!data.session){$('app').innerHTML=`<div class="card"><h2>Revisa tu correo</h2><p class="sub">Te mandamos un enlace para confirmar la cuenta. Después vuelve aquí y entra con tu correo y contraseña.</p></div>`;return}
      }
      boot();
    }catch(err){$('aErr').textContent=errMsg(err);btn.disabled=false}
  };
}
function onboardView(user){
  $('nav').innerHTML='';
  let pend=null;try{pend=JSON.parse(localStorage.getItem('dg_pending')||'null')}catch(_){}
  const run=async(fn)=>{try{await fn();try{localStorage.removeItem('dg_pending')}catch(_){}boot()}catch(err){const el=$('oErr');if(el)el.textContent=errMsg(err);else{toast(errMsg(err),'info');showForm()}}};
  if(pend&&pend.k==='empresa')return run(async()=>{const {error}=await sb.rpc('create_company',{p_company:pend.company,p_name:pend.name});if(error)throw error});
  if(pend&&pend.k==='chofer')return run(async()=>{const {error}=await sb.rpc('join_as_driver',{p_code:pend.code});if(error)throw error});
  showForm();
  function showForm(){
    try{localStorage.removeItem('dg_pending')}catch(_){}
    $('app').innerHTML=`<div class="card"><h2>Termina tu registro</h2><p class="sub">${esc(user.email)}</p>
    <form id="fCo"><label>Tu nombre</label><input name="name" required><label>Nombre de la empresa</label><input name="company" required><br><br><button class="pri full">${ic('brief')}Crear empresa</button></form>
    <p class="sub" style="text-align:center;margin:16px 0">— o si eres chofer —</p>
    <form id="fDr"><label>Código de tu empresa</label><input name="code" required style="text-transform:uppercase;letter-spacing:3px;font-weight:700"><br><br><button class="full">${ic('truck')}Entrar como chofer</button></form>
    <div class="err" id="oErr"></div><br><button class="linkbtn" data-act="logout">Salir</button></div>`;
    $('fCo').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));run(async()=>{const {error}=await sb.rpc('create_company',{p_company:v.company,p_name:v.name});if(error)throw error})};
    $('fDr').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));run(async()=>{const {error}=await sb.rpc('join_as_driver',{p_code:v.code});if(error)throw error})};
  }
}

// ---------- Render general ----------
const pageHead=(title,sub,action='')=>`<div class="ph-head"><div><h1>${title}</h1>${sub?`<p class="sub">${sub}</p>`:''}</div>${action}</div>`;
function navBar(items){$('nav').innerHTML=`<div class="nav-co"><div class="av">${initials(S.company?.name)}</div><div><b>${esc(S.company?.name||'')}</b><span>${isAdmin()?'Administrador':'Chofer'}</span></div></div>`+items.map(([k,i,lb,bd])=>`<button class="${S.tab===k?'on':''}" data-act="tab" data-k="${k}">${ic(i)}${lb}${bd?'<span class="badge">'+bd+'</span>':''}</button>`).join('')}
function render(soft){
  if(!S.me)return;
  document.body.classList.remove('is-auth');document.body.classList.add('in-app');
  const w=$('userW');w.style.display='';
  w.innerHTML=`<button class="themebtn" data-act="theme" aria-label="Cambiar tema">${ic(THEME==='light'?'moon':'sun')}</button><button data-act="me" style="padding:0 12px 0 4px;gap:8px;border-radius:20px;font-size:13.5px;max-width:100%;height:38px"><span class="av" style="width:30px;height:30px;font-size:11px;background:var(--line2)">${initials(S.me.name)}</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(S.me.name)}</span></button>`;
  if(soft&&document.activeElement&&$('app').contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(isAdmin()){
    const unread=S.notifs.filter(n=>!n.read).length;
    navBar([['viajes','list','Viajes'],['vivo','live','En vivo'],['choferes','truck','Choferes'],['resumen','chart','Resumen'],['avisos','bell','Avisos',unread||'']]);
    ({viajes:adminTrips,vivo:adminLive,choferes:adminDrivers,resumen:()=>summary(null),avisos:adminNotifs}[S.tab]||adminTrips)();
  }else{
    navBar([['mis','list','Mis viajes'],['resumen','chart','Mi resumen']]);
    S.tab==='resumen'?summary(S.me.driver_id):driverHome();
  }
}
function meModal(){
  modal(`<div class="mh"><h2>Mi cuenta</h2>${xBtn}</div>
  <div class="drv" style="margin:10px 0 16px"><div class="av">${initials(S.me.name)}</div><div><b>${esc(S.me.name)}</b><div class="mut">${isAdmin()?'Administrador':'Chofer'} · ${esc(S.company?.name||'')}</div></div></div>
  ${'Notification' in window?`<button class="full" data-act="notifon">${ic('bell')}${Notification.permission==='granted'?'Avisos activados en este teléfono':'Activar avisos en este teléfono'}</button><br><br>`:''}
  <button class="full" data-act="theme">${ic(THEME==='light'?'moon':'sun')}${THEME==='light'?'Modo oscuro':'Modo claro'}</button><br><br>
  <button class="danger full" data-act="logout">${ic('logout')}Cerrar sesión</button>`);
}

// ---------- Tarjetas ----------
// ---------- Ubicaciones: dirección, link de mapas o coordenadas ----------
const URL_RE=/https?:\/\/[^\s]+/i;
function parseLoc(str){
  str=String(str||'').trim();
  const m=str.match(URL_RE),link=m?m[0]:null;
  const text=(link?str.replace(link,''):str).replace(/\s+/g,' ').trim();
  let lat=null,lng=null;
  const src=link?decodeURIComponent(link):str;
  const pats=[/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/,/@(-?\d{1,2}\.\d+),\s*(-?\d{1,3}\.\d+)/,/[?&](?:q|query|ll|sll|daddr|destination|center|coordinate)=(?:loc:)?(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/,/^(-?\d{1,2}\.\d{3,})\s*,\s*(-?\d{1,3}\.\d{3,})$/];
  for(const p of pats){const x=src.match(p);if(x){lat=+x[1];lng=+x[2];break}}
  if(lat!=null&&(Math.abs(lat)>90||Math.abs(lng)>180)){lat=lng=null}
  const kind=link?(/apple\.com/i.test(link)?'apple':/waze\.com/i.test(link)?'waze':'google'):null;
  return {raw:str,link,text,lat,lng,kind};
}
function locLabel(str,short){
  const L=parseLoc(str);
  if(!L.link&&L.lat==null)return short?str.split(',')[0]:str;
  const base=L.text||(L.lat!=null&&!L.link?`${L.lat.toFixed(5)}, ${L.lng.toFixed(5)}`:'Ubicación compartida');
  return short?base.split(',')[0]:base;
}
const cleanTxt=t=>String(t||'').replace(/https?:\/\/[^\s·]+/gi,'ubicación compartida');
function locHtml(str){
  const L=parseLoc(str);
  if(!L.link&&L.lat==null)return esc(str);
  return `${esc(locLabel(str))} <span class="loc-tag">${ic('pin')}${L.link?'Link de mapa':'Coordenadas'}</span>`;
}
const routeBox=t=>`<div class="route"><p><small>Recogida</small>${locHtml(t.pickup)}</p><p class="d"><small>Drop-off</small>${locHtml(t.dropoff)}</p></div>`;
function tripCard(t){
  const d=driver(t.driver_id);
  return `<div class="card trip" data-act="${isAdmin()?'trip':'dtrip'}" data-id="${t.id}">
   <div class="top"><div class="ttl"><span class="ib">${ic(SERV_IC[t.service]||'wrench')}</span><div><div>${esc(SERV[t.service]||'Servicio')}</div>${t.vehicle?`<div class="mut">${esc(t.vehicle)}</div>`:''}</div></div>${pill(t.status)}</div>
   ${routeBox(t)}<div class="meta">${isAdmin()?ic('user')+esc(d?d.name:'Sin chofer')+'<span style="margin:0 4px">·</span>':''}${ic('clock')}${fmtT(t.created_at)}</div></div>`;
}

// ---------- Tracker (línea con la grúa) ----------
function progress(t){
  const d=driver(t.driver_id),now=Date.now();
  const leg=(target,startKey)=>{
    const tl=t[target+'_lat'],tg=t[target+'_lng'];
    if(d&&d.last_lat!=null&&tl!=null&&t.leg_start_lat!=null){
      const tot=milesBetween(t.leg_start_lat,t.leg_start_lng,tl,tg),rem=milesBetween(d.last_lat,d.last_lng,tl,tg);
      if(tot>0.05)return Math.max(0,Math.min(.97,1-rem/tot));
    }
    const since=(now-ms(t.times?.[startKey]))/1000;return Math.min(.9,Math.max(0,since/1200)); // aprox. si no hay GPS
  };
  switch(t.status){case'asignado':return 0;case'en_camino_recogida':return leg('pickup','en_camino_recogida')*50;case'recogido':return 50;case'en_camino_entrega':return 50+leg('dropoff','en_camino_entrega')*50;default:return 100}
}
const ETA={asignado:'Esperando que el chofer salga',en_camino_recogida:'Va en camino a recoger el carro',recogido:'Carro recogido · preparando salida',en_camino_entrega:'Va en camino al drop-off',terminado:'Viaje completado'};
function tracker(t){
  const i=ORDER.indexOf(t.status),moving=t.status==='en_camino_recogida'||t.status==='en_camino_entrega',p=progress(t),T=t.times||{};
  const node=(pos,on,icon,done,end)=>`<div class="node ${on?'on':''} ${end?'end':''}" style="left:${pos}%">${ic(done?'check':icon)}</div>`;
  const d=driver(t.driver_id),fresh=d&&d.last_seen&&Date.now()-ms(d.last_seen)<120000;
  return `<div class="eta"><b>${ETA[t.status]}</b>${moving?`<span class="live"${fresh?'':' style="color:var(--mut)"'}><i${fresh?'':' style="background:var(--mut);animation:none"'}></i>${fresh?'GPS en vivo':'Sin GPS'}</span>`:''}</div>
  <div class="trk ${moving?'move':t.status==='terminado'?'stop':'idle'}" data-trk="${t.id}">
    <div class="rail"><div class="fill" style="width:${p}%"></div>
      ${node(0,true,'home',i>=1)}${node(50,i>=2,'pin',i>=3)}${node(100,i>=4,'flag',false,true)}
      <div class="car" style="left:${p}%"><span class="pulse"></span><span class="pin">${ic(t.status==='terminado'?'check':'truck')}</span></div></div>
    <div class="lbls"><div><b>Salida</b><span>${fmtH(T.en_camino_recogida)||'—'}</span></div><div><b>Recogida</b><span>${fmtH(T.recogido)||'—'}</span></div><div><b>Entrega</b><span>${fmtH(T.terminado)||'—'}</span></div></div>
  </div>`;
}
function updateTrackers(){document.querySelectorAll('[data-trk]').forEach(el=>{const t=trip(el.dataset.trk);if(!t)return;const p=progress(t)+'%';const f=el.querySelector('.fill'),c=el.querySelector('.car');if(f)f.style.width=p;if(c)c.style.left=p})}
setInterval(updateTrackers,4000);

// ---------- Administrador ----------
function adminTrips(){
  const act=S.trips.filter(t=>t.status!=='terminado');
  const done=S.trips.filter(t=>t.status==='terminado').sort((a,b)=>ms(b.done_at)-ms(a.done_at));
  const d0=new Date();d0.setHours(0,0,0,0);const ws=weekStart(0);
  const today=S.trips.filter(t=>ms(t.created_at)>=d0.getTime()).length;
  const wk=done.filter(t=>ms(t.done_at)>=ws);const usd=wk.reduce((s,t)=>s+(+t.price||0),0);
  const moving=act.filter(t=>t.status==='en_camino_recogida'||t.status==='en_camino_entrega').length;
  const kpi=(i,c,l,v,h)=>`<div class="kpi"><span class="ib ${c}">${ic(i)}</span><div><small>${l}</small><b>${v}</b>${h?`<em>${h}</em>`:''}</div></div>`;
  const f=S.filter||'activos';
  const list=f==='activos'?act:f==='terminados'?done.slice(0,30):[...act,...done.slice(0,30)];
  const q=(S.q||'').toLowerCase();
  const shown=q?list.filter(t=>[t.pickup,t.dropoff,t.vehicle,t.notes,driver(t.driver_id)?.name].join(' ').toLowerCase().includes(q)):list;
  $('app').innerHTML=`${pageHead('Viajes',esc(S.company?.name||''),`<button class="pri" data-act="newtrip" ${S.drivers.length?'':'disabled'}>${ic('plus')}Nuevo viaje</button>`)}
  <div class="kpis">${kpi('nav','b','En ruta ahora',moving,act.length+' activos')}${kpi('clock','o','Viajes de hoy',today)}${kpi('flag','g','Terminados',wk.length,'esta semana')}${kpi('dollar','p','Ingresos','$'+usd.toFixed(0),'esta semana')}</div>
  ${S.drivers.length?'':demoBox('Primero agrega un chofer en la pestaña <b>Choferes</b>.')}
  <div class="toolbar"><div class="seg">${[['activos','Activos',act.length],['terminados','Terminados',done.length],['todos','Todos']].map(([k,l,n])=>`<button data-act="filter" data-k="${k}" class="${f===k?'on':''}">${l}${n!=null?` <span>${n}</span>`:''}</button>`).join('')}</div>
  <div class="search">${ic('search')}<input id="tq" placeholder="Buscar dirección, carro o chofer" value="${esc(S.q||'')}"></div></div>
  <div class="grid-cards">${shown.map(tripCard).join('')}</div>${shown.length?'':empty(f==='terminados'?'flag':'truck',q?'No hay viajes que coincidan.':f==='terminados'?'Todavía no hay viajes terminados.':'No hay viajes activos.')}`;
  const tq=$('tq');if(tq){tq.oninput=()=>{S.q=tq.value;const pos=tq.selectionStart;adminTrips();const n=$('tq');n.focus();n.setSelectionRange(pos,pos)}}
}
async function geocode(q){
  try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=us&q='+encodeURIComponent(q),{headers:{'Accept-Language':'es'}});const j=await r.json();if(j[0])return{lat:+j[0].lat,lng:+j[0].lon}}catch(e){}
  return null;
}
function newTrip(){
  modal(`<div class="mh"><h2>Nuevo viaje</h2>${xBtn}</div><form id="fTrip">
  <label>Tipo de servicio</label><select name="service">${Object.entries(SERV).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
  <label>Recogida</label><div class="inp-paste"><input name="pickup" required placeholder="Escribe la dirección o pega el link" autocomplete="off"><button type="button" data-act="paste" data-f="pickup">${ic('clip')}Pegar</button></div><div class="sugg" id="s_pickup"></div><div class="loc-hint" id="h_pickup"></div>
  <label>Drop-off</label><div class="inp-paste"><input name="dropoff" required placeholder="Escribe la dirección o pega el link" autocomplete="off"><button type="button" data-act="paste" data-f="dropoff">${ic('clip')}Pegar</button></div><div class="sugg" id="s_dropoff"></div><div class="loc-hint" id="h_dropoff"></div>
  <label>Carro (opcional)</label><input name="vehicle" placeholder="Ej. Toyota Camry gris">
  <label>Notas para el chofer</label><textarea name="notes" placeholder="Ej. Está en el parqueo de atrás. Las llaves las tiene el portero. Cliente: 305-555-0000"></textarea>
  <label>Precio del servicio (opcional)</label><input name="price" type="number" step="0.01" inputmode="decimal" placeholder="$0.00">
  <label>Chofer</label><select name="driver_id">${S.drivers.map(d=>`<option value="${d.id}">${esc(d.name)}${d.truck_plate?' – '+esc(d.truck_plate):''}${d.user_id?'':' (sin registrar)'}</option>`).join('')}</select>
  <br><br><button class="pri full">${ic('send')}Mandar al chofer</button><div class="err" id="tErr"></div></form>`,{type:'form'});
  ['pickup','dropoff'].forEach(f=>{const el=document.querySelector(`#fTrip [name=${f}]`);
    el.addEventListener('input',()=>{delete el.dataset.lat;delete el.dataset.lng;delete el.dataset.addr;locHint(f);suggest(f)});
    el.addEventListener('blur',()=>setTimeout(()=>{const b=$('s_'+f);if(b)b.innerHTML=''},180));
    el.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&$('s_'+f)?.firstElementChild){ev.preventDefault();$('s_'+f).firstElementChild.dispatchEvent(new MouseEvent('mousedown'))}});
  });
  $('fTrip').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));const btn=e.target.querySelector('button.pri');btn.disabled=true;btn.innerHTML=ic('clock')+'Enviando…';
    const pos=async(a,f)=>{const el=document.querySelector(`#fTrip [name=${f}]`);if(el&&el.dataset.lat&&el.dataset.addr===a.trim())return{lat:+el.dataset.lat,lng:+el.dataset.lng};const L=parseLoc(a);if(L.lat!=null)return{lat:L.lat,lng:L.lng};if(L.link)return null;return geocode(a)};
    const [pg,dg]=await Promise.all([pos(v.pickup,'pickup'),pos(v.dropoff,'dropoff')]);
    const row={company_id:S.me.company_id,driver_id:v.driver_id,service:v.service,pickup:v.pickup.trim(),dropoff:v.dropoff.trim(),vehicle:v.vehicle.trim()||null,notes:v.notes.trim()||null,price:v.price?+v.price:null,
      pickup_lat:pg?.lat??null,pickup_lng:pg?.lng??null,dropoff_lat:dg?.lat??null,dropoff_lng:dg?.lng??null,times:{asignado:new Date().toISOString()}};
    const {data,error}=await sb.from('trips').insert(row).select().single();
    if(error){$('tErr').textContent=error.message;btn.disabled=false;btn.innerHTML=ic('send')+'Mandar al chofer';return}
    upsert(S.trips,data);closeModal();toast('Viaje enviado a '+(driver(data.driver_id)?.name||'chofer'),'send');render();
  };
}
// Autocompletado de direcciones (Photon / OpenStreetMap, gratis)
const US_ST={Alabama:'AL',Alaska:'AK',Arizona:'AZ',Arkansas:'AR',California:'CA',Colorado:'CO',Connecticut:'CT',Delaware:'DE',Florida:'FL',Georgia:'GA',Hawaii:'HI',Idaho:'ID',Illinois:'IL',Indiana:'IN',Iowa:'IA',Kansas:'KS',Kentucky:'KY',Louisiana:'LA',Maine:'ME',Maryland:'MD',Massachusetts:'MA',Michigan:'MI',Minnesota:'MN',Mississippi:'MS',Missouri:'MO',Montana:'MT',Nebraska:'NE',Nevada:'NV','New Hampshire':'NH','New Jersey':'NJ','New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND',Ohio:'OH',Oklahoma:'OK',Oregon:'OR',Pennsylvania:'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD',Tennessee:'TN',Texas:'TX',Utah:'UT',Vermont:'VT',Virginia:'VA',Washington:'WA','West Virginia':'WV',Wisconsin:'WI',Wyoming:'WY','District of Columbia':'DC','Puerto Rico':'PR'};
function fmtPlace(p){
  const st=US_ST[p.state]||p.state||'',city=p.city||p.town||p.village||p.district||p.county||'';
  const ab=x=>String(x||'').replace(/\b(Northwest|Northeast|Southwest|Southeast|North|South|East|West|Avenue|Street|Boulevard|Drive|Road|Court|Place|Terrace|Lane|Highway|Parkway|Circle)\b/g,m=>({Northwest:'NW',Northeast:'NE',Southwest:'SW',Southeast:'SE',North:'N',South:'S',East:'E',West:'W',Avenue:'Ave',Street:'St',Boulevard:'Blvd',Drive:'Dr',Road:'Rd',Court:'Ct',Place:'Pl',Terrace:'Ter',Lane:'Ln',Highway:'Hwy',Parkway:'Pkwy',Circle:'Cir'})[m]);
  const street=p.street?((p.housenumber?p.housenumber+' ':'')+ab(p.street)):'';
  const main=(p.name&&p.name!==p.street&&!(p.housenumber&&!p.name))?(street?`${p.name}, ${street}`:p.name):(street||p.name||'');
  const tail=[city,[st,p.postcode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  return {main,tail,full:[main,tail].filter(Boolean).join(', ')};
}
const sugT={},sugSeq={};
function suggest(f){
  clearTimeout(sugT[f]);const el=document.querySelector(`#fTrip [name=${f}]`),box=$('s_'+f);if(!el||!box)return;
  const q=el.value.trim();const L=parseLoc(q);
  if(q.length<4||L.link||L.lat!=null){box.innerHTML='';return}
  sugT[f]=setTimeout(async()=>{
    const id=sugSeq[f]=(sugSeq[f]||0)+1;
    // Prioriza la zona donde opera la empresa: GPS, últimos viajes o Tampa por defecto
    const recent=S.trips.find(t=>t.pickup_lat!=null);
    const c=gps.last||(recent?{lat:recent.pickup_lat,lng:recent.pickup_lng}:{lat:27.9506,lng:-82.4572});
    let feats=[];
    try{const r=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lang=en&lat=${c.lat}&lon=${c.lng}&location_bias_scale=0.4`);feats=(await r.json()).features||[]}catch(_){}
    if(id!==sugSeq[f]||document.activeElement!==el)return;
    feats=feats.filter(x=>!x.properties.countrycode||['US','PR'].includes(x.properties.countrycode));
    const seen=new Set();
    const items=feats.map(x=>({...fmtPlace(x.properties),lat:x.geometry.coordinates[1],lng:x.geometry.coordinates[0]})).filter(x=>x.main&&!seen.has(x.full)&&seen.add(x.full)).slice(0,5);
    box.innerHTML=items.map((x,i)=>`<div class="sg" data-i="${i}">${ic('pin')}<div><b>${esc(x.main)}</b><span>${esc(x.tail)}</span></div></div>`).join('');
    box.querySelectorAll('.sg').forEach(n=>n.addEventListener('mousedown',ev=>{ev.preventDefault();const x=items[+n.dataset.i];
      el.value=x.full;el.dataset.lat=x.lat;el.dataset.lng=x.lng;el.dataset.addr=x.full;box.innerHTML='';
      const h=$('h_'+f);if(h)h.innerHTML=`${ic('check')}Dirección confirmada`;}));
  },280);
}
function locHint(f){
  const el=document.querySelector(`#fTrip [name=${f}]`),h=$('h_'+f);if(!el||!h)return;
  const L=parseLoc(el.value);
  h.innerHTML=L.lat!=null?`${ic('check')}Ubicación detectada (${L.lat.toFixed(5)}, ${L.lng.toFixed(5)})`:L.link?`${ic('check')}Link de mapa detectado. El chofer lo abrirá con un toque.`:'';
}
async function loadPhotos(t){
  const {data}=await sb.from('trip_photos').select('*').eq('trip_id',t.id);
  S.photos[t.id]=data||[];
  const need=(data||[]).map(p=>p.path).filter(p=>!S.urls[p]);
  if(need.length){const {data:u}=await sb.storage.from('fotos').createSignedUrls(need,3600*6);(u||[]).forEach(x=>{if(x.signedUrl)S.urls[x.path]=x.signedUrl})}
}
function photoOf(t,kind,i){return (S.photos[t.id]||[]).find(p=>p.kind===kind&&p.slot===i)}
function photoGrid(t,kind,labels,editable){
  return '<div class="ph">'+labels.map((l,i)=>{const p=photoOf(t,kind,i),u=p&&S.urls[p.path];
    const inner=`${p?'<span class="ck">'+ic('check')+'</span>':''}${u?`<img src="${esc(u)}" alt="">`:ic('camera')+(editable&&!p?'Tomar':'')}<span class="lb">${l}${p?' · '+fmtH(p.taken_at):''}</span>`;
    return editable?`<label class="slot ${p?'done':''}">${inner}<input type="file" accept="image/*" capture="environment" data-photo="${t.id}|${kind}|${i}"></label>`
                   :`<div class="slot ${p?'done':''}" ${u?`data-act="viewph" data-u="${esc(u)}" data-l="${esc(l)}"`:''}>${inner}</div>`}).join('')+'</div>';
}
const timeline=t=>'<ul class="tl">'+ORDER.filter(s=>t.times?.[s]).map(s=>`<li><span class="d">${ic('check')}</span>${STATUS[s]}<span class="mut">${fmtT(t.times[s])}</span></li>`).join('')+'</ul>';
const mins=t=>{const a=ms(t.times?.en_camino_recogida)||ms(t.created_at),b=ms(t.done_at)||Date.now();return Math.max(1,Math.round((b-a)/60000))};
async function tripDetail(id,silent){
  const t=trip(id);if(!t)return;
  if(!silent||!S.photos[id])await loadPhotos(t);
  const d=driver(t.driver_id),nP=(S.photos[id]||[]).length;
  modal(`<div class="mh"><h2>${esc(SERV[t.service]||'Servicio')}</h2>${xBtn}</div><div style="margin-bottom:12px">${pill(t.status)}</div>
  <div class="card" style="background:var(--bg2);box-shadow:none">${tracker(t)}</div>
  ${t.notes?`<div class="note">${ic('note')}<div>${esc(t.notes)}</div></div>`:''}
  ${kv('pin','b','Recogida',locHtml(t.pickup))}${kv('flag','g','Drop-off',locHtml(t.dropoff))}
  ${t.vehicle?kv('car','n','Carro',esc(t.vehicle)):''}
  ${kv('user','o','Chofer',esc(d?d.name:'—')+(d&&d.truck_plate?` <span class="mut">· ${esc(d.truck_model||'')} (${esc(d.truck_plate)})</span>`:''))}
  ${t.status!=='terminado'&&S.drivers.length>1?`<label>Cambiar chofer</label><select data-reassign="${t.id}">${S.drivers.map(x=>`<option value="${x.id}" ${x.id===t.driver_id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`:''}
  <div class="grid2" style="margin:14px 0"><div class="stat"><div class="h">${ic('gauge')}Millas</div><div class="v">${(+t.miles||0).toFixed(1)}</div><div class="mut">por GPS</div></div><div class="stat"><div class="h">${ic('clock')}Tiempo</div><div class="v">${t.times?.en_camino_recogida?mins(t):0}<span class="mut" style="font-size:14px"> min</span></div>${t.price?`<div class="mut">$${(+t.price).toFixed(2)}</div>`:''}</div></div>
  <h3>Recorrido</h3>${timeline(t)}
  <h3>Fotos de recogida</h3>${photoGrid(t,'pick',PICK,false)}
  <h3>Fotos de drop-off</h3>${photoGrid(t,'drop',DROP,false)}
  ${nP?'':'<p class="mut">Este viaje no tiene fotos.</p>'}
  <br><button class="danger full" data-act="deltrip" data-id="${t.id}">${ic('trash')}Borrar viaje</button>`,{type:'trip',id});
}
function adminLive(){
  const act=S.trips.filter(t=>t.status!=='terminado').sort((a,b)=>ORDER.indexOf(b.status)-ORDER.indexOf(a.status));
  $('app').innerHTML=`${pageHead('En vivo','Dónde va cada grúa ahora mismo')}<div class="grid-cards">
  ${act.map(t=>{const d=driver(t.driver_id)||{};return `<div class="card trip" data-act="trip" data-id="${t.id}">
    <div class="top" style="margin-bottom:6px"><div class="drv"><div class="av">${initials(d.name)}</div><div><b>${esc(d.name||'Sin chofer')}</b><div class="mut">${esc(SERV[t.service]||'')}${t.vehicle?' · '+esc(t.vehicle):''}</div></div></div>${pill(t.status)}</div>
    ${tracker(t)}
    <div class="meta" style="justify-content:space-between"><span style="display:flex;gap:5px;align-items:center;min-width:0;overflow:hidden;white-space:nowrap">${ic('pin')}${esc(locLabel(t.pickup,true))}</span><span style="display:flex;gap:5px;align-items:center;white-space:nowrap">${ic('flag')}${esc(locLabel(t.dropoff,true))}</span></div></div>`}).join('')}</div>${act.length?'':empty('truck','No hay grúas en viaje ahora.')}`;
}
function adminDrivers(){
  $('app').innerHTML=`${pageHead('Choferes y grúas',S.drivers.length+' chofer(es) en tu equipo',`<button class="pri" data-act="newdrv">${ic('plus')}Agregar chofer</button>`)}
  <div class="grid-cards">${S.drivers.map(d=>{const n=S.trips.filter(t=>t.driver_id===d.id&&t.status!=='terminado').length;return `<div class="card"><div class="drv"><div class="av">${initials(d.name)}</div><div style="flex:1;min-width:0"><b>${esc(d.name)}</b><div class="mut" style="display:flex;align-items:center;gap:5px">${ic('phone')}${esc(d.phone||'—')}</div></div>${!d.user_id?`<span class="pill s-asignado">${ic('clock')}Sin registrar</span>`:n?`<span class="pill s-en_camino_recogida">${ic('nav')}${n} activo</span>`:`<span class="pill s-terminado">${ic('check')}Disponible</span>`}</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">${d.truck_model?`<span class="chip">${ic('truck')}${esc(d.truck_model)}</span>`:''}${d.truck_plate?`<span class="chip">${esc(d.truck_plate)}</span>`:''}<span class="chip">${d.truck_type==='gancho'?'De gancho':'Plataforma'}</span></div>
  ${!d.user_id?`<div class="code">${esc(d.invite_code)}</div><div class="row" style="margin-top:10px"><a class="btn" target="_blank" rel="noopener" href="${inviteLink(d)}">${ic('share')}Mandar por WhatsApp</a></div>`:''}
  <div style="text-align:right;margin-top:8px"><button class="linkbtn" data-act="deldrv" data-id="${d.id}">Quitar chofer</button></div></div>`}).join('')}</div>${S.drivers.length?'':empty('user','Aún no tienes choferes. Agrega el primero para empezar a despachar.')}`;
}
function inviteLink(d){
  const txt=`Hola ${d.name}, te agregué como chofer en ${S.company?.name||'la empresa'}.\n1) Abre: ${location.origin}\n2) Toca "Soy chofer"\n3) Pon este código: ${d.invite_code}`;
  const ph=(d.phone||'').replace(/\D/g,'');const num=ph.length===10?'1'+ph:ph;
  return `https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
}
function newDriver(){
  modal(`<div class="mh"><h2>Agregar chofer</h2>${xBtn}</div><form id="fDrv"><label>Nombre</label><input name="name" required>
  <label>Teléfono</label><input name="phone" type="tel" placeholder="305-555-0000">
  <label>Grúa – modelo</label><input name="truck_model" placeholder="Ej. Ford F-550">
  <label>Grúa – placa</label><input name="truck_plate">
  <label>Tipo de grúa</label><select name="truck_type"><option value="plataforma">Plataforma (flatbed)</option><option value="gancho">De gancho (wheel-lift)</option></select>
  <br><br><button class="pri full">${ic('check')}Guardar chofer</button><div class="err" id="dErr"></div></form>`,{type:'form'});
  $('fDrv').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
    const {data,error}=await sb.from('drivers').insert({company_id:S.me.company_id,name:v.name.trim(),phone:v.phone.trim()||null,truck_model:v.truck_model.trim()||null,truck_plate:v.truck_plate.trim().toUpperCase()||null,truck_type:v.truck_type}).select().single();
    if(error){$('dErr').textContent=error.message;return}
    upsert(S.drivers,data);S.drivers.sort((a,b)=>a.name.localeCompare(b.name));
    modal(`<div class="mh"><h2>Chofer agregado</h2>${xBtn}</div><p class="sub">Mándale este código a <b>${esc(data.name)}</b>. Con él se registra en "Soy chofer".</p><div class="code">${esc(data.invite_code)}</div><br><a class="btn full" target="_blank" rel="noopener" href="${inviteLink(data)}">${ic('share')}Mandar por WhatsApp</a>`);
    render();
  };
}
function adminNotifs(){
  const cls={en_camino_recogida:'b',recogido:'o',en_camino_entrega:'b',terminado:'g'};
  $('app').innerHTML=`${pageHead('Avisos','Cada paso que marca el chofer')}
  ${'Notification' in window&&Notification.permission!=='granted'?`<button class="full" data-act="notifon" style="margin-bottom:12px">${ic('bell')}Activar avisos en este teléfono</button>`:''}
  <div class="card">${S.notifs.slice(0,80).map(n=>`<div class="nf ${n.read?'':'unread'}" data-act="trip" data-id="${n.trip_id}"><span class="ib ${cls[n.status]||'n'}">${ic(ST_IC[n.status]||'bell')}</span><div><div class="tx">${esc(cleanTxt(n.text))}</div><div class="mut">${fmtT(n.created_at)}</div></div>${n.read?'':'<span class="dot"></span>'}</div>`).join('')||empty('bell','Sin avisos todavía.')}</div>`;
  const ids=S.notifs.filter(n=>!n.read).map(n=>n.id);
  if(ids.length){S.notifs.forEach(n=>n.read=true);sb.from('notifications').update({read:true}).in('id',ids).then(()=>{});const b=document.querySelector('nav .badge');if(b)b.remove()}
}

// ---------- Chofer ----------
function driverHome(){
  const mine=S.trips.filter(t=>t.driver_id===S.me.driver_id);
  const act=mine.filter(t=>t.status!=='terminado').sort((a,b)=>ms(a.created_at)-ms(b.created_at));
  const done=mine.filter(t=>t.status==='terminado').sort((a,b)=>ms(b.done_at)-ms(a.done_at)).slice(0,15);
  const d=driver(S.me.driver_id)||{};
  $('app').innerHTML=`<div class="hero"><div class="av">${initials(S.me.name)}</div><div><h2 style="margin:0">Hola, ${esc(S.me.name)}</h2><div class="mut" style="display:flex;gap:5px;align-items:center">${ic('truck')}${esc(d.truck_model||'')}${d.truck_plate?' · '+esc(d.truck_plate):''}</div></div></div>
  <div class="gps ${gps.on?'on':''}" id="gpsInd">${ic('sat')}${gps.on?'GPS activo':'GPS apagado'}</div>
  <h3>Viajes asignados <span class="ct">${act.length}</span></h3><div class="grid-cards">${act.map(tripCard).join('')}</div>${act.length?'':empty('truck','No tienes viajes ahora. Te avisamos cuando te manden uno.')}
  <h3>Terminados</h3><div class="grid-cards">${done.map(tripCard).join('')}</div>${done.length?'':empty('flag','Todavía no hay.')}`;
}
function mapsLinks(a){
  const L=parseLoc(a),btn=(href,icn,txt)=>`<a class="btn" target="_blank" rel="noopener" href="${esc(href)}">${ic(icn)}${txt}</a>`;
  if(L.lat!=null){const c=`${L.lat},${L.lng}`;
    return `<div class="mbtn">${btn('https://www.google.com/maps/dir/?api=1&destination='+c,'gmap','Google Maps')}${btn('https://maps.apple.com/?daddr='+c,'apple','Apple Maps')}${btn('https://waze.com/ul?ll='+c+'&navigate=yes','nav','Waze')}</div>`}
  if(L.link){
    const name={google:'Google Maps',apple:'Apple Maps',waze:'Waze'}[L.kind];
    return `<div class="mbtn">${btn(L.link,L.kind==='apple'?'apple':L.kind==='waze'?'nav':'gmap','Abrir en '+name)}</div><p class="mut" style="margin:8px 0 0">El cliente mandó un link de ${name}. Se abre el punto exacto que compartió.</p>`}
  const q=encodeURIComponent(a);
  return `<div class="mbtn">${btn('https://www.google.com/maps/dir/?api=1&destination='+q,'gmap','Google Maps')}${btn('https://maps.apple.com/?daddr='+q,'apple','Apple Maps')}${btn('https://waze.com/ul?q='+q+'&navigate=yes','nav','Waze')}</div>`;
}
async function driverTrip(id,silent){
  const t=trip(id);if(!t)return;
  if(!silent||!S.photos[id])await loadPhotos(t);
  const n=k=>(S.photos[id]||[]).filter(p=>p.kind===k).length;
  const opt=`<p class="mut" style="margin-top:-4px">Opcional: tómalas si el carro tiene daños o para tener prueba.</p>`;
  let action='';
  if(t.status==='asignado')action=`<button class="bl full" data-act="adv" data-id="${id}" data-s="en_camino_recogida">${ic('nav')}Salir hacia la recogida</button>`;
  else if(t.status==='en_camino_recogida')action=`<h3>${ic('camera')}Fotos al recoger <span class="ct">${n('pick')}/${PICK.length}</span></h3>${opt}${photoGrid(t,'pick',PICK,true)}<br><button class="ok full" data-act="adv" data-id="${id}" data-s="recogido">${ic('check')}Carro recogido</button>`;
  else if(t.status==='recogido')action=`<button class="bl full" data-act="adv" data-id="${id}" data-s="en_camino_entrega">${ic('nav')}Salir hacia el drop-off</button>`;
  else if(t.status==='en_camino_entrega')action=`<h3>${ic('camera')}Fotos al dejarlo <span class="ct">${n('drop')}/${DROP.length}</span></h3>${opt}${photoGrid(t,'drop',DROP,true)}<br><button class="ok full" data-act="adv" data-id="${id}" data-s="terminado">${ic('flag')}Terminar viaje</button>`;
  else action=`<div class="grid2"><div class="stat"><div class="h">${ic('gauge')}Millas</div><div class="v">${(+t.miles||0).toFixed(1)}</div></div><div class="stat"><div class="h">${ic('clock')}Tiempo</div><div class="v">${mins(t)}<span class="mut" style="font-size:14px"> min</span></div></div></div>`;
  const toPick=t.status==='asignado'||t.status==='en_camino_recogida';
  modal(`<div class="mh"><h2>${esc(SERV[t.service]||'Servicio')}</h2>${xBtn}</div><div style="margin-bottom:12px">${pill(t.status)}</div>
  <div class="card" style="background:var(--bg2);box-shadow:none">${tracker(t)}</div>
  ${t.notes?`<div class="note">${ic('note')}<div><b>Nota del despacho:</b><br>${esc(t.notes)}</div></div>`:''}
  ${t.vehicle?kv('car','n','Carro',esc(t.vehicle)):''}
  ${kv('pin','b','Recogida',locHtml(t.pickup))}${kv('flag','g','Drop-off',locHtml(t.dropoff))}
  ${t.status!=='terminado'?`<h3>${ic('nav')}Ir a ${toPick?'la recogida':'el drop-off'}</h3>${mapsLinks(toPick?t.pickup:t.dropoff)}`:''}
  <br>${action}`,{type:'dtrip',id});
}
async function advance(id,st,btn){
  if(btn){btn.disabled=true}
  if(st==='en_camino_recogida'||st==='en_camino_entrega')gpsStart();
  const pos=await currentPos();
  const {data,error}=await sb.rpc('advance_trip',{p_trip:id,p_status:st,p_lat:pos?.lat??null,p_lng:pos?.lng??null});
  if(error){toast(errMsg(error),'info');if(btn)btn.disabled=false;return}
  const row=Array.isArray(data)?data[0]:data;if(row)upsert(S.trips,row);
  toast(STATUS[st],ST_IC[st]);
  if(st==='terminado'&&!S.trips.some(t=>t.driver_id===S.me.driver_id&&t.status!=='terminado'))gpsStop();
  render();driverTrip(id,true);
}
// Fotos
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const m=1280,k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('No se pudo leer la foto')),'image/jpeg',.72)};
  img.onerror=()=>rej(new Error('No se pudo leer la foto'));img.src=u})}
async function takePhoto(input){
  const [tid,kind,slot]=input.dataset.photo.split('|');const file=input.files[0];if(!file)return;
  const lbl=input.closest('.slot');lbl.classList.add('busy');
  try{
    const blob=await shrink(file);const path=`${S.me.company_id}/${tid}/${kind}-${slot}-${Date.now()}.jpg`;
    const up=await sb.storage.from('fotos').upload(path,blob,{contentType:'image/jpeg'});if(up.error)throw up.error;
    const pos=gps.last;
    const {error}=await sb.from('trip_photos').upsert({trip_id:tid,company_id:S.me.company_id,kind,slot:+slot,path,lat:pos?.lat??null,lng:pos?.lng??null,taken_at:new Date().toISOString()},{onConflict:'trip_id,kind,slot'});
    if(error)throw error;
    toast('Foto guardada','camera');
  }catch(e){toast('No se pudo subir la foto: '+errMsg(e),'info')}
  delete S.photos[tid];driverTrip(tid);
}

// ---------- GPS del chofer ----------
const gps={id:null,on:false,last:null,sentAt:0,sentPos:null};
function gpsAuto(){if(!isAdmin()&&S.trips.some(t=>t.driver_id===S.me.driver_id&&t.status!=='terminado'&&t.status!=='asignado'))gpsStart()}
function gpsStart(){
  if(gps.id!==null||!navigator.geolocation)return;
  gps.id=navigator.geolocation.watchPosition(p=>{
    gps.on=true;gps.last={lat:p.coords.latitude,lng:p.coords.longitude};
    const el=$('gpsInd');if(el){el.className='gps on';el.innerHTML=ic('sat')+'GPS activo'}
    const now=Date.now(),moved=gps.sentPos?milesBetween(gps.sentPos.lat,gps.sentPos.lng,gps.last.lat,gps.last.lng):1;
    if(now-gps.sentAt>15000&&moved>0.02||now-gps.sentAt>60000){gps.sentAt=now;gps.sentPos=gps.last;sb.rpc('update_location',{p_lat:gps.last.lat,p_lng:gps.last.lng}).then(()=>{})}
  },err=>{gps.on=false;if(err.code===1)toast('Activa la ubicación para que tu empresa vea tu avance','info')},{enableHighAccuracy:true,maximumAge:10000,timeout:30000});
}
function gpsStop(){if(gps.id!==null){navigator.geolocation.clearWatch(gps.id);gps.id=null;gps.on=false}}
function currentPos(){
  if(gps.last)return Promise.resolve(gps.last);
  if(!navigator.geolocation)return Promise.resolve(null);
  return new Promise(r=>navigator.geolocation.getCurrentPosition(p=>r({lat:p.coords.latitude,lng:p.coords.longitude}),()=>r(null),{enableHighAccuracy:true,timeout:8000,maximumAge:30000}));
}

// ---------- Resumen semanal ----------
function weekStart(off){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7)-7*off);return d.getTime()}
function summary(did){
  const ws=weekStart(S.weekOff),we=ws+7*864e5;
  const trips=S.trips.filter(t=>t.status==='terminado'&&ms(t.done_at)>=ws&&ms(t.done_at)<we&&(!did||t.driver_id===did));
  const sum=a=>({n:a.length,mi:a.reduce((s,t)=>s+(+t.miles||0),0),min:a.reduce((s,t)=>s+mins(t),0),usd:a.reduce((s,t)=>s+(+t.price||0),0)});
  const T=sum(trips);
  const days=['L','M','X','J','V','S','D'].map((l,k)=>({l,n:trips.filter(t=>ms(t.done_at)>=ws+k*864e5&&ms(t.done_at)<ws+(k+1)*864e5).length}));
  const mx=Math.max(1,...days.map(x=>x.n));
  const rng=new Date(ws).toLocaleDateString('es',{day:'numeric',month:'short'})+' – '+new Date(we-1).toLocaleDateString('es',{day:'numeric',month:'short'});
  const per=!did?S.drivers.map(d=>({d,...sum(trips.filter(t=>t.driver_id===d.id))})):[];
  const st=(i,l,v)=>`<div class="stat"><div class="h">${ic(i)}${l}</div><div class="v">${v}</div></div>`;
  const wo=S.weekOff;
  $('app').innerHTML=`${pageHead(did?'Mi resumen':'Resumen','Semana de lunes a domingo')}
  <div class="card" style="display:flex;align-items:center;gap:10px;padding:10px"><button class="x" data-act="wk" data-d="1" aria-label="Semana anterior">${ic('left')}</button><div style="text-align:center;flex:1"><b>${wo===0?'Esta semana':wo===1?'Semana pasada':'Hace '+wo+' semanas'}</b><div class="mut">${rng}</div></div><button class="x" data-act="wk" data-d="-1" ${wo?'':'disabled'} aria-label="Semana siguiente">${ic('right')}</button></div>
  <div class="grid2">${st('flag','Viajes',T.n)}${st('gauge','Millas',T.mi.toFixed(0))}${st('clock','Horas',(T.min/60).toFixed(1))}${st('dollar','Ingresos','$'+T.usd.toFixed(0))}</div>
  <div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-weight:600">Viajes por día</b><span class="mut">${T.n} en total</span></div><div class="bars">${days.map(x=>`<div class="bc"><div class="bn">${x.n||''}</div><div class="bv ${x.n?'':'z'}" style="height:${x.n/mx*100}px"></div><div class="bl">${x.l}</div></div>`).join('')}</div></div>
  ${per.length?`<div class="card"><table><tr><th>Chofer</th><th>Viajes</th><th>Millas</th><th>Horas</th><th>$</th></tr>${per.map(p=>`<tr><td><b>${esc(p.d.name)}</b><div class="mut" style="font-size:11.5px">${esc(p.d.truck_plate||'')}</div></td><td>${p.n}</td><td>${p.mi.toFixed(0)}</td><td>${(p.min/60).toFixed(1)}</td><td>${p.usd.toFixed(0)}</td></tr>`).join('')}</table></div>`:''}
  <p class="mut">Las millas salen del GPS del chofer mientras está en viaje. El tiempo va desde que sale hasta que termina.</p>`;
}

// ---------- Clics (un solo manejador) ----------
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,id=el.dataset.id;
  switch(a){
    case'close':closeModal();break;
    case'cfok':{const f=window.__cf;closeModal();f&&f();break}
    case'atab':authTab=el.dataset.k;authView();break;
    case'tab':S.tab=el.dataset.k;render();scrollTo(0,0);break;
    case'me':meModal();break;
    case'logout':gpsStop();await sb.auth.signOut();location.reload();break;
    case'notifon':if('Notification' in window){const inM=!!el.closest('.modal');const r=await Notification.requestPermission();toast(r==='granted'?'Avisos activados':'No se activaron los avisos','bell');render();if(inM)meModal()}break;
    case'newtrip':newTrip();break;
    case'trip':if(id&&trip(id))tripDetail(id);break;
    case'dtrip':driverTrip(id);break;
    case'adv':advance(id,el.dataset.s,el);break;
    case'viewph':modal(`<div class="mh"><b>${esc(el.dataset.l)}</b>${xBtn}</div><img src="${esc(el.dataset.u)}" style="width:100%;border-radius:12px;margin-top:8px">`);break;
    case'deltrip':confirmBox('¿Borrar este viaje y sus fotos?',async()=>{const {error}=await sb.from('trips').delete().eq('id',id);if(error)return toast(error.message,'info');S.trips=S.trips.filter(t=>t.id!==id);render()});break;
    case'newdrv':newDriver();break;
    case'deldrv':confirmBox('¿Quitar este chofer? Sus viajes quedan guardados.',async()=>{const {error}=await sb.from('drivers').delete().eq('id',id);if(error)return toast(error.message,'info');S.drivers=S.drivers.filter(d=>d.id!==id);render()},'Sí, quitar');break;
    case'theme':THEME=THEME==='light'?'dark':'light';applyTheme(THEME);render(true);break;
    case'paste':{const f=el.dataset.f,inp=document.querySelector(`#fTrip [name=${f}]`);try{const t=await navigator.clipboard.readText();if(t){inp.value=t.trim();locHint(f)}else toast('No hay nada copiado','info')}catch(_){inp.focus();toast('Mantén presionado el campo y toca Pegar','info')}break}
    case'filter':S.filter=el.dataset.k;render();break;
    case'wk':S.weekOff=Math.max(0,S.weekOff+(+el.dataset.d));render();break;
  }
});
document.addEventListener('change',async e=>{
  const el=e.target;
  if(el.dataset.photo)return takePhoto(el);
  if(el.dataset.reassign){const {error}=await sb.from('trips').update({driver_id:el.value}).eq('id',el.dataset.reassign);if(error)toast(error.message,'info');else{const t=trip(el.dataset.reassign);if(t)t.driver_id=el.value;toast('Chofer cambiado','check');render()}}
});

boot();
