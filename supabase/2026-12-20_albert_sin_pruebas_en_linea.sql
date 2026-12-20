-- APLICADO (migraciones albert_sin_pruebas_en_linea + albert_hora_activacion_correcta)
-- En línea no existen pruebas del evento: se eliminó albert_admin y nadie puede actuar como otro jugador.
-- La lógica vive en albert_core (sin escritura, no ejecutable por usuarios) y albert_act usa me_id() y la hora del servidor.
-- Activación: 25-12-2026 00:00 en Chile = 1798167600000 ms (03:00 UTC), igual que ACT_AT en js/albert-server.js.
drop function if exists public.albert_admin(text,text);
-- (ver definición completa de albert_core / albert_act en la base de datos)
