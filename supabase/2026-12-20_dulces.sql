-- Dulce Navidad: tercer juego para todos (+20 máx por partida, 3 al día).
-- Su récord y el nivel máximo quedan en bonus_points.ref como 'score:N:lvl:L'.
create or replace function public.award_bonus(p_kind text, p_ref text default null, p_pts int default null)
returns int language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); d date := cl_today(); n int; v_pts int := 0; per_day int; uniq boolean := false; s int := 0; dd date;
  adv_days date[] := array['2026-12-19','2026-12-20','2026-12-21','2026-12-22','2026-12-23','2026-12-24']::date[];
  adv_pts int[] := array[15,20,15,25,20,30];
begin
  if pid is null then raise exception 'No autorizado'; end if;
  if not contest_open() then return 0; end if;
  case p_kind
    when 'santa' then v_pts:=greatest(0,least(20,coalesce(p_pts,0))); per_day:=3;
    when 'calor' then v_pts:=greatest(0,least(20,coalesce(p_pts,0))); per_day:=3;
    when 'dulces' then v_pts:=greatest(0,least(20,coalesce(p_pts,0))); per_day:=3;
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
    if p_kind in ('santa','calor','dulces') then insert into bonus_points(player_id,day,kind,ref,pts) values(pid,d,p_kind,p_ref,0); end if; -- se guarda el récord/nivel igual
    return 0;
  end if;
  if p_kind='adviento' then
    if p_ref is null or p_ref::date<>d or not (d = any(adv_days)) then return 0; end if;
    v_pts := adv_pts[array_position(adv_days,d)];
  elsif p_kind='racha' then
    dd:=d; while exists(select 1 from bonus_points where player_id=pid and kind='visita' and day=dd) loop s:=s+1; dd:=dd-1; end loop;
    v_pts := least(10, 2*(s-1)); if v_pts<=0 then return 0; end if;
  elsif p_kind='buzon' then
    if not exists(select 1 from secret_notes where from_player=pid and (created_at at time zone 'America/Santiago')::date=d) then return 0; end if;
  end if;
  insert into bonus_points(player_id,day,kind,ref,pts) values(pid,d,p_kind,p_ref,v_pts);
  return v_pts;
end $$;
revoke all on function public.award_bonus(text,text,int) from public, anon;
grant execute on function public.award_bonus(text,text,int) to authenticated;
