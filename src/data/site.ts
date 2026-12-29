// ─────────────────────────────────────────────────────────────
// Contenido de la web. Casi todo lo editable vive acá.
// ─────────────────────────────────────────────────────────────

export const contacto = {
  // (0341) 15 329-7071 → formato internacional para WhatsApp
  whatsapp: '5493413297071',
  telefonoVisible: '+54 9 341 329-7071',
  instagram: 'mutambacapoeirarosario',
  instagramGrupo: 'capoeira_mutamba',
  webGrupo: 'https://www.capoeiramutamba.com/',
};

// Mensaje que aparece escrito al abrir WhatsApp desde cada botón.
export const mensajesWhatsApp = {
  general: 'Hola, quería consultar por las clases de capoeira.',
  adultos: 'Hola, quería consultar por las clases de capoeira para jóvenes y adultos.',
  infantil: 'Hola, quería consultar por las clases de capoeira para chicos.',
  mayores: 'Hola, quería consultar por las clases de capoeira para adultos mayores.',
} as const;

export type MensajeKey = keyof typeof mensajesWhatsApp;

export const waLink = (key: MensajeKey = 'general') =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensajesWhatsApp[key])}`;

export const igLink = (user = contacto.instagram) => `https://www.instagram.com/${user}/`;

// Texto de "Quiénes somos", un elemento por párrafo.
export const quienesSomos = [
  'Mutamba Rosario es una escuela de capoeira para todas las edades. Tenemos un grupo infantil, uno de jóvenes y adultos y otro de adultos mayores.',
  'La escuela está a cargo de Profesor Nico, que en 2026 cumplió 20 años compartiendo capoeira, y forma parte de Capoeira Mutamba, el grupo que fundó Mestre Javali.',
  'En las clases entrenamos los movimientos y también aprendemos a tocar los instrumentos y a cantar. Una vez por año hacemos nuestro batizado y troca de cordas, un encuentro con talleres, rodas abiertas e invitados de otros grupos.',
] as const;

// `lugar` y `rubro`: dónde se dan las clases, para que la gente reconozca la entrada.
export const sedes = {
  mendoza: {
    id: 'mendoza',
    direccion: 'Mendoza 4357',
    lugar: 'EXIMUS',
    rubro: 'centro de entrenamiento y salud',
  },
} as const;

export type SedeId = keyof typeof sedes;

export const mapsLink = (sede: SedeId) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${sedes[sede].direccion}, Rosario, Santa Fe, Argentina`,
  )}`;

// `horario` es el texto que se ve en la tarjeta de cada clase. El de adultos mayores también aparece en su
// sección ("Entrenan los martes y jueves…"), así que conviene que empiece por los días.
// `grupo` es el nombre corto (se usa en la sede). `bajada` es la primera frase, destacada; `descripcion`, un
// texto por párrafo. `edad` es opcional y va arriba del horario.
export const clases = [
  {
    id: 'adultos',
    grupo: 'Jóvenes y adultos',
    titulo: 'Capoeira para jóvenes y adultos',
    bajada: 'Una forma diferente de entrenar tu cuerpo, desafiar tus capacidades y aprender algo nuevo.',
    descripcion: [
      'A través de la capoeira desarrollamos fuerza, movilidad, coordinación, equilibrio y resistencia, mientras aprendemos movimientos de ataque, defensa, desplazamientos y acrobacias.',
      'La música, el canto, los instrumentos y el juego con otros compañeros forman parte de nuestro aprendizaje.',
      'Podés comenzar sin experiencia previa, independientemente de tu condición física. Cada alumno avanza a su propio ritmo.',
    ],
    horario: 'Lunes, miércoles y viernes, de 20 a 21 hs',
    sede: 'mendoza' as SedeId,
    foto: 'clase-adultos',
    fotoAlt: 'Dos capoeiristas jugando en la roda mientras el grupo toca y canta alrededor',
    whatsapp: 'adultos' as MensajeKey,
  },
  {
    id: 'infantil',
    grupo: 'Infantil',
    titulo: 'Capoeira infantil',
    edad: 'De 8 a 14 años',
    bajada: 'Un espacio donde los chicos aprenden, se mueven, juegan y comparten.',
    descripcion: [
      'A través de actividades lúdicas, movimientos, acrobacias y música, trabajamos el desarrollo de sus habilidades motrices, la coordinación, el equilibrio, la creatividad y la confianza en sí mismos.',
      'También promovemos el respeto, el compañerismo, la autonomía y el aprendizaje en grupo.',
      'Cada clase es una oportunidad para descubrir nuevas posibilidades de movimiento y divertirse mientras aprenden.',
    ],
    horario: 'Viernes de 20 a 21 hs y sábados de 10 a 11 hs',
    sede: 'mendoza' as SedeId,
    foto: 'clase-infantil',
    fotoAlt: 'Dos alumnos del grupo infantil juegan en la roda mientras sus compañeros hacen palmas',
    whatsapp: 'infantil' as MensajeKey,
  },
  {
    id: 'mayores',
    grupo: 'Adultos mayores',
    titulo: 'Capoeira para adultos mayores',
    bajada: 'Siempre podemos aprender algo nuevo.',
    descripcion: [
      'Nuestra propuesta está adaptada a las posibilidades y necesidades de cada persona. A través de la capoeira trabajamos la movilidad, el equilibrio, la coordinación, la fuerza y la memoria, respetando los tiempos individuales.',
      'También aprendemos a tocar instrumentos, cantar y jugar capoeira, compartiendo un espacio de encuentro y aprendizaje.',
      'No necesitás experiencia previa para comenzar.',
    ],
    horario: 'Martes y jueves de 11 a 12 hs',
    sede: 'mendoza' as SedeId,
    foto: 'clase-adultos-mayores',
    fotoAlt: 'Una alumna del grupo de adultos mayores juega en la roda frente a la batería',
    whatsapp: 'mayores' as MensajeKey,
  },
] as const;

