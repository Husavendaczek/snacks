const generalPreheat = 180;
const generalBakingDuration = 10;

export interface Snack {
  id: string
  name: string
  description: string
  image: string
  ingredients: string[]
  preheat: number
  bakingDuration: number
  recipe: string[]
}

export const snacks: Snack[] = [
  {
    id: 'schokotraum',
    name: 'Schokotraum',
    description: 'vegan, Schokolade, Mandeln',
    image: '/schokotraum.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
  {
    id: 'swirl',
    name: 'Swirl',
    description: 'vegan, Lebensmittelfarbe',
    image: '/swirl.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
  {
    id: 'haferkekse',
    name: 'Haferkekse',
    description: 'vegan, Hafermilch, Schokolade',
    image: '/haferkekse.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
  {
    id: 'ausstecher',
    name: 'Ausstecher',
    description: 'vegan, Mandeln',
    image: '/ausstecher.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
  {
    id: 'baerentatzen',
    name: 'Bärentatzen',
    description: 'vegan, Schokolade, Mandeln',
    image: '/baerentatzen.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
  {
    id: 'erdnussbrezeln',
    name: 'Erdnussbrezeln',
    description: 'vegan, Erdnuss, Mandeln, Brezeln',
    image: '/erdnussbrezeln.jpg',
    ingredients: ['60g Salzbrezeln', '90g Zucker', '1 Pck. Vanillezucker', '60g Margarine', '75g Apfelmus', '60g Mandelmus', '60g Erdnussmus', '100g Mehl', '20-30 Salzbrezeln als Deko'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Salzbrezeln zerkleinern (z.B. in einer Plastiktüte mit einem Nudelholz oder in einem Mixer). Kleine Stückchen sind in Ordnung.',
      'Zucker, Vanillezucker, Margarine, Apfelmus, Mandel- und Erdnussmus zusammen cremig aufschlagen.',
      'Mehl mit Salzbrezelkrümeln mischen und mit dem restlichen Teig mischen.',
      'Mit einem Teelöffel 20-30 kleine Häufchen auf einem mit Backpapier ausgelegten Backblech verteilen. Jeweils eine Salzbrezel aufdrücken.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.',
    ],
  },
  {
    id: 'marmeladenkekse',
    name: 'Marmeladenkekse',
    description: 'vegan, Mandeln, Marmelade',
    image: '/marmeladen.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
  {
    id: 'zimtsterne',
    name: 'Zimtsterne',
    description: 'vegan, Mandeln',
    image: '/zimtsterne.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [],
  },
]
