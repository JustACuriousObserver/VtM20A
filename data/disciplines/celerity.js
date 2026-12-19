// celerity: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('celerity', {
  name: { en: 'Celerity', ru: 'Стремительность' },
  clans: { en: 'Assamite, Brujah, Toreador', ru: 'Ассамиты, Бруха, Тореадор' },
  bloodlines: { en: 'Assamite Antitribu, Assamite Viziers, Brujah Antitribu, City Gangrel, Toreador Antitribu', ru: 'Ассамиты-антитрибу, Ассамиты-визири, Бруха-антитрибу, Городские Гангрелы, Тореадор-антитрибу' },
  description: {
    en: `<p>Not all vampires are slow, meticulous creatures. When needed, some vampires can move fast — really fast. Celerity allows Assamites, Brujah, and Toreadors to move with astonishing swiftness, becoming practically a blur. The Assamites use their speed in conjunction with stealth to strike quickly and viciously from the shadows before they are noticed. Brujah, on the other hand, simply like the edge that the power gives them against overwhelming odds. The Toreador are more inclined to use Celerity to provide an air of unnatural grace to live performances or for an extra push to complete a masterpiece on time, but they can be as quick to draw blood as any assassin or punk when angered.</p>
<p><strong>System:</strong> Each point of Celerity adds one die to every Dexterity-related dice roll. In addition, the player can spend one blood point to take an extra action up to the number of dots he has in Celerity at the beginning of the relevant turn; this expenditure can go beyond her normal Generation maximum. Any dots used for extra actions, however, are no longer available for Dexterity-related rolls during that turn. These additional actions must be physical (e.g., the vampire cannot use a mental Discipline like Dominate multiple times in one turn), and extra actions occur at the end of the turn (the vampire's regular action still takes place per her initiative roll).</p>
<p>Normally, a character without Celerity must divide their dice if she wants to take multiple actions in a single turn. A character using Celerity performs his extra actions (including full movement) without penalty, gaining a full dice pool for each separate action. Extra actions gained through Celerity may not in turn be split into multiple actions, however.</p>`,
    ru: `<p>Не все вампиры — медлительные и дотошные существа. При необходимости некоторые вампиры могут двигаться быстро — очень быстро. Стремительность позволяет Ассамитам, Бруха и Тореадорам передвигаться с поразительной быстротой, практически превращаясь в размытое пятно. Ассамиты используют свою скорость в сочетании со скрытностью, чтобы быстро и яростно атаковать из тени, прежде чем их заметят. Бруха просто наслаждаются преимуществом, которое даёт им эта сила в условиях подавляющего превосходства противника. Тореадоры чаще используют Стремительность, чтобы придать выступлениям видимость неестественной грации или для дополнительного толчка, чтобы вовремя завершить шедевр, но они могут быть так же быстры, чтобы пролить кровь, как любой убийца или хулиган.</p>
<p><strong>Система:</strong> Каждый пункт Стремительности добавляет один кубик к каждому броску Ловкости. Кроме того, игрок может потратить одно очко крови и получить одно дополнительное действие в ход; эти затраты могут превышать обычный максимум Поколения. Однако любые очки, использованные таким образом, больше не доступны для бросков, связанных с Ловкостью, в течение этого хода. Эти дополнительные действия должны быть физическими (например, вампир не может использовать ментальную Дисциплину, такую как Доминирование, несколько раз за один ход), и дополнительные действия происходят в конце хода (обычное действие вампира по-прежнему выполняется в соответствии с его броском инициативы).</p>
<p>Как правило, персонаж без Стремительности должен разделить свои кубики, если хочет совершить несколько действий за один ход. Персонаж, использующий Стремительность, выполняет свои дополнительные действия (включая полное перемещение) без штрафа, получая полный запас кубиков за каждое отдельное действие. Однако дополнительные действия, полученные благодаря Стремительности, не могут быть разделены на несколько действий.</p>`
  },
  specialSection: {
    title: {
      en: 'Celerity 6+ — Elder Powers',
      ru: 'Стремительность 6+ — Способности Старейшин'
    },
    content: {
      en: `<p>Usually, elders progress in Celerity according to the existing progression — more dots mean more dice and potential actions a turn. Levels 6 through 9 have those powers available at each level, as normal. Similar to other Disciplines at level 6 or higher, however, alternative powers exist. If the elder wants to purchase an alternative power instead of the typical progression, she can, but she forfeits the capacity for an extra Dexterity die and potential for an extra action to gain the special power instead. She can go back later and purchase the "normal" dot of Celerity as desired.</p>
<p>Note that it isn't possible to "skip" levels of progression — an elder with Celerity 7 that buys Projectile at level 6 needs to go back and buy the normal level 6 power before getting access to her level 7 power.</p>`,
      ru: `<p>Обычно Сородичи развивают Стремительность следуя нормальной прогрессии: больше точек — больше бонусов к Ловкости и дополнительных действий в ход. Однако начиная с шестого уровня возможна альтернативная прогрессия. Альтернативные способности, приобретённые таким образом, не дают бонусов к Ловкости или дополнительных действий. Игрок может приобрести «нормальные» уровни позже, если захочет.</p>
<p>Заметьте, что пропустить уровни развития обычной Дисциплины невозможно — вампир со Стремительностью 7, купивший «Снаряд» на 6-м уровне, должен вернуться и купить обычную способность 6-го уровня, прежде чем получить доступ к своей способности 7-го уровня.</p>`
    }
  },
  powers: [
    {
      level: 6, dots: '••••• •',
      name: { en: 'Projectile', ru: 'Снаряд' },
      description: {
        en: `<p>Despite the fact that a vampire with Celerity moves at incredible speeds, any bullets he fires or knives he throws while in this state don't move any faster than they normally would. Scientifically minded Kindred have been baffled by the phenomenon for centuries, but more pragmatic ones have found a way to work around it. Projectile enables a vampire to take his preternatural speed and transfer it into something he has thrown, fired, or launched.</p>`,
        ru: `<p>Несмотря на то, что вампир со Стремительностью может двигаться с невероятной скоростью, любые снаряды или ножи, которые он метает в этом состоянии, не движутся быстрее, чем обычно. Научно мыслящие Сородичи веками были озадачены этим явлением, но более прагматичные нашли способ обойти его. Способность «Снаряд» позволяет вампиру передать свою сверхъестественную скорость всему, что он бросил, выстрелил или запустил.</p>`
      },
      system: {
        en: `<p>Projectile requires the expenditure of a blood point. In addition, the player must decide how many levels of his character's Celerity he is putting into the speed of the launched object. Thus, a character with Celerity 6 in addition to Projectile could decide to put three dots' worth of speed into a knife he is throwing, and use the other three dots as dice or potential extra actions as per normal. Each dot of Celerity infused into a thrown object becomes an automatic success to the attack's damage roll, assuming the weapon or projectile actually hits.</p>`,
        ru: `<p>«Снаряд» требует траты пункта крови. Кроме того, игрок должен решить, сколько уровней Стремительности своего персонажа он вложит в скорость запускаемого объекта. Таким образом, персонаж со Стремительностью 6 в дополнение к «Снаряду» может решить вложить три очка скорости в метательный нож, а остальные три использовать в качестве кубиков или потенциальных дополнительных действий, как обычно. Каждое очко Стремительности, вложенное в метательный объект, автоматически добавляет один успех при броске урона, при условии, что оружие или снаряд действительно попадут в цель.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Flower of Death', ru: 'Цветок Смерти' },
      description: {
        en: `<p>In combat, speed kills. A proper application of Celerity in combat can turn even the meekest Cainite into a walking abattoir. How much more deadly, then, is a vampire with the ability to utilize his preternatural speed to the utmost in combat? Flower of Death allows a vampire to take his Celerity and apply it in full to each hand-to-hand or melee attack he makes.</p>`,
        ru: `<p>В бою скорость убивает. Правильное применение Стремительности в бою может превратить даже самого кроткого Каинита в ходячую бойню. Насколько же смертоносным может быть вампир, всецело использующий в бою свою сверхъестественную скорость? «Цветок Смерти» позволяет вампиру взять свою Стремительность и полностью вложить её в каждую производимую им рукопашную атаку или атаку холодным оружием.</p>`
      },
      system: {
        en: `<p>Flower of Death costs four blood points, but the spectacular effect is well worth it. Once the power is in effect, the vampire's bonus dice for Dexterity rolls get added to every dice pool for attack the character makes (even if the roll doesn't use Dexterity) until the end of the scene. Further, even if the Kindred uses some of his Celerity dots for extra actions during the scene, these extra dice are still available. The effect is limited to hand-to-hand or melee weapon attacks — firearms, bows, and other ranged weapons are excluded — but does grant the attacker additional dice for damage rolls.</p>
<p>Flower of Death is not cumulative — it is impossible to "layer" uses of the power over one another to create astronomical dice pools.</p>`,
        ru: `<p>«Цветок Смерти» стоит четыре пункта крови, но эффект того стоит. Как только эта способность начинает действовать, до конца сцены к запасу кубиков каждой производимой персонажем атаки добавляется число кубиков, равное значению его обычной Стремительности. Более того, даже если Сородич потратит несколько очков Стремительности на дополнительные действия, эти кубики всё ещё можно использовать для атак. Эффект применим лишь к рукопашным атакам и атакам холодным оружием — на стрелковое оружие, луки и так далее способность не распространяется — и даёт нападающему дополнительные кубики на броски урона.</p>
<p>«Цветок Смерти» не кумулятивен — невозможно «накопить» использования этой способности для получения астрономических запасов кубиков.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Zephyr', ru: 'Зефир' },
      illustrationAlt: {
        en: 'A Brujah races across the surface of a canal, leaving a trail of spray with each step.',
        ru: 'Бруха мчится по поверхности канала. За каждым её шагом взлетает фонтан брызг.'
      },
      description: {
        en: `<p>Zephyr produces an effect vaguely similar to one of the legendary comic book-style uses of enhanced speed, allowing its practitioner to run so fast he can run across water. Particularly successful applications of Zephyr allow a vampire to go so far as to run up walls and, in at least one recorded instance, across a ceiling.</p>`,
        ru: `<p>Зефир производит эффект, смутно напоминающий легендарную сверхскорость из комиксов, позволяя вампиру бежать настолько быстро, что он может бежать по воде. Особенно успешное применение «Зефира» позволяет вампиру настолько разогнаться, что он может взбегать по стенам, и, согласно как минимум одному письменному свидетельству, по потолку.</p>`
      },
      system: {
        en: `<p>Zephyr requires the expenditure of one point of blood and one point of Willpower. Unfortunately, Zephyr requires such extremes of concentration that it cannot be combined with any form of attack, or indeed with most any sort of action at all. If a character using Zephyr feels the need to do something else while moving at such tremendous speeds, a Willpower roll (difficulty 8) is required. Needless to say, botches at Zephyr speed can be spectacular in all the wrong ways.</p>
<p>Most times, a vampire moving at such a rate of speed is barely visible, appearing more as a vampire-shaped blur than anything else. Observers must succeed on a <strong>Perception + Alertness</strong> roll (difficulty 7) to get a decent look at a Kindred zooming past in this fashion.</p>`,
        ru: `<p>Для активации «Зефира» требуется пункт крови и пункт Силы Воли. К сожалению, «Зефир» требует настолько полной концентрации, что его невозможно совмещать с любой формой атаки или даже с большинством видов действий. Если персонаж, применяющий «Зефир», испытывает необходимость предпринять что-то кроме передвижения на столь ужасающей скорости, требуется бросок Силы Воли (сложность 8). Не стоит и говорить, что провал на скорости «Зефира» может быть весьма зрелищным — в самом неприятном смысле.</p>
<p>Как правило, вампир, передвигающийся с такой скоростью, едва видим и больше всего напоминает размытый след. Наблюдатели должны сделать успешный бросок <strong>Восприятие + Бдительность</strong> (сложность 7), чтобы хотя бы смутно заметить Сородича, промчавшегося мимо подобным образом.</p>`
      }
    }
  ]
});
