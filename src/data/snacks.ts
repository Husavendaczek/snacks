const generalPreheat = 180;
const generalBakingDuration = 10;
const generalFridgeDuration = '1h';

export interface Snack {
  id: string
  name: string
  description: string
  image: string
  ingredients: string[]
  preheat: number
  bakingDuration: number
  fridgeDuration?: string
  recipe: string[]
}

export const snacks: Snack[] = [
  {
    id: 'ausstecher',
    name: 'Ausstecher',
    description: 'vegan, Mandeln',
    image: '/ausstecher.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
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
    fridgeDuration: generalFridgeDuration,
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
    id: 'haferkekse',
    name: 'Haferkekse',
    description: 'vegan, Hafermilch, Schokolade',
    image: '/haferkekse.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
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
    fridgeDuration: generalFridgeDuration,
    recipe: [],
  },
  {
    id: 'schokokugeln',
    name: 'Schokokugeln',
    description: 'vegan, Schokolade, Mandeln',
    image: '/schokokugeln.jpg',
    ingredients: ['50g Zartbitterschokolade', '250g Mehl', '100g gemahlene Mandeln', '100g Puderzucker', '2 EL Backkakao', '1/4 TL Muskatnuss', '175g Margarine', '2 EL Sojamilch', '3 EL Zucker', '1 Pck. Vanillezucker'],
    preheat: generalPreheat,
    bakingDuration: 15,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Schokolade fein reiben und mit Mehl, Mandeln, Puderzucker, 1 EL Backkakao, Muskatnuss in einer Schüssel mischen. Margarine und Sojamilch hinzufügen und zu einem glatten Teig verkneten.',
      '1h im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Teig zu kleinen Kugeln (walnussgroß) formen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. 15 Minuten backen.',
      'Den Zucker mit dem Vanillezucker und dem restlichen Backkakao in einer kleinen Schüsselmischen. Kugeln nach der Backzeit in der Zuckermischung wälzen.',
    ],
  },
  {
    id: 'swirl',
    name: 'Swirl',
    description: 'vegan, Lebensmittelfarbe',
    image: '/swirl.jpg',
    ingredients: [],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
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
    fridgeDuration: generalFridgeDuration,
    recipe: [],
  },
]