// Que una hora no se corte entre renglones: "de 20 a 21 hs", "a las 10 hs".
export const sinCortes = (texto: string) =>
  texto.replace(/(?:de|a las) \d+(?: a \d+)? hs/g, (hora) => hora.replaceAll(' ', ' '));

export const profes = [
  {
    nombre: 'Profesor Nico',
    rol: 'A cargo de Mutamba Rosario',
    texto: 'Profesor de Educación Física. En 2026 cumplió 20 años compartiendo capoeira.',
    instagram: 'profnicomacdonald',
    foto: 'nico',
  },
  {
    nombre: 'Graduada Vero',
    rol: 'Mutamba Rosario',
    texto: 'Entrena capoeira desde 2008 y en 2019 recibió su corda de graduada.',
    instagram: 'capellovero',
    // foto provisoria, recortada de una foto grupal
    foto: 'vero',
  },
  {
    nombre: 'Mestre Javali',
    rol: 'Fundador de Capoeira Mutamba',
    texto:
      'Empezó a entrenar en 1986 en el nordeste de Brasil y formó grupos en distintos países de Sudamérica. Ya instalado en Estados Unidos, fundó Capoeira Mutamba.',
    instagram: 'capoeira_mutamba',
    foto: 'javali',
  },
] as const;

// Videos de alumnas del grupo de adultos mayores, publicados en el Instagram de la escuela.
export const videos = [
  { nombre: 'Esther', edad: 90, post: 'https://www.instagram.com/p/DY0PuUTpRO3/' },
  { nombre: 'Rosa', edad: 67, post: 'https://www.instagram.com/p/DXPzsGdiWlf/' },
  { nombre: 'Patricia', edad: 61, post: 'https://www.instagram.com/p/DXug96ACTgf/' },
] as const;

// ─────────────────────────────────────────────────────────────
// Encuentro anual: batizado y troca de cordas.
// Cada edición tiene su propio nombre (2026: "Ginga Capoeira").
//
// estado: 'pasado'  → muestra la última edición + galería + "la fecha la publicamos en Instagram"
//         'proximo' → muestra fecha, lugar, programa, invitados y botón de inscripción
// ─────────────────────────────────────────────────────────────
export const encuentro = {
  estado: 'pasado' as 'pasado' | 'proximo',
  nombre: 'Ginga Capoeira',
  edicion: 2026,
  fechas: '13 y 14 de noviembre',
  // Las mismas fechas en formato estándar, para Google (inicio con hora de Argentina).
  inicio: '2026-11-13T19:00:00-03:00',
  fin: '2026-11-14',
  lugar: 'Mendoza 4357, Rosario',
  inscripcion: 'https://forms.gle/d74nxBRqDtUEL5Km9',
  invitados: [
    { nombre: 'Mestre Biriba', grupo: 'Berimbau Arte Brasil' },
    { nombre: 'Contramestre Congo', grupo: 'Ganga Zumbi' },
    { nombre: 'Contramestre Malicia', grupo: 'Beribazu' },
    { nombre: 'Contramestre Emanuel', grupo: 'Projete Liberdade' },
    { nombre: 'Contramestre Grosso', grupo: 'Mutamba Buenos Aires' },
    { nombre: 'Professor Queixada', grupo: 'Ganga Zumbi' },
    { nombre: 'Instrutor Carneiro', grupo: 'Mutamba Buenos Aires' },
  ],
  programa: [
    { dia: 'Viernes 13', items: [['19:00', 'Taller'], ['20:30', 'Roda abierta']] },
    {
      dia: 'Sábado 14',
      items: [
        ['10:00', 'Taller'],
        ['12:00', 'Almuerzo'],
        ['14:00', 'Taller'],
        ['19:00', 'Batizado y troca de cordas'],
      ],
    },
  ],
};

// Otras actividades del año. Se muestran debajo del encuentro.
export const actividades = [
  {
    fecha: 'Mayo 2026',
    titulo: 'Los 20 años de Profesor Nico',
    texto:
      'Para festejar sus 20 años compartiendo capoeira hicimos una semana de clases gratuitas para los tres grupos. Hubo talleres con Contramestre Congo y Professor Queixada, de Ganga Zumbi.',
  },
  {
    fecha: 'Agosto 2026',
    titulo: 'Visita de Contramestre Alexandre',
    texto: 'Vino desde Brasnorte, Mato Grosso (Brasil), y entrenó con los tres grupos.',
  },
] as const;

export const faqs = [
  {
    q: '¿Puedo ir a probar una clase?',
    a: 'Sí, y la primera clase es gratis. Escribinos por WhatsApp y te decimos qué día venir.',
  },
  {
    q: '¿Necesito experiencia o estar en forma?',
    a: 'No. Se empieza por lo básico y cada uno avanza a su ritmo.',
  },
  {
    q: '¿Desde qué edad pueden venir los chicos?',
    a: 'Desde los 8 años. El grupo infantil va de los 8 a los 14.',
  },
  {
    q: '¿Qué ropa llevo?',
    a: 'Un pantalón largo y cómodo, que te deje moverte bien, y una remera.',
  },
  {
    q: '¿Hay clases en verano?',
    a: 'Sí, las clases siguen en enero y febrero.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Te pasamos los valores por WhatsApp.',
  },
  {
    q: '¿Tengo que saber portugués?',
    a: 'No. Las canciones y los nombres de los movimientos están en portugués y se van aprendiendo en las clases.',
  },
  {
    q: '¿Hay golpes?',
    a: 'En las clases las patadas se tiran con control, para que el compañero las esquive.',
  },
] as const;
