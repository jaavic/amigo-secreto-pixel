-- ============================================================================
--  2026-12-20 · Run Pipa Run, invitados y evento "Carta de Albert"
--  (La clave de invitado NO está aquí: se guarda cifrada en guest_secret con un
--   comando aparte, para que no quede en el repositorio público.)
-- ============================================================================

-- ---------- Run Pipa Run: puntos como los otros juegos para todos ----------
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
    when 'pipa' then v_pts:=greatest(0,least(20,coalesce(p_pts,0))); per_day:=3;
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
    if p_kind in ('santa','calor','dulces','pipa') then insert into bonus_points(player_id,day,kind,ref,pts) values(pid,d,p_kind,p_ref,0); end if;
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

-- ---------- Invitados ----------
alter table public.players add column if not exists is_guest boolean not null default false;
create table if not exists public.guest_secret(id int primary key default 1 check (id=1), pass_hash text not null);
alter table public.guest_secret enable row level security;               -- sin políticas: nadie la lee desde la página
create table if not exists public.guest_attempts(at timestamptz not null default now(), ok boolean not null);
alter table public.guest_attempts enable row level security;

-- Entrada de invitado: la clave se valida AQUÍ (servidor), nunca en la página.
-- Crea una cuenta propia para el invitado (o reutiliza la de ese dispositivo) y devuelve sus credenciales.
create or replace function public.guest_signup(p_pass text, p_reuse text default null) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare h text; fails int; uid uuid; pid text; em text; pw text;
begin
  select count(*) into fails from guest_attempts where not ok and at > now() - interval '10 minutes';
  if fails >= 20 then raise exception 'Demasiados intentos. Espera unos minutos.'; end if;
  select pass_hash into h from guest_secret where id=1;
  if h is null or crypt(coalesce(p_pass,''), h) <> h then insert into guest_attempts(ok) values(false); raise exception 'Esa no es la clave de invitado'; end if;
  insert into guest_attempts(ok) values(true);
  if p_reuse is not null and exists(select 1 from players where is_guest and lower(email)=lower(p_reuse)) then return jsonb_build_object('reuse',true); end if;
  if (select count(*) from players where is_guest) >= 30 then raise exception 'Ya hay demasiados invitados'; end if;
  pid := 'inv_' || substr(md5(random()::text||clock_timestamp()::text),1,6);
  em := pid || '@invitados.amigo-secreto';
  pw := encode(gen_random_bytes(18),'hex');
  uid := gen_random_uuid();
  insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change,email_change_token_new,is_sso_user,is_anonymous)
    values('00000000-0000-0000-0000-000000000000',uid,'authenticated','authenticated',em,crypt(pw,gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{"guest":true}',now(),now(),'','','','',false,false);
  insert into auth.identities(id,user_id,provider_id,provider,identity_data,last_sign_in_at,created_at,updated_at)
    values(gen_random_uuid(),uid,uid::text,'email',jsonb_build_object('sub',uid::text,'email',em,'email_verified',true),now(),now(),now());
  insert into players(id,name,game,color,email,is_admin,user_id,is_guest) values(pid,'','','#c08040',em,false,uid,true);
  return jsonb_build_object('email',em,'password',pw);
end $$;

create or replace function public.set_guest_name(p_name text) returns text
language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); n text := btrim(regexp_replace(coalesce(p_name,''),'\s+',' ','g'));
begin
  if pid is null or not exists(select 1 from players where id=pid and is_guest) then raise exception 'Solo los invitados pueden cambiar su nombre aquí'; end if;
  n := left(n,18);
  if length(n) < 2 then raise exception 'Escribe un nombre de al menos 2 letras'; end if;
  if exists(select 1 from players where id<>pid and lower(name)=lower(n)) then raise exception 'Ese nombre ya lo tiene otra persona'; end if;
  update players set name=n where id=pid;
  return n;
end $$;

-- Los invitados no entran al sorteo, no tienen juego propio y no adivinan el amigo secreto
create or replace function public.run_draw() returns void language plpgsql security definer set search_path = public as $$
declare ids text[]; perm text[]; ok boolean; k int;
begin
  if not is_admin() then raise exception 'Solo la administradora puede lanzar el sorteo'; end if;
  if exists(select 1 from assignments) then raise exception 'El sorteo ya se hizo'; end if;
  select array_agg(id order by id) into ids from players where not is_guest;
  loop
    select array_agg(x order by random()) into perm from unnest(ids) x;
    ok := true;
    for k in 1..array_length(ids,1) loop if perm[k] = ids[k] then ok := false; end if; end loop;
    exit when ok;
  end loop;
  insert into assignments(giver,receiver) select ids[n], perm[n] from generate_subscripts(ids,1) as g(n);
  update settings set drawn_at = now() where id=1;
end $$;

create or replace function public.create_challenge(p_owner text) returns bigint language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); g text; nid bigint; n int;
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if p_owner = pid then raise exception 'No puedes desafiarte a ti mismo'; end if;
  select game into g from players where id = p_owner;
  if g is null or g = '' then raise exception 'Esa persona no tiene un juego para desafiar'; end if;
  select count(*) into n from challenges where challenger=pid and owner=p_owner and status<>'done';
  if n >= 3 then raise exception 'Ya tienes 3 desafíos esperando respuesta de esa persona'; end if;
  insert into challenges(challenger,owner,game) values (pid,p_owner,g) returning id into nid;
  return nid;
end $$;

