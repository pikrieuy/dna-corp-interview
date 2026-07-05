-- DNA Corp Supabase schema
-- See CLAUDE.md for full entity diagram.

-- Shared
create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  wa_number text unique not null,
  name text,
  company text,
  type text check (type in ('freezer','academy')),
  created_at timestamptz default now()
);

-- Freezer
create table if not exists freezer_units (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  capacity text,
  daily_rate integer,
  monthly_rate integer
);

create table if not exists quotes (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id),
  units_json jsonb,
  duration text,
  total integer,
  status text default 'draft',
  created_at timestamptz default now()
);

create table if not exists contracts (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid references quotes(id),
  start_date date,
  end_date date,
  status text default 'active'
);

create table if not exists deliveries (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid references contracts(id),
  scheduled_date date,
  status text default 'pending'
);

-- Academy
create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  duration_days integer,
  price integer,
  description text
);

create table if not exists schedules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id),
  start_date date,
  end_date date,
  max_participants integer
);

create table if not exists registrations (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid references schedules(id),
  customer_id uuid references customers(id),
  participant_name text,
  status text default 'pending'
);

create table if not exists certificates (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid references registrations(id),
  issued_at timestamptz default now()
);