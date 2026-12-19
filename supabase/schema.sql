-- =====================================================================
-- AMIGO SECRETO PIXEL · esquema de Supabase
-- Pega todo esto en Supabase > SQL Editor > New query y presiona RUN.
-- ANTES de correrlo, cambia los 4 correos de la sección "PARTICIPANTES".
-- Se puede volver a correr: borra y recrea todo (¡se pierden los datos!).
-- =====================================================================

drop table if exists public.egg_reports cascade;
drop table if exists public.items cascade;
drop table if exists public.looks cascade;
drop table if exists public.catalog cascade;
drop table if exists public.guesses cascade;
drop table if exists public.assignments cascade;
drop table if exists public.challenge_scores cascade;
drop table if exists public.challenges cascade;
drop table if exists public.retos_done cascade;
drop table if exists public.quiz_answers cascade;
drop table if exists public.runs cascade;
drop table if exists public.wishes cascade;
drop table if exists public.fund cascade;
drop table if exists public.settings cascade;
drop table if exists public.players cascade;

-- ---------- tablas ----------
create table public.players(
  id text primary key,
  name text not null,
  game text not null unique,
  color text not null,
  email text unique,
  is_admin boolean not null default false,
  user_id uuid unique references auth.users(id) on delete set null,
  motto text check (char_length(motto) <= 40)
);

-- ===== PARTICIPANTES (correos reales) =====
insert into public.players(id,name,game,color,email,is_admin) values
 ('javiera','Javiera','mama','#e04848','correo-javiera@ejemplo.com',true),
 ('vicente','Vicente','vicente','#40b050','correo-vicente@ejemplo.com',false),
 ('dani','Dani','piloto','#3870e0','correo-dani@ejemplo.com',false),
 ('marion','Marion','ninfas','#f878b8','correo-marion@ejemplo.com',false);

create table public.settings(
  id int primary key default 1 check (id=1),
  goal int not null default 40000 check (goal>=0),
  split int not null default 60 check (split between 50 and 100),
  end_at timestamptz not null default '2026-12-24 20:00:00-03',
  refs jsonb not null default '{"ninfas":500,"piloto":320,"mama":330,"vicente":420}',
  prize1 text not null default '',
  prize2 text not null default '',
  drawn_at timestamptz,
  season uuid not null default gen_random_uuid()  -- cambia cada vez que se corre este archivo: la página borra lo guardado en los celulares y parte de cero
);
insert into public.settings default values;

create table public.runs(
  id bigint generated always as identity primary key,
  player_id text not null references public.players(id),
  game text not null,
  score int not null,
  pts int not null,
  data jsonb,
  day date not null,
  created_at timestamptz not null default now()
);
create index on public.runs(player_id,day);

create table public.retos_done(
  player_id text references public.players(id),
  day date,
  reto_id text,
  primary key(player_id,day,reto_id)
);

create table public.quiz_answers(
  player_id text references public.players(id),
  day date,
  choice int not null,
  ok boolean not null,
  primary key(player_id,day)
);

create table public.challenges(
  id bigint generated always as identity primary key,
  challenger text not null references public.players(id),
  owner text not null references public.players(id),
  game text not null,
  status text not null default 'challenger_playing'
    check (status in ('challenger_playing','waiting_owner','owner_playing','done')),
  winner text,                      -- id del ganador o 'empate'
  turn_started_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  done_at timestamptz,
  seen_challenger boolean not null default false,
  seen_owner boolean not null default false
);

create table public.challenge_scores(
  challenge_id bigint references public.challenges(id) on delete cascade,
  player_id text references public.players(id),
  score int not null,
  data jsonb,
  created_at timestamptz not null default now(),
  primary key(challenge_id,player_id)
);

create table public.wishes(
  id bigint generated always as identity primary key,
  player_id text not null references public.players(id),
  text text not null check (char_length(text) between 1 and 120),
  note text check (note is null or char_length(note)<=160),
  link text check (link is null or link ~ '^https://'),
  created_at timestamptz not null default now()
);

create table public.fund(
  player_id text primary key references public.players(id),
  amount int not null default 0 check (amount>=0)
);

-- ---------- funciones de apoyo ----------
create or replace function public.me_id() returns text
language sql stable security definer set search_path=public as $$
  select id from players where user_id = auth.uid()
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path=public as $$
  select coalesce((select is_admin from players where user_id = auth.uid()),false)
$$;

create or replace function public.cl_today() returns date
language sql stable as $$ select (now() at time zone 'America/Santiago')::date $$;

create or replace function public.contest_open() returns boolean
language sql stable security definer set search_path=public as $$
  select now() < end_at from settings where id=1
$$;

-- Asocia la cuenta que inició sesión con su participante (por correo)
create or replace function public.claim_player() returns text
language plpgsql security definer set search_path=public as $$
declare pid text; em text := lower(coalesce(auth.jwt()->>'email',''));
begin
  if auth.uid() is null then raise exception 'No has iniciado sesión'; end if;
  select id into pid from players where user_id = auth.uid();
  if pid is not null then return pid; end if;
  update players set user_id = auth.uid()
   where lower(email) = em and user_id is null
   returning id into pid;
  return pid; -- null = correo no invitado
end $$;

-- Partida en tu propio juego
create or replace function public.submit_run(p_score int, p_data jsonb, p_retos text[])
returns int language plpgsql security definer set search_path=public as $$
declare pid text := me_id(); g text; ref numeric; pts int; d date := cl_today();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if p_score < 0 or p_score > 100000 then raise exception 'Puntaje inválido'; end if;
  select game into g from players where id = pid;
  select coalesce((refs->>g)::numeric, 400) into ref from settings where id=1;
  pts := least(200, round(100.0 * p_score / ref))::int;
  insert into runs(player_id,game,score,pts,data,day) values (pid,g,p_score,pts,p_data,d);
  if p_retos is not null then
    insert into retos_done(player_id,day,reto_id)
      select pid, d, r from unnest(p_retos) r where r like g || '%'
      on conflict do nothing;
  end if;
  return pts;
end $$;

create or replace function public.answer_quiz(p_choice int, p_ok boolean)
returns void language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  insert into quiz_answers(player_id,day,choice,ok) values (pid,cl_today(),p_choice,p_ok)
  on conflict do nothing;
end $$;

-- Si alguien abandonó su turno de desafío hace más de 20 min, queda con 0
create or replace function public.forfeit_stale() returns void
language plpgsql security definer set search_path=public as $$
declare c record;
begin
  for c in select * from challenges
    where status in ('challenger_playing','owner_playing')
      and turn_started_at < now() - interval '20 minutes'
  loop
    perform close_turn(c.id, case when c.status='challenger_playing' then c.challenger else c.owner end, 0, '{"abandono":true}'::jsonb);
  end loop;
end $$;

create or replace function public.create_challenge(p_owner text)
returns bigint language plpgsql security definer set search_path=public as $$
declare pid text := me_id(); g text; nid bigint; n int;
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if p_owner = pid then raise exception 'No puedes desafiarte a ti mismo'; end if;
  select game into g from players where id = p_owner;
  if g is null then raise exception 'Participante no existe'; end if;
  -- máximo 3 desafíos sin responder a una misma persona
  select count(*) into n from challenges where challenger=pid and owner=p_owner and status<>'done';
  if n >= 3 then raise exception 'Ya tienes 3 desafíos esperando respuesta de esa persona'; end if;
  insert into challenges(challenger,owner,game) values (pid,p_owner,g) returning id into nid;
  return nid;
end $$;

create or replace function public.start_owner_turn(p_id bigint)
returns void language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  update challenges set status='owner_playing', turn_started_at=now()
   where id=p_id and owner=pid and status='waiting_owner';
  if not found then raise exception 'Este desafío no está esperando tu turno'; end if;
end $$;

-- Cierra un turno (uso interno)
create or replace function public.close_turn(p_id bigint, p_player text, p_score int, p_data jsonb)
returns jsonb language plpgsql security definer set search_path=public as $$
declare c challenges; a int; b int; w text;
begin
  select * into c from challenges where id=p_id for update;
  if c.status='challenger_playing' and c.challenger=p_player then
    insert into challenge_scores(challenge_id,player_id,score,data) values (p_id,p_player,p_score,p_data);
    update challenges set status='waiting_owner' where id=p_id;
    return jsonb_build_object('status','waiting_owner');
  elsif c.status='owner_playing' and c.owner=p_player then
    insert into challenge_scores(challenge_id,player_id,score,data) values (p_id,p_player,p_score,p_data);
    select score into a from challenge_scores where challenge_id=p_id and player_id=c.challenger;
    b := p_score;
    w := case when a>b then c.challenger when b>a then c.owner else 'empate' end;
    update challenges set status='done', winner=w, done_at=now(), seen_owner=false, seen_challenger=false where id=p_id;
    return jsonb_build_object('status','done','winner',w);
  else
    raise exception 'No te corresponde jugar este desafío ahora';
  end if;
end $$;
revoke execute on function public.close_turn(bigint,text,int,jsonb) from public, anon, authenticated;

create or replace function public.submit_challenge_score(p_id bigint, p_score int, p_data jsonb)
returns jsonb language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if p_score < 0 or p_score > 100000 then raise exception 'Puntaje inválido'; end if;
  return close_turn(p_id, pid, p_score, p_data);
end $$;

create or replace function public.mark_seen(p_id bigint)
returns void language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  update challenges set seen_challenger = seen_challenger or challenger=pid,
                        seen_owner = seen_owner or owner=pid
   where id=p_id and status='done';
end $$;

create or replace function public.set_fund(p_amount int)
returns void language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  insert into fund(player_id,amount) values (pid,greatest(0,p_amount))
  on conflict (player_id) do update set amount=excluded.amount;
end $$;


-- =====================================================================
-- SORTEO DEL AMIGO SECRETO, ADIVINANZA, REGALOS Y ROPERO
-- =====================================================================
create table public.assignments(
  giver text primary key references public.players(id),
  receiver text not null references public.players(id),
  created_at timestamptz not null default now(),
  check (giver <> receiver)
);

create table public.guesses(
  player_id text primary key references public.players(id),
  guess text not null references public.players(id),
  updated_at timestamptz not null default now()
);

create table public.items(
  id bigint generated always as identity primary key,
  owner text not null references public.players(id),
  earned_by text not null references public.players(id),   -- oculto: nunca se muestra
  item text not null,
  source text not null default 'premio' check (source in ('premio','amigo')),
  opened boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.catalog(item text primary key, slot text not null);
insert into public.catalog values
 ('gorro_santa','head'),('cuernos_reno','head'),('gorro_duende','head'),('gorro_lana','head'),('corona_acebo','head'),('orejeras','head'),('estrella','head'),('gorro_jengibre','head'),
 ('nariz_reno','face'),('lentes_estrella','face'),('barba_santa','face'),('gafas_nieve','face'),('mejillas','face'),
 ('bufanda_roja','neck'),('bufanda_verde','neck'),('bufanda_rayas','neck'),('collar_luces','neck'),
 ('sueter_rojo','body'),('sueter_arbol','body'),('chaqueta_duende','body'),('traje_santa','body'),('chaleco_jengibre','body'),('sueter_reno','body'),
 ('baston','hand'),('taza','hand'),('campana','hand'),('regalito','hand'),('farol','hand');

create table public.looks(
  player_id text primary key references public.players(id),
  look jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- Sorteo: solo la admin, una sola vez. Nadie (ni ella) ve el resultado completo.
create or replace function public.run_draw() returns void
language plpgsql security definer set search_path=public as $$
declare ids text[]; perm text[]; ok boolean; k int;
begin
  if not is_admin() then raise exception 'Solo la administradora puede lanzar el sorteo'; end if;
  if exists(select 1 from assignments) then raise exception 'El sorteo ya se hizo'; end if;
  select array_agg(id order by id) into ids from players;
  loop
    select array_agg(x order by random()) into perm from unnest(ids) x;
    ok := true;
    for k in 1..array_length(ids,1) loop
      if perm[k] = ids[k] then ok := false; end if;
    end loop;
    exit when ok;
  end loop;
  insert into assignments(giver,receiver) select ids[n], perm[n] from generate_subscripts(ids,1) as g(n);
  update settings set drawn_at = now() where id=1;
end $$;

-- ¿Quién crees que es tu amigo secreto?
create or replace function public.save_guess(p_guess text) returns void
language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if p_guess = pid then raise exception 'No puedes ser tu propio amigo secreto'; end if;
  insert into guesses(player_id,guess) values (pid,p_guess)
  on conflict (player_id) do update set guess=excluded.guess, updated_at=now();
end $$;

-- Regalos que te vas ganando al jugar
create or replace function public.claim_gifts() returns int
language plpgsql security definer set search_path=public as $$
declare pid text := me_id(); prog numeric; wins int; plays int; entitled int; have int; it text; n int := 0;
begin
  if pid is null then return 0; end if;
  select coalesce(sum(m),0) into prog from (select max(pts) m from runs where player_id=pid group by day) x;
  prog := prog + 40*(select count(*) from retos_done where player_id=pid);
  select count(*) into wins from challenges where status='done' and winner=pid;
  select count(*) into plays from runs where player_id=pid;
  entitled := 1 + floor(prog/120)::int + wins + least(3, plays/5);
  select count(*) into have from items where earned_by=pid;
  while have < entitled and n < 10 loop
    it := null;
    select c.item into it from catalog c
      where c.item not in (select i.item from items i where i.owner=pid or i.earned_by=pid) order by random() limit 1;
    if it is null then select c.item into it from catalog c order by random() limit 1; end if;
    insert into items(owner,earned_by,item) values (pid,pid,it);
    have := have + 1; n := n + 1;
  end loop;
  return n;
end $$;

create or replace function public.open_gift(p_id bigint) returns text
language plpgsql security definer set search_path=public as $$
declare it text;
begin
  update items set opened=true where id=p_id and owner=me_id() returning item into it;
  return it;
end $$;

-- Mandarle un regalo a tu amigo secreto (le llega sin saber de quién)
create or replace function public.send_gift(p_id bigint) returns void
language plpgsql security definer set search_path=public as $$
declare pid text := me_id(); rcv text; it text; worn boolean;
begin
  select receiver into rcv from assignments where giver=pid;
  if rcv is null then raise exception 'Primero tiene que hacerse el sorteo'; end if;
  select item into it from items where id=p_id and owner=pid and opened;
  if it is null then raise exception 'Ese regalo no es tuyo'; end if;
  select coalesce(exists(select 1 from jsonb_each_text(look) e where e.value = it),false) into worn from looks where player_id=pid;
  if coalesce(worn,false) and (select count(*) from items where owner=pid and item=it and opened)=1 then
    raise exception 'Te lo tienes puesto: sácatelo primero en el ropero';
  end if;
  update items set owner=rcv, source='amigo', opened=false, created_at=now() where id=p_id;
end $$;

-- Guardar cómo se viste tu personaje (solo con ropa que tienes)
create or replace function public.save_look(p_look jsonb) returns void
language plpgsql security definer set search_path=public as $$
declare pid text := me_id(); s text; v text;
begin
  if pid is null then raise exception 'No eres participante'; end if;
  foreach s in array array['head','face','neck','body','hand'] loop
    v := p_look->>s;
    if v is not null and (not exists(select 1 from items where owner=pid and item=v and opened)
        or not exists(select 1 from catalog c where c.item=v and c.slot=s)) then
      raise exception 'No tienes esa prenda';
    end if;
  end loop;
  insert into looks(player_id,look) values (pid,
    jsonb_strip_nulls(jsonb_build_object(
      'skin',least(3,greatest(0,coalesce((p_look->>'skin')::int,0))),
      'hair',least(5,greatest(0,coalesce((p_look->>'hair')::int,0))),
      'shirt',least(5,greatest(0,coalesce((p_look->>'shirt')::int,0))),
      'style',case when p_look->>'style' in ('corto','largo','mono','rulos','cola') then p_look->>'style' else 'corto' end,
      'head',p_look->>'head','face',p_look->>'face','neck',p_look->>'neck','body',p_look->>'body','hand',p_look->>'hand')))
  on conflict (player_id) do update set look=excluded.look, updated_at=now();
end $$;

alter table public.assignments enable row level security;
alter table public.guesses enable row level security;
alter table public.items enable row level security;
alter table public.looks enable row level security;
alter table public.catalog enable row level security;
create policy "ver catalogo" on public.catalog for select to authenticated using (true);
-- Cada uno ve SOLO a quién le regala. Al cierre del concurso se revela todo.
create policy "ver mi asignacion" on public.assignments for select to authenticated
  using (giver = me_id() or not contest_open());
create policy "ver mi adivinanza" on public.guesses for select to authenticated
  using (player_id = me_id() or not contest_open());
create policy "ver mis regalos" on public.items for select to authenticated using (owner = me_id());
revoke select on public.items from anon, authenticated;
grant select (id,owner,item,source,opened,created_at) on public.items to authenticated;
create policy "ver looks" on public.looks for select to authenticated using (me_id() is not null);


-- =====================================================================
-- DESAFÍO PRINCIPAL: ENCONTRAR EL EASTER EGG
-- =====================================================================
create table public.egg_reports(
  player_id text primary key references public.players(id),
  answer text not null check (char_length(answer) between 3 and 500),
  status text not null default 'pendiente' check (status in ('pendiente','aprobado','rechazado')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.egg_reports enable row level security;
-- El texto solo lo ve quien lo escribió y la administradora (para no spoilear a nadie)
create policy "ver mi reporte" on public.egg_reports for select to authenticated using (player_id = me_id() or is_admin());

create or replace function public.submit_egg(p_answer text) returns void
language plpgsql security definer set search_path=public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No eres participante'; end if;
  if not contest_open() then raise exception 'El concurso ya cerró'; end if;
  if exists(select 1 from egg_reports where player_id=pid and status='aprobado') then raise exception 'Ya te lo aprobaron'; end if;
  insert into egg_reports(player_id,answer) values (pid,left(trim(p_answer),500))
  on conflict (player_id) do update set answer=excluded.answer, status='pendiente', created_at=now(), reviewed_at=null;
end $$;

create or replace function public.review_egg(p_player text, p_status text) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not is_admin() then raise exception 'Solo la administradora puede revisar'; end if;
  update egg_reports set status=p_status, reviewed_at=now() where player_id=p_player;
end $$;

-- Ranking público: quién y cuándo, sin mostrar lo que escribieron
create or replace function public.egg_ranking() returns table(player_id text, status text, created_at timestamptz)
language sql stable security definer set search_path=public as $$
  select e.player_id, e.status, e.created_at from egg_reports e where me_id() is not null order by e.created_at
$$;

-- ---------- seguridad (RLS) ----------
alter table public.players enable row level security;
alter table public.settings enable row level security;
alter table public.runs enable row level security;
alter table public.retos_done enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.challenges enable row level security;
alter table public.challenge_scores enable row level security;
alter table public.wishes enable row level security;
alter table public.fund enable row level security;

-- Solo participantes con cuenta asociada pueden leer
create policy "leer jugadores" on public.players for select to authenticated using (me_id() is not null);
revoke select on public.players from anon, authenticated;
grant select (id,name,game,color,is_admin,motto) on public.players to authenticated;

create policy "leer ajustes" on public.settings for select to authenticated using (me_id() is not null);
create policy "editar ajustes (solo admin)" on public.settings for update to authenticated using (is_admin()) with check (is_admin());
revoke update on public.settings from authenticated;
grant update (goal,split,end_at,refs,prize1,prize2) on public.settings to authenticated;

create policy "leer partidas" on public.runs for select to authenticated using (me_id() is not null);
create policy "leer retos" on public.retos_done for select to authenticated using (me_id() is not null);
create policy "leer quiz" on public.quiz_answers for select to authenticated using (me_id() is not null);
create policy "leer desafios" on public.challenges for select to authenticated using (me_id() is not null);
-- El puntaje de un desafío solo se ve si es tuyo, o cuando el desafío ya terminó
create policy "leer puntajes desafio" on public.challenge_scores for select to authenticated
  using (player_id = me_id() or exists(select 1 from public.challenges c where c.id=challenge_id and c.status='done'));

create policy "leer deseos" on public.wishes for select to authenticated using (me_id() is not null);
create policy "agregar mis deseos" on public.wishes for insert to authenticated with check (player_id = me_id());
create policy "borrar mis deseos" on public.wishes for delete to authenticated using (player_id = me_id());

create policy "leer fondo" on public.fund for select to authenticated using (me_id() is not null);

-- tiempo real para que los desafíos y partidas aparezcan al tiro
alter publication supabase_realtime add table public.challenges, public.runs;

-- ===== frase personal del personaje =====

create or replace function public.set_motto(p_motto text) returns void
language plpgsql security definer set search_path = public as $$
declare pid text := me_id();
begin
  if pid is null then raise exception 'No autorizado'; end if;
  update players set motto = nullif(left(trim(coalesce(p_motto,'')),40),'') where id = pid;
end $$;
revoke execute on function public.set_motto(text) from public, anon;
grant execute on function public.set_motto(text) to authenticated;
