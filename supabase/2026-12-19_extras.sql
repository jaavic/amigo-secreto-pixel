-- Puntos extra (plaza/casa/calendario/buzón) y buzón secreto. Aplicar junto con 2026-12-19_casa.sql.
create table if not exists public.bonus_points(
  id bigserial primary key,
  player_id text not null references public.players(id) on delete cascade,
  day date not null default cl_today(),
  kind text not null,
  ref text,
  pts int not null,
  created_at timestamptz not null default now()
);
alter table public.bonus_points enable row level security;
drop policy if exists bonus_read on public.bonus_points;
create policy bonus_read on public.bonus_points for select to authenticated using (true);
revoke insert,update,delete on public.bonus_points from anon,authenticated;
grant select on public.bonus_points to authenticated;

create or replace function public.award_bonus(p_kind text, p_ref text default null, p_pts int default null) returns int
language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); d date := cl_today(); n int; v_pts int := 0; per_day int; uniq boolean := false; s int := 0; dd date;
  adv_days date[] := array['2026-12-19','2026-12-20','2026-12-21','2026-12-22','2026-12-23','2026-12-24']::date[];
  adv_pts int[] := array[15,20,15,25,20,30];
begin
  if pid is null then raise exception 'No autorizado'; end if;
  if not contest_open() then return 0; end if;
  case p_kind
    when 'santa' then v_pts:=greatest(0,least(20,coalesce(p_pts,0))); per_day:=3;
    when 'calor' then v_pts:=greatest(0,least(20,coalesce(p_pts,0))); per_day:=3;
    when 'visita' then v_pts:=5; per_day:=1;
    when 'racha' then per_day:=1;
    when 'adviento' then per_day:=1;
    when 'decorar' then v_pts:=3; per_day:=5; uniq:=true;
    when 'adorno' then v_pts:=4; per_day:=3; uniq:=true;
    when 'bola' then v_pts:=1; per_day:=8;
    when 'abrazo' then v_pts:=3; per_day:=2;
    when 'juntos' then v_pts:=5; per_day:=1;
    when 'buzon' then v_pts:=5; per_day:=1;
    else return 0;
  end case;
  if uniq and exists(select 1 from bonus_points where player_id=pid and kind=p_kind and ref=p_ref) then return 0; end if;
  select count(*) into n from bonus_points where player_id=pid and kind=p_kind and day=d and bonus_points.pts>0;
  if n>=per_day then
    if p_kind in ('santa','calor') then insert into bonus_points(player_id,day,kind,ref,pts) values(pid,d,p_kind,p_ref,0); end if; -- se guarda el récord igual
    return 0;
  end if;
  if p_kind='adviento' then
    if p_ref is null or p_ref::date<>d or not (d = any(adv_days)) then return 0; end if;
    v_pts := adv_pts[array_position(adv_days,d)];
  elsif p_kind='racha' then
    dd:=d; while exists(select 1 from bonus_points where player_id=pid and kind='visita' and day=dd) loop s:=s+1; dd:=dd-1; end loop;
    v_pts := least(10, 2*(s-1)); if v_pts<=0 then return 0; end if;
  elsif p_kind='buzon' then
    -- solo cuenta si de verdad escribió hoy
    if not exists(select 1 from secret_notes where from_player=pid and (created_at at time zone 'America/Santiago')::date=d) then return 0; end if;
  end if;
  insert into bonus_points(player_id,day,kind,ref,pts) values(pid,d,p_kind,p_ref,v_pts);
  return v_pts;
end $$;

create table if not exists public.secret_notes(
  id bigserial primary key,
  from_player text not null references public.players(id) on delete cascade,
  to_player text not null references public.players(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 140),
  created_at timestamptz not null default now()
);
alter table public.secret_notes enable row level security;
revoke all on public.secret_notes from anon,authenticated;

create or replace function public.send_note(p_text text) returns int
language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); rcv text;
begin
  if pid is null then raise exception 'No autorizado'; end if;
  select receiver into rcv from assignments where giver=pid;
  if rcv is null then raise exception 'Todavía no se hace el sorteo'; end if;
  insert into secret_notes(from_player,to_player,text) values(pid,rcv,left(trim(p_text),140));
  return award_bonus('buzon',null,null);
end $$;

-- quien recibe no ve quién escribió
create or replace function public.my_notes() returns table(id bigint, text text, created_at timestamptz, mine boolean)
language sql security definer set search_path = public stable as $$
  select n.id,n.text,n.created_at,(n.from_player=me_id()) from secret_notes n where n.to_player=me_id() or n.from_player=me_id() order by n.created_at
$$;
revoke execute on function public.award_bonus(text,text,int), public.send_note(text), public.my_notes() from public, anon;
grant execute on function public.award_bonus(text,text,int), public.send_note(text), public.my_notes() to authenticated;
