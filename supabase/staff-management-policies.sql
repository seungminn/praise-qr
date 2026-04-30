create policy "Authenticated users can create store members"
  on public.store_members for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update store members"
  on public.store_members for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can delete store members"
  on public.store_members for delete
  to authenticated
  using (true);
