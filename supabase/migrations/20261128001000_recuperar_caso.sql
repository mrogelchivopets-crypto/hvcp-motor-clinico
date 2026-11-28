-- ═══════════════════════════════════════════════════════════════
-- 10 · Recuperar un caso y actualizarlo desde otro dispositivo (v8.0, compilación 2026-11-28b)
-- ═══════════════════════════════════════════════════════════════
-- El motor ya puede abrir un caso por su código MC («Recuperar caso»), mostrar la nota SOAP y, si el médico agrega datos,
-- volver a generar la nota sobre el MISMO caso. Hasta la 09, registrar_caso solo aceptaba la actualización desde el
-- dispositivo que creó el caso (error «codigo_ocupado» en cualquier otro). Desde la 10 también la acepta de un dispositivo
-- con un médico que entró con su usuario y PIN (medico_dispositivo activo). Un dispositivo sin perfil sigue sin poder
-- cambiar casos de otros.
--
-- Cambios:
--   · casos.actualizado_por_medico: último médico que actualizó el caso (auditoría).
--   · registrar_caso: permite la actualización descrita; conserva el médico que CREÓ el caso (antes lo reemplazaba
--     por el del dispositivo que volvía a generar la nota) y la sesión original cuando actualiza otro dispositivo.
-- Sin cambios en caso_por_codigo (ya existe desde la 02, con freno de 30 consultas por dispositivo cada 10 minutos).
-- Compatible con las compilaciones anteriores del motor.

alter table public.casos add column if not exists actualizado_por_medico uuid references public.medicos(id) on delete restrict;

