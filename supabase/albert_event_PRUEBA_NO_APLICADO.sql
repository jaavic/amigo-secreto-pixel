-- ============================================================================
--  EVENTO "CARTA DE ALBERT" — SERVIDOR REAL (Supabase)
--  ⚠️  NO APLICADO. Es la versión para cuando se decida pasarlo a la página en línea.
--  Misma lógica que reduce() en js/albert-server.js:
--    · un solo estado compartido (fila única), con la hora del servidor (now())
--    · el orden y la persona se validan aquí: Marion → Javi → Dani
--    · solo la admin puede simular a otro jugador, y solo si el estado está en modo prueba
-- ============================================================================
create table if not exists public.albert_event(
  id int primary key default 1 check (id = 1),
  s jsonb not null default '{"rid":1,"active":false,"test":false}'::jsonb,
  updated_at timestamptz not null default now());
insert into public.albert_event(id) values (1) on conflict do nothing;
alter table public.albert_event enable row level security;   -- sin políticas: solo se toca vía funciones

create or replace function public.albert_get() returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object('state', s, 'server_now', now()) from albert_event where id = 1
$$;

create or replace function public.albert_act(p jsonb) returns boolean
language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); adm boolean; st jsonb; t bigint := (extract(epoch from now())*1000)::bigint;
  actor text; typ text := p->>'type';
  c_gift int := 2200; c_star int := 3400; c_peek int := 900; c_total int := 125000;  -- ms, iguales a js/albert-server.js
  act_at bigint := (extract(epoch from timestamptz '2026-12-25 00:00:00 America/Santiago')*1000)::bigint;
begin
  if pid is null then raise exception 'No autorizado'; end if;
  select coalesce(is_admin,false) into adm from players where id = pid;
  select s into st from albert_event where id = 1 for update;
  actor := case when adm and coalesce((st->>'test')::boolean,false) and p ? 'as' then p->>'as' else pid end;
  if typ = 'activate' then
    if coalesce((st->>'active')::boolean,false) or st ? 'done' and st->>'done' is not null then return false; end if;
    if t < act_at then return false; end if;
    st := st || jsonb_build_object('active',true,'cdStart',t,'cdEnd',t+300000);
  elsif not coalesce((st->>'active')::boolean,false) then return false;
  elsif typ = 'gift' then
    if actor <> 'marion' or t < (st->>'cdEnd')::bigint or st->>'gift' is not null then return false; end if;
    st := st || jsonb_build_object('gift',t);
  elsif typ = 'star' then
    if actor <> 'javiera' or st->>'gift' is null or t < (st->>'gift')::bigint + c_gift or st->>'star' is not null then return false; end if;
    st := st || jsonb_build_object('star',t,'starPt',jsonb_build_object('x',least(200,greatest(0,(p->>'x')::real)),'y',least(164,greatest(0,(p->>'y')::real))));
  elsif typ = 'peek' then
    if actor <> 'dani' or st->>'star' is null or t < (st->>'star')::bigint + c_star or st->>'peek' is not null then return false; end if;
    st := st || jsonb_build_object('peek',t);
  elsif typ = 'pull' then
    if actor <> 'dani' or st->>'peek' is null or t < (st->>'peek')::bigint + c_peek or st->>'pull' is not null then return false; end if;
    st := st || jsonb_build_object('pull',t,'pullPt',jsonb_build_object('x',least(200,greatest(0,(p->>'x')::real)),'y',least(164,greatest(0,(p->>'y')::real))));
  elsif typ = 'complete' then
    if st->>'pull' is null or st->>'done' is not null or t < (st->>'pull')::bigint + c_total then return false; end if;
    st := st || jsonb_build_object('done',t);
  else return false; end if;
  update albert_event set s = st, updated_at = now() where id = 1;
  return true;
end $$;

-- Herramientas de prueba: solo la admin, y solo con el estado marcado como prueba.
create or replace function public.albert_admin(p_op text, p_arg text default null) returns boolean
language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); t bigint := (extract(epoch from now())*1000)::bigint; rid int;
begin
  if not exists(select 1 from players where id = pid and is_admin) then raise exception 'Solo admin'; end if;
  select coalesce((s->>'rid')::int,1) into rid from albert_event where id = 1;
  if p_op in ('reset','clean') then update albert_event set s = jsonb_build_object('rid',rid+1,'active',false,'test',true) where id = 1;
  elsif p_op = 'start' then update albert_event set s = jsonb_build_object('rid',rid+1,'active',true,'test',true,'cdStart',t,'cdEnd',t+coalesce(p_arg::int,300)*1000) where id = 1;
  elsif p_op = 'skipcd' then update albert_event set s = s || jsonb_build_object('cdEnd',t) where id = 1;
  else return false; end if;
  return true;
end $$;

revoke all on function public.albert_get(), public.albert_act(jsonb), public.albert_admin(text,text) from public, anon;
grant execute on function public.albert_get(), public.albert_act(jsonb), public.albert_admin(text,text) to authenticated;
