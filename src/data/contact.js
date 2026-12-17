/** Datos de contacto reales, tomados del diseño. */
export const CONTACT = {
  title: '¿Conversamos?',
  text: 'Busco mi próxima oportunidad como analista de datos. Escríbeme o descarga mi CV.',
  // Texto alternativo mientras no haya CV publicado (cvUrl = null)
  textWithoutCv: 'Busco mi próxima oportunidad como analista de datos. Escríbeme y conversemos.',
  // Para activar la descarga: guarda el PDF en public/cv/valentino-mendoza-cv.pdf
  // y cambia null por '/cv/valentino-mendoza-cv.pdf'.
  cvUrl: '/cv/valentino-mendoza-cv.pdf',
  links: [
    { label: 'josmdev@gmail.com', href: 'mailto:josmdev@gmail.com', primary: true },
    { label: '+51 916 967 736', href: 'tel:+51916967736' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/josdevv', external: true },
    { label: 'GitHub', href: 'https://github.com/JoshDevx', external: true },
  ],
};
