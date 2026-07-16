# Sesentenials — Guía para publicar el sitio con tu dominio .cl

Esta guía asume que **no tienes experiencia técnica**. Sigue los pasos en orden.
Vas a usar dos servicios gratuitos:

- **Supabase**: guarda los datos (perfiles y mensajes de contacto)
- **Vercel**: aloja el sitio web y lo conecta a tu dominio .cl

Tiempo estimado: 30–45 minutos la primera vez.

---

## Paso 1 — Crear la base de datos en Supabase

1. Ve a https://supabase.com y crea una cuenta gratis (puedes usar tu correo de Google).
2. Haz clic en **"New Project"**.
3. Ponle un nombre (ej. `sesentenials`), crea una contraseña para la base de datos (guárdala en un lugar seguro) y elige una región cercana (ej. São Paulo, si no hay una en Chile).
4. Espera 1-2 minutos a que el proyecto se cree.
5. En el menú izquierdo, entra a **SQL Editor**.
6. Abre el archivo `supabase-schema.sql` de esta carpeta, copia **todo** su contenido, pégalo en el editor de Supabase y haz clic en **Run**.
7. Deberías ver un mensaje de éxito. Esto creó las tablas y los 2 perfiles de ejemplo.
8. Ve a **Project Settings → API**. Ahí vas a ver dos datos que necesitas anotar:
   - **Project URL** (algo como `https://xxxxx.supabase.co`)
   - **anon public key** (una clave larga de letras y números)

Guarda esos dos datos, los vas a usar en el Paso 3.

---

## Paso 2 — Subir el código a GitHub

1. Ve a https://github.com y crea una cuenta gratis si no tienes.
2. Crea un repositorio nuevo (botón verde "New").
   - Nombre sugerido: `sesentenials-web`
   - Déjalo en "Public" o "Private", como prefieras.
3. Sube **todos los archivos de esta carpeta** (`sesentenials-web`) a ese repositorio. La forma más fácil sin usar la terminal:
   - En la página del repositorio recién creado, haz clic en **"uploading an existing file"**.
   - Arrastra todos los archivos y carpetas de `sesentenials-web` (incluyendo la carpeta `src`).
   - Haz clic en **Commit changes**.

---

## Paso 3 — Publicar el sitio en Vercel

1. Ve a https://vercel.com y crea una cuenta gratis usando tu cuenta de GitHub (botón "Continue with GitHub").
2. Haz clic en **"Add New" → "Project"**.
3. Busca y selecciona el repositorio `sesentenials-web` que subiste en el Paso 2.
4. Vercel va a detectar automáticamente que es un proyecto Vite/React. No cambies nada ahí.
5. Antes de hacer clic en "Deploy", abre la sección **"Environment Variables"** y agrega estas dos:
   - `VITE_SUPABASE_URL` → pega la Project URL que guardaste en el Paso 1
   - `VITE_SUPABASE_ANON_KEY` → pega la anon public key que guardaste en el Paso 1
6. Haz clic en **Deploy**. Espera 1-2 minutos.
7. Cuando termine, Vercel te da un link tipo `sesentenials-web.vercel.app` — pruébalo, ya debería funcionar el sitio completo.

---

## Paso 4 — Conectar tu dominio .cl

1. Dentro de tu proyecto en Vercel, ve a **Settings → Domains**.
2. Escribe tu dominio (ej. `sesentenials.cl`) y haz clic en **Add**.
3. Vercel te va a mostrar 1 o 2 registros DNS que debes agregar (normalmente un registro tipo **A** y/o **CNAME**).
4. Entra al panel donde compraste tu dominio .cl (NIC Chile o el proveedor que hayas usado) y busca la sección de **DNS** o **Zona DNS**.
5. Agrega ahí los registros exactos que te mostró Vercel.
6. Los cambios de DNS pueden tardar entre 10 minutos y 24 horas en propagarse. Vercel te avisa automáticamente cuando el dominio quede activo y le agrega el candado HTTPS (sitio seguro) sin que tengas que hacer nada más.

---

## Cómo se actualiza el sitio después

Cada vez que quieras cambiar algo del código, edita los archivos en GitHub (o pide ayuda para hacerlo) y súbelos de nuevo — Vercel detecta el cambio y republica el sitio automáticamente en 1-2 minutos. No necesitas repetir el proceso de conexión del dominio.

## Cómo ver los datos (perfiles y mensajes de contacto)

Entra a tu proyecto en **Supabase → Table Editor**. Ahí puedes ver, buscar, editar o eliminar cualquier perfil o mensaje de contacto directamente, sin código — como una tabla de Excel.

## Nota de seguridad importante

Este sitio, tal como está configurado, permite que **cualquier persona con el link** cree un perfil o vea el listado de profesionales, sin necesidad de registrarse con contraseña. Esto es intencional para lanzar rápido y validar el negocio. Antes de crecer en serio (o si empiezan a recibir spam), avísame y agregamos autenticación real (login con correo verificado) — es un cambio acotado, no hay que reconstruir nada.