create or replace function public.submit_run(p_score integer, p_data jsonb, p_retos text[]) returns integer language plpgsql security definer set search_path = public as $$
declare pid text := me_id(); g text; ref numeric; pts int; d date := cl_today();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if p_score < 0 or p_score > 100000 then raise exception 'Puntaje inválido'; end if;
  select game into g from players where id = pid;
  if g is null or g = '' then raise exception 'Los invitados no tienen juego propio'; end if;
  select coalesce((refs->>g)::numeric, 400) into ref from settings where id=1;
  pts := least(200, round(100.0 * p_score / ref))::int;
  insert into runs(player_id,game,score,pts,data,day) values (pid,g,p_score,pts,p_data,d);
  if p_retos is not null then
    insert into retos_done(player_id,day,reto_id) select pid, d, r from unnest(p_retos) r where r like g || '%' on conflict do nothing;
  end if;
  return pts;
end $$;

create or replace function public.save_guess(p_guess text) returns void language plpgsql security definer set search_path = public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if exists(select 1 from players where id=pid and is_guest) then raise exception 'Los invitados no participan del amigo secreto'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if p_guess = pid then raise exception 'No puedes ser tu propio amigo secreto'; end if;
  if not exists(select 1 from players where id=p_guess and not is_guest) then raise exception 'Esa persona no está en el sorteo'; end if;
  insert into guesses(player_id,guess) values (pid,p_guess)
  on conflict (player_id) do update set guess=excluded.guess, updated_at=now();
end $$;

revoke all on function public.guest_signup(text,text) from public;
grant execute on function public.guest_signup(text,text) to anon, authenticated;
revoke all on function public.set_guest_name(text) from public, anon;
grant execute on function public.set_guest_name(text) to authenticated;

-- ---------- Evento "Carta de Albert" ----------
create table if not exists public.albert_event(
  id int primary key default 1 check (id = 1),
  s jsonb not null default '{"rid":1,"active":false,"test":false}'::jsonb,
  updated_at timestamptz not null default now());
insert into public.albert_event(id) values (1) on conflict do nothing;
alter table public.albert_event enable row level security;

create or replace function public.albert_get() returns jsonb language sql security definer set search_path = public as $$
  select jsonb_build_object('state', s, 'server_now', now()) from albert_event where id = 1
$$;

-- Validación central: Marion → Javi → Dani, con la hora del servidor.
-- Solo la admin puede simular a otro, y solo mientras el evento está en modo prueba.
create or replace function public.albert_act(p jsonb) returns boolean language plpgsql security definer set search_path = public as $$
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
    if coalesce((st->>'active')::boolean,false) or st->>'done' is not null then return false; end if;
    if t < act_at then return false; end if;
    st := jsonb_build_object('rid',coalesce((st->>'rid')::int,1)+1,'active',true,'test',false,'cdStart',t,'cdEnd',t+300000);
  elsif not coalesce((st->>'active')::boolean,false) then return false;
  elsif typ = 'gift' then
    if actor <> 'marion' or t < (st->>'cdEnd')::bigint or st->>'gift' is not null then return false; end if;
    st := st || jsonb_build_object('gift',t);
  elsif typ = 'star' then
    if actor <> 'javiera' or st->>'gift' is null or t < (st->>'gift')::bigint + c_gift or st->>'star' is not null then return false; end if;
    st := st || jsonb_build_object('star',t,'starPt',jsonb_build_object('x',least(200,greatest(0,coalesce((p->>'x')::real,103))),'y',least(164,greatest(0,coalesce((p->>'y')::real,11)))));
  elsif typ = 'peek' then
    if actor <> 'dani' or st->>'star' is null or t < (st->>'star')::bigint + c_star or st->>'peek' is not null then return false; end if;
    st := st || jsonb_build_object('peek',t);
  elsif typ = 'pull' then
    if actor <> 'dani' or st->>'peek' is null or t < (st->>'peek')::bigint + c_peek or st->>'pull' is not null then return false; end if;
    st := st || jsonb_build_object('pull',t,'pullPt',jsonb_build_object('x',least(200,greatest(0,coalesce((p->>'x')::real,186))),'y',least(164,greatest(0,coalesce((p->>'y')::real,46)))));
  elsif typ = 'complete' then
    if st->>'pull' is null or st->>'done' is not null or t < (st->>'pull')::bigint + c_total then return false; end if;
    st := st || jsonb_build_object('done',t);
  else return false; end if;
  update albert_event set s = st, updated_at = now() where id = 1;
  return true;
end $$;

-- Herramientas de prueba de la admin (todo queda marcado test:true)
create or replace function public.albert_admin(p_op text, p_arg text default null) returns boolean
language plpgsql security definer set search_path = public as $$
declare t bigint := (extract(epoch from now())*1000)::bigint; rid int;
begin
  if not is_admin() then raise exception 'Solo admin'; end if;
  select coalesce((s->>'rid')::int,1) into rid from albert_event where id = 1 for update;
  if p_op in ('reset','clean') then update albert_event set s = jsonb_build_object('rid',rid+1,'active',false,'test',false) where id = 1;
  elsif p_op = 'start' then update albert_event set s = jsonb_build_object('rid',rid+1,'active',true,'test',true,'cdStart',t,'cdEnd',t+coalesce(p_arg::int,300)*1000) where id = 1;
  elsif p_op = 'skipcd' then update albert_event set s = s || jsonb_build_object('cdEnd',t) where id = 1;
  elsif p_op = 'set' then update albert_event set s = (p_arg::jsonb) || jsonb_build_object('rid',rid+1,'test',true) where id = 1;
  else return false; end if;
  return true;
end $$;

revoke all on function public.albert_get(), public.albert_act(jsonb), public.albert_admin(text,text) from public, anon;
grant execute on function public.albert_get(), public.albert_act(jsonb), public.albert_admin(text,text) to authenticated;
