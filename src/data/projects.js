/**
 * Proyectos del diseño (datos fijos por ahora).
 * Los nombres de campo siguen la futura tabla `projects` de Supabase,
 * para que al conectar la base de datos el componente no cambie.
 */
const IMG = '/img/proyectos';

export const PROJECTS_INTRO =
  'Capturas de tableros reales de Power BI. Las cifras corresponden al periodo que muestra cada captura y los nombres de personas están ocultos. Haz clic en una imagen para ampliarla.';

export const PROJECTS = [
  {
    slug: 'registro-labores',
    featured: true,
    category: 'Proyecto principal · Automatización + Power BI',
    title: 'Registro de labores en tiempo real: de Microsoft Forms a Power BI',
    problem:
      'Las labores de campo se anotaban en un formato manual que llegaba a oficina al día siguiente, así que los indicadores se veían con un día de retraso.',
    data_used:
      'Avance de labores capturado en cinco formularios de Microsoft Forms: actividad, fundo, equipo, turno, horas y área.',
    process:
      'Diseñé el flujo completo, validé duplicados y datos faltantes en Excel, y capacité a los usuarios de los formularios.',
    result_label: 'Resultado',
    result:
      'Los indicadores de más de cinco actividades pasaron de estar listos al día siguiente a estar en Power BI la misma tarde de terminada la labor.',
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
    problem:
      'Comparar los volúmenes de riego programados con los aplicados y ubicar campos críticos y riego a las socas; el seguimiento vivía en reportes de Excel.',
    data_used: 'Programación y aplicación de riego (m³) por fundo, turno y día.',
    process:
      'Migré el reporte de Excel a Power BI: % de cumplimiento, filtros por año, mes, semana, día y fundo, y un menú de navegación entre vistas.',
    result_label: 'Hallazgos',
    result:
      'Septiembre 2026: cumplimiento de 103% (2,479,388 m³ programados vs 2,552,531 m³ aplicados); la semana 39 bajó a 97%.',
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
    problem:
      'Saber si el uso de jornales va según el presupuesto por actividad y supervisor, y cuánto ajustar para cumplir el mes.',
    data_used: 'Registros de labores y presupuesto anual de jornales.',
    process:
      'Comparé presupuestado vs utilizado, corregí duplicados, datos faltantes y discrepancias antes de cada cierre mensual, y agregué un velocímetro de jornales por día. Nombres de personas ocultados.',
    result_label: 'Hallazgos',
    result:
      'Hasta agosto se había usado el 78.65% del presupuesto anual (26,320 de 33,463 jornales); el ritmo diario era de 105 frente a 100 presupuestados.',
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
    problem:
      'Dar seguimiento a las condiciones asociadas a roya y ácaros, y a la evapotranspiración, con datos que antes solo se consultaban en Excel.',
    data_used:
      'Base histórica de estaciones climáticas en SQL Server desde 2023: temperatura, lluvia, humedad y evapotranspiración.',
    process:
      'Conecté el histórico a Power BI, transformé con Power Query y creé medidas DAX de amplitud térmica y % de variabilidad de evapotranspiración, con alertas visuales.',
    result_label: 'Hallazgos',
    result:
      'Estación Montelima 02-R5: temperatura entre 18.7 y 33.9 °C, evapotranspiración promedio de 3.87 y variabilidad de 28%, con un pico de 49% en la semana 34.',
    tools: 'SQL Server, Power Query, DAX, Power BI.',
    image_url: `${IMG}/clima.jpg`,
    image_alt: 'Tablero de clima: temperatura, evapotranspiración y su variabilidad por semana',
  },
  {
    slug: 'yemas',
    category: 'Power BI · Calidad de siembra',
    title: 'Calidad de yemas y brotamiento por equipo y turno',
    problem:
      'Evaluar la viabilidad de las yemas y el brotamiento por equipo y turno, separando lo evaluado antes y después de 40 días de resiembra.',
    data_used:
      'Evaluaciones de campo: metros evaluados, yemas, brotes y días de siembra por fundo, equipo y turno.',
    process:
      'Tablero con indicadores por rango de días, gráficos de calidad y brotamiento por equipo y turno, y tablas de detalle operativo.',
    result_label: 'Hallazgos',
    result:
      'En el grupo de menos de 40 días, 96.44% de yemas viables y 36.66% de brotamiento; en el de 40 días o más, 71.62% de brotamiento y 8.40 yemas por metro lineal.',
    tools: 'Power BI, DAX.',
    image_url: `${IMG}/yemas.jpg`,
    image_alt: 'Tablero de calidad de yemas y brotamiento por equipo y turno',
  },
  {
    slug: 'cosecha',
    wide: true, // ocupa todo el ancho de la grilla, con imagen y texto lado a lado
    category: 'Power BI · Cosecha',
    title: 'Monitoreo de cosecha y descepamiento',
    problem:
      'Medir las pérdidas de cosecha por tipo de suelo, velocidad de avance y altura de corte de las cosechadoras en tres fundos; la jefatura lo usó para revisarlas.',
    data_used: 'Registros operativos de cosecha por fundo, equipo y turno.',
    process:
      'Indicadores de descepamiento, cepas expuestas, nivel de corte y velocidad; gráfico de correlación entre velocidad y daño de cepa, y tabla de registro operativo.',
    result_label: 'Hallazgos',
    result:
      'Septiembre 2026: 0.54% de descepamiento por maquinaria y 9.36% de cepas expuestas, con velocidad media de 2.36 km y nivel de corte de 7.87 cm.',
    tools: 'Power BI, DAX.',
    image_url: `${IMG}/cosecha.jpg`,
    image_alt: 'Tablero de monitoreo de cosecha: descepamiento, velocidad y cepas expuestas',
  },
];
