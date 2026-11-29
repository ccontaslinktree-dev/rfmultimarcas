-- Execute once in a NEW dedicated Supabase project. No real customer data belongs in Git.
create table public.credmais_state (
 owner uuid primary key references auth.users(id),
 payload jsonb not null default '{"customers":[],"loans":[],"movements":[]}'::jsonb,
 revision integer not null default 0 check(revision>=0)
);
alter table public.credmais_state enable row level security;
revoke all on public.credmais_state from anon, authenticated;
grant select,update on public.credmais_state to authenticated;
create policy owner_read on public.credmais_state for select to authenticated using (owner=(select auth.uid()));
create policy owner_update on public.credmais_state for update to authenticated using (owner=(select auth.uid())) with check (owner=(select auth.uid()));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('credmais-docs','credmais-docs',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf']);
create policy credmais_docs_read on storage.objects for select to authenticated using(bucket_id='credmais-docs' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.credmais_state where owner=(select auth.uid())));
create policy credmais_docs_insert on storage.objects for insert to authenticated with check(bucket_id='credmais-docs' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.credmais_state where owner=(select auth.uid())));
-- Create the sole admin via Auth dashboard, disable public signups, then run:
-- insert into public.credmais_state(owner) values ('ADMIN-USER-UUID');
