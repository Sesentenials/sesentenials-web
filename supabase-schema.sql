-- ============================================================
-- Esquema de base de datos para Sesentenials
-- Copia y pega todo este archivo en Supabase → SQL Editor → Run
-- ============================================================

create extension if not exists "pgcrypto";

-- Tabla de perfiles profesionales
create table if not exists professionals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  bio text not null,
  skills text[] not null default '{}',
  location text,
  years_experience int not null,
  availability text not null,
  created_at timestamptz not null default now()
);

-- Tabla de mensajes de contacto (empresa -> profesional)
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references professionals(id) on delete cascade,
  profile_name text,
  from_name text not null,
  from_email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Activar seguridad a nivel de fila (obligatorio en Supabase)
alter table professionals enable row level security;
alter table contacts enable row level security;

-- Cualquiera puede VER los perfiles (directorio público)
create policy "Perfiles publicos visibles para todos"
  on professionals for select
  using (true);

-- Cualquiera puede CREAR su perfil (etapa MVP, sin login todavia)
create policy "Cualquiera puede crear su perfil"
  on professionals for insert
  with check (true);

-- Cualquiera puede ENVIAR un mensaje de contacto
create policy "Cualquiera puede enviar un mensaje de contacto"
  on contacts for insert
  with check (true);

-- Datos de ejemplo para que el sitio no arranque vacío
insert into professionals (name, title, bio, skills, location, years_experience, availability)
values
(
  'Roberto Javier Pérez',
  'Director de Operaciones',
  'Ejecutivo con 38 años de experiencia en operaciones industriales, cadena de suministro y mejora continua en manufactura.',
  array['Lean Manufacturing','Six Sigma','Supply Chain','Gestión de calidad','Manufactura','Logística'],
  'Monterrey, México',
  38,
  'Tiempo completo'
),
(
  'Lucía Fernanda Torres',
  'Abogada Corporativa Senior',
  'Abogada con más de 28 años de experiencia en derecho corporativo, compliance y gobierno corporativo para empresas multinacionales.',
  array['Derecho corporativo','Compliance','Gobierno corporativo','Contratos internacionales','M&A'],
  'Ciudad de México, México',
  28,
  'Consultoría'
);

-- ============================================================
-- IMPORTANTE — seguridad para más adelante:
-- Las políticas de arriba permiten que CUALQUIERA cree perfiles
-- y lea todos los datos, sin necesidad de iniciar sesión. Esto
-- está bien para lanzar y validar rápido, pero antes de crecer
-- en serio conviene agregar autenticación de usuarios (Supabase
-- Auth) y ajustar estas políticas para que cada quien solo
-- pueda editar su propio perfil.
-- ============================================================
