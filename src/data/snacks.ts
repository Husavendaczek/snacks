const generalPreheat = 180;
const generalBakingDuration = 10;
const generalFridgeDuration = '1h';

export interface Snack {
  id: string
  name: string
  description: string
  image: string
  secondImage?: string
  ingredients: string[]
  preheat?: number
  bakingDuration?: number
  fridgeDuration?: string
  recipe: string[]
}

export const snacks: Snack[] = [
  {
    id: 'ausstecher',
    name: 'Ausstecher',
    description: 'vegan, Mandeln, Lebensmittelfarbe',
    image: '/ausstecher.jpg',
    ingredients: ['300g Mehl', '60g gemahlene Mandeln', '60g Zucker', '1 Pck. Vanillezucker', '1 Pck. Zitronenabrieb', '175g Margarine', '3 EL Sojamilch', 'Schokolade/Zitronenguss zum Verzieren', 'Lebensmittelfarbe zum Färben des Gusses', 'Streusel als Deko'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Mehl, Mandeln, Zucker, Vanillezucker und Zitronenabrieb in einer Schüssel mischen. Margarine und Sojamilch hinzufügen und zu einem glatten Teig verkneten.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Arbeitsfläche mit Mehl bestäuben und den Teig ca. 3-5 mm dick ausrollen. Mit Ausstechformen Kekse ausstechen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.',
      'Nach dem Abkühlen mit Schokolade oder Zitronenguss bestreichen und mit Streuseln dekorieren. Zitronenguss durch 60g Puderzucker und 1-2 EL Zitronensaft anrühren. Optional mit Lebensmittelfarbe einfärben.',
    ],
  },
  {
    id: 'baerentatzen',
    name: 'Bärentatzen',
    description: 'vegan, Mandeln, Schokolade',
    image: '/baerentatzen.jpg',
    secondImage: '/backform.png',
    ingredients: ['250g Margarine', '90g Zucker', '1 Pck. Vanillezucker', '180g Mehl', '120g Speisestärke', '80g gemahlene Mandeln',  '50g Backkakao','100g Zartbitterschokolade'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Margarine, Zucker und Vanillezucker cremig aufschlagen. Mehl, Speisestärke, Mandeln und Backkakao mischen und unter die Margarine-Zucker-Mischung rühren.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Kleine Kugeln formen und in einem Teller mit Zucker wälzen. Die Kugel in eine Form für Bärentatzen drücken, herausnehmen und auf ein mit Backpapier ausgelegtes Backblech legen. Alternativ mit der Hand länglich formen, flach drücken und mit einer Gabel einen Abdruck machen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.',
      'Schokolade im Wasserbad schmelzen. Die abgekühlten Bärentatzen in Schokolade tauchen und auf dem Backpapier trocknen lassen. (Auf einem Gitter brechen sie oft nach dem Abkühlen auseinander.)',
    ],
  },
  {
    id: 'baerentatzen2',
    name: 'Bärentatzen',
    description: 'glutenfrei, Mandeln, Haselnüsse, Schokolade',
    image: '/baerentatzen_normal.jpg',
    secondImage: '/backform.png',
    ingredients: ['50g Zartbitterschokolade', '140g gemahlene Mandeln', '100g gemahlene Haselnüsse', '2 Eiweiß', '180g Puderzucker', '1 1/2 TL Zimt',  '4 EL Backkakao'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Schokolade fein reiben. Eiweiß mit Puderzucker halb steif schlagen. Mandeln, Haselnüsse, Schokolade, Zimt und Backakakao in einer Schüssel mischen. Die trockenen Zutaten mit dem Eiweiß steif schlagen.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Kleine Kugeln formen und in einem Teller mit Zucker wälzen. Die Kugel in eine Form für Bärentatzen drücken, herausnehmen und auf ein mit Backpapier ausgelegtes Backblech legen. Alternativ mit der Hand länglich formen, flach drücken und mit einer Gabel einen Abdruck machen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.'
    ],
  },
  {
    id: 'einfacheKekse',
    name: 'Einfache Kekse',
    description: 'vegan, Mandeln, Schokolade',
    image: '/einfacheKekse.jpg',
    ingredients: ['80g Zucker', '90g Margarine', '200g Mehl', '50g gemahlene Mandeln', '1 TL Backpulver', '1/4 TL Salz', '120g Sojamilch', '50g Zartbitterschokoladendrops'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Zucker mit Margarine in einer Schüssel cremig aufschlagen. Mehl, Mandeln, Backpulver, Salz hinzufügen und unterrühren. Sojamilch hinzufügen und zu einem glatten Teig verkneten. Die Schokoladendrops einrühren.',
      'Aus dem Teig 10-15 große Kekse formen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.'
    ],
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
    description: 'vegan, Mandeln, Schokolade',
    image: '/haferkekse.jpg',
    ingredients: ['80g Zucker', '90g Margarine', '200g Mehl', '50g gemahlene Mandeln', '90g Haferflocken', '1 TL Backpulver', '1/4 TL Salz', '150g Sojamilch', '50g Zartbitterschokoladendrops'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Zucker mit Margarine in einer Schüssel cremig aufschlagen. Mehl, Mandeln, Haferflocken, Backpulver, Salz hinzufügen und unterrühren. Sojamilch hinzufügen und zu einem glatten Teig verkneten. Die Schokoladendrops einrühren.',
      'Aus dem Teig 15 große Kekse formen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.'
    ],
  },
  {
    id: 'kaffeekekse',
    name: 'Kaffeekekse',
    description: 'vegan, Mandeln, Schokolade, Kaffee',
    image: '/kaffeekekse.jpg',
    ingredients: ['135g Zucker', '90g Margarine', '200g Mehl', '50g gemahlene Mandeln', '1 TL Backpulver', '1/4 TL Salz', '120g Kaffee', '50g Zartbitterschokoladendrops'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    recipe: [
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Zucker mit Margarine in einer Schüssel cremig aufschlagen. Mehl, Mandeln, Backpulver, Salz hinzufügen und unterrühren. Kaffee hinzufügen und zu einem glatten Teig verkneten. Die Schokoladendrops einrühren.',
      'Aus dem Teig 10 große Kekse formen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.'
    ],
  },
  {
    id: 'marmeladenkekse',
    name: 'Marmeladenkekse',
    description: 'vegan, Mandeln, Marmelade',
    image: '/marmeladen.jpg',
    ingredients: ['300g Mehl', '60g gemahlene Mandeln', '60g Zucker', '1 Pck. Vanillezucker', '1 Pck. Zitronenabrieb', '175g Margarine', '3 EL Sojamilch', 'Marmelade, z.B. Erdbeer-Johannisbeere'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Mehl, Mandeln, Zucker, Vanillezucker und Zitronenabrieb in einer Schüssel mischen. Margarine und Sojamilch hinzufügen und zu einem glatten Teig verkneten.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Arbeitsfläche mit Mehl bestäuben und den Teig ca. 3-5 mm dick ausrollen. Mit Ausstechformen Kekse ausstechen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.',
      'Nach dem Abkühlen jeweils zwei Kekse mit Marmelade zusammenkleben.',
    ],
  },
  {
    id: 'schokokugeln',
    name: 'Schokokugeln',
    description: 'vegan, Mandeln, Schokolade',
    image: '/schokokugeln.jpg',
    ingredients: ['50g Zartbitterschokolade', '250g Mehl', '100g gemahlene Mandeln', '80g Puderzucker', '2 EL Backkakao', '1/4 TL Muskatnuss', '175g Margarine', '2 EL Sojamilch', '3 EL Zucker', '1 Pck. Vanillezucker'],
    preheat: generalPreheat,
    bakingDuration: 15,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Schokolade fein reiben und mit Mehl, Mandeln, Puderzucker, 1 EL Backkakao, Muskatnuss in einer Schüssel mischen. Margarine und Sojamilch hinzufügen und zu einem glatten Teig verkneten.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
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
    ingredients: ['300g Mehl', '80g Puderzucker', '1 Pck. Vanillezucker', '1 Prise Salz', '1 Pck. Orangenabrieb', '200g Margarine', 'Lebensmittelfarbe oder Backkakao'],
    preheat: generalPreheat,
    bakingDuration: generalBakingDuration,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Mehl, Puderzucker, Vanillezucker, Salz, Orangenabrieb in einer Schüssel mischen. Margarine hinzufügen und zu einem glatten Teig verkneten.',
      'Den Teig in zwei Hälften teilen und eine Hälfte mit Lebensmittelfarbe oder Backkakao einfärben. Dazu die Hälfte gut durchkneten.',
      'Beide Teigstücke zu einem kleinen Rechteck ausrollen. Die beiden Rechtecke übereinander legen und gemeinsam zu einem großen Rechteck ausrollen. Nun den Teig von der langen Seite her aufrollen.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Die Rolle in ca. 1cm dicke Scheiben schneiden und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. ' + generalBakingDuration + ' Minuten backen.',
      'Optional können die Ränder der Kekse in geschmolzener Schokolade und anschließend in Streuseln gewälzt werden.',
    ],
  },
  {
    id: 'waffeln',
    name: 'Waffeln',
    description: 'vegan',
    image: '/waffeln2.jpg',
    ingredients: ['75g Puderzucker', '35g vegane Butter', '1 Prise Salz', '40ml geschmacksneutrales Öl', '300ml Sojamilch', '210g Mehl', '15g Vanillepuddingpulver', '12g Backpulver'],
    recipe: [
      'Puderzucker, Butter, Salz, Öl und Sojamilch in einer Schüssel zu einem Teig verquirlen.',
      'Mehl, Vanillepuddingpulver und Backpulver hinzufügen und unterrühren bis es keine Klumpen mehr gibt.',
      'Den Teig 10 Minuten quellen lassen.',
      'Die Waffeln in einem Waffeleisen ausbacken.'
    ],
  },
  {
    id: 'wespennester',
    name: 'Wespennester',
    description: 'glutenfrei, Mandeln, Schokolade',
    image: '/wespennester.jpg',
    ingredients: ['125g Schokolade', '3 Eiweiß', '170g Zucker', '1 Pck. Vanillezucker', '250g gehackte Mandeln'],
    preheat: 140,
    bakingDuration: 25,
    recipe: [
      'Backofen auf 140°C Ober-/Unterhitze vorheizen.',
      'Schokolade fein reiben. Eiweiß steif schlagen. Zucker und Vanillezucker kurz unterschlagen.',
      'Schokolade und Mandeln vorsichtig unterheben.',
      'Teig als kleine Häufchen auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei 140°C Ober-/Unterhitze ca. 20-25 Minuten backen.'
    ],
  },
  {
    id: 'zimtsterne',
    name: 'Zimtsterne',
    description: 'vegan, glutenfrei, Mandeln, Haselnüsse',
    image: '/zimtsterne.jpg',
    ingredients: ['100g gemahlene Haselnüsse', '75g gemahlene Mandeln', '180g Puderzucker', '1 EL Zimt', '1 Prise Salz', '3 EL Zitronensaft', '2 EL Wasser'],
    preheat: generalPreheat,
    bakingDuration: 6,
    fridgeDuration: generalFridgeDuration,
    recipe: [
      'Haselnüsse, Mandeln, 60g Puderzucker, Zimt, und Salz in einer Schüssel mischen. 1 EL Zitronensaft und Wasser hinzufügen und zu einem klebrigen Teig verarbeiten.',
      generalFridgeDuration + ' im Kühlschrank ruhen lassen.',
      'Backofen auf ' + generalPreheat + '°C Ober-/Unterhitze vorheizen.',
      'Arbeitsfläche mit Puderzucker bestäuben und den Teig ca. 6mm dick ausrollen. Mit Sternformen ausstechen und auf ein mit Backpapier ausgelegtes Backblech legen.',
      'Im vorgeheizten Backofen bei ' + generalPreheat + '°C Ober-/Unterhitze ca. 6 Minuten backen.',
      '120g Puderzucker mit 2 EL Zitronensaft in einer kleinen Schüssel anrühren. Die abgekühlten Kekse mit Zitronenguss bestreichen.'
    ],
  },
]
