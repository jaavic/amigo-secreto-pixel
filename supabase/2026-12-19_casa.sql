-- "Casa y patio": objetos que cada jugador pone en el mundo compartido (la estrella de la punta del árbol es de todos)
create table if not exists public.home_items(
  uid text primary key,               -- jugador:objeto (cada objeto se pone una sola vez)
  owner text not null references public.players(id) on delete cascade,
  item text not null check (char_length(item) <= 40),
  x real not null check (x between 0 and 200),
  y real not null check (y between 0 and 170),
  flip boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.home_items enable row level security;
drop policy if exists home_items_read on public.home_items;
create policy home_items_read on public.home_items for select to authenticated using (true);
revoke insert, update, delete on public.home_items from anon, authenticated;
grant select on public.home_items to authenticated;

create or replace function public.place_home_item(p_item text, p_x real, p_y real, p_flip boolean default false) returns void
language plpgsql security definer set search_path = public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No autorizado'; end if;
  insert into home_items(uid,owner,item,x,y,flip,updated_at) values ((case when p_item='punta' then 'todos' else pid end)||':'||p_item,pid,p_item,p_x,p_y,coalesce(p_flip,false),now())
  on conflict (uid) do update set owner=excluded.owner, x=excluded.x, y=excluded.y, flip=excluded.flip, updated_at=now();
end $$;

create or replace function public.remove_home_item(p_item text) returns void
language plpgsql security definer set search_path = public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No autorizado'; end if;
  delete from home_items where uid = (case when p_item='punta' then 'todos' else pid end)||':'||p_item;
end $$;
revoke execute on function public.place_home_item(text,real,real,boolean), public.remove_home_item(text) from public, anon;
grant execute on function public.place_home_item(text,real,real,boolean), public.remove_home_item(text) to authenticated;
