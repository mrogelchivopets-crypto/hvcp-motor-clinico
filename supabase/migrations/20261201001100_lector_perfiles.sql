-- ═══════════════════════════════════════════════════════════════
-- 11 · La cuenta lectora (exportación automática) también lee los perfiles de médico (compilación 2026-12-01c)
-- ═══════════════════════════════════════════════════════════════
-- Hasta la 10, solo el administrador podía leer `medicos` y `medico_dispositivo` (políticas de la 08). La exportación
-- automática entra con la cuenta lectora (06), así que no podía incluir en el Excel los perfiles sin casos.
-- Esta migración agrega políticas de lectura con puede_leer() (administrador o lector). El hash del PIN sigue sin
-- concederse (permiso por columnas de la 08). No cambia nada más.

drop policy if exists medicos_leer_lector on public.medicos;
drop policy if exists medico_dispositivo_leer_lector on public.medico_dispositivo;
create policy medicos_leer_lector on public.medicos for select to authenticated using (public.puede_leer());
create policy medico_dispositivo_leer_lector on public.medico_dispositivo for select to authenticated using (public.puede_leer());