create or replace function public.registrar_caso(p jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  u uuid := public._exigir_sesion();
  v_codigo text := p->>'id';
  e jsonb := public._obj(p->'ent');
  s jsonb := public._obj(p->'sal');
  v_creado timestamptz;
  v_peso numeric;
  v_min int;
  v_ses uuid;
  r public.casos%rowtype;
  n int;
  v_med uuid;
  v_med_activo boolean := false;
begin
  if pg_column_size(p) > 65536 then raise exception 'caso_muy_grande' using errcode = 'P0001'; end if;
  if v_codigo is null or v_codigo !~ '^MC-[A-HJ-NP-Z2-9]{6}$' then raise exception 'codigo_invalido' using errcode = 'P0001'; end if;

  -- Fecha: la del motor (puede venir de la cola sin conexión), acotada a [-14 días, +5 min].
  begin v_creado := (p->>'f')::timestamptz; exception when others then v_creado := now(); end;
  if v_creado is null or v_creado > now() + interval '5 minutes' or v_creado < now() - interval '14 days' then v_creado := now(); end if;

  begin v_peso := nullif(e->>'peso','')::numeric; exception when others then v_peso := null; end;
  if v_peso is not null and (v_peso <= 0 or v_peso >= 200) then v_peso := null; end if;
  begin v_min := (p->>'min')::int; exception when others then v_min := null; end;
  if v_min is not null and (v_min < 0 or v_min > 1440) then v_min := null; end if;
  begin v_ses := (p->>'sesion')::uuid; exception when others then v_ses := null; end;
  if v_ses is not null and not exists (select 1 from public.sesiones where id = v_ses and usuario = u) then v_ses := null; end if;

  -- Médico del dispositivo (solo si entró con su PIN aquí).
  begin v_med := nullif(p->>'medicoId','')::uuid; exception when others then v_med := null; end;
  if v_med is not null and not exists (select 1 from public.medico_dispositivo d where d.usuario = u and d.medico_id = v_med) then v_med := null; end if;
  -- 10: para actualizar un caso de otro dispositivo, la sesión de ese médico debe seguir abierta aquí y el perfil activo.
  if v_med is not null then
    select exists (select 1 from public.medico_dispositivo d join public.medicos m on m.id = d.medico_id
                   where d.usuario = u and d.medico_id = v_med and d.activo and m.activo) into v_med_activo;
  end if;

  select * into r from public.casos where codigo = v_codigo;
  if found then
    if r.usuario <> u and not v_med_activo then raise exception 'codigo_ocupado' using errcode = 'P0001'; end if;
    if r.anulado then raise exception 'caso_anulado' using errcode = 'P0001'; end if;
    -- Otro dispositivo: la fecha de creación y los minutos hasta la SOAP del registro original no cambian.
    if r.usuario <> u then v_creado := r.creado; v_min := r.minutos_soap; end if;
  else
    -- Límite de frecuencia: 60 casos nuevos por dispositivo cada 10 minutos.
    select count(*) into n from public.casos where usuario = u and creado > now() - interval '10 minutes';
    if n >= 60 then raise exception 'demasiados_casos' using errcode = 'P0001'; end if;
  end if;

  insert into public.casos as c (
    codigo, usuario, sesion, creado, actualizado, version_motor,
    especie, edad, sexo, peso, hemo, hemo_efectivo, motivo, motivo2,
    signos, signos_todos, examen, respuestas, antecedentes, vacunacion,
    top, alta, soap_dx, soap_auto, insuficiente, sin_dx, faltan, q_visibles, q_pendientes,
    alertas, minutos_soap, prueba,
    conciencia, critico, rcp, hemo_criterios, medico_id
  ) values (
    v_codigo, u, v_ses, v_creado, now(), left(coalesce(p->>'v','?'),20),
    nullif(e->>'esp',''), left(e->>'edad',10), left(e->>'sexo',10), v_peso, left(e->>'hemo',10), left(nullif(e->>'hemoEf',''),10),
    left(e->>'motivo',40), left(e->>'motivo2',40),
    public._arr(e->'signs'), public._arr(e->'signsAll'), public._obj(e->'ex'), public._obj(e->'ans'),
    public._arr(e->'hxs',30), public._arr(e->'vac',30),
    public._arr(s->'top',8), public._arr(s->'alta',8), public._arr(s->'soap',8),
    coalesce((s->>'soapAuto')::boolean, true), coalesce((s->>'insuf')::boolean, false),
    coalesce((s->>'sinDx')::boolean, false), public._arr(s->'faltan',30),
    coalesce((s->>'qVis')::int, 0), public._arr(s->'qPend'),
    public._arr(p->'alertas',40), v_min, coalesce((p->>'prueba')::boolean, false),
    case when e->>'conc' in ('alerta','dep','estupor','coma','crit','ssv') then e->>'conc' end,
    coalesce((e->>'critico')::boolean, false), coalesce((e->>'rcp')::boolean, false), public._arr(e->'hemoCrit',12), v_med
  )
  on conflict (codigo) do update set
    actualizado = now(),
    sesion = case when c.usuario = u then coalesce(excluded.sesion, c.sesion) else c.sesion end,
    version_motor = excluded.version_motor,
    especie = excluded.especie, edad = excluded.edad, sexo = excluded.sexo, peso = excluded.peso, hemo = excluded.hemo, hemo_efectivo = excluded.hemo_efectivo,
    motivo = excluded.motivo, motivo2 = excluded.motivo2, signos = excluded.signos, signos_todos = excluded.signos_todos,
    examen = excluded.examen, respuestas = excluded.respuestas, antecedentes = excluded.antecedentes, vacunacion = excluded.vacunacion,
    top = excluded.top, alta = excluded.alta, soap_dx = excluded.soap_dx, soap_auto = excluded.soap_auto,
    insuficiente = excluded.insuficiente, sin_dx = excluded.sin_dx, faltan = excluded.faltan,
    q_visibles = excluded.q_visibles, q_pendientes = excluded.q_pendientes,
    alertas = excluded.alertas, minutos_soap = excluded.minutos_soap, prueba = excluded.prueba,
    conciencia = excluded.conciencia, critico = excluded.critico, rcp = excluded.rcp, hemo_criterios = excluded.hemo_criterios,
    medico_id = coalesce(c.medico_id, excluded.medico_id),
    actualizado_por_medico = coalesce(excluded.medico_id, c.actualizado_por_medico)
  where c.usuario = u or v_med_activo
  returning * into r;

  return jsonb_build_object('codigo', r.codigo, 'id', r.id);
end $$;

revoke execute on function public.registrar_caso(jsonb) from public, anon;
grant execute on function public.registrar_caso(jsonb) to authenticated;
