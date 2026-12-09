-- Project membership and storage. Run in a test environment first.
create table public.portal_members (
 project_id uuid not null references public.portal_projects(id) on delete cascade,
 email text not null check (email=lower(trim(email)) and char_length(email) between 3 and 254),
 created_at timestamptz not null default now(),
 primary key(project_id,email)
);
create table public.portal_updates (
 id uuid primary key default gen_random_uuid(),
 project_id uuid not null references public.portal_projects(id) on delete cascade,
 body text not null check(char_length(body) between 1 and 2000),
 created_at timestamptz not null default now()
);
alter table public.portal_members enable row level security;
alter table public.portal_updates enable row level security;
revoke all on public.portal_members,public.portal_updates from anon,authenticated;
grant select,insert,delete on public.portal_members,public.portal_updates to authenticated;

-- Security-definer functions avoid recursive RLS on the membership lookup.
-- They return only a boolean for the current verified user, with a fixed search path.
create function public.portal_owns_project(project uuid) returns boolean
language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.portal_projects p where p.id=project and p.owner_id=(select auth.uid()));
$$;
create function public.portal_can_view_project(project uuid) returns boolean
language sql stable security definer set search_path = '' as $$
 select public.portal_owns_project(project) or exists (
   select 1 from public.portal_members m join auth.users u on lower(u.email)=m.email
   where m.project_id=project and u.id=(select auth.uid()) and u.email_confirmed_at is not null
 );
$$;
revoke all on function public.portal_owns_project(uuid),public.portal_can_view_project(uuid) from public,anon;
grant execute on function public.portal_owns_project(uuid),public.portal_can_view_project(uuid) to authenticated;
create policy invited_project_select on public.portal_projects for select to authenticated using (public.portal_can_view_project(id));
create policy owner_read_members on public.portal_members for select to authenticated using (public.portal_owns_project(project_id));
create policy owner_invite_member on public.portal_members for insert to authenticated with check (public.portal_owns_project(project_id));
create policy owner_remove_member on public.portal_members for delete to authenticated using (public.portal_owns_project(project_id));
create policy project_read_updates on public.portal_updates for select to authenticated using (public.portal_can_view_project(project_id));
create policy owner_write_updates on public.portal_updates for insert to authenticated with check (public.portal_owns_project(project_id));
create policy owner_delete_updates on public.portal_updates for delete to authenticated using (public.portal_owns_project(project_id));

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('portal-private','portal-private',false,10485760,array['application/pdf','image/png','image/jpeg','text/plain','text/csv','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict(id) do nothing;
-- Compare the first path segment to an existing UUID rather than casting arbitrary input.
create policy portal_storage_read on storage.objects for select to authenticated using (
 bucket_id='portal-private' and exists(select 1 from public.portal_projects p where p.id::text=(storage.foldername(name))[1] and public.portal_can_view_project(p.id))
);
create policy portal_storage_insert on storage.objects for insert to authenticated with check (
 bucket_id='portal-private' and exists(select 1 from public.portal_projects p where p.id::text=(storage.foldername(name))[1] and public.portal_owns_project(p.id))
);
create policy portal_storage_delete on storage.objects for delete to authenticated using (
 bucket_id='portal-private' and exists(select 1 from public.portal_projects p where p.id::text=(storage.foldername(name))[1] and public.portal_owns_project(p.id))
);
