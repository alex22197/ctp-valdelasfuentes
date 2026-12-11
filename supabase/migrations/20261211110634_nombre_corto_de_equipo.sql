-- Nombre corto de un equipo para las tablas y resultados estrechos del móvil (#109): en la
-- clasificación «CTPA Valdelasfuentes» salía cortado. Opcional: sin él, la web usa el nombre.
-- Solo añade una columna; la lectura ya está concedida a nivel de tabla.

alter table public.equipo
  add column nombre_corto text
    constraint equipo_nombre_corto_valido
    check (nombre_corto is null or char_length(btrim(nombre_corto)) between 1 and 20);

comment on column public.equipo.nombre_corto is
  'Nombre para tablas y resultados estrechos; si es null, se usa nombre.';

update public.equipo
   set nombre_corto = 'Valdelasfuentes'
 where es_nuestro and nombre_corto is null;
