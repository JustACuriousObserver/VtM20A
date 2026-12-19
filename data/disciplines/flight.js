// flight: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('flight', {
  name: { en: 'Flight', ru: 'Полёт' },
  illustrationAlt: {
    en: 'A winged Gargoyle carries a woman in a red coat high above a moonlit city.',
    ru: 'Крылатая Горгулья несёт на руках женщину в красном пальто высоко над залитым лунным светом городом.'
  },
  clans: { en: 'Gargoyles', ru: 'Горгульи' },
  description: {
    en: `<p>Gargoyles possess a fourth in-clan Discipline, called Flight. All Gargoyles start with a free dot, and it can be increased like any other Discipline. As the Gargoyle gains dots of Flight, he becomes capable of flying faster, as follows:</p>`,
    ru: `<p>У Горгулий есть четвёртая клановая Дисциплина — Полёт. Все Горгульи начинают с одной бесплатной точкой, и её можно повышать, как любую другую Дисциплину. С каждой новой точкой Полёта Горгулья может летать быстрее:</p>`
  },
  sections: [
    {
      title: { en: 'Flight Levels', ru: 'Уровни Полёта' },
      content: { en: '', ru: '' },
      tables: [
        {
          headers: {
            en: ['Level', 'Ability'],
            ru: ['Уровень', 'Возможности']
          },
          rows: {
            en: [
              ['•', 'The character cannot actually fly, but can soar like a hang-glider. He also cannot carry anything (he needs his hands to help steer). Maximum speed is equal to prevailing winds, or 15 miles/25 kilometers per hour in calm air.'],
              ['••', 'The character can make a running takeoff and carry 20 pounds/10 kilograms while flying. Maximum speed is 30 miles/50 kilometers per hour.'],
              ['•••', 'The character can make a straight, vertical takeoff if unencumbered, or can make a running takeoff carrying up to 50 pounds/25 kg. Maximum air speed is 45 miles/70 kilometers per hour.'],
              ['••••', 'The character can now make a vertical takeoff with up to 50 pounds/25 kg of baggage, but can carry up to 100 pounds/45 kg while flying. Maximum speed is 60 miles/95 kilometers per hour.'],
              ['•••••', 'The character can now carry up to 200 pounds/90 kg, easily enough to carry away an adult person (or vampire). Maximum speed is 75 miles/120 kilometers per hour.']
            ],
            ru: [
              ['•', 'Персонаж ещё не умеет по-настоящему летать, но может парить, как дельтаплан. Он также не может ничего нести (руки нужны ему для управления). Максимальная скорость равна скорости ветра или 25 километрам в час в безветрие.'],
              ['••', 'Персонаж может взлетать с разбега и нести в полёте 10 кг. Максимальная скорость — 50 километров в час.'],
              ['•••', 'Без груза персонаж может взлетать прямо вертикально, а с разбега — с грузом до 25 кг. Максимальная скорость в воздухе — 70 километров в час.'],
              ['••••', 'Теперь персонаж может взлетать вертикально с грузом до 25 кг, а в полёте нести до 45 кг. Максимальная скорость — 95 километров в час.'],
              ['•••••', 'Теперь персонаж может нести до 90 кг — этого с лихвой хватает, чтобы унести взрослого человека (или вампира). Максимальная скорость — 120 километров в час.']
            ]
          }
        }
      ],
      contentPost: {
        en: `<p>Further dots in the Discipline add 100 pounds/45 kg of weight and 20 miles/30 kilometers per hour to the speed. Gargoyles don’t think of Flight as a Discipline. To them, it’s just flight, part and parcel to being a Gargoyle, and may be baffled by notions such as teaching it to other vampires.</p>`,
        ru: `<p>Каждая следующая точка Дисциплины добавляет 45 кг к грузоподъёмности и 30 километров в час к скорости. Горгульи не считают Полёт Дисциплиной. Для них это просто полёт, неотъемлемая часть того, чтобы быть Горгульей, и мысль о том, чтобы учить ему других вампиров, может поставить их в тупик.</p>`
      }
    }
  ]
});
