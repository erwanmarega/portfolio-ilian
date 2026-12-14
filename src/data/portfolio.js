// Content taken verbatim from Ilian's original Framer portfolio.
// Media live in /public/media (optimized copies of the original assets).

const m = (file) => `/media/${file}`

export const profile = {
  name: 'Ilian Terrine',
  initials: 'IT',
  kicker: 'Portfolio · Musique, image & culture',
  // Cover title, one entry per line (rendered in condensed uppercase).
  coverTitle: ['Portfolio', 'Musique,', 'image', '& culture'],
  roles: ['Photographe', 'Production audiovisuelle', 'Management artistique'],
  intro:
    'J’imagine, j’organise et je développe des projets à la croisée de la musique et de l’image. De la première idée au tournage, j’aime réunir les talents pour donner vie à une vision.',
  // Cover photo (left half of the cover page). Landscape source, cropped on the subject.
  cover: {
    src: m('cover-ilian.webp'),
    width: 1136,
    height: 640,
    alt: 'Portrait au téléphone sous une lumière violette',
    position: '75% 20%',
  },
  portrait: {
    src: m('portrait-ilian.webp'),
    width: 1600,
    height: 2840,
    alt: 'Portrait d’Ilian Terrine',
  },
}

// Order matches the page order. The sommaire numbers them from 02 (the cover is 01).
export const nav = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Photos', href: '#photographie' },
  { label: 'Projets', href: '#projets' },
  { label: 'Podcast', href: '#podcast' },
  { label: 'Contact', href: '#contact' },
]

export const sommaire = {
  id: 'sommaire',
  title: 'Sommaire',
}

// "Face A" of the record: music & production, presented as a tracklist.
export const musicSection = {
  id: 'projets',
  side: 'Face A',
  title: 'Musique & production',
  // Blue interstitial page that opens the projects.
  interstitial: 'Sélection de projets',
  script: 'Mes favoris',
}

export const tracks = [
  {
    id: '3-8records',
    number: '01',
    title: '3.8records',
    subtitle: 'Un label indépendant',
    tags: ['Label indépendant', 'Entrepreneuriat', 'Organisation'],
    body: 'Création et développement d’un label musical indépendant. De l’identité visuelle à l’organisation des activités, ce projet m’a permis de découvrir les étapes du développement musical et de participer à la mise en place d’un home studio dédié à la création. Une expérience entrepreneuriale qui nourrit mon sens de l’organisation et ma compréhension de l’industrie musicale.',
    links: [
      {
        label: '3.8records sur Instagram',
        href: 'https://www.instagram.com/3.8record',
      },
      {
        label: '3.8records sur TikTok',
        href: 'https://www.tiktok.com/@3.8record',
      },
    ],
    video: {
      src: m('label-portes-ouvertes.mp4'),
      poster: m('label-portes-ouvertes-poster.webp'),
      label: 'Teaser : le studio 3.8records ouvre ses portes le samedi 3 janvier 2026',
    },
    images: [
      {
        src: m('logo-3-8records.webp'),
        width: 1000,
        height: 1000,
        alt: 'Logo 3.8 Record, chiffres argentés entourés de crocs façon grillz',
      },
      {
        src: m('label-studio.webp'),
        width: 1600,
        height: 2134,
        alt: 'Le home studio du label éclairé en LED violettes',
      },
    ],
  },
  {
    id: 'stay-focus',
    number: '02',
    title: 'Stay Focus',
    subtitle: 'Ma boîte de communication',
    tags: ['Communication', 'Clips', 'Photo'],
    // Draft copy written from Ilian's own description; to be validated by him.
    body: 'Stay Focus, c’est ma boîte de communication. On y réalise des clips et des photos pour les artistes et les projets que l’on accompagne. Les visuels signés Stay Focus sur ce portfolio sont issus de ce travail.',
    links: [],
    video: {
      src: m('stay-focus-reel.mp4'),
      poster: m('stay-focus-reel-poster.webp'),
      label: 'Reel Stay Focus : extraits de tournages en format capsule',
    },
    extraVideos: [
      {
        src: m('stay-focus-capsule.mp4'),
        poster: m('stay-focus-capsule-poster.webp'),
        label: 'Capsule vidéo Stay Focus avec effets visuels',
      },
    ],
    images: [
      {
        src: m('logo-stay-focus.webp'),
        width: 800,
        height: 800,
        alt: 'Logo Stay Focus : les lettres s et f avec une mire de visée',
      },
    ],
  },
  {
    id: 'el-d',
    number: '03',
    title: 'EL D',
    subtitle: 'Accompagner un artiste',
    tags: ['EL D', 'Production', 'Management', 'Coordination'],
    body: 'Production et management d’EL D. J’accompagne l’artiste dans ses projets et la création de ses clips : réflexion sur les concepts, préparation des tournages et coordination des équipes. De l’idée au plateau, ces expériences développent ma créativité et mon sens de l’organisation.',
    links: [
      {
        label: 'Découvrir EL D sur YouTube',
        href: 'https://www.youtube.com/channel/UCgpM51f4PpOYwyrZi-KRO3A',
      },
    ],
    video: {
      src: m('eld-clip-01.mp4'),
      poster: m('eld-clip-01-poster.webp'),
      label: 'Coulisses d’un tournage de clip d’EL D, filmé de nuit',
    },
    extraVideos: [
      {
        src: m('eld-clip-02.mp4'),
        poster: m('eld-clip-02-poster.webp'),
        label: 'Retour image pendant un tournage d’EL D',
      },
      {
        src: m('eld-clip-03.mp4'),
        poster: m('eld-clip-03-poster.webp'),
        label: 'Tournage d’EL D sur des escaliers, de nuit',
      },
    ],
    images: [
      {
        src: m('eld-tour-eiffel.webp'),
        width: 1170,
        height: 1560,
        alt: 'EL D sur un bateau face à la tour Eiffel illuminée',
      },
      {
        src: m('eld-escaliers.webp'),
        width: 1170,
        height: 1560,
        alt: 'EL D et son équipe sur des escaliers, de nuit',
      },
    ],
  },
  {
    id: 'cmz',
    number: '04',
    title: 'CMZ & clips musicaux',
    subtitle: null,
    tags: ['Clips', 'Concept', 'Préparation', 'Coordination'],
    body: 'Réflexion sur le concept, préparation du tournage et coordination des personnes impliquées : j’interviens dans l’organisation de clips pour donner aux idées les moyens de prendre forme.',
    links: [],
    video: {
      src: m('cmz-clip.mp4'),
      poster: m('cmz-clip-poster.webp'),
      label: 'Aperçu d’un clip de CMZ sur l’écran d’un téléphone',
    },
    extraVideos: [
      {
        src: m('tournage-clip-studio.mp4'),
        poster: m('tournage-clip-studio-poster.webp'),
        label: 'Tournage d’un clip en studio sur fond orange',
      },
    ],
    images: [],
  },
]

