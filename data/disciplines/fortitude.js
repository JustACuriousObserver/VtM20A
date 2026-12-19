// fortitude: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('fortitude', {
  name: { en: 'Fortitude', ru: 'Стойкость' },
  clans: { en: 'Gangrel, Ravnos, Ventrue', ru: 'Вентру, Гангрел, Равнос' },
  bloodlines: { en: 'Anda, Blood Brothers, Cappadocians, Country Gangrel, Daughters of Cacophony, Gargoyles, Harbingers of Skulls, Lamia, Mariners, Ravnos Antitribu, Salubri, Salubri Antitribu, Samedi, Ventrue Antitribu, Wu Zao', ru: 'Анда, Братья Крови, Вентру-антитрибу, Горгульи, Дочери Какофонии, Каппадокийцы, Ламии, Мореходы, Предвестники Черепов, Равнос-антитрибу, Салюбри, Салюбри-антитрибу, Самеди, Сельские Гангрелы, У Цзао' },
  description: {
    en: `<p>Although all vampires have an unnatural constitution that makes them much sturdier than mortals, Fortitude bestows a resilience that would make an action movie hero envious. Vampires with this Discipline can shrug off agonizing trauma and make the most bone-shattering impact look like a flesh wound. The power even offers protection against the traditional banes of vampires, such as sunlight and fire, and the <strong>Gangrel</strong>, <strong>Ravnos</strong>, and <strong>Ventrue</strong> all find that edge incredibly useful.</p>
<p><strong>System:</strong> A character's rating in Fortitude adds to his Stamina for the purposes of soaking normal damage (bashing and lethal). A character with this Discipline may also use his dots in Fortitude to soak aggravated damage, though Kindred cannot normally soak things like vampire bites, werewolf claws, magical effects, fire, sunlight, or massive physical trauma.</p>`,
    ru: `<p>Хотя все вампиры обладают неестественно крепким телосложением, делающим их намного выносливее смертных, Стойкость дарует им такую выносливость, которой позавидовали бы даже герои боевиков. Вампиры с этой Дисциплиной могут легко переносить мучительные травмы, и даже самый сокрушительный удар будет выглядеть как обычная рана. Эта сила даже обеспечивает защиту от традиционных бедствий вампиров, таких как солнечный свет и огонь, и кланы <strong>Вентру</strong>, <strong>Гангрел</strong> и <strong>Равнос</strong> находят это преимущество невероятно полезным.</p>
<p><strong>Система:</strong> Значение Стойкости персонажа прибавляется к его Выносливости при поглощении обычного урона (ударного и летального). Персонаж, владеющий этой Дисциплиной, может также использовать свои точки в Стойкости для поглощения аггравированного урона, несмотря на то, что Сородичи обычно не могут поглощать повреждения от укусов вампиров, когтей оборотней, магических эффектов, огня, солнечного света или обширных физических травм.</p>`
  },
  specialSection: {
    title: {
      en: 'Fortitude 6+ — Elder Powers',
      ru: 'Стойкость 6+ — Способности Старейшин'
    },
    content: {
      en: `<p>Elder vampires progress in Fortitude in the same way as Celerity. They can increase their basic mastery of the Discipline or take an alternate power such as one of those detailed below.</p>`,
      ru: `<p>Старшие вампиры развивают Стойкость так же, как и Стремительность. Они могут повысить свой базовый уровень владения Дисциплиной или выбрать альтернативную способность, например, одну из тех, что описаны ниже.</p>`
    }
  },
  powers: [
    {
      level: 6, dots: '••••• •',
      name: { en: 'Personal Armor', ru: 'Личная Броня' },
      illustrationAlt: {
        en: 'A steel dagger shatters against a Ventrue’s bare palm, leaving his hand unscathed.',
        ru: 'Стальной клинок кинжала разлетается на осколки, не оставив ни царапины на раскрытой ладони Вентру.'
      },
      description: {
        en: `<p>Nobody likes to get hit, not even Cainites. The easiest way to ensure that one is not hit (or shot, or stabbed) repeatedly is to take the weapon with which one is assaulted away from one's attacker and break it. That's where Personal Armor comes in. This application of Fortitude, derived from one popular in the 12th century, causes anything that strikes a Kindred who employs Personal Armor to shatter on impact.</p>`,
        ru: `<p>Никто не любит, когда его бьют, даже каиниты. Самый простой способ обеспечить, чтобы тебя не били (или не стреляли, или не кололи) повторно — взять оружие, которым совершается нападение, и сломать его. Вот для этого и нужна «Личная Броня». Эта разновидность Стойкости, происходящая от способности, популярной в XII веке, заставляет всё, что бьёт по применяющему «Личную Броню» Сородичу, сломаться при ударе.</p>`
      },
      system: {
        en: `<p>With the expenditure of two blood points, a vampire can add preternatural hardness to his flesh. Every time an attack is made on the Kindred using Personal Armor (one which he fails to dodge), his player rolls Fortitude (difficulty 8). If the roll grants more successes than the attacker rolled, then the weapon used to make the attack shatters against the vampire's flesh. ("Magical" weapons may be resistant to this effect, at the Storyteller's discretion.) The vampire still takes normal damage if the attack is successful, even if the weapon shatters in the process, though this damage may be soaked. If the attack roll botches, any normal weapon automatically shatters.</p>
<p>A hand-to-hand attack causes the attacker equal damage to that suffered by the defender when Personal Armor comes into play. If the attacker misses entirely, she still takes one level of bashing damage.</p>
<p>The effects of this power last for the duration of the scene.</p>`,
        ru: `<p>Потратив два пункта крови, вампир может сделать свою плоть сверхъестественно твёрдой. Всякий раз, когда по Сородичу, использующему «Личную Броню» (и не уклонившемуся), производится атака, он делает бросок Стойкости (сложность 8). Если бросок даёт больше успехов, чем набрал атакующий, оружие, которым производилась атака, раскалывается о плоть вампира. (Фетиши, клейвы, «волшебные» мечи и тому подобное могут не поддаваться этому эффекту, по усмотрению Рассказчика.) Вампир по-прежнему получает обычный урон, если атака была успешной, даже если оружие в процессе ломается; этот урон по-прежнему можно поглощать. Если бросок атаки провален, любое обычное оружие автоматически ломается.</p>
<p>Рукопашные атаки наносят нападающему такой же урон, который получает обороняющийся, использующий «Личную Броню». Промахнувшись, нападающий получает один уровень ударных повреждений.</p>
<p>Эффекты этой способности действуют одну сцену.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Shared Strength', ru: 'Разделённая Сила' },
      description: {
        en: `<p>It's one thing to laugh off bullets, rather another to watch the ricochets mow down everyone around you. Many Kindred have wished, at one time or another, that they could lend their monstrous vitality to those around them. Those few vampires who have mastered Shared Strength can — if only for a little while.</p>`,
        ru: `<p>Одно дело — смеяться над пулями, и совсем другое — видеть, как рикошетом косит всех, кто стоит рядом с тобой. Многие Сородичи время от времени желали бы поделиться своей чудовищной жизнестойкостью с теми, кто их окружает. Немногочисленные вампиры, освоившие «Разделённую Силу», способны на это — пусть и ненадолго.</p>`
      },
      system: {
        en: `<p>Shared Strength duplicates a portion of a vampire's Fortitude (one dot for every point of blood the vampire spends) to another being. Activating the power requires a <strong>Stamina + Survival</strong> roll (difficulty 8, increased to 9 if the target is not a normal mortal), and the expenditure of a point of Willpower. Furthermore, the vampire must mark his target by pressing a drop of his blood onto the target's forehead. This stain remains visible as long as the power is in effect, the duration of which is determined by the initial roll.</p>
<p>The target of this power need not be willing to accept the benefit to receive it, and the bestowing vampire can end the effect at any time for no cost. A vampire can never bestow more levels of Fortitude than he himself possesses.</p>`,
        ru: `<p>«Разделённая Сила» передаёт часть Стойкости вампира (одну точку на каждый потраченный пункт крови) другому существу. Активация способности требует броска <strong>Выносливость + Выживание</strong> (сложность 8, увеличивается до 9, если цель — не простой смертный) и траты пункта Силы Воли. Кроме того, вампир должен пометить цель, выдавив каплю своей крови на её лоб. Метка остаётся видимой в течение всего времени, пока способность действует; продолжительность определяется количеством успехов в броске активации.</p>
<p>Получатель этой способности не обязан принимать дар добровольно, а даровавший вампир может прекратить эффект в любой момент бесплатно. Вампир не может подарить другому больше уровней «Стойкости», чем имеется у него самого.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Продолжительность'] },
        rows: {
          en: [
            ['1 success', 'One turn'],
            ['2 successes', 'One scene'],
            ['3 successes', 'One hour'],
            ['4 successes', 'One night'],
            ['5 successes', 'One week'],
            ['6 successes', 'One month'],
            ['7 successes', 'One year']
          ],
          ru: [
            ['1 успех', 'Один ход'],
            ['2 успеха', 'Одна сцена'],
            ['3 успеха', 'Один час'],
            ['4 успеха', 'Одна ночь'],
            ['5 успехов', 'Одна неделя'],
            ['6 успехов', 'Один месяц'],
            ['7 успехов', 'Один год']
          ]
        }
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Adamantine', ru: 'Адамантин' },
      description: {
        en: `<p>Adamantine functions as a more potent version of Personal Armor.</p>`,
        ru: `<p>«Адамантин» действует как более мощная разновидность «Личной Брони».</p>`
      },
      system: {
        en: `<p>This power mimics the effects of Personal Armor, save that the vampire who uses it takes no damage from attacks that shatter on her skin.</p>`,
        ru: `<p>Эта способность полностью копирует эффекты «Личной Брони» с той лишь разницей, что использующий её вампир не получает повреждений от атак, которые разбиваются о его плоть.</p>`
      }
    }
  ]
});
