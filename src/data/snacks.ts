export interface Snack {
  id: string
  name: string
  description: string
  image: string
}

export const snacks: Snack[] = [
  {
    id: 'schokotraum',
    name: 'Schokotraum',
    description: 'vegan, Schokolade, Mandeln',
    image: '/schokotraum.jpg',
  },
  {
    id: 'swirl',
    name: 'Swirl',
    description: 'vegan, Lebensmittelfarbe',
    image: '/swirl.jpg',
  },
  {
    id: 'haferkekse',
    name: 'Haferkekse',
    description: 'vegan, Hafermilch, optional: Kaffee',
    image: '/haferkekse.jpg',
  },
  {
    id: 'ausstecher',
    name: 'Ausstecher',
    description: 'vegan, Mandeln',
    image: '/ausstecher.jpg',
  },
  {
    id: 'baerentatzen',
    name: 'Bärentatzen',
    description: 'vegan, Schokolade, Mandeln',
    image: '/baerentatzen.jpg',
  },
  {
    id: 'erdnussbrezeln',
    name: 'Erdnussbrezeln',
    description: 'vegan, Erdnuss, Mandeln, Brezeln',
    image: '/erdnussbrezeln.jpg',
  },
  {
    id: 'marmeladenkekse',
    name: 'Marmeladenkekse',
    description: 'vegan, Mandeln, Marmelade',
    image: '/marmeladen.jpg',
  },
  {
    id: 'zimtsterne',
    name: 'Zimtsterne',
    description: 'vegan, Mandeln',
    image: '/zimtsterne.jpg',
  },
]
