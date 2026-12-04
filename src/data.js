export const img = (name) => `/images/${name}.webp`

// Numéros de l'école (Cameroun, indicatif 237)
export const PHONES = [
  { display: '654 74 72 72', intl: '237654747272' },
  { display: '655 80 00 02', intl: '237655800002' },
]
// Numéro qui reçoit les messages du formulaire sur WhatsApp
export const WHATSAPP_NUMBER = PHONES[0].intl
export const whatsappUrl = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const ROUTES = {
  home: '/',
  about: '/notre-ecole',
  nursery: '/maternelle',
  primary: '/primaire',
  life: '/vie-scolaire',
  gallery: '/galerie',
  enrol: '/inscriptions',
  contact: '/contact',
}

export const NAV_KEYS = ['about', 'nursery', 'primary', 'life', 'gallery', 'contact']

export const FEATURE_META = [
  { icon: 'sprout', color: 'coral', to: ROUTES.nursery },
  { icon: 'book', color: 'yellow', to: ROUTES.primary },
  { icon: 'languages', color: 'blue', to: ROUTES.about },
  { icon: 'smile', color: 'green', to: ROUTES.life },
  { icon: 'calendar', color: 'pink', to: ROUTES.enrol },
  { icon: 'users', color: 'teal', to: ROUTES.contact },
]

// Photos de la galerie : catégorie + description dans les deux langues
export const GALLERY = [
  { image: 'hero-lecture', cat: 'classe', fr: 'Une enseignante lit avec ses élèves', en: 'A teacher reading with her pupils' },
  { image: 'toboggan', cat: 'recre', fr: 'Un élève descend le toboggan', en: 'A pupil coming down the slide' },
  { image: 'classe-lecture', cat: 'classe', fr: 'Cours de lecture en classe', en: 'Reading lesson in class' },
  { image: 'ballon', cat: 'recre', fr: 'Jeux de ballon pendant la récréation', en: 'Ball games at break time' },
  { image: 'eveil', cat: 'recre', fr: 'Jeux d’éveil dans la cour', en: 'Early-learning games in the playground' },
  { image: 'collage', cat: 'classe', fr: 'Lecture, informatique et jeux en classe', en: 'Reading, computers and games in class' },
  { image: 'recre', cat: 'recre', fr: 'Récréation et dessins à la craie', en: 'Break time and chalk drawings' },
  { image: 'photo-classe', cat: 'portraits', fr: 'Photo de classe dans la cour', en: 'Class photo in the playground' },
  { image: 'cours-lecture', cat: 'classe', fr: 'Cours de lecture en maternelle', en: 'Reading lesson in nursery' },
  { image: 'mini-voiturette', cat: 'recre', fr: 'Un enfant dans une petite voiture', en: 'A child in a toy car' },
  { image: 'lecon-animaux', cat: 'classe', fr: 'Leçon du jour : les animaux', en: 'Today’s lesson: animals' },
  { image: 'groupe-3', cat: 'portraits', fr: 'Les élèves et l’équipe pédagogique', en: 'Pupils and the teaching team' },
  { image: 'briques', cat: 'recre', fr: 'Construction avec des briques', en: 'Building with bricks' },
  { image: 'cour-craie', cat: 'recre', fr: 'Dessins à la craie dans la cour', en: 'Chalk drawings in the playground' },
  { image: 'classe-apprendre', cat: 'classe', fr: 'Apprendre et grandir en classe', en: 'Learning and growing in class' },
  { image: 'groupe-1', cat: 'portraits', fr: 'Les élèves en uniforme', en: 'Pupils in uniform' },
  { image: 'football', cat: 'recre', fr: 'Match de football dans la cour', en: 'Football match in the playground' },
  { image: 'mini-craie', cat: 'recre', fr: 'Des enfants dessinent à la craie', en: 'Children drawing with chalk' },
  { image: 'equipe', cat: 'portraits', fr: 'L’équipe et les élèves', en: 'The team and the pupils' },
  { image: 'mini-comptines', cat: 'recre', fr: 'Comptines et jeux collectifs', en: 'Rhymes and group games' },
  { image: 'groupe-2', cat: 'portraits', fr: 'Une grande famille', en: 'One big family' },
  { image: 'mini-briques', cat: 'recre', fr: 'Jeux de construction', en: 'Construction games' },
  { image: 'mini-toboggan', cat: 'recre', fr: 'Jeux de glisse', en: 'Sliding games' },
  { image: 'mini-football', cat: 'recre', fr: 'Football dans la cour', en: 'Football in the playground' },
]
