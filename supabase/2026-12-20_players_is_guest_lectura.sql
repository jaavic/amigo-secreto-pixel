-- APLICADO: la columna is_guest no tenía permiso de lectura y bloqueaba el inicio de sesión
grant select (is_guest) on public.players to authenticated;
