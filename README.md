# Portafolio · Valentino Mendoza

Portafolio personal de analista de datos (Power BI, SQL Server, Excel, Power Automate) con panel privado para administrar proyectos.

**Stack:** React 19 + Vite, CSS nativo (rem con base 10px) y Supabase (autenticación, base de datos y almacenamiento de imágenes).

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # y rellena la URL y la clave publicable de Supabase
npm run dev                  # http://localhost:5173
```

## Supabase

En el SQL Editor de Supabase, ejecutar en este orden:

1. `supabase/schema.sql`: tablas, políticas de seguridad (RLS) y bucket de imágenes.
2. `supabase/grants.sql`: permisos de la API (necesario en proyectos nuevos).
3. `supabase/seed.sql`: los proyectos iniciales.
4. Registrarse en `/registro` y ejecutar `supabase/make-admin.sql` con ese correo.

Solo los usuarios de la tabla `admins` pueden crear, editar o borrar proyectos.

## Rutas

| Ruta        | Contenido                         |
| ----------- | --------------------------------- |
| `/`         | Portafolio público                |
| `/login`    | Iniciar sesión                    |
| `/registro` | Crear cuenta                      |
| `/admin`    | Panel de proyectos (solo admin)   |

## Estructura

```
src/
  components/   layout, secciones, proyectos, panel y UI reutilizable
  data/         textos del portafolio (editar aquí el contenido)
  hooks/        useAuth, useProjects, useReveal
  lib/          cliente de Supabase y enrutador mínimo
  pages/        Home, Login, Registro, Admin
  services/     acceso a la tabla de proyectos y al almacenamiento
  styles/       variables, reset, estilos globales y formularios
supabase/       scripts SQL
design/         diseño de referencia
```

## Despliegue (Vercel)

1. Importar el repositorio en Vercel (framework: Vite).
2. Añadir las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. En Supabase → Authentication → URL Configuration, añadir la URL de Vercel como *Site URL* y en *Redirect URLs*.

`vercel.json` redirige todas las rutas a `index.html` para que `/admin` funcione al recargar.