// "Face B": photography.
export const photography = {
  id: 'photographie',
  side: 'Face B',
  title: 'Photographie',
  label: 'Portraits · Nuit · Musique',
  script: 'Regard',
  body: 'Portraits, photographie artistique et univers musical. Je développe progressivement mon regard pour capturer une personne, une ambiance ou une identité artistique. Chaque prise de vue est une nouvelle occasion d’expérimenter et d’affiner ma technique.',
  link: {
    label: 'Suivre im.pics38 sur TikTok',
    href: 'https://www.tiktok.com/@im.pics38',
  },
  photos: [
    {
      src: m('photo-01.webp'),
      width: 1171,
      height: 2048,
      alt: 'Portrait en sweat et lunettes dans une lumière verte',
    },
    {
      src: m('photo-02.webp'),
      width: 899,
      height: 1600,
      alt: 'Homme assis au bord d’un terrain de foot, ciel bleu',
    },
    {
      src: m('photo-03.webp'),
      width: 1151,
      height: 2048,
      alt: 'Artiste en costume et lunettes teintées sous une lumière violette',
    },
    {
      src: m('photo-04.webp'),
      width: 1151,
      height: 2048,
      alt: 'Musicien à la guitare dans un studio',
    },
    {
      src: m('photo-05.webp'),
      width: 1600,
      height: 2846,
      alt: 'Motard assis sur sa moto, de nuit',
    },
    {
      src: m('photo-06.webp'),
      width: 1600,
      height: 2846,
      alt: 'Motard sur sa moto sous un lampadaire, de nuit',
    },
  ],
}

// Cover mosaic: 3 columns x 3 photos, read top to bottom per column. The centre tile
// (column 2, row 2) is the cover photo. Decorative on the cover (all shown elsewhere).
export const coverGrid = [
  [photography.photos[2], photography.photos[3], photography.photos[5]],
  [tracks[2].images[0], profile.cover, tracks[2].images[1]],
  [photography.photos[0], tracks[0].images[1], photography.photos[1]],
]

// Bonus track: the podcast.
export const podcast = {
  id: 'podcast',
  side: 'Piste bonus',
  title: 'Faire entendre les voix',
  body: 'Conception et préparation d’un podcast consacré à la santé mentale des jeunes. J’ai contribué à la rédaction des questions, à la préparation des échanges et à la construction du contenu. Un travail de recherche et d’écriture pour sensibiliser, partager des expériences et faire entendre différents points de vue.',
  images: [
    {
      src: m('podcast-plateau.webp'),
      width: 1600,
      height: 1200,
      alt: 'Plateau du podcast : invités assis autour d’une table basse devant un mur rose',
    },
    {
      src: m('podcast-camera.webp'),
      width: 1600,
      height: 1200,
      alt: 'Écran de contrôle d’une caméra filmant l’enregistrement du podcast',
    },
  ],
}

export const about = {
  id: 'a-propos',
  title: 'Un parcours en construction, des idées en mouvement.',
  heading: 'Mon parcours',
  script: 'Parcours',
  // Bracket label for each paragraph below, same order.
  labels: ['Qui je suis', 'Ce qui me passionne', 'Ma façon de travailler', 'Où je vais'],
  paragraphs: [
    'Je m’appelle Ilian Terrine, j’ai 17 ans et je suis étudiant à l’ESP, où je poursuis des études supérieures dans le domaine de la communication et de la publicité.',
    'Passionné par la musique, l’entrepreneuriat et l’audiovisuel, j’aime imaginer, organiser et développer des projets créatifs. Je m’intéresse particulièrement à la réalisation de clips vidéo, à la photographie, à la production musicale et à l’organisation d’événements.',
    'J’aime travailler avec des artistes, constituer des équipes et coordonner les différentes étapes d’un projet pour donner vie à une idée. Curieux et motivé, je m’intéresse aussi aux podcasts et aux émissions, des formats qui me permettent de découvrir de nouveaux univers, d’échanger et de partager des idées.',
    'À travers mes projets, je cherche à développer mes compétences, à multiplier les expériences et à construire progressivement mon parcours dans les industries créatives.',
  ],
}

export const contact = {
  id: 'contact',
  title: 'Échangeons.',
  script: 'Contact',
  email: 'terrine.ilian@gmail.com',
  socials: [
    { label: 'Instagram', handle: '@ilian.91380', href: 'https://www.instagram.com/ilian.91380/' },
  ],
}

export const footer = {
  copyright: '© 2026 Ilian Terrine · Portfolio',
}
