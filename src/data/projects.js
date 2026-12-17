/**
 * Proyectos (copia local de respaldo).
 * La web los lee de Supabase; estos datos se usan si la base de datos no responde
 * y sirvieron para generar supabase/seed.sql. Los nombres de campo coinciden
 * con las columnas de la tabla `projects`.
 */
const IMG = '/img/proyectos';

export const PROJECTS_INTRO =
  'Capturas de tableros reales de Power BI. Las cifras corresponden al periodo que muestra cada captura y los nombres del personal están anonimizados. Haz clic en una imagen para ampliarla.';

export const PROJECTS = [
  {
    slug: 'registro-labores',
    featured: true,
    category: 'Proyecto principal · Automatización + Power BI',
    title: 'Registro de labores en tiempo real: de Microsoft Forms a Power BI',
    impact_value: 'Mismo día',
    impact_label: 'indicadores disponibles la tarde de la labor, antes al día siguiente',
    problem:
      'Las labores de campo se registraban en formatos manuales que llegaban a oficina al día siguiente, por lo que los indicadores se consultaban con un día de retraso.',
    data_used:
      'Avance de labores capturado en cinco formularios de Microsoft Forms: actividad, fundo, equipo, turno, horas y área.',
    process:
      'Diseñé el flujo completo de captura, validé duplicados y datos faltantes en Excel y capacité a los usuarios de los formularios.',
    result_label: 'Resultado',
    result:
      'Los indicadores de más de cinco actividades pasaron de estar listos al día siguiente a publicarse en Power BI la misma tarde de terminada la labor.',
    tools: 'Microsoft Forms, Power Automate, SharePoint, Excel, Power BI.',
    image_url: `${IMG}/avance-area.jpg`,
    image_alt: 'Tablero de avance de área por día, equipo y turno en Power BI',
    image_caption: 'Tablero de avance de área por día, equipo y turno. Haz clic para ampliar.',
    flow: [
      { name: 'Microsoft Forms', detail: 'El campo registra' },
      { name: 'Power Automate', detail: 'Envía los datos' },
      { name: 'Excel (SharePoint)', detail: 'Los almacena' },
      { name: 'Power BI', detail: 'Los muestra' },
    ],
  },
  {
    slug: 'riego',
    category: 'Power BI · DAX · Riego',
    title: 'Cumplimiento de riego: programado vs aplicado',
    impact_value: '103%',
    impact_label: 'de cumplimiento de riego en septiembre de 2026',
    problem:
      'Comparar los volúmenes de riego programados con los aplicados e identificar campos críticos y riego a las socas, un seguimiento que dependía de reportes en Excel.',
    data_used: 'Programación y aplicación de riego (m³) por fundo, turno y día.',
    process:
      'Migré el reporte de Excel a Power BI con el indicador de % de cumplimiento, filtros por año, mes, semana, día y fundo, y un menú de navegación entre vistas.',
    result_label: 'Hallazgos',
    result:
      'En septiembre de 2026 el cumplimiento fue de 103% (2,479,388 m³ programados frente a 2,552,531 m³ aplicados); la semana 39 descendió a 97%.',
    tools: 'Power BI, DAX, Excel.',
    image_url: `${IMG}/riego.jpg`,
    image_alt: 'Tablero de cumplimiento de riego: porcentaje por semana, por día y por fundo',
    extra_image_url: `${IMG}/menu-riego.jpg`,
    extra_image_label: 'Ver pantalla de inicio',
    extra_image_alt: 'Pantalla de inicio del tablero de riego con el menú de navegación entre vistas',
  },
  {
    slug: 'jornales',
    category: 'Power BI · DAX · Presupuesto de jornales',
    title: 'Jornales presupuestados vs utilizados',
    impact_value: '78.65%',
    impact_label: 'del presupuesto anual de jornales ejecutado a agosto',
    problem:
      'Controlar si el uso de jornales se ajusta al presupuesto por actividad y supervisor, y cuánto corregir para cumplir la meta mensual.',
    data_used: 'Registros de labores y presupuesto anual de jornales.',
    process:
      'Comparé lo presupuestado con lo utilizado, corregí duplicados, datos faltantes y discrepancias antes de cada cierre mensual, e incorporé un velocímetro de jornales por día. Los nombres del personal se anonimizaron.',
    result_label: 'Hallazgos',
    result:
      'A agosto se había ejecutado el 78.65% del presupuesto anual (26,320 de 33,463 jornales), con un ritmo diario de 105 jornales frente a 100 presupuestados.',
    tools: 'Power BI, DAX, Excel.',
    image_url: `${IMG}/jornales-presupuesto.jpg`,
    image_alt: 'Tablero de gasto de jornales frente al presupuesto anual, por mes y supervisor',
    extra_image_url: `${IMG}/jornales-ritmo.jpg`,
    extra_image_label: 'Ver velocímetro diario',
    extra_image_alt: 'Velocímetro de jornales utilizados por día frente a los presupuestados',
  },
  {
    slug: 'clima',
    category: 'SQL Server · Power Query · DAX · Clima',
    title: 'Clima y evapotranspiración con alertas visuales',
    impact_value: 'Desde 2023',
    impact_label: 'histórico climático conectado a Power BI con alertas visuales',
    problem:
      'Dar seguimiento a las condiciones climáticas asociadas a roya y ácaros, y a la evapotranspiración, con datos que antes solo se consultaban en Excel.',
    data_used:
      'Base histórica de estaciones climáticas en SQL Server desde 2023: temperatura, lluvia, humedad y evapotranspiración.',
    process:
      'Conecté el histórico a Power BI, lo transformé con Power Query y desarrollé medidas DAX de amplitud térmica y % de variabilidad de la evapotranspiración, con alertas visuales.',
    result_label: 'Hallazgos',
    result:
      'Estación Montelima 02-R5: temperatura entre 18.7 y 33.9 °C, evapotranspiración promedio de 3.87 mm/día y variabilidad de 28%, con un pico de 49% en la semana 34.',
    tools: 'SQL Server, Power Query, DAX, Power BI.',
    image_url: `${IMG}/clima.jpg`,
    image_alt: 'Tablero de clima: temperatura, evapotranspiración y su variabilidad por semana',
  },
  {
    slug: 'yemas',
    category: 'Power BI · Calidad de siembra',
    title: 'Calidad de yemas y brotamiento por equipo y turno',
    impact_value: '96.44%',
    impact_label: 'de yemas viables en evaluaciones de menos de 40 días',
    problem:
      'Evaluar la viabilidad de las yemas y el brotamiento por equipo y turno, separando las evaluaciones anteriores y posteriores a los 40 días de resiembra.',
    data_used:
      'Evaluaciones de campo: metros evaluados, yemas, brotes y días de siembra por fundo, equipo y turno.',
    process:
      'Desarrollé un tablero con indicadores por rango de días, gráficos de calidad y brotamiento por equipo y turno, y tablas de detalle operativo.',
    result_label: 'Hallazgos',
    result:
      'En el grupo de menos de 40 días: 96.44% de yemas viables y 36.66% de brotamiento. En el de 40 días o más: 71.62% de brotamiento y 8.40 yemas por metro lineal.',
    tools: 'Power BI, DAX.',
    image_url: `${IMG}/yemas.jpg`,
    image_alt: 'Tablero de calidad de yemas y brotamiento por equipo y turno',
  },
  {
    slug: 'cosecha',
    wide: true, // ocupa todo el ancho de la grilla, con imagen y texto lado a lado
    category: 'Power BI · Cosecha',
    title: 'Monitoreo de cosecha y descepamiento',
    impact_value: '0.54%',
    impact_label: 'de descepamiento por maquinaria en septiembre de 2026',
    problem:
      'Medir las pérdidas de cosecha según tipo de suelo, velocidad de avance y altura de corte de las cosechadoras en tres fundos. La jefatura utilizó el reporte para revisarlas.',
    data_used: 'Registros operativos de cosecha por fundo, equipo y turno.',
    process:
      'Desarrollé indicadores de descepamiento, cepas expuestas, nivel de corte y velocidad; un gráfico de correlación entre velocidad y daño de cepa, y una tabla de registro operativo.',
    result_label: 'Hallazgos',
    result:
      'En septiembre de 2026: 0.54% de descepamiento por maquinaria y 9.36% de cepas expuestas, con una velocidad media de 2.36 km/h y un nivel de corte de 7.87 cm.',
    tools: 'Power BI, DAX.',
    image_url: `${IMG}/cosecha.jpg`,
    image_alt: 'Tablero de monitoreo de cosecha: descepamiento, velocidad y cepas expuestas',
  },
];
