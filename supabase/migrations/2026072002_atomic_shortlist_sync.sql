create or replace function public.replace_user_country_shortlist(p_entries jsonb)
returns boolean
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'authentication required';
  end if;

  if p_entries is null
    or jsonb_typeof(p_entries) <> 'array'
    or jsonb_array_length(p_entries) > 5
    or exists (
      select 1
      from jsonb_array_elements(p_entries) as item
      where jsonb_typeof(item) <> 'object'
        or nullif(btrim(item->>'slug'), '') is null
        or char_length(item->>'slug') > 160
        or coalesce(item->>'status', '') not in ('serious', 'backup', 'scholarship-dependent')
    )
    or (
      select count(*) <> count(distinct item->>'slug')
      from jsonb_array_elements(p_entries) as item
    )
  then
    raise exception 'invalid country shortlist';
  end if;

  delete from public.saved_country_shortlists
  where user_id = v_user_id;

  insert into public.saved_country_shortlists (user_id, slug, status, updated_at)
  select v_user_id, btrim(entry.slug), entry.status, now()
  from jsonb_to_recordset(p_entries) as entry(slug text, status text);

  return true;
end;
$$;

revoke all on function public.replace_user_country_shortlist(jsonb) from public;
grant execute on function public.replace_user_country_shortlist(jsonb) to authenticated;

create or replace function public.replace_user_university_shortlist(p_entries jsonb)
returns boolean
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'authentication required';
  end if;

  if p_entries is null
    or jsonb_typeof(p_entries) <> 'array'
    or jsonb_array_length(p_entries) > 6
    or exists (
      select 1
      from jsonb_array_elements(p_entries) as item
      where jsonb_typeof(item) <> 'object'
        or nullif(btrim(item->>'slug'), '') is null
        or char_length(item->>'slug') > 160
        or coalesce(item->>'status', '') not in ('apply', 'research-more', 'funding-dependent')
    )
    or (
      select count(*) <> count(distinct item->>'slug')
      from jsonb_array_elements(p_entries) as item
    )
  then
    raise exception 'invalid university shortlist';
  end if;

  delete from public.saved_university_shortlists
  where user_id = v_user_id;

  insert into public.saved_university_shortlists (user_id, slug, status, updated_at)
  select v_user_id, btrim(entry.slug), entry.status, now()
  from jsonb_to_recordset(p_entries) as entry(slug text, status text);

  return true;
end;
$$;

revoke all on function public.replace_user_university_shortlist(jsonb) from public;
grant execute on function public.replace_user_university_shortlist(jsonb) to authenticated;
