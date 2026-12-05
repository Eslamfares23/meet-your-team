-- =====================================================
-- MeetYourTeam — Supabase Database Schema
-- Run this in: Supabase → SQL Editor → New Query
-- =====================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ===================== USERS / PROFILES =====================
create table if not exists public.profiles (
  id            uuid references auth.users(id) on delete cascade primary key,
  name          text not null,
  email         text unique not null,
  role          text not null default 'student', -- 'student' | 'admin'
  avatar_url    text,
  bio           text,
  university    text,
  major         text,
  year          text,
  location      text,
  hours_per_week int default 10,
  working_preference text,
  github_url    text,
  linkedin_url  text,
  portfolio_url text,
  interests     text[] default '{}',
  preferred_roles text[] default '{}',
  match_rate    text,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- RLS
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile"             on public.profiles for update using (auth.uid() = id);

-- ===================== SKILLS =====================
create table if not exists public.skills (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid references public.profiles(id) on delete cascade not null,
  name       text not null,
  level      text not null default 'Beginner', -- Beginner | Intermediate | Advanced | Expert
  category   text not null default 'Other',   -- Frontend | Backend | Design | DevOps | AI | Other
  years      numeric default 0,
  verified   boolean default false,
  created_at timestamptz default now()
);

alter table public.skills enable row level security;
create policy "Skills are viewable by everyone" on public.skills for select using (true);
create policy "Users can manage own skills"      on public.skills for all    using (auth.uid() = user_id);

-- ===================== PROJECTS =====================
create table if not exists public.projects (
  id              uuid primary key default uuid_generate_v4(),
  title           text not null,
  summary         text,
  category        text default 'Web Application',
  type            text default 'Hackathon',
  status          text default 'Active Recruitment', -- Active Recruitment | In Progress | Completed | Paused
  urgency         text default 'Medium',              -- Low | Medium | High | Critical
  max_members     int default 4,
  deadline        text,
  tags            text[] default '{}',
  looking_for     text[] default '{}',
  team_lead_id    uuid references public.profiles(id) on delete set null,
  compatibility_score int default 0,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

alter table public.projects enable row level security;
create policy "Projects viewable by everyone"   on public.projects for select using (true);
create policy "Authenticated can create project" on public.projects for insert with check (auth.uid() = team_lead_id);
create policy "Lead can update own project"      on public.projects for update using (auth.uid() = team_lead_id);
create policy "Lead can delete own project"      on public.projects for delete using (auth.uid() = team_lead_id);

-- ===================== PROJECT MILESTONES =====================
create table if not exists public.project_milestones (
  id         uuid primary key default uuid_generate_v4(),
  project_id uuid references public.projects(id) on delete cascade not null,
  name       text not null,
  done       boolean default false,
  sort_order int default 0
);

alter table public.project_milestones enable row level security;
create policy "Milestones viewable by everyone" on public.project_milestones for select using (true);

-- ===================== TEAMS =====================
create table if not exists public.teams (
  id         uuid primary key default uuid_generate_v4(),
  project_id uuid references public.projects(id) on delete cascade not null unique,
  name       text not null,
  status     text default 'Active',
  created_at timestamptz default now()
);

alter table public.teams enable row level security;
create policy "Teams viewable by everyone" on public.teams for select using (true);

-- ===================== TEAM MEMBERS =====================
create table if not exists public.team_members (
  id         uuid primary key default uuid_generate_v4(),
  team_id    uuid references public.teams(id) on delete cascade not null,
  user_id    uuid references public.profiles(id) on delete cascade not null,
  role       text default 'Member',
  joined_at  timestamptz default now(),
  unique(team_id, user_id)
);

alter table public.team_members enable row level security;
create policy "Team members viewable by everyone" on public.team_members for select using (true);
create policy "Users can join/leave teams"         on public.team_members for all    using (auth.uid() = user_id);

-- ===================== INVITATIONS =====================
create table if not exists public.invitations (
  id          uuid primary key default uuid_generate_v4(),
  from_user   uuid references public.profiles(id) on delete cascade not null,
  to_user     uuid references public.profiles(id) on delete cascade not null,
  project_id  uuid references public.projects(id) on delete cascade not null,
  status      text default 'pending',  -- pending | accepted | declined
  message     text,
  created_at  timestamptz default now(),
  unique(from_user, to_user, project_id)
);

alter table public.invitations enable row level security;
create policy "Users see their invitations" on public.invitations for select
  using (auth.uid() = from_user or auth.uid() = to_user);
create policy "Users can send invitations"  on public.invitations for insert with check (auth.uid() = from_user);
create policy "Recipient can respond"       on public.invitations for update using (auth.uid() = to_user);

-- ===================== KANBAN COLUMNS =====================
create table if not exists public.kanban_columns (
  id         uuid primary key default uuid_generate_v4(),
  team_id    uuid references public.teams(id) on delete cascade not null,
  title      text not null,
  color      text default '#6366f1',
  sort_order int default 0
);

alter table public.kanban_columns enable row level security;
create policy "Columns viewable by team" on public.kanban_columns for select using (true);

-- ===================== TASKS =====================
create table if not exists public.tasks (
  id          uuid primary key default uuid_generate_v4(),
  column_id   uuid references public.kanban_columns(id) on delete cascade not null,
  team_id     uuid references public.teams(id) on delete cascade not null,
  title       text not null,
  description text,
  tag         text default 'Feature',
  priority    text default 'Medium', -- Low | Medium | High | Critical
  assignee_id uuid references public.profiles(id) on delete set null,
  comments    int default 0,
  sort_order  int default 0,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

alter table public.tasks enable row level security;
create policy "Tasks viewable by team members" on public.tasks for select using (true);
create policy "Team members can manage tasks"   on public.tasks for all    using (auth.role() = 'authenticated');

-- ===================== NOTIFICATIONS =====================
create table if not exists public.notifications (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references public.profiles(id) on delete cascade not null,
  type        text not null,       -- invite | task | system | mention
  title       text not null,
  message     text,
  read        boolean default false,
  action_url  text,
  created_at  timestamptz default now()
);

alter table public.notifications enable row level security;
create policy "Users see own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "System can insert"           on public.notifications for insert with check (true);
create policy "Users mark read"             on public.notifications for update using (auth.uid() = user_id);

-- ===================== CHAT MESSAGES =====================
create table if not exists public.messages (
  id         uuid primary key default uuid_generate_v4(),
  team_id    uuid references public.teams(id) on delete cascade not null,
  user_id    uuid references public.profiles(id) on delete cascade not null,
  content    text not null,
  created_at timestamptz default now()
);

alter table public.messages enable row level security;
create policy "Team messages visible to members" on public.messages for select using (true);
create policy "Members can send messages"         on public.messages for insert with check (auth.uid() = user_id);

-- ===================== REALTIME =====================
-- Enable realtime for live chat and kanban
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.tasks;
alter publication supabase_realtime add table public.notifications;

-- ===================== AUTO-CREATE PROFILE ON SIGNUP =====================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'avatar_url', null)
  );
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

