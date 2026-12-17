-- =====================================================================
-- Revisión de textos (17/12/2026): tono más profesional, unidades
-- corregidas (km/h, mm/día) y nueva "línea de impacto" con la cifra clave.
-- Ejecutar UNA vez en Supabase: SQL Editor -> New query -> Run.
-- Sobrescribe estos campos en los 6 proyectos iniciales (identificados por slug).
-- =====================================================================

-- 1. Nuevas columnas para la cifra clave de cada proyecto
alter table public.projects add column if not exists impact_value text not null default '';
alter table public.projects add column if not exists impact_label text not null default '';

-- 2. Textos revisados
update public.projects set
  impact_value = 'Mismo día',
  impact_label = 'indicadores disponibles la tarde de la labor, antes al día siguiente',
  problem = 'Las labores de campo se registraban en formatos manuales que llegaban a oficina al día siguiente, por lo que los indicadores se consultaban con un día de retraso.',
  data_used = 'Avance de labores capturado en cinco formularios de Microsoft Forms: actividad, fundo, equipo, turno, horas y área.',
  process = 'Diseñé el flujo completo de captura, validé duplicados y datos faltantes en Excel y capacité a los usuarios de los formularios.',
  result = 'Los indicadores de más de cinco actividades pasaron de estar listos al día siguiente a publicarse en Power BI la misma tarde de terminada la labor.'
where slug = 'registro-labores';

update public.projects set
  impact_value = '103%',
  impact_label = 'de cumplimiento de riego en septiembre de 2026',
  problem = 'Comparar los volúmenes de riego programados con los aplicados e identificar campos críticos y riego a las socas, un seguimiento que dependía de reportes en Excel.',
  data_used = 'Programación y aplicación de riego (m³) por fundo, turno y día.',
  process = 'Migré el reporte de Excel a Power BI con el indicador de % de cumplimiento, filtros por año, mes, semana, día y fundo, y un menú de navegación entre vistas.',
  result = 'En septiembre de 2026 el cumplimiento fue de 103% (2,479,388 m³ programados frente a 2,552,531 m³ aplicados); la semana 39 descendió a 97%.'
where slug = 'riego';

update public.projects set
  impact_value = '78.65%',
  impact_label = 'del presupuesto anual de jornales ejecutado a agosto',
  problem = 'Controlar si el uso de jornales se ajusta al presupuesto por actividad y supervisor, y cuánto corregir para cumplir la meta mensual.',
  data_used = 'Registros de labores y presupuesto anual de jornales.',
  process = 'Comparé lo presupuestado con lo utilizado, corregí duplicados, datos faltantes y discrepancias antes de cada cierre mensual, e incorporé un velocímetro de jornales por día. Los nombres del personal se anonimizaron.',
  result = 'A agosto se había ejecutado el 78.65% del presupuesto anual (26,320 de 33,463 jornales), con un ritmo diario de 105 jornales frente a 100 presupuestados.'
where slug = 'jornales';

update public.projects set
  impact_value = 'Desde 2023',
  impact_label = 'histórico climático conectado a Power BI con alertas visuales',
  problem = 'Dar seguimiento a las condiciones climáticas asociadas a roya y ácaros, y a la evapotranspiración, con datos que antes solo se consultaban en Excel.',
  data_used = 'Base histórica de estaciones climáticas en SQL Server desde 2023: temperatura, lluvia, humedad y evapotranspiración.',
  process = 'Conecté el histórico a Power BI, lo transformé con Power Query y desarrollé medidas DAX de amplitud térmica y % de variabilidad de la evapotranspiración, con alertas visuales.',
  result = 'Estación Montelima 02-R5: temperatura entre 18.7 y 33.9 °C, evapotranspiración promedio de 3.87 mm/día y variabilidad de 28%, con un pico de 49% en la semana 34.'
where slug = 'clima';

update public.projects set
  impact_value = '96.44%',
  impact_label = 'de yemas viables en evaluaciones de menos de 40 días',
  problem = 'Evaluar la viabilidad de las yemas y el brotamiento por equipo y turno, separando las evaluaciones anteriores y posteriores a los 40 días de resiembra.',
  data_used = 'Evaluaciones de campo: metros evaluados, yemas, brotes y días de siembra por fundo, equipo y turno.',
  process = 'Desarrollé un tablero con indicadores por rango de días, gráficos de calidad y brotamiento por equipo y turno, y tablas de detalle operativo.',
  result = 'En el grupo de menos de 40 días: 96.44% de yemas viables y 36.66% de brotamiento. En el de 40 días o más: 71.62% de brotamiento y 8.40 yemas por metro lineal.'
where slug = 'yemas';

update public.projects set
  impact_value = '0.54%',
  impact_label = 'de descepamiento por maquinaria en septiembre de 2026',
  problem = 'Medir las pérdidas de cosecha según tipo de suelo, velocidad de avance y altura de corte de las cosechadoras en tres fundos. La jefatura utilizó el reporte para revisarlas.',
  data_used = 'Registros operativos de cosecha por fundo, equipo y turno.',
  process = 'Desarrollé indicadores de descepamiento, cepas expuestas, nivel de corte y velocidad; un gráfico de correlación entre velocidad y daño de cepa, y una tabla de registro operativo.',
  result = 'En septiembre de 2026: 0.54% de descepamiento por maquinaria y 9.36% de cepas expuestas, con una velocidad media de 2.36 km/h y un nivel de corte de 7.87 cm.'
where slug = 'cosecha';
