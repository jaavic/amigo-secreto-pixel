-- Frase personal que dice cada personaje en la pantalla animada
alter table public.players add column if not exists motto text check (char_length(motto) <= 40);
grant select (motto) on public.players to authenticated;

create or replace function public.set_motto(p_motto text) returns void
language plpgsql security definer set search_path = public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No autorizado'; end if;
  update players set motto = nullif(left(trim(coalesce(p_motto,'')),40),'') where id = pid;
end $$;
revoke execute on function public.set_motto(text) from public, anon;
grant execute on function public.set_motto(text) to authenticated;
