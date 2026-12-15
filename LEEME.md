# DispatchGo · Cómo ponerla a funcionar

Esta es la versión real: cada empresa tiene su cuenta, el administrador manda viajes y los choferes los reciben en su propio teléfono. Los avisos llegan al momento, las fotos se guardan en la nube, y las millas y el resumen semanal se calculan solos.

Te toma unos 30 minutos la primera vez. Hazlo mejor desde la laptop.

---

## 1. Supabase (la base de datos), unos 10 minutos

1. Entra a **supabase.com** y crea la cuenta (puedes entrar con GitHub).
2. Toca **New project**:
   - Nombre: `dispatchgo`
   - Database password: pon una y **guárdala**.
   - Region: **East US** (la más cerca de Miami).
   - Espera 1 o 2 minutos a que se cree.
3. En el menú de la izquierda ve a **SQL Editor** y toca **New query**.
4. Abre el archivo `supabase/schema.sql`, copia **todo** su contenido, pégalo en el editor y toca **Run**. Tiene que decir *Success*.
5. Ve a **Authentication → Sign In / Providers → Email** y **apaga "Confirm email"**. Así los choferes entran sin tener que confirmar el correo. Es opcional, pero más fácil.
6. Ve a **Project Settings → API** y copia estos dos datos:
   - **Project URL**
   - **anon public** key
7. Abre el archivo `config.js` y pega cada dato donde dice `PEGA_AQUI...`, dejando las comillas.

## 2. GitHub (donde se guarda el código), unos 5 minutos

1. Entra a **github.com** y crea la cuenta.
2. Toca **New repository**, ponle de nombre `dispatchgo` y toca **Create repository**.
3. Toca **uploading an existing file**.
4. Arrastra **todos los archivos** de esta carpeta: `index.html`, `app.js`, `styles.css`, `config.js` (ya con tus datos), `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` y la carpeta `supabase`.
5. Toca **Commit changes**.

## 3. Vercel (publicar la página), unos 3 minutos

1. Entra a **vercel.com** con tu cuenta de GitHub.
2. Toca **Add New → Project**, busca `dispatchgo` y toca **Import**.
3. En *Framework Preset* deja **Other** y toca **Deploy**.
4. Al terminar te da el link, algo como `dispatchgo.vercel.app`. **Ese es el link de tu app.**
5. Vuelve a Supabase → **Authentication → URL Configuration** y en **Site URL** pega ese link.

Cada vez que cambies un archivo en GitHub, Vercel actualiza la página sola.

## 4. Probarla

1. Abre el link y toca **Crear empresa**. Ahí pones el nombre de tu primo, el de la empresa, su correo y una contraseña.
2. Ve a **Choferes → Agregar chofer**. Te sale un **código**. Con el botón **Mandar por WhatsApp** se lo envías al chofer con las instrucciones.
3. El chofer abre el link, toca **Soy chofer** y pone el código, su correo y una contraseña.
4. Crea un viaje y míralo avanzar en **En vivo**.

**Para instalarla como app en el teléfono:**
- **iPhone (Safari):** botón Compartir → *Agregar a pantalla de inicio*.
- **Android (Chrome):** menú ⋮ → *Instalar app*.

**Avisos:** en la cuenta, toca **Activar avisos en este teléfono**.

## 5. Dominio propio (opcional)

Cuando compres el dominio (por ejemplo `dispatchgo.com`), ve a Vercel → tu proyecto → **Settings → Domains → Add** y sigue los pasos. Después actualiza el **Site URL** en Supabase.

---

## Qué hace ya

- Cuentas por empresa, cada una con sus propios choferes y viajes.
- Choferes que se registran con un código de invitación que se manda por WhatsApp.
- Viajes con tipo de servicio, recogida, drop-off, carro, **notas** y precio.
- Para el chofer: botones a Google Maps y Apple Maps, y pasos para marcar el avance.
- **Fotos opcionales** al recoger y al dejar el carro, guardadas con la hora.
- Línea de seguimiento con la grúa avanzando, según el GPS del chofer.
- Avisos al administrador en cada paso.
- Millas calculadas por GPS y tiempo de cada viaje.
- Resumen semanal para el administrador (por chofer) y para cada chofer.
- Cambiar el chofer de un viaje y borrar viajes.

## Límites de esta versión web (se arreglan con la app, que es el siguiente paso)

- **GPS:** el teléfono solo manda la ubicación mientras la página está abierta en pantalla. Si el chofer se cambia a Google Maps, la grúa se queda quieta en la línea hasta que vuelva a abrir la app. La app nativa sí manda la ubicación en segundo plano.
- **Avisos con la app cerrada:** ahora llegan si la página está abierta o en otra pestaña. Que lleguen con el teléfono bloqueado necesita *web push* o la app nativa.
- **Plan gratis de Supabase:** si nadie usa la app por **una semana**, el proyecto se pausa y se reactiva con un clic. Además tiene 1 GB de fotos, que alcanzan para unas 4,000. Cuando la usen todos los días, el plan Pro cuesta $25 al mes.
