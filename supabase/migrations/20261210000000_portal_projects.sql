create table public.portal_projects (id uuid primary key default gen_random_uuid(),owner_id uuid not null references auth.users(id) on delete cascade,title text not null check(char_length(title) between 1 and 120),description text not null default '' check(char_length(description)<=1000),status text not null default 'planned' check(status in ('planned','in_progress','completed')),created_at timestamptz not null default now());
alter table public.portal_projects enable row level security;
revoke all on public.portal_projects from anon, authenticated;
grant select,insert,update,delete on public.portal_projects to authenticated;
create policy owner_select on public.portal_projects for select to authenticated using ((select auth.uid())=owner_id);
create policy owner_insert on public.portal_projects for insert to authenticated with check ((select auth.uid())=owner_id);
create policy owner_update on public.portal_projects for update to authenticated using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);
create policy owner_delete on public.portal_projects for delete to authenticated using ((select auth.uid())=owner_id);
create index portal_projects_owner_idx on public.portal_projects(owner_id);
