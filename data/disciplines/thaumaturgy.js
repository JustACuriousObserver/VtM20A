// thaumaturgy: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('thaumaturgy', {
  name: { en: 'Thaumaturgy', ru: 'Тауматургия' },
  clans: { en: 'Tremere', ru: 'Тремер' },
  bloodlines: { en: 'Telyavelic Tremere, Tremere Antitribu', ru: 'Тельявельские Тремеры, Тремер-антитрибу' },
  description: {
    en: `<p>Thaumaturgy encompasses blood magic and other sorcerous arts available to Kindred. The Tremere Clan is best known for their possession (and jealous hoarding) of this Discipline. The Tremere created Thaumaturgy by combining mortal wizardry with the power of vampiric vitae, and as a result it is a versatile and powerful Discipline. Although there are whispers of the existence of Tremere antitribu in the Sabbat, other Clans in the Sword of Caine have also researched and developed access to such mystical might. Nevertheless, the Tremere of the Camarilla remain this Discipline’s masters.</p>
<p>Like Necromancy, the practice of Thaumaturgy is divided into paths and rituals. Thaumaturgical paths are applications of the vampire’s knowledge of blood magic, allowing her to create effects on a whim. Rituals are more formulaic in nature, most akin to ancient magical “spells.” Because so many different paths and rituals are available to the arcane Tremere, one never knows what to expect when confronted with a practitioner of this Discipline.</p>
<p>When a character first learns Thaumaturgy, the player selects a path for the character. That path is considered the character’s primary path, and she automatically receives one dot in it, as well as one Level One ritual. Thereafter, whenever the character increases her level in Thaumaturgy, her rating in the primary path increases by one as well. Additional rituals are learned separately, as part of a story; players need not pay experience points for their characters to learn rituals up to the level equal to their overall rating in Thaumaturgy, though they must find someone to teach the rituals in question. Path ratings never exceed 5, though the overall Thaumaturgy score may. If a character reaches a rating of 5 in her primary path and increases her Thaumaturgy score afterward, she may allocate her “free” path dot to a different path.</p>
<p>Many Kindred fear crossing the practitioners of Thaumaturgy. It is a very potent and mutable Discipline, and almost anything the Kindred wishes may be accomplished through its magic.</p>`,
    ru: `<p>Тауматургия объединяет магию крови и другие колдовские искусства, доступные Сородичам. Больше всего ею известен клан Тремер, который владеет этой Дисциплиной и ревниво её оберегает. Тремер создали Тауматургию, соединив смертное чародейство с силой вампирской витэ, и в результате она стала разносторонней и могущественной Дисциплиной. Хотя ходят слухи о существовании Тремер-антитрибу в Шабаше, другие кланы Меча Каина тоже исследовали эту мистическую мощь и получили к ней доступ. Тем не менее подлинными мастерами этой Дисциплины остаются Тремер Камарильи.</p>
<p>Как и Некромантия, Тауматургия делится на пути и ритуалы. Тауматургические пути — это применение знаний вампира о магии крови, позволяющее ему создавать эффекты по своему желанию. Ритуалы более формальны и больше всего похожи на древние магические «заклинания». Поскольку таинственным Тремер доступно так много путей и ритуалов, никогда не знаешь, чего ждать от того, кто владеет этой Дисциплиной.</p>
<p>Когда персонаж впервые изучает Тауматургию, игрок выбирает для него путь. Этот путь считается основным путём персонажа: персонаж автоматически получает в нём одну точку, а также один ритуал первого уровня. После этого всякий раз, когда персонаж повышает уровень Тауматургии, его рейтинг в основном пути тоже повышается на единицу. Дополнительные ритуалы изучаются отдельно, в ходе сюжета; игрокам не нужно платить опыт за ритуалы до уровня, равного общему рейтингу Тауматургии персонажа, но нужно найти того, кто научит этим ритуалам. Рейтинг пути никогда не превышает 5, хотя общий рейтинг Тауматургии может. Если персонаж достиг рейтинга 5 в основном пути и после этого повышает Тауматургию, он может направить «свободную» точку пути в другой путь.</p>
<p>Многие Сородичи боятся переходить дорогу тауматургам. Это очень могущественная и изменчивая Дисциплина, и её магией можно добиться почти всего, чего пожелает Сородич.</p>`
  },
  sections: [
    {
      title: { en: 'Thaumaturgical Paths', ru: 'Тауматургические пути' },
      content: {
        en: `<p>Paths define the types of magic a vampire can perform. A vampire typically learns his primary path from his sire, though it is not unknown for some vampires to study under many different tutors.</p>
<p>As mentioned before, the first path a character learns is considered her primary path and increases automatically as the character advances in the Discipline itself. Secondary paths may be learned once the character has acquired two or more dots in her primary path, and they must be raised separately with experience points. Furthermore, a character’s rating in her primary path must always be at least one dot higher than any of her secondary paths until she has mastered her primary path. Once the character has achieved the fifth level of her primary path, secondary paths may be increased to that level.</p>
<p>Each time the character invokes one of the powers of a Thaumaturgical path, the thaumaturge’s player must spend a blood point and make a Willpower roll against a difficulty equal to the power’s level +3. Only one success is required to invoke a path’s effect — path levels, not successes, govern the power of blood magic. Failure on this roll indicates that the magic fails. A botch causes some kind of loss or catastrophic backfire, such as losing a Willpower point (or dot!), spontaneous combustion, or accidentally letting a living statue run rampant. Thaumaturgy is an unforgiving art.</p>
<p>Various Sects and Clans have different access to each path, but unless the Storyteller decides otherwise, it is assumed the Tremere have some access to all of them. (“Having access” does not mean the same thing as “easily gained,” especially within the Tremere power structure.) The paths start with one of the most common (The Path of Blood), and thereafter are presented in alphabetical order. (The unusual “path” of Thaumaturgical Countermagic is also presented, although it is considered a separate Discipline – see <a href="disciplines.html#thaumaturgy/thaumaturgical-countermagic">Thaumaturgical Countermagic</a> for details.)</p>`,
        ru: `<p>Пути определяют, какую магию может творить вампир. Обычно основному пути вампир учится у своего сира, хотя бывает, что вампиры учатся у многих разных наставников.</p>
<p>Как уже говорилось, первый путь, который изучает персонаж, считается основным и растёт автоматически по мере того, как персонаж развивает саму Дисциплину. Второстепенные пути можно изучать, когда у персонажа есть две или больше точек в основном пути, и повышать их нужно отдельно, за опыт. Кроме того, пока персонаж не освоил основной путь полностью, рейтинг в нём всегда должен быть хотя бы на одну точку выше любого из второстепенных путей. Когда персонаж достигает пятого уровня основного пути, второстепенные пути можно повышать до этого же уровня.</p>
<p>Каждый раз, когда персонаж применяет одну из сил тауматургического пути, игрок тратит пункт крови и бросает Силу Воли со сложностью, равной уровню силы +3. Для применения эффекта пути нужен лишь один успех: силу магии крови определяют уровни пути, а не успехи. Неудача в этом броске означает, что магия не сработала. Провал оборачивается какой-либо потерей или катастрофической отдачей: например, потерей пункта (или точки!) Силы Воли, самовозгоранием или тем, что ожившая статуя вырвется на свободу и начнёт буйствовать. Тауматургия — беспощадное искусство.</p>
<p>У разных сект и кланов разный доступ к каждому пути, но если Рассказчик не решит иначе, считается, что у Тремер есть какой-то доступ ко всем. («Иметь доступ» не значит «легко получить», особенно в иерархии Тремер.) Пути начинаются с одного из самых распространённых (Путь Крови), а дальше идут в алфавитном порядке английских названий. (Приведён и необычный «путь» Тауматургической Контрмагии, хотя он считается отдельной Дисциплиной; подробности см. в разделе <a href="disciplines.html#thaumaturgy/thaumaturgical-countermagic">«Тауматургическая Контрмагия»</a>.)</p>`
      }
    }
  ],
  paths: [
    {
      name: { en: 'The Path of Blood', ru: 'Путь Крови' },
      description: {
        en: `<p>Almost every Tremere studies the Path of Blood as her primary path. It encompasses some of the most fundamental principles of Thaumaturgy, based as it is on the manipulation of Kindred vitae. If a player wishes to select another path as her character’s primary path, the Storyteller may require additional reasoning (though choosing a different path is by no means unheard of).</p>`,
        ru: `<p>Почти каждый Тремер изучает Путь Крови как основной. Он охватывает самые фундаментальные принципы Тауматургии, ведь основан на управлении витэ Сородичей. Если игрок хочет выбрать основным путём персонажа другой путь, Рассказчик может потребовать дополнительных обоснований (хотя выбор другого пути вовсе не редкость).</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'A Taste for Blood', ru: 'Вкус Крови' },
          description: {
            en: `<p>This power was developed as a means of testing a foe’s might — an extremely important ability in the tumultuous early nights of Clan Tremere. By merely touching the blood of his subject, the caster may determine how much vitae remains in the subject and, if the subject is a vampire, how recently he has fed, his approximate Generation and, with three or more successes, whether he has ever committed diablerie.</p>`,
            ru: `<p>Эта сила была создана, чтобы испытывать мощь врага, — крайне важная способность в бурные первые ночи клана Тремер. Лишь прикоснувшись к крови субъекта, заклинатель может определить, сколько витэ в нём осталось, а если субъект — вампир, то и как давно он питался, его примерное Поколение и, при трёх или больше успехах, совершал ли он когда-нибудь диаблери.</p>`
          },
          system: {
            en: `<p>The number of successes achieved on the roll determines how much information the thaumaturge gleans and how accurate it is.</p>`,
            ru: `<p>Число успехов в броске определяет, сколько сведений получает тауматург и насколько они точны.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Blood Rage', ru: 'Кровавая Ярость' },
          description: {
            en: `<p>This power allows a vampire to force another Kindred to expend blood against his will. The caster must touch her subject for this power to work, though only the lightest contact is necessary. A vampire affected by this power might feel a physical rush as the thaumaturge heightens his Physical Attributes, might find himself suddenly looking more human, or may even find himself on the brink of frenzy as his stores of vitae are mystically depleted.</p>`,
            ru: `<p>Эта сила позволяет вампиру заставить другого Сородича тратить кровь против его воли. Чтобы сила подействовала, заклинатель должен коснуться субъекта, хотя достаточно самого лёгкого прикосновения. Вампир под действием этой силы может ощутить физический прилив, когда тауматург повышает его Физические характеристики, может вдруг стать больше похож на человека или даже оказаться на грани Безумия, когда его запасы витэ мистически иссякают.</p>`
          },
          system: {
            en: `<p>Each success forces the subject to spend one blood point immediately in the way the caster desires (which must go towards some logical expenditure the target vampire could make, such as increasing Physical Attributes or powering Disciplines). Note that blood points forcibly spent in this manner may exceed the normal “per turn” maximum indicated by the victim’s Generation. Each success gained also increases the subject’s difficulty to resist frenzy by one. The thaumaturge may not use Blood Rage on herself to circumvent generational limits.</p>`,
            ru: `<p>Каждый успех заставляет субъекта немедленно потратить один пункт крови так, как хочет заклинатель (трата должна быть логичной, такой, которую мог бы сделать сам вампир: например, повышение Физических характеристик или питание Дисциплин). Учтите, что пункты крови, потраченные так принудительно, могут превышать обычный максимум «за ход», определяемый Поколением жертвы. Каждый успех также повышает на единицу сложность сопротивления Безумию для субъекта. Тауматург не может применять Кровавую Ярость к себе, чтобы обойти ограничения Поколения.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Blood of Potency', ru: 'Могущество Крови' },
          description: {
            en: `<p>The thaumaturge gains such control over his own blood that he may effectively “concentrate” it, making it more powerful for a short time. In effect, he may temporarily lower his own Generation with this power. This power may be used only once per night.</p>`,
            ru: `<p>Тауматург обретает такую власть над собственной кровью, что может, по сути, «сгустить» её, на короткое время сделав сильнее. Фактически он может с помощью этой силы временно понизить своё Поколение. Эту силу можно применять лишь раз за ночь.</p>`
          },
          system: {
            en: `<p>One success on the Willpower roll allows the character to lower his Generation by one step for one hour. Each additional success grants the Kindred either one step down in Generation or one hour of effect. Successes earned must be spent both to decrease the vampire’s Generation and to maintain the change (this power cannot be activated again until the original application wears off). If the vampire is diablerized while this power is in effect, it wears off immediately and the diablerist gains power appropriate to the caster’s actual Generation. Furthermore, any mortals Embraced by the thaumaturge are born to the Generation appropriate to their sire’s original Generation (e.g., a Tenth-Generation Tremere who has reduced his effective Generation to Eighth still produces Eleventh-Generation childer).</p>
<p>Once the effect wears off, any blood over the character’s blood pool maximum dilutes, leaving the character at his regular blood pool maximum. Thus, if a Twelfth-Generation Tremere (maximum blood pool of 11) decreased his Generation to Ninth (maximum blood pool 14), ingested 14 blood points, and had this much vitae in his system when the power wore off, his blood pool would immediately drop to 11.</p>`,
            ru: `<p>Один успех в броске Силы Воли позволяет персонажу понизить Поколение на одну ступень на один час. Каждый дополнительный успех даёт Сородичу либо ещё одну ступень Поколения, либо ещё час действия. Полученные успехи нужно распределить и на понижение Поколения, и на поддержание изменения (эту силу нельзя активировать снова, пока не закончится первое применение). Если вампира подвергают диаблери, пока действует эта сила, она немедленно прекращается, и диаблерист получает силу, соответствующую настоящему Поколению заклинателя. Кроме того, все смертные, обращённые тауматургом, рождаются в Поколении, соответствующем исходному Поколению сира (например, Тремер десятого Поколения, понизивший своё эффективное Поколение до восьмого, всё равно производит потомков одиннадцатого Поколения).</p>
<p>Когда эффект проходит, вся кровь сверх максимума запаса крови персонажа разжижается, и у персонажа остаётся его обычный максимум. Так, если Тремер двенадцатого Поколения (максимальный запас крови 11) понизил Поколение до девятого (максимальный запас крови 14), выпил 14 пунктов крови и имел столько витэ в организме, когда сила перестала действовать, его запас крови немедленно упадёт до 11.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Theft of Vitae', ru: 'Кража Витэ' },
          illustrationAlt: {
            en: 'A Tremere draws a stream of blood through the air from a man’s chest into his palm.',
            ru: 'Тремер вытягивает кровь из груди мужчины. Алая струя по воздуху течёт в ладонь чародея.'
          },
          description: {
            en: `<p>A thaumaturge using this power siphons vitae from her subject. She need never come in contact with the subject — blood literally streams out in a physical torrent from the subject to the Kindred (though it is often mystically absorbed and need not enter through the mouth).</p>`,
            ru: `<p>Тауматург, применяющий эту силу, выкачивает витэ из субъекта. Ей вовсе не нужно касаться субъекта: кровь буквально хлещет физическим потоком от субъекта к Сородичу (хотя часто она мистически впитывается, и ей не обязательно попадать через рот).</p>`
          },
          system: {
            en: `<p>The number of successes determines how many blood points the caster transfers from the subject. The subject must be visible to the thaumaturge and within 50 feet (15 meters). Using this power prevents the caster from being blood-bound, but otherwise counts as if the vampire ingested the blood herself. This power is spectacularly obvious, and Camarilla princes justifiably consider its public use a breach of the Masquerade.</p>`,
            ru: `<p>Число успехов определяет, сколько пунктов крови заклинатель забирает у субъекта. Субъект должен быть виден тауматургу и находиться в пределах 15 метров. Применение этой силы не создаёт Уз Крови для заклинателя, но в остальном считается, что вампир выпил эту кровь сам. Эта сила впечатляюще заметна, и князья Камарильи справедливо считают её публичное применение нарушением Маскарада.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Cauldron of Blood', ru: 'Котёл Крови' },
          description: {
            en: `<p>A thaumaturge using this power boils her subject’s blood in his veins like water on a stove. The Kindred must touch her subject, and it is this contact that simmers the subject’s blood. This power is always fatal to mortals, and causes great damage to even the mightiest vampires.</p>`,
            ru: `<p>Тауматург, применяющий эту силу, заставляет кровь субъекта закипеть в его жилах, как воду на плите. Сородич должен коснуться субъекта, и именно это прикосновение доводит кровь до кипения. Эта сила всегда смертельна для смертных и наносит огромный урон даже могущественнейшим вампирам.</p>`
          },
          system: {
            en: `<p>The number of successes gained determines how many blood points are brought to boil. The subject suffers one health level of aggravated damage for each point boiled (individuals with Fortitude may soak this damage using only their Fortitude dice). A single success kills any mortal, though some ghouls with access to Fortitude are said to have survived after soaking all of the aggravated damage.</p>`,
            ru: `<p>Число полученных успехов определяет, сколько пунктов крови закипает. Субъект получает один уровень аггравированного урона за каждый вскипевший пункт (персонажи со Стойкостью могут поглощать этот урон только кубиками Стойкости). Одного успеха достаточно, чтобы убить любого смертного, хотя говорят, что некоторые гули со Стойкостью выживали, поглотив весь аггравированный урон.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'Elemental Mastery', ru: 'Власть над Стихиями' },
      description: {
        en: `<p>This path allows a vampire limited control over and communion with inanimate objects. Elemental Mastery can only be used to affect the unliving — a vampire could not cause a tree to walk by using Animate the Unmoving, for instance. Thaumaturges who seek mastery over living things generally study paths such as <a href="disciplines.html#thaumaturgy/green-path">The Green Path</a>.</p>`,
        ru: `<p>Этот путь даёт вампиру ограниченную власть над неодушевлёнными предметами и возможность общаться с ними. Власть над Стихиями действует только на неживое: например, вампир не может заставить дерево ходить с помощью Оживления Неподвижного. Тауматурги, ищущие власти над живым, обычно изучают такие пути, как <a href="disciplines.html#thaumaturgy/green-path">Зелёный Путь</a>.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Elemental Strength', ru: 'Сила Стихий' },
          description: {
            en: `<p>The vampire can draw upon the strength and resilience of the earth, or of the objects around him, to increase his physical prowess without the need for large amounts of blood.</p>`,
            ru: `<p>Вампир может черпать силу и стойкость земли или окружающих предметов, чтобы повысить свою физическую мощь без больших затрат крови.</p>`
          },
          system: {
            en: `<p>The player allocates a total of three temporary bonus dots between the character’s Strength and Stamina. The number of successes on the roll to activate the power is the number of turns these dots remain. The player may spend a Willpower point to increase this duration by one turn. This power cannot be “stacked” — one application must expire before the next can be made.</p>`,
            ru: `<p>Игрок распределяет в общей сложности три временные бонусные точки между Силой и Выносливостью персонажа. Число успехов в броске активации равно числу ходов, в течение которых действуют эти точки. Игрок может потратить пункт Силы Воли, чтобы продлить действие на один ход. Эту силу нельзя «складывать»: одно применение должно закончиться, прежде чем можно будет сделать следующее.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Wooden Tongues', ru: 'Деревянные Языки' },
          description: {
            en: `<p>A vampire may speak, albeit in limited fashion, with the spirit of any inanimate object. The conversation may not be incredibly interesting, as most rocks and chairs have limited concern for what occurs around them, but the vampire can get at least a general impression of what the subject has “experienced.” Note that events which are significant to a vampire may not be the same events that interest a lawn gnome.</p>`,
            ru: `<p>Вампир может говорить, пусть и ограниченно, с духом любого неодушевлённого предмета. Беседа может оказаться не слишком увлекательной, ведь большинству камней и стульев мало дела до того, что происходит вокруг, но вампир может получить хотя бы общее представление о том, что субъект «пережил». Учтите, что события, значимые для вампира, могут не совпадать с теми, что интересуют садового гнома.</p>`
          },
          system: {
            en: `<p>The number of successes dictates the amount and relevance of the information that the character receives. One success may yield a boulder’s memory of a forest fire, while three may indicate that it remembers a shadowy figure running past, and five will cause the rock to relate a precise description of a local Gangrel.</p>`,
            ru: `<p>Число успехов определяет объём и ценность сведений, которые получает персонаж. Один успех может дать воспоминание валуна о лесном пожаре, три могут показать, что он помнит пробежавшую мимо тёмную фигуру, а пять заставят камень дать точное описание местного Гангрела.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Animate the Unmoving', ru: 'Оживление Неподвижного' },
          description: {
            en: `<p>Objects affected by this power move as the vampire using it dictates. An object cannot take an action that would be completely inconceivable for something with its form — for instance, a door could not leap from its hinges and carry someone across a street. However, seemingly solid objects can become flexible within reason: Barstools can run with their legs, guns can twist out of their owners’ hands or fire while holstered, and humanoid statues can move like normal humans.</p>`,
            ru: `<p>Предметы под действием этой силы движутся так, как велит применяющий её вампир. Предмет не может совершить действие, совершенно немыслимое для чего-то такой формы: например, дверь не может сорваться с петель и перенести кого-то через улицу. Однако на вид твёрдые предметы могут в разумных пределах становиться гибкими: барные табуреты могут бегать на ножках, оружие — выкручиваться из рук владельцев или стрелять из кобуры, а человекоподобные статуи — двигаться как обычные люди.</p>`
          },
          system: {
            en: `<p>This power requires the expenditure of a Willpower point with less than four successes on the roll. Each use of this power animates one object no larger than human-sized; the caster may simultaneously control a number of animate objects equal to his Intelligence rating. Objects animated by this power stay animated as long as they are within the caster’s line of sight or up to an hour, although the thaumaturge can take other actions during that time.</p>`,
            ru: `<p>Если в броске меньше четырёх успехов, эта сила требует траты пункта Силы Воли. Каждое применение силы оживляет один предмет не больше человека; заклинатель может одновременно управлять числом оживлённых предметов, равным его Интеллекту. Предметы, оживлённые этой силой, остаются оживлёнными, пока находятся в поле зрения заклинателя, но не дольше часа, хотя тауматург в это время может совершать другие действия.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Elemental Form', ru: 'Облик Стихии' },
          description: {
            en: `<p>The vampire can take the shape of any inanimate object of a mass roughly equal to her own. A desk, a statue, or a bicycle would be feasible, but a house or a pen would be beyond this power’s capacity.</p>`,
            ru: `<p>Вампир может принять облик любого неодушевлённого предмета примерно своей массы. Стол, статуя или велосипед — вполне возможно, но дом или ручка этой силе не по силам.</p>`
          },
          system: {
            en: `<p>The number of successes determines how completely the character takes the shape she wishes to counterfeit. At least three successes are required for the character to use her senses or Disciplines while in her altered form. This power lasts for the remainder of the night, although the character may return to her normal form at will.</p>`,
            ru: `<p>Число успехов определяет, насколько полно персонаж принимает облик, который хочет изобразить. Чтобы персонаж мог пользоваться чувствами или Дисциплинами в изменённом облике, нужно хотя бы три успеха. Сила действует до конца ночи, хотя персонаж может по желанию вернуться в свой обычный облик.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Summon Elemental', ru: 'Призыв Элементаля' },
          description: {
            en: `<p>A vampire may summon one of the traditional spirits of the elements: a salamander (fire), a sylph (air), a gnome (earth), or an undine (water). Some thaumaturges claim to have contacted elemental spirits of glass, electricity, blood, and even atomic energy, but such reports remain unconfirmed (even as their authors are summoned to Vienna for questioning). The caster may choose what type of elemental he wishes to summon and command.</p>`,
            ru: `<p>Вампир может призвать одного из традиционных духов стихий: саламандру (огонь), сильфа (воздух), гнома (земля) или ундину (вода). Некоторые тауматурги утверждают, что вступали в контакт с духами стекла, электричества, крови и даже атомной энергии, но эти сообщения остаются неподтверждёнными (а их авторов вызывают в Вену для допроса). Заклинатель может выбрать, какого элементаля он хочет призвать и подчинить.</p>`
          },
          system: {
            en: `<p>The character must be near some quantity of the classical element corresponding to the spirit he wishes to invoke. The spirit invoked may or may not actually follow the caster’s instructions once summoned, but generally will at least pay rough attention to what it’s being told to do. The number of successes gained on the Willpower roll determines the power level of the elemental.</p>
<p>The elemental has three dots in all Physical and Mental Attributes. One dot may be added to one of the elemental’s Physical Attributes for each success gained by the caster on the initial roll. The Storyteller should determine the elemental’s Abilities, attacks, and damage, and any special powers it has related to its element.</p>
<p>Once the elemental has been summoned, the thaumaturge must exert control over it. The more powerful the elemental, the more difficult a task this is. The player rolls <strong>Manipulation + Occult</strong> (difficulty of the number of successes scored on the casting roll + 4), and the number of successes determines the degree of control:</p>`,
            ru: `<p>Персонаж должен находиться рядом с каким-то количеством классической стихии, соответствующей духу, которого он хочет призвать. Призванный дух может следовать указаниям заклинателя, а может и нет, но обычно хотя бы примерно прислушивается к тому, что ему велят. Число успехов в броске Силы Воли определяет силу элементаля.</p>
<p>У элементаля по три точки во всех Физических и Ментальных характеристиках. За каждый успех заклинателя в первом броске можно добавить одну точку к одной из Физических характеристик элементаля. Рассказчик определяет Способности элементаля, его атаки, урон и любые особые силы, связанные с его стихией.</p>
<p>Призвав элементаля, тауматург должен подчинить его. Чем сильнее элементаль, тем это труднее. Игрок бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность равна числу успехов в броске призыва + 4), и число успехов определяет степень контроля:</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['Botch', 'The elemental immediately attacks the thaumaturge.'],
                  ['Failure', 'The elemental goes free and may attack anyone or leave the scene at the Storyteller’s discretion.'],
                  ['1 success', 'The elemental does not attack its summoner.'],
                  ['2 successes', 'The elemental behaves favorably toward the summoner and may perform a service in exchange for payment (determined by the Storyteller).'],
                  ['3 successes', 'The elemental performs one service, within reason.'],
                  ['4 successes', 'The elemental performs any one task for the caster that does not jeopardize its own existence.'],
                  ['5 successes', 'The elemental performs any task that the caster sets for it, even one that may take several nights to complete or that places its existence at risk.']
                ],
                ru: [
                  ['Провал', 'Элементаль немедленно нападает на тауматурга.'],
                  ['Неудача', 'Элементаль вырывается на свободу и может напасть на кого угодно или покинуть сцену на усмотрение Рассказчика.'],
                  ['1 успех', 'Элементаль не нападает на призвавшего.'],
                  ['2 успеха', 'Элементаль благосклонен к призвавшему и может оказать услугу за плату (её определяет Рассказчик).'],
                  ['3 успеха', 'Элементаль выполняет одну услугу в разумных пределах.'],
                  ['4 успеха', 'Элементаль выполняет для заклинателя любое одно задание, не угрожающее его собственному существованию.'],
                  ['5 успехов', 'Элементаль выполняет любое задание заклинателя, даже такое, на которое уйдёт несколько ночей или которое ставит под угрозу его существование.']
                ]
              }
            }
          ]
        }
      ]
    },
    {
      name: { en: 'The Green Path', ru: 'Зелёный Путь' },
      description: {
        en: `<p>The Green Path deals with the manipulation of plant matter of all sorts. Anything more complex than an algae bloom can theoretically be controlled through the appropriate application of this path. Ferns, roses, dandelions, and even ancient redwoods are all valid targets for this path’s powers, and living and dead plant matter are equally affected. While not as immediately impressive as some other more widely practiced paths, the Green Path (sometimes disparagingly referred to as “Botanical Mastery”) is as subtle and powerful as the natural world which it affects.</p>`,
        ru: `<p>Зелёный Путь посвящён управлению растительной материей всех видов. Теоретически с помощью этого пути можно управлять всем, что сложнее цветения водорослей. Папоротники, розы, одуванчики и даже древние секвойи — всё это подходящие цели для сил этого пути, и живая растительная материя поддаётся им так же, как мёртвая. Пусть Зелёный Путь (иногда пренебрежительно называемый «Властью над Ботаникой») и не так эффектен с первого взгляда, как некоторые более распространённые пути, он так же тонок и могуществен, как природный мир, на который он действует.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Herbal Wisdom', ru: 'Мудрость Трав' },
          description: {
            en: `<p>With a touch, a vampire can commune with the spirit of a plant. Conversations held in this manner are often cryptic but rewarding — the wisdom and experience of the spirits of some trees surpasses that of the oracles of legend. Crabgrass, on the other hand, rarely has much insight to offer, but might reveal the appearance of the last person who trod upon it.</p>`,
            ru: `<p>Прикосновением вампир может пообщаться с духом растения. Такие беседы часто загадочны, но полезны: мудрость и опыт духов некоторых деревьев превосходят мудрость легендарных оракулов. Пырей, напротив, редко может поделиться чем-то глубоким, но может описать внешность того, кто последним на него наступил.</p>`
          },
          system: {
            en: `<p>The number of successes rolled determines the amount of information that can be gained from the contact. Depending on the precise information that the vampire seeks, the Storyteller might require the player to roll <strong>Intelligence + Occult</strong> in order to interpret the results of the communication.</p>`,
            ru: `<p>Число успехов определяет, сколько сведений можно получить из контакта. В зависимости от того, какие именно сведения ищет вампир, Рассказчик может потребовать броска <strong>Интеллект + Оккультные Знания</strong>, чтобы истолковать результаты общения.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'Fleeting cryptic impressions'],
                  ['2 successes', 'One or two clear images'],
                  ['3 successes', 'A concise answer to a simple query'],
                  ['4 successes', 'A detailed response to one or more complex questions'],
                  ['5 successes', 'The sum total of the plant-spirit’s knowledge on a given subject']
                ],
                ru: [
                  ['1 успех', 'Мимолётные загадочные впечатления'],
                  ['2 успеха', 'Один-два ясных образа'],
                  ['3 успеха', 'Краткий ответ на простой вопрос'],
                  ['4 успеха', 'Подробный ответ на один или несколько сложных вопросов'],
                  ['5 успехов', 'Всё, что дух растения знает о данном предмете']
                ]
              }
            }
          ]
        },
        {
          level: 2, dots: '••',
          name: { en: 'Speed the Season’s Passing', ru: 'Ускорение Смены Времён Года' },
          description: {
            en: `<p>This power allows a thaumaturge to accelerate a plant’s growth, causing roses to bloom in a matter of minutes or trees to shoot up from saplings overnight. Alternately, she can speed a plant’s death and decay, withering grass and crumbling wooden stakes with but a touch.</p>`,
            ru: `<p>Эта сила позволяет тауматургу ускорить рост растения: розы распускаются за считаные минуты, а деревья за ночь вырастают из саженцев. Или же он может ускорить смерть и гниение растения, одним прикосновением иссушая траву и обращая в труху деревянные колья.</p>`
          },
          system: {
            en: `<p>The character touches the target plant. The player rolls normally, and the number of successes determines the amount of growth or decay. One success gives the plant a brief growth spurt or simulates the effects of harsh weather, while three noticeably enlarge or wither it. With five successes, a full-grown plant springs from a seed or crumbles to dust in a few minutes, and a tree sprouts fruit or begins decaying almost instantaneously. If this power is used in combat, three successes are needed to render a wooden weapon completely useless. Two successes suffice to weaken it, while five cause it to disintegrate in the wielder’s hand.</p>`,
            ru: `<p>Персонаж касается растения. Игрок бросает как обычно, и число успехов определяет степень роста или разложения. Один успех даёт растению краткий всплеск роста или имитирует действие суровой погоды, а три заметно увеличивают или иссушают его. При пяти успехах взрослое растение за несколько минут вырастает из семени или рассыпается в прах, а дерево почти мгновенно приносит плоды или начинает гнить. Если сила применяется в бою, чтобы сделать деревянное оружие совершенно бесполезным, нужно три успеха. Двух успехов достаточно, чтобы ослабить его, а пять заставляют его рассыпаться в руке владельца.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Dance of Vines', ru: 'Танец Лоз' },
          description: {
            en: `<p>The thaumaturge can animate a mass of vegetation up to his own size, using it for utilitarian or combat purposes with equal ease. Leaves can walk along a desktop, ivy can act as a scribe, and jungle creepers can strangle opponents. Intruders should beware of Tremere workshops that harbor potted rowan saplings.</p>`,
            ru: `<p>Тауматург может оживить массу растительности размером не больше себя и использовать её одинаково легко для хозяйственных или боевых целей. Листья могут ходить по столу, плющ — служить писцом, а лианы джунглей — душить противников. Незваным гостям стоит остерегаться мастерских Тремер, где растут в горшках саженцы рябины.</p>`
          },
          system: {
            en: `<p>Any total amount of vegetation with a mass less than or equal to the character’s own may be animated through this power. The plants stay active for one turn per success scored on the roll, and are under the complete control of the character. If used for combat purposes, the plants have Strength and Dexterity ratings each equal to half the character’s Willpower (rounded down) and Brawl ratings one lower than that of the character.</p>
<p>Dance of Vines cannot make plants uproot themselves and go stomping about. Even the most energetic vegetation is incapable of pulling out of the soil and walking under the effect of this power. However, 200 pounds (100 kilograms) of kudzu can cover a considerable area all by itself….</p>`,
            ru: `<p>Эта сила может оживить любое количество растительности общей массой не больше массы персонажа. Растения остаются активными один ход за каждый успех в броске и полностью подчиняются персонажу. В бою у растений Сила и Ловкость равны половине Силы Воли персонажа (с округлением вниз), а Борьба на единицу ниже, чем у персонажа.</p>
<p>Танец Лоз не может заставить растения вырваться с корнем и начать бродить. Даже самая энергичная растительность под действием этой силы не способна вырваться из почвы и пойти. Однако 100 килограммов кудзу могут и сами по себе покрыть немалую площадь…</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Verdant Haven', ru: 'Зелёное Убежище' },
          description: {
            en: `<p>This power weaves a temporary shelter out of a sufficient amount of plant matter. In addition to providing physical protection from the elements (and even sunlight), the Verdant Haven also establishes a mystical barrier which is nearly impassable to anyone the caster wishes to exclude. A Verdant Haven appears as a six-foot-tall (two-meter-tall) hemisphere of interlocked branches, leaves, and vines with no discernible opening, and even to the casual observer it appears to be an unnatural construction. Verdant Havens are rumored to have supernatural healing properties, but no Kindred have reported experiencing such benefits from a stay in one.</p>`,
            ru: `<p>Эта сила сплетает временное укрытие из достаточного количества растительной материи. Помимо физической защиты от непогоды (и даже от солнечного света), Зелёное Убежище создаёт мистический барьер, почти непреодолимый для всех, кого заклинатель хочет не пустить. Зелёное Убежище выглядит как двухметровая полусфера из сплетённых ветвей, листьев и лоз без видимого входа, и даже случайному наблюдателю видно, что это неестественное сооружение. Ходят слухи, что Зелёные Убежища обладают сверхъестественными целебными свойствами, но ни один Сородич не сообщал, что испытал такое на себе.</p>`
          },
          system: {
            en: `<p>A character must be standing in a heavily vegetated area to use this power. The Verdant Haven springs up around the character over the course of three turns. Once the haven is established, anyone wishing to enter the haven without the caster’s permission must achieve more than the caster’s original number of successes on a single roll of <strong>Wits + Survival</strong> (difficulty equal to the caster’s Willpower). The haven lasts until the next sunset, or until the caster dispels or leaves it. If the caster scored four or more successes, the haven is impenetrable to sunlight unless physically breached.</p>`,
            ru: `<p>Чтобы применить эту силу, персонаж должен стоять в месте с густой растительностью. Зелёное Убежище вырастает вокруг персонажа за три хода. Когда убежище готово, любой, кто хочет войти без разрешения заклинателя, должен получить в одном броске <strong>Сообразительность + Выживание</strong> (сложность равна Силе Воли заклинателя) больше успехов, чем заклинатель при создании. Убежище существует до следующего заката или пока заклинатель не развеет его или не покинет. Если заклинатель получил четыре или больше успехов, убежище непроницаемо для солнечного света, пока его физически не пробьют.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Awaken the Forest Giants', ru: 'Пробуждение Лесных Великанов' },
          description: {
            en: `<p>Entire trees can be animated by a master of the Green Path. Ancient oaks can be temporarily given the gift of movement, pulling their roots from the soil and shaking the ground with their steps. While not as versatile as elementals or other summoned spirits, trees brought to ponderous life via this power display awesome strength and resilience.</p>`,
            ru: `<p>Мастер Зелёного Пути может оживлять целые деревья. Древние дубы могут на время получить дар движения, вырывая корни из почвы и сотрясая землю своими шагами. Пусть деревья, пробуждённые к тяжеловесной жизни этой силой, не так разносторонни, как элементали или другие призванные духи, зато они проявляют потрясающую силу и стойкость.</p>`
          },
          system: {
            en: `<p>The character touches the tree to be animated. The player spends a blood point and rolls normally. If the roll succeeds, the player must spend a blood point for every success. The tree stays animated for one turn per success rolled; once this time expires, the tree puts its roots down wherever it stands and cannot be animated again until the next night. While animated, the tree follows the character’s verbal commands to the best of its ability. An animated tree has Strength and Stamina equal to the caster’s Thaumaturgy rating, Dexterity 2, and a Brawl rating equal to the caster’s own. It is immune to bashing damage, and all lethal damage dice pools are halved due to its size.</p>
<p>Once the animating energy leaves a tree, it puts down roots immediately, regardless of what it is currently standing on. A tree re-establishing itself in the soil can punch through concrete and asphalt to find nourishing dirt and water underneath, meaning that it is entirely possible for a sycamore to root itself in the middle of a road without any warning.</p>`,
            ru: `<p>Персонаж касается дерева, которое хочет оживить. Игрок тратит пункт крови и бросает как обычно. Если бросок успешен, игрок должен потратить по пункту крови за каждый успех. Дерево остаётся оживлённым один ход за каждый успех; когда время истекает, дерево пускает корни там, где стоит, и его нельзя оживить снова до следующей ночи. Ожившее дерево по мере сил выполняет устные приказы персонажа. Сила и Выносливость ожившего дерева равны рейтингу Тауматургии заклинателя, Ловкость — 2, а Борьба равна Борьбе заклинателя. Оно невосприимчиво к ударному урону, а все пулы кубиков летального урона против него уменьшаются вдвое из-за его размера.</p>
<p>Когда оживляющая энергия покидает дерево, оно немедленно пускает корни, на чём бы оно сейчас ни стояло. Укореняясь, дерево может пробить бетон и асфальт, чтобы добраться до питательной земли и воды под ними, так что платан вполне может без предупреждения укорениться посреди дороги.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'Hands of Destruction', ru: 'Руки Разрушения' },
      description: {
        en: `<p>This Path is practiced most commonly by the various thaumaturges of the Sabbat. Though it is not widely seen outside that Sect, a few Camarilla Tremere have managed to learn the secrets of this path over the centuries. The Hands of Destruction has an infamous history, and some Tremere refuse to practice it due to rumors that it is demonic in origin.</p>`,
        ru: `<p>Этот путь чаще всего практикуют различные тауматурги Шабаша. Хотя за пределами этой секты он встречается нечасто, нескольким Тремер Камарильи за столетия удалось постичь его тайны. У Рук Разрушения дурная история, и некоторые Тремер отказываются их практиковать из-за слухов о демоническом происхождении этого пути.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Decay', ru: 'Тлен' },
          description: {
            en: `<p>This power accelerates the decrepitude of its target, causing it to wither, rot, or otherwise break down. The target must be inanimate, though dead organic matter can be affected.</p>`,
            ru: `<p>Эта сила ускоряет ветшание цели, заставляя её увядать, гнить или иначе разрушаться. Цель должна быть неодушевлённой, хотя мёртвая органика тоже поддаётся.</p>`
          },
          system: {
            en: `<p>If the roll is successful, the inanimate object touched by the thaumaturge ages 10 years for every minute the Kindred touches it. If the vampire breaks physical contact and wishes to age the object again, another blood point must be spent and another roll must be made. This power does not affect vampires.</p>`,
            ru: `<p>При успешном броске неодушевлённый предмет, которого касается тауматург, стареет на 10 лет за каждую минуту прикосновения Сородича. Если вампир прерывает физический контакт и хочет снова состарить предмет, нужно потратить ещё один пункт крови и бросить снова. На вампиров эта сила не действует.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Gnarl Wood', ru: 'Искривление Дерева' },
          description: {
            en: `<p>This power warps and bends wooden objects. Though the wood is otherwise undamaged, this power often leaves the objects completely useless. This power may also be used to swell or contract wood, in addition to bending it into unwholesome shapes. Unlike other powers of this path, Gnarl Wood requires merely a glance rather than physical contact.</p>`,
            ru: `<p>Эта сила искривляет и гнёт деревянные предметы. Хотя в остальном дерево не повреждается, предметы после этой силы часто становятся совершенно бесполезными. Помимо искривления в уродливые формы, сила позволяет также раздувать или сжимать дерево. В отличие от других сил этого пути, Искривлению Дерева достаточно взгляда, а не физического контакта.</p>`
          },
          system: {
            en: `<p>Fifty pounds or twenty-five kilograms of visible wood may be gnarled for each blood point spent on this power (the thaumaturge may expend as much blood as she likes on this power, up to her per-turn generational maximum). It is also possible to warp multiple visible objects — like all the stakes a team of vampire-hunters wields.</p>`,
            ru: `<p>За каждый потраченный на эту силу пункт крови можно искривить 25 кг видимой древесины (тауматург может потратить на эту силу сколько угодно крови, в пределах своего максимума за ход по Поколению). Можно также искривить несколько видимых предметов сразу — например, все колья отряда охотников на вампиров.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Acidic Touch', ru: 'Едкое Касание' },
          description: {
            en: `<p>The vampire secretes a bilious, acidic fluid from any portion of his body. The viscous acid corrodes metal, destroys wood, and causes horrendous chemical burns to living tissue.</p>`,
            ru: `<p>Вампир выделяет из любой части тела желчную едкую жидкость. Вязкая кислота разъедает металл, разрушает дерево и оставляет на живых тканях ужасные химические ожоги.</p>`
          },
          system: {
            en: `<p>The player spends one blood point to create the acid — the blood literally transmutes into the volatile secretion. One blood point creates enough acid to burn through a quarter-inch or half a centimeter of steel plate or three inches (seven centimeters) of wood. The damage from an acid-augmented hand-to-hand attack is aggravated and costs one blood point per turn to use. A thaumaturge is immune to her own acidic touch.</p>`,
            ru: `<p>Игрок тратит один пункт крови, чтобы создать кислоту: кровь буквально превращается в летучий секрет. Одного пункта крови хватает на кислоту, прожигающую полсантиметра стальной пластины или семь сантиметров дерева. Урон от рукопашной атаки, усиленной кислотой, аггравированный, и такая атака стоит один пункт крови за ход. Тауматург невосприимчив к собственному едкому касанию.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Atrophy', ru: 'Атрофия' },
          description: {
            en: `<p>This power withers a victim’s limb, leaving only a desiccated, almost mummified husk of bone and skin. The effects are instantaneous; in mortals, they are also irreversible.</p>`,
            ru: `<p>Эта сила иссушает конечность жертвы, оставляя лишь высохшую, почти мумифицированную оболочку из костей и кожи. Эффект мгновенный, а у смертных ещё и необратимый.</p>`
          },
          system: {
            en: `<p>The victim may resist the effects of Atrophy by scoring three or more successes on a <strong>Stamina + Athletics</strong> roll (difficulty 8). Failure means the limb is permanently and completely crippled. Partial resistance is possible: One success indicates that the difficulty of any roll involving the use of the arm increases by two, though these effects are still permanent with regard to mortals. Two successes signify that difficulties increase by one. Vampires afflicted by this power may spend five blood points to rejuvenate atrophied limbs. Mortals are permanently crippled. This power affects only limbs or parts of limbs (arms, legs, hands); it does not work on victims’ heads, torsos, etc.</p>`,
            ru: `<p>Жертва может сопротивляться Атрофии, получив три или больше успехов в броске <strong>Выносливость + Атлетика</strong> (сложность 8). Неудача означает, что конечность навсегда и полностью искалечена. Возможно частичное сопротивление: один успех означает, что сложность всех бросков с использованием руки повышается на два, хотя для смертных этот эффект всё равно постоянен. Два успеха означают, что сложности повышаются на один. Вампиры под действием этой силы могут потратить пять пунктов крови, чтобы восстановить иссохшую конечность. Смертные остаются калеками навсегда. Сила действует только на конечности или их части (руки, ноги, кисти); на голову, туловище и т. п. она не действует.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Turn to Dust', ru: 'Обращение в Прах' },
          description: {
            en: `<p>This fearsome power accelerates decrepitude in its victims. Mortals literally age at the mere touch of a skilled thaumaturge, gaining decades in moments.</p>`,
            ru: `<p>Эта грозная сила ускоряет дряхление жертв. Смертные буквально стареют от одного прикосновения искусного тауматурга, за мгновения прибавляя десятилетия.</p>`
          },
          system: {
            en: `<p>Each success on the roll ages the victim by 10 years. A potential victim may resist with a <strong>Stamina + Courage</strong> roll (difficulty 8), but must accumulate more successes than the caster’s activation roll — it’s an all-or-nothing affair. If the victim succeeds, he does not age at all. If he does not acquire more successes than the thaumaturge, he ages the full amount. Obviously, this power, while it affects vampires, has no detrimental effect on them (they’re immortal). At most, a Kindred victim grows paler and withers slightly (-1 to Appearance) for one night.</p>`,
            ru: `<p>Каждый успех в броске старит жертву на 10 лет. Потенциальная жертва может сопротивляться броском <strong>Выносливость + Смелость</strong> (сложность 8), но должна набрать больше успехов, чем заклинатель в броске активации: тут всё или ничего. Если жертва преуспевает, она не стареет вовсе. Если она не набирает больше успехов, чем тауматург, то стареет полностью. Очевидно, что эта сила, хотя и действует на вампиров, не причиняет им вреда (они бессмертны). Самое большее, жертва-Сородич на одну ночь становится бледнее и слегка иссыхает (−1 к Внешности).</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Lure of Flames', ru: 'Зов Пламени' },
      description: {
        en: `<p>This path grants the thaumaturge the ability to conjure forth mystical flames — small fires at first, but skilled magicians may create great conflagrations. Fire created by this path is not “natural.” In fact, many vampires believe the flames to be conjured from Hell itself. The Lure of Flames is greatly feared, as fire is one of the surest ways to bring Final Death upon a vampire.</p>
<p>Fire conjured by The Lure of Flames must be released for it to have any effect. Thus, a “palm of flame” does not burn the vampire’s hand and cause an aggravated wound (nor does it cause the caster to frenzy) — it merely produces light. Once the flame has been released, however, it burns normally and the character has no control over it.</p>
<p><strong>System:</strong> The number of successes determines how accurately the vampire places the flame in his desired location (declared before the roll is made). One success is all that is necessary to conjure a flame in one’s hand, while five successes place a flame anywhere in the Kindred’s line of sight. Less successes mean that the flame appears somewhere at the Storyteller’s discretion — as a rough rule of thumb, the thaumaturge can accurately place a flame within 10 yards or meters of themselves per success.</p>
<p>Individual descriptions are not provided for each level of this path — fire is fire, after all (including potentially causing frenzy in other vampires witnessing it). The chart below describes the path level required to generate a specific amount of flame. To soak the damage at all, a vampire must have the Fortitude Discipline. Fire under the caster’s control does not harm the vampire or cause him to frenzy, but fires started as a result of the unnatural flame affect the thaumaturge normally.</p>`,
        ru: `<p>Этот путь даёт тауматургу способность вызывать мистическое пламя: сначала небольшие огоньки, но искусные маги могут создавать огромные пожары. Огонь, созданный этим путём, не «естественный». Многие вампиры даже считают, что это пламя вызывают из самого Ада. Зова Пламени очень боятся, ведь огонь — один из вернейших способов обречь вампира на Окончательную Смерть.</p>
<p>Чтобы пламя, вызванное Зовом Пламени, подействовало, его нужно выпустить. Так, «огонь в ладони» не обжигает руку вампира и не наносит аггравированной раны (и не вызывает у заклинателя Безумия) — он просто даёт свет. Однако когда пламя выпущено, оно горит как обычно, и персонаж больше им не управляет.</p>
<p><strong>Система:</strong> число успехов определяет, насколько точно вампир помещает пламя в нужное место (его объявляют до броска). Чтобы вызвать пламя в своей руке, достаточно одного успеха, а пять успехов помещают пламя в любую точку в поле зрения Сородича. При меньшем числе успехов пламя появляется где-то на усмотрение Рассказчика; по грубому правилу тауматург может точно поместить пламя в пределах 10 метров от себя за каждый успех.</p>
<p>Отдельные описания для каждого уровня этого пути не приводятся — огонь есть огонь (в том числе он может вызвать Безумие у других вампиров, которые его видят). Таблица ниже показывает, какой уровень пути нужен, чтобы создать определённое количество пламени. Чтобы вообще поглощать этот урон, вампиру нужна Дисциплина Стойкость. Огонь под контролем заклинателя не вредит ему и не вызывает у него Безумия, но пожары, начавшиеся от неестественного пламени, действуют на тауматурга как обычно.</p>`
      },
      sections: [
        {
          title: { en: 'Flame Levels', ru: 'Уровни пламени' },
          content: { en: '', ru: '' },
          tables: [
            {
              headers: {
                en: ['Level', 'Flame'],
                ru: ['Уровень', 'Пламя']
              },
              rows: {
                en: [
                  ['•', 'Candle (difficulty 3 to soak, one health level of aggravated damage/turn)'],
                  ['••', 'Palm of flame (difficulty 4 to soak, one health level of aggravated damage/turn)'],
                  ['•••', 'Campfire (difficulty 5 to soak, two health levels of aggravated damage/turn)'],
                  ['••••', 'Bonfire (difficulty 7 to soak, two health levels of aggravated damage/turn)'],
                  ['•••••', 'Inferno (difficulty 9 to soak, three health levels of aggravated damage/turn)']
                ],
                ru: [
                  ['•', 'Свеча (сложность поглощения 3, один уровень аггравированного урона за ход)'],
                  ['••', 'Огонь в ладони (сложность поглощения 4, один уровень аггравированного урона за ход)'],
                  ['•••', 'Костёр (сложность поглощения 5, два уровня аггравированного урона за ход)'],
                  ['••••', 'Большой костёр (сложность поглощения 7, два уровня аггравированного урона за ход)'],
                  ['•••••', 'Пекло (сложность поглощения 9, три уровня аггравированного урона за ход)']
                ]
              }
            }
          ]
        }
      ],
      powers: []
    },
    {
      name: { en: 'Neptune’s Might', ru: 'Мощь Нептуна' },
      description: {
        en: `<p>Vampires are rarely associated with the ocean in most mythologies, and most Kindred have nothing to do with water in large quantities simply because they have no reason to do so. Nevertheless, Neptune’s Might has enjoyed a small, but devoted, following for centuries among Camarilla thaumaturges. This path is based primarily around the manipulation of standing water, although some of its more disturbing effects depart from this principle.</p>
<p>Once a character reaches the third level of Neptune’s Might, the player may choose to specialize in either fresh water or salt water. Such specialization lowers all Neptune’s Might difficulties by one when dealing with the chosen medium but raises them by one when dealing with the opposite. Blood is considered neither fresh nor salty for this purpose, and difficulties in manipulating it are unaffected.</p>`,
        ru: `<p>В большинстве мифологий вампиров редко связывают с океаном, и большинство Сородичей не имеют дела с большими массами воды просто потому, что им незачем. Тем не менее у Мощи Нептуна уже много веков есть небольшой, но преданный круг последователей среди тауматургов Камарильи. Этот путь основан главным образом на управлении стоячей водой, хотя некоторые из самых тревожных его эффектов выходят за рамки этого принципа.</p>
<p>Когда персонаж достигает третьего уровня Мощи Нептуна, игрок может выбрать специализацию: пресная или солёная вода. Такая специализация снижает все сложности Мощи Нептуна на один при работе с выбранной средой, но повышает на один при работе с противоположной. Кровь для этой цели не считается ни пресной, ни солёной, и сложности управления ею не меняются.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Eyes of the Sea', ru: 'Глаза Моря' },
          description: {
            en: `<p>The thaumaturge may peer into a body of water and view events that have transpired on, in, or around it from the water’s perspective. Some older practitioners of this art claim that the vampire communes with the spirits of the waters when using this power; younger Kindred scoff at such claims.</p>`,
            ru: `<p>Тауматург может вглядеться в водоём и увидеть события, происходившие на нём, в нём или вокруг него, с точки зрения воды. Некоторые старшие мастера этого искусства утверждают, что, применяя эту силу, вампир общается с духами вод; молодые Сородичи над такими заявлениями посмеиваются.</p>`
          },
          system: {
            en: `<p>The number of successes rolled determines how far into the past the character can look.</p>`,
            ru: `<p>Число успехов определяет, как далеко в прошлое может заглянуть персонаж.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'One day'],
                  ['2 successes', 'One week'],
                  ['3 successes', 'One month'],
                  ['4 successes', 'One year'],
                  ['5 successes', '10 years']
                ],
                ru: [
                  ['1 успех', 'Один день'],
                  ['2 успеха', 'Одна неделя'],
                  ['3 успеха', 'Один месяц'],
                  ['4 успеха', 'Один год'],
                  ['5 успехов', '10 лет']
                ]
              },
              post: {
                en: `<p>The Storyteller may require a <strong>Perception + Occult</strong> roll for the character to discern very small details in the transmitted images. This power can only be used on standing water; lakes and puddles qualify, but oceans, rivers, sewers, and wine glasses do not.</p>`,
                ru: `<p>Рассказчик может потребовать броска <strong>Восприятие + Оккультные Знания</strong>, чтобы персонаж разглядел очень мелкие детали в передаваемых образах. Эту силу можно применять только к стоячей воде: озёра и лужи подходят, а океаны, реки, канализация и бокалы с вином — нет.</p>`
              }
            }
          ]
        },
        {
          level: 2, dots: '••',
          name: { en: 'Prison of Water', ru: 'Водяная Темница' },
          description: {
            en: `<p>The thaumaturge can command a sufficiently large quantity of water to animate itself and imprison a subject. This power requires a significant amount of fluid to be fully effective, although even a few gallons can be used to shape chains of animated water.</p>`,
            ru: `<p>Тауматург может приказать достаточно большому количеству воды ожить и заточить субъекта. Чтобы сила подействовала в полной мере, нужно много жидкости, хотя даже из нескольких вёдер воды можно сформировать цепи из ожившей воды.</p>`
          },
          system: {
            en: `<p>The number of successes scored on the roll is the number of successes the victim must score on a Strength roll (difficulty 8; Potence can add to this roll) to break free. A subject may be held in only one prison at a time, although the caster is free to invoke multiple uses of this power upon separate victims and may dissolve these prisons at will. If a sufficient quantity of water (at least a bathtub’s worth) is not present, the difficulty of the Willpower roll to activate this power is raised by one.</p>`,
            ru: `<p>Число успехов в броске — это число успехов, которое жертва должна получить в броске Силы (сложность 8; Могущество может добавляться к этому броску), чтобы вырваться. Субъект может находиться только в одной темнице за раз, но заклинатель может применять эту силу многократно к разным жертвам и по желанию растворять эти темницы. Если рядом нет достаточного количества воды (хотя бы с полную ванну), сложность броска Силы Воли для активации этой силы повышается на один.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Blood to Water', ru: 'Кровь в Воду' },
          description: {
            en: `<p>The thaumaturge has now attained enough power over water that she can transmute other liquids to this basic element. The most commonly seen use of this power is as an assault; with but a touch, the victim’s blood transforms to water, weakening vampires and killing mortals in moments.</p>`,
            ru: `<p>Тауматург обрёл такую власть над водой, что может превращать в эту основную стихию другие жидкости. Чаще всего эту силу применяют для нападения: одним прикосновением кровь жертвы превращается в воду, что ослабляет вампиров и за мгновения убивает смертных.</p>`
          },
          system: {
            en: `<p>The character must touch her intended victim. The player rolls Willpower normally. Each success converts one of the victim’s blood points to water. One success kills a mortal within minutes. Vampires who lose blood points to this power also suffer dice pool penalties as if they had received an equivalent number of health levels of injury. The water left in the target’s system by this attack evaporates out at a rate of one blood point’s worth per hour, but the lost blood does not return.</p>
<p>At the Storyteller’s discretion, other liquids may be turned to water with this power (the difficulty for such an action is reduced by one unless the substance is particularly dangerous or magical in nature). The character must still touch the substance or its container to use this power.</p>`,
            ru: `<p>Персонаж должен коснуться жертвы. Игрок бросает Силу Воли как обычно. Каждый успех превращает в воду один пункт крови жертвы. Один успех убивает смертного в течение нескольких минут. Вампиры, теряющие пункты крови от этой силы, также получают штрафы к пулам кубиков, как если бы получили столько же уровней урона. Вода, оставшаяся в организме цели после этой атаки, испаряется со скоростью один пункт крови в час, но потерянная кровь не возвращается.</p>
<p>На усмотрение Рассказчика этой силой можно превращать в воду и другие жидкости (сложность такого действия снижается на один, если вещество не особенно опасно и не магично по природе). Чтобы применить силу, персонаж всё равно должен коснуться вещества или его сосуда.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Flowing Wall', ru: 'Текучая Стена' },
          description: {
            en: `<p>Tales of vampires’ inability to cross running water may have derived in part from garbled accounts of this power in action. The thaumaturge can animate water to an even greater degree than is possible with the use of Prison of Water, commanding it to rise up to form a barrier impassable to almost any being.</p>`,
            ru: `<p>Рассказы о том, что вампиры не могут пересечь текущую воду, отчасти могли появиться из искажённых описаний этой силы в действии. Тауматург может оживлять воду в ещё большей степени, чем с помощью Водяной Темницы, приказывая ей подняться и образовать барьер, непреодолимый почти для любого существа.</p>`
          },
          system: {
            en: `<p>The character touches the surface of a standing body of water; the player spends three Willpower points and the normal required blood point and rolls normally. Successes are applied to both width and height of the wall; each success “buys” 10 feet/three meters in one dimension. The wall may be placed anywhere within the character’s line of sight, and must be formed in a straight line. The wall lasts until the next sunrise. It cannot be climbed, though it can be flown over. To pass through the barrier, any supernatural being (including beings trying to pass the wall on other levels of existence, such as ghosts) must score at least three successes on a single Willpower roll (difficulty 9).</p>`,
            ru: `<p>Персонаж касается поверхности стоячего водоёма; игрок тратит три пункта Силы Воли и обычный пункт крови и бросает как обычно. Успехи распределяются между шириной и высотой стены; каждый успех «покупает» 3 метра в одном измерении. Стену можно разместить где угодно в поле зрения персонажа, и она должна быть прямой. Стена стоит до следующего рассвета. На неё нельзя взобраться, но через неё можно перелететь. Чтобы пройти сквозь барьер, любое сверхъестественное существо (включая существ, пытающихся миновать стену на других планах бытия, например призраков) должно получить хотя бы три успеха в одном броске Силы Воли (сложность 9).</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Dehydrate', ru: 'Обезвоживание' },
          description: {
            en: `<p>At this level of mastery, the thaumaturge can directly attack living and unliving targets by removing the water from their bodies. Victims killed by this power leave behind hideous mummified corpses. This power can also be used for less aggressive purposes, such as drying out wet clothes — or evaporating puddles to keep other practitioners of this path from using them.</p>`,
            ru: `<p>На этом уровне мастерства тауматург может напрямую атаковать живые и неживые цели, извлекая воду из их тел. Жертвы, убитые этой силой, оставляют после себя жуткие мумифицированные трупы. Эту силу можно использовать и в менее агрессивных целях, например чтобы высушить мокрую одежду или испарить лужи, чтобы ими не могли воспользоваться другие мастера этого пути.</p>`
          },
          system: {
            en: `<p>This power can be used on any target in the character’s line of sight. The player rolls normally; the victim resists with a roll of <strong>Stamina + Fortitude</strong> (difficulty 9). Each success gained by the caster translates into one health level of lethal damage inflicted on the victim. This injury cannot be soaked (the resistance roll replaces soak for this attack) but can be healed normally. Vampires lose blood points instead of health levels, though if a vampire has no blood points this attack inflicts health level loss as it would against a mortal. The victim of this attack must also roll Courage (difficulty equal to the number of successes scored by the caster + 3) to be able to act on the turn following the attack; failure means he is overcome with agony and can do nothing.</p>`,
            ru: `<p>Эту силу можно применить к любой цели в поле зрения персонажа. Игрок бросает как обычно; жертва сопротивляется броском <strong>Выносливость + Стойкость</strong> (сложность 9). Каждый успех заклинателя наносит жертве один уровень летального урона. Этот урон нельзя поглотить (бросок сопротивления заменяет поглощение для этой атаки), но его можно залечить как обычно. Вампиры теряют пункты крови вместо уровней здоровья, но если у вампира нет пунктов крови, атака отнимает уровни здоровья, как у смертного. Жертва этой атаки также должна бросить Смелость (сложность равна числу успехов заклинателя + 3), чтобы действовать в ход после атаки; неудача означает, что её охватывает агония и она ничего не может сделать.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'Movement of the Mind', ru: 'Движение Разума' },
      description: {
        en: `<p>This path gives the thaumaturge the ability to move objects telekinetically through the mystic power of blood. At higher levels, even flight is possible (but be careful who sees you…). Objects under the character’s control may be manipulated as if she held them — they may be lifted, spun, juggled, or even “thrown,” though creating enough force to inflict actual damage requires mastery of at least the fourth level of this path. Some casters skilled in this path even use it to guard their havens, animating swords, axes, and firearms to ward off intruders. This path may frighten and disconcert onlookers.</p>
<p><strong>System:</strong> The number of successes indicates the duration of the caster’s control over the object (or subject). Each success allows one turn of manipulation, though the Kindred may attempt to maintain control after this time by making a new roll (she need not spend additional blood to maintain control). If the roll is successful, control is maintained. If a thaumaturge loses or relaxes control over an object and later manipulates it again, her player must spend another blood point, as a new attempt is being made. Five or more successes on the initial roll means the vampire can control the object for duration of the scene.</p>
<p>If this power is used to manipulate a living being, the subject may attempt to resist. In this case, the caster and the subject make opposed Willpower rolls each turn the control is exercised.</p>
<p>Like The Lure of Flames, individual power levels are not provided for this path — consult the chart below to see how much weight a thaumaturge may control. Once a Kindred reaches a rating of 3, she may levitate herself and “fly” at approximately running speed, no matter how much she weighs, though the weight restrictions apply if she manipulates other objects or subjects. Once a Kindred achieves 4, she may “throw” objects at a Strength equal to her level of mastery of this path.</p>`,
        ru: `<p>Этот путь даёт тауматургу способность телекинетически перемещать предметы мистической силой крови. На высших уровнях возможен даже полёт (но смотрите, кто вас видит…). Предметами под контролем персонажа можно управлять так, будто он держит их в руках: их можно поднимать, вращать, жонглировать ими и даже «бросать», хотя чтобы создать силу, способную нанести настоящий урон, нужно освоить хотя бы четвёртый уровень этого пути. Некоторые искусные в этом пути заклинатели даже охраняют с его помощью свои убежища, оживляя мечи, топоры и огнестрельное оружие, чтобы отгонять незваных гостей. Этот путь может пугать и смущать наблюдателей.</p>
<p><strong>Система:</strong> число успехов определяет, как долго заклинатель управляет предметом (или субъектом). Каждый успех даёт один ход управления, но по истечении этого времени Сородич может попытаться сохранить контроль новым броском (дополнительно тратить кровь для этого не нужно). Если бросок успешен, контроль сохраняется. Если тауматург теряет или ослабляет контроль над предметом, а потом снова управляет им, игрок должен потратить ещё один пункт крови, поскольку это новая попытка. Пять или больше успехов в первом броске означают, что вампир может управлять предметом всю сцену.</p>
<p>Если сила применяется к живому существу, субъект может попытаться сопротивляться. В этом случае заклинатель и субъект совершают состязательные броски Силы Воли каждый ход, пока длится контроль.</p>
<p>Как и для Зова Пламени, отдельные уровни силы для этого пути не приводятся: сколько веса может удержать тауматург, см. в таблице ниже. Достигнув рейтинга 3, Сородич может левитировать и «летать» примерно со скоростью бега, сколько бы он ни весил, хотя ограничения по весу действуют, если он управляет другими предметами или субъектами. Достигнув 4, Сородич может «бросать» предметы с Силой, равной его уровню владения этим путём.</p>`
      },
      sections: [
        {
          title: { en: 'Weight Chart', ru: 'Таблица веса' },
          content: { en: '', ru: '' },
          tables: [
            {
              headers: {
                en: ['Level', 'Weight'],
                ru: ['Уровень', 'Вес']
              },
              rows: {
                en: [
                  ['•', 'One pound/one-half kilogram'],
                  ['••', '20 pounds/10 kilograms'],
                  ['•••', '200 pounds/100 kilograms'],
                  ['••••', '500 pounds/250 kilograms'],
                  ['•••••', '1000 pounds/500 kilograms']
                ],
                ru: [
                  ['•', '0,5 кг'],
                  ['••', '10 кг'],
                  ['•••', '100 кг'],
                  ['••••', '250 кг'],
                  ['•••••', '500 кг']
                ]
              }
            }
          ]
        }
      ],
      powers: []
    },
    {
      name: { en: 'The Path of Conjuring', ru: 'Путь Сотворения' },
      description: {
        en: `<p>Invoking objects “out of thin air” has been a staple of occult and supernatural legend since long before the rise of the Tremere. This Thaumaturgical path enables powerful conjurations limited only by the mind of the practitioner.</p>
<p>Objects summoned via this path bear two distinct characteristics. They are uniformly “generic” in that each object summoned, if summoned again, would look exactly as it did at first. For example, a knife would be precisely the same knife if created twice; the two would be indistinguishable. Even a specific knife — the one a character’s father used to threaten her — would appear identical every time it was conjured. A rat would have repeated “tiled” patterns over its fur, and a garbage can would have a completely uniform fluted texture over its surface. Additionally, conjured objects bear no flaws: Weapons have no dents or scratches, tools have no distinguishing marks, and cellphones all look like they just came out of their packaging.</p>
<p>The limit on the size of conjured objects appears to be that of the conjurer: nothing larger than the thaumaturge can be created. The conjurer must also have some degree of familiarity with the object he wishes to call forth. Simply working from a picture or imagination calls for a higher difficulty, while objects with which the character is intimately familiar (such as the knife described above) may actually lower the difficulty, at the Storyteller’s discretion.</p>
<p>When a player rolls to conjure something, the successes gained on the roll indicate the quality of the summoned object. One success yields a shoddy, imperfect creation, while five successes garner the caster a nearly perfect replica.</p>`,
        ru: `<p>Вызывать предметы «из воздуха» было обычным делом в оккультных и сверхъестественных легендах задолго до возвышения Тремер. Этот тауматургический путь позволяет совершать могущественные сотворения, ограниченные лишь разумом мастера.</p>
<p>У предметов, вызванных этим путём, есть две характерные черты. Все они одинаково «типовые»: каждый вызванный предмет, если вызвать его снова, будет выглядеть точно так же, как в первый раз. Например, нож, созданный дважды, будет в точности тем же ножом; их не отличить друг от друга. Даже конкретный нож — тот, которым отец персонажа когда-то ему угрожал, — будет выглядеть одинаково при каждом сотворении. У крысы на шерсти будут повторяющиеся «плиточные» узоры, а мусорный бак будет покрыт совершенно однообразными рифлёными бороздками. Кроме того, у сотворённых предметов нет изъянов: на оружии нет вмятин и царапин, на инструментах нет отличительных отметин, а все мобильные телефоны выглядят так, будто их только что достали из упаковки.</p>
<p>Предел размера сотворённых предметов, похоже, равен размеру заклинателя: ничего крупнее тауматурга создать нельзя. Заклинатель также должен в какой-то мере знать предмет, который хочет вызвать. Работа по картинке или воображению повышает сложность, а предметы, которые персонаж знает очень близко (вроде ножа, описанного выше), на усмотрение Рассказчика могут даже снизить её.</p>
<p>Когда игрок бросает на сотворение, число успехов определяет качество вызванного предмета. Один успех даёт плохую, несовершенную вещь, а пять успехов — почти идеальную копию.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Summon the Simple Form', ru: 'Призыв Простой Формы' },
          description: {
            en: `<p>At this level of mastery, the conjurer may create simple, inanimate objects. The object cannot have any moving parts and may not be made of multiple materials. For example, the conjurer may summon a steel baton, a lead pipe, a wooden stake, or a chunk of granite.</p>`,
            ru: `<p>На этом уровне мастерства заклинатель может создавать простые неодушевлённые предметы. У предмета не может быть движущихся частей, и он не может состоять из нескольких материалов. Например, заклинатель может вызвать стальную дубинку, свинцовую трубу, деревянный кол или кусок гранита.</p>`
          },
          system: {
            en: `<p>Each turn the conjurer wishes to keep the object in existence, another Willpower point must be spent or the object vanishes.</p>`,
            ru: `<p>За каждый ход, в течение которого заклинатель хочет сохранить предмет, нужно тратить ещё один пункт Силы Воли, иначе предмет исчезает.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Permanency', ru: 'Постоянство' },
          description: {
            en: `<p>At this level, the conjurer no longer needs to pay Willpower costs to keep an object in existence. The object is permanent, though simple objects are still all that may be created.</p>`,
            ru: `<p>На этом уровне заклинателю больше не нужно тратить Силу Воли, чтобы сохранить предмет. Предмет становится постоянным, хотя создавать по-прежнему можно только простые предметы.</p>`
          },
          system: {
            en: `<p>The player must invest three blood points in an object to make it real.</p>`,
            ru: `<p>Чтобы сделать предмет настоящим, игрок должен вложить в него три пункта крови.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Magic of the Smith', ru: 'Магия Кузнеца' },
          description: {
            en: `<p>The Kindred may now conjure complex objects of multiple components and with moving parts. For example, the thaumaturge can create guns, bicycles, chainsaws, or cellphones.</p>`,
            ru: `<p>Теперь Сородич может сотворять сложные предметы из нескольких частей и с движущимися деталями. Например, тауматург может создать оружие, велосипеды, бензопилы или мобильные телефоны.</p>`
          },
          system: {
            en: `<p>Objects created via Magic of the Smith are automatically permanent and cost five blood points to conjure. Particularly complex items often require a Knowledge roll (Crafts, Science, Technology, etc.) in addition to the basic roll.</p>`,
            ru: `<p>Предметы, созданные Магией Кузнеца, автоматически постоянны, а их сотворение стоит пять пунктов крови. Для особенно сложных предметов помимо основного броска часто нужен бросок Знания (Ремесло, Наука, Технологии и т. п.).</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Reverse Conjuration', ru: 'Обратное Сотворение' },
          description: {
            en: `<p>This power allows the conjurer to “banish” into nonexistence any object previously called forth via this path.</p>`,
            ru: `<p>Эта сила позволяет заклинателю «изгнать» в небытие любой предмет, ранее вызванный этим путём.</p>`
          },
          system: {
            en: `<p>This is an extended success roll. The conjurer must accumulate as many successes as the original caster received when creating the object in question. This can also be used by the thaumaturge to banish object she created herself with this Path.</p>`,
            ru: `<p>Это продлённый бросок. Заклинатель должен набрать столько же успехов, сколько получил создатель предмета при его сотворении. Тауматург может использовать эту силу и чтобы изгнать предмет, который сам создал этим путём.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Power Over Life', ru: 'Власть над Жизнью' },
          description: {
            en: `<p>This power cannot create true life, though it can summon forth impressive simulacra. Creatures (and people) summoned with this power lack the free will to act on their own, mindlessly following the simple instructions of their conjurer instead. People created in this way can be subject to the use of the Dominate power <a href="disciplines.html#dominate/possession">Possession</a>, if desired.</p>`,
            ru: `<p>Эта сила не может создать настоящую жизнь, но может вызвать впечатляющие подобия. Существа (и люди), вызванные этой силой, лишены свободы воли и не могут действовать сами, бездумно выполняя простые указания своего создателя. При желании к людям, созданным так, можно применить силу Доминирования <a href="disciplines.html#dominate/possession">«Одержимость»</a>.</p>`
          },
          system: {
            en: `<p>The player spends 10 blood points. Imperfect and impermanent, creatures summoned via this path are too complex to exist for long. Within a week after their conjuration, the simulacra vanish into insubstantiality.</p>`,
            ru: `<p>Игрок тратит 10 пунктов крови. Несовершенные и непостоянные, существа, вызванные этим путём, слишком сложны, чтобы существовать долго. В течение недели после сотворения эти подобия растворяются в небытии.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Path of Corruption', ru: 'Путь Порчи' },
      description: {
        en: `<p>The origins of this path are hotly debated among those who are familiar with its intricacies. One theory holds that its secrets were taught to the Tremere by demons and that use of it brings the practitioner dangerously close to the infernal powers. A second opinion has been advanced that the Path of Corruption is a holdover from the days when Clan Tremere was still mortal. The third theory, and the most disturbing to the Tremere, is that the path originated with the Followers of Set, and that knowledge of its workings was sold to the Tremere for an unspecified price. This last rumor is vehemently denied by the Tremere, which automatically makes it a favorite topic of discussion when the matter comes up.</p>
<p>The Path of Corruption is primarily a mentally and spiritually oriented path centered on influencing the psyches of other individuals. It can be used neither to issue commands like Dominate nor to change emotions in the moment like Presence. Rather, it produces a gradual and subtle twisting of the subject’s actions, morals, and thought processes. This path deals intimately with deception and dark desires, and those who work through it must understand the hidden places of the heart. Accordingly, no character may have a higher rating in the Path of Corruption than he has in Subterfuge.</p>`,
        ru: `<p>О происхождении этого пути жарко спорят те, кто знаком с его тонкостями. Согласно одной теории, его тайнам Тремер научили демоны, и его применение опасно приближает мастера к инфернальным силам. Согласно другому мнению, Путь Порчи — пережиток тех времён, когда клан Тремер ещё был смертным. Третья теория, самая неприятная для Тремер, гласит, что путь возник у Последователей Сета и знание о нём было продано Тремер за неизвестную цену. Тремер яростно отрицают этот последний слух, отчего он автоматически становится любимой темой обсуждения, когда об этом заходит речь.</p>
<p>Путь Порчи направлен главным образом на разум и дух: он сосредоточен на влиянии на психику других. С его помощью нельзя ни отдавать приказы, как Доминированием, ни менять чувства в моменте, как Присутствием. Вместо этого он постепенно и незаметно искажает поступки, мораль и мышление субъекта. Этот путь тесно связан с обманом и тёмными желаниями, и те, кто им пользуется, должны понимать потаённые уголки сердца. Поэтому ни у одного персонажа рейтинг Пути Порчи не может быть выше его Хитрости.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Contradict', ru: 'Противоречие' },
          description: {
            en: `<p>The vampire can interrupt a subject’s thought processes, forcing the victim to reverse his current course of action. An Archon may be caused to execute a prisoner she was about to exonerate and release; a mortal lover might switch from gentle and caring to sadistic and demanding in the middle of an encounter. The results of Contradict are never precisely known to the thaumaturge in advance, but they always take the form of a more negative action than the subject had originally intended to perform.</p>`,
            ru: `<p>Вампир может прервать ход мыслей субъекта, заставив жертву повернуть свои действия вспять. Архонт может казнить пленника, которого собиралась оправдать и отпустить; смертный любовник может посреди свидания сменить нежность и заботу на садизм и требовательность. Тауматург никогда заранее точно не знает результатов Противоречия, но они всегда принимают форму поступка более дурного, чем тот, что субъект изначально собирался совершить.</p>`
          },
          system: {
            en: `<p>This power may be used on any subject within the character’s line of sight. The player rolls as per normal. The target rolls <strong>Perception + Subterfuge</strong> (difficulty equal to the number of successes scored by the caster + 2). Two successes allow the subject to realize that she is being influenced by some outside source. Three successes let her pinpoint the source of the effect. Four successes give her a moment of hesitation, neither performing her original action nor its inverse, while five allow her to carry through with the original action.</p>
<p>The Storyteller dictates what the subject’s precise reaction to this power is. Contradict cannot be used in combat or to affect other actions (at the Storyteller’s discretion) that are mainly physical and reflexive.</p>`,
            ru: `<p>Эту силу можно применить к любому субъекту в поле зрения персонажа. Игрок бросает как обычно. Цель бросает <strong>Восприятие + Хитрость</strong> (сложность равна числу успехов заклинателя + 2). Два успеха позволяют субъекту понять, что на него влияет кто-то извне. Три успеха позволяют ему определить источник воздействия. Четыре успеха дают ему миг колебания, когда он не совершает ни исходного действия, ни противоположного, а пять позволяют довести исходное действие до конца.</p>
<p>Точную реакцию субъекта на эту силу определяет Рассказчик. Противоречие нельзя применять в бою или (на усмотрение Рассказчика) к другим действиям, преимущественно физическим и рефлекторным.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Subvert', ru: 'Совращение' },
          description: {
            en: `<p>This power follows the same principle as does Contradict, the release of a subject’s dark, self-destructive side. However, Subvert’s effects are longer-lasting than the momentary flare of Contradiction. Under the influence of this power, victims act on their own suppressed temptations, pursuing agendas that their morals or self-control would forbid them to follow under normal circumstances.</p>`,
            ru: `<p>Эта сила следует тому же принципу, что и Противоречие: высвобождает тёмную, саморазрушительную сторону субъекта. Однако эффект Совращения длится дольше мгновенной вспышки Противоречия. Под действием этой силы жертвы поддаются собственным подавленным соблазнам, преследуя цели, которые в обычных обстоятельствах им запретили бы мораль или самоконтроль.</p>`
          },
          system: {
            en: `<p>This power requires the character to make <a href="disciplines.html#dominate/eye-contact">eye contact</a> with the intended victim. The player rolls normally. The target resists with a roll of <strong>Perception + Subterfuge</strong> (difficulty equal to the target’s <strong>Manipulation + Subterfuge</strong>). If the thaumaturge scores more successes, the victim becomes inclined to follow a repressed, shameful desire for the length of time described below.</p>`,
            ru: `<p>Для этой силы персонаж должен установить <a href="disciplines.html#dominate/eye-contact">зрительный контакт</a> с намеченной жертвой. Игрок бросает как обычно. Цель сопротивляется броском <strong>Восприятие + Хитрость</strong> (сложность равна <strong>Манипулированию + Хитрости</strong> цели). Если у тауматурга больше успехов, жертва склонна следовать подавленному постыдному желанию в течение времени, указанного ниже.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'Five minutes'],
                  ['2 successes', 'One hour'],
                  ['3 successes', 'One night'],
                  ['4 successes', 'Three nights'],
                  ['5 successes', 'One week']
                ],
                ru: [
                  ['1 успех', 'Пять минут'],
                  ['2 успеха', 'Один час'],
                  ['3 успеха', 'Одна ночь'],
                  ['4 успеха', 'Три ночи'],
                  ['5 успехов', 'Одна неделя']
                ]
              },
              post: {
                en: `<p>The Storyteller determines the precise desire or agenda that the victim follows. It should be in keeping with the Psychological Flaws that she possesses or with the negative aspects of her Nature (for example, a Loner desiring isolation to such an extent that she becomes violent if forced to attend a social function). The subject should not become fixated on following this new agenda at all times, but should occasionally be forced to spend a Willpower point if the opportunity to succumb arises and she wishes to resist the impulse.</p>`,
                ru: `<p>Точное желание или цель, которой следует жертва, определяет Рассказчик. Оно должно соответствовать её Психологическим Недостаткам или тёмным сторонам её Натуры (например, Одиночка жаждет уединения настолько, что становится агрессивной, если её заставляют пойти на светское мероприятие). Субъект не должен постоянно зацикливаться на новой цели, но время от времени, когда подворачивается возможность поддаться и он хочет устоять перед порывом, ему приходится тратить пункт Силы Воли.</p>`
              }
            }
          ]
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Dissociate', ru: 'Отчуждение' },
          description: {
            en: `<p>“Divide and conquer” is a maxim that is well-understood by the Tremere, and Dissociate is a powerful tool with which to divide the Clan’s enemies. This power is used to break the social ties of interpersonal relationships. Even the most passionate affair or the oldest friendship can be cooled through use of Dissociate, and weaker personal ties can be destroyed altogether.</p>`,
            ru: `<p>«Разделяй и властвуй» — принцип, который Тремер прекрасно понимают, и Отчуждение — мощное средство, чтобы разделять врагов клана. Эта сила разрывает социальные связи между людьми. Даже самый страстный роман или самую давнюю дружбу можно остудить с помощью Отчуждения, а более слабые личные связи — разрушить вовсе.</p>`
          },
          system: {
            en: `<p>The character must touch the target. The player rolls normally. The target resists with a Willpower roll (difficulty of the thaumaturge’s <strong>Manipulation + Empathy</strong>). The victim loses three dice from all Social rolls for a period of time determined by the number of successes gained by the caster:</p>`,
            ru: `<p>Персонаж должен коснуться цели. Игрок бросает как обычно. Цель сопротивляется броском Силы Воли (сложность равна <strong>Манипулированию + Эмпатии</strong> тауматурга). Жертва теряет три кубика во всех Социальных бросках на время, определяемое числом успехов заклинателя:</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'Five minutes'],
                  ['2 successes', 'One hour'],
                  ['3 successes', 'One night'],
                  ['4 successes', 'Three nights'],
                  ['5 successes', 'One week']
                ],
                ru: [
                  ['1 успех', 'Пять минут'],
                  ['2 успеха', 'Один час'],
                  ['3 успеха', 'Одна ночь'],
                  ['4 успеха', 'Три ночи'],
                  ['5 успехов', 'Одна неделя']
                ]
              },
              post: {
                en: `<p>This penalty applies to all rolls that rely on Social Attributes, even those required for the use of Disciplines. If this power is used on a character who has participated in the Vaulderie or a similar ritual, that character’s Vinculum ratings are reduced by three for the duration of Dissociate’s effect.</p>
<p>Dissociate’s primary effect falls under roleplaying rather than game mechanics. Victims of this power should be played as withdrawn, suspicious, and emotionally distant. The Storyteller should feel free to require a Willpower point expenditure for a player who does not follow these guidelines.</p>`,
                ru: `<p>Этот штраф применяется ко всем броскам, основанным на Социальных характеристиках, даже к тем, что нужны для применения Дисциплин. Если сила применяется к персонажу, участвовавшему в Вольдери или похожем ритуале, его рейтинги Винкулума снижаются на три на время действия Отчуждения.</p>
<p>Главный эффект Отчуждения относится скорее к отыгрышу, чем к игровой механике. Жертв этой силы следует отыгрывать замкнутыми, подозрительными и эмоционально отстранёнными. Рассказчик может потребовать траты пункта Силы Воли от игрока, который не следует этим указаниям.</p>`
              }
            }
          ]
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Addiction', ru: 'Пристрастие' },
          description: {
            en: `<p>This power is a much stronger and more potentially damaging form of Subvert. Addiction creates just that in the victim. By simply exposing the target to a particular sensation, substance, or action, the caster creates a powerful psychological dependence. Many thaumaturges ensure that their victims become addicted to substances or thrills that only the mystic can provide, thus creating both a source of income and potential blackmail material.</p>`,
            ru: `<p>Эта сила — гораздо более сильная и потенциально разрушительная форма Совращения. Пристрастие создаёт у жертвы именно пристрастие. Просто познакомив цель с определённым ощущением, веществом или действием, заклинатель создаёт сильную психологическую зависимость. Многие тауматурги следят за тем, чтобы их жертвы пристрастились к веществам или острым ощущениям, которые может дать только сам мистик, создавая так и источник дохода, и возможный материал для шантажа.</p>`
          },
          system: {
            en: `<p>The subject must encounter or be exposed to the sensation, substance, or action to which the character wants to addict him. The thaumaturge then touches his target. The player rolls normally; the victim resists with a Self-Control/Instinct roll (difficulty equal to the number of successes scored by the caster + 3). Failure gives the subject an instant addiction to that object.</p>
<p>An addicted character must get his fix at least once a night. Every night that he goes without satisfying his desire imposes a cumulative penalty of one die on all of his dice pools (to a minimum pool of one die). The victim must roll Self-Control/Instinct (difficulty 8) every time he is confronted with the object of his addiction and wishes to keep from indulging. Addiction lasts for a number of weeks equal to the thaumaturge’s Manipulation score.</p>
<p>An individual may try to break the effects of Addiction. This requires an extended Self-Control/Instinct roll (difficulty of the caster’s <strong>Manipulation + Subterfuge</strong>), with one roll made per night. The addict must accumulate a number of successes equal to three times the number of successes scored by the caster. The victim may not indulge in his addiction over the time needed to accumulate these successes. If he does so, all accumulated successes are lost and he must begin anew on the next night. Note that the Self-Control/Instinct dice pool is reduced every night that the victim goes without feeding his addiction.</p>`,
            ru: `<p>Субъект должен столкнуться с ощущением, веществом или действием, к которому персонаж хочет его пристрастить, или подвергнуться его воздействию. Затем тауматург касается цели. Игрок бросает как обычно; жертва сопротивляется броском Самоконтроля/Инстинкта (сложность равна числу успехов заклинателя + 3). Неудача мгновенно вызывает у субъекта пристрастие к этому объекту.</p>
<p>Персонаж с пристрастием должен получать свою «дозу» хотя бы раз за ночь. Каждая ночь без удовлетворения желания даёт накопительный штраф в один кубик ко всем его пулам кубиков (минимум до одного кубика). Жертва должна бросать Самоконтроль/Инстинкт (сложность 8) каждый раз, когда сталкивается с объектом своего пристрастия и хочет удержаться. Пристрастие длится число недель, равное Манипулированию тауматурга.</p>
<p>Персонаж может попытаться избавиться от Пристрастия. Для этого нужен продлённый бросок Самоконтроля/Инстинкта (сложность равна <strong>Манипулированию + Хитрости</strong> заклинателя), по одному броску за ночь. Жертва должна набрать втрое больше успехов, чем получил заклинатель. Пока набираются эти успехи, жертва не может предаваться своему пристрастию. Если она это делает, все накопленные успехи пропадают, и начинать приходится заново со следующей ночи. Учтите, что пул кубиков Самоконтроля/Инстинкта уменьшается каждую ночь, когда жертва не утоляет своё пристрастие.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Dependence', ru: 'Зависимость' },
          description: {
            en: `<p>Many former pawns of Clan Tremere claim to have felt a strange sensation similar to depression when not in the presence of their masters. This is usually attributed to the blood bond, but is sometimes the result of the vampire’s mastery of Dependence. The final power of the Path of Corruption enables the vampire to tie her victim’s soul to her own, engendering feelings of lethargy and helplessness when the victim is not in her presence or acting to further her desires.</p>`,
            ru: `<p>Многие бывшие пешки клана Тремер утверждают, что вдали от своих хозяев испытывали странное чувство, похожее на подавленность. Обычно это объясняют Узами Крови, но иногда это результат мастерства вампира в Зависимости. Последняя сила Пути Порчи позволяет вампиру привязать душу жертвы к своей, вызывая у жертвы вялость и беспомощность, когда та не рядом с ним и не действует ради его желаний.</p>`
          },
          system: {
            en: `<p>The character engages the target in conversation. The player rolls normally. The victim rolls Self-Control/Instinct (difficulty equals the number of successes scored by the caster + 3). Failure means that the victim’s psyche has been subtly bonded to that of the thaumaturge for one night per success rolled by the caster.</p>
<p>A bonded victim is no less likely to attack his controller, and feels no particular positive emotions toward her. However, he is psychologically addicted to her presence, and suffers a one-die penalty to all rolls when he is not around her or performing tasks for her. Additionally, he is much less resistant to her commands, and his dice pools are halved when he attempts to resist her Dominate, Presence (or other mental or emotional control powers), or mundane Social rolls. Finally, he is unable to regain Willpower when he is not in the thaumaturge’s presence.</p>`,
            ru: `<p>Персонаж вовлекает цель в разговор. Игрок бросает как обычно. Жертва бросает Самоконтроль/Инстинкт (сложность равна числу успехов заклинателя + 3). Неудача означает, что психика жертвы незаметно привязана к психике тауматурга на одну ночь за каждый успех заклинателя.</p>
<p>Привязанная жертва не менее склонна напасть на своего хозяина и не испытывает к нему особых тёплых чувств. Однако она психологически зависима от его присутствия и получает штраф в один кубик ко всем броскам, когда она не рядом с ним и не выполняет его поручений. Кроме того, она гораздо слабее сопротивляется его приказам: её пулы кубиков уменьшаются вдвое, когда она пытается сопротивляться его Доминированию, Присутствию (или другим силам контроля над разумом и чувствами) или обычным Социальным броскам. Наконец, она не может восстанавливать Силу Воли, когда тауматурга нет рядом.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Path of Mars', ru: 'Путь Марса' },
      description: {
        en: `<p>Those rare Sabbat who have retained Thaumaturgical talents have turned their focus to the assistance of the Sect in times of war. This path has proven useful, turning the tides of several confrontations with elder vampires. The path adopts a very martial stance, whereas other blood magics tend to have subtler, less violent effects. It is rumored that some Camarilla Tremere have learned this path, but very few of them have the right temperament to wield this path effectively.</p>`,
        ru: `<p>Те немногие члены Шабаша, что сохранили тауматургические таланты, сосредоточились на помощи секте в военное время. Этот путь доказал свою пользу, переломив ход нескольких столкновений со старейшинами. Путь очень воинственен, тогда как другие виды магии крови обычно дают более тонкие и менее жестокие эффекты. Ходят слухи, что этот путь освоили и некоторые Тремер Камарильи, но лишь у очень немногих из них подходящий нрав, чтобы владеть им по-настоящему.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'War Cry', ru: 'Боевой Клич' },
          description: {
            en: `<p>A vampire on the attack can focus his will, making him less susceptible to battle fear or the powers of the undead. The vampire shouts a primal scream to start the effect, though some thaumaturges have been known to paint their faces or cut themselves open instead.</p>`,
            ru: `<p>Атакующий вампир может сосредоточить волю, становясь менее подвержен страху в бою и силам немёртвых. Чтобы запустить эффект, вампир издаёт первобытный крик, хотя некоторые тауматурги вместо этого раскрашивают лица или режут себя.</p>`
          },
          system: {
            en: `<p>For the duration of one scene, the vampire adds one to his Courage Trait. Additionally, for the purposes of hostile effects, his Willpower is considered to be one higher (though this bonus applies only to the Trait itself, not the Willpower pool). A character may only gain the benefits of War Cry once per scene.</p>`,
            ru: `<p>На одну сцену вампир прибавляет единицу к своей Смелости. Кроме того, против враждебных эффектов его Сила Воли считается на единицу выше (хотя этот бонус касается только самой характеристики, а не запаса Силы Воли). Персонаж может получить преимущества Боевого Клича только раз за сцену.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Strike True', ru: 'Верный Удар' },
          description: {
            en: `<p>The vampire makes a single attack, guided by the unholy power of her Blood. This attack strikes its foe infallibly.</p>`,
            ru: `<p>Вампир совершает одну атаку, направляемую нечестивой силой его Крови. Эта атака безошибочно поражает врага.</p>`
          },
          system: {
            en: `<p>By invoking this power, the player need not roll to see if the vampire’s attack hits — it does, automatically. Only Melee or Brawl attacks may be made in this manner. These attacks are considered to be one-success attacks; they offer no additional damage dice. Also, they may be dodged, blocked, or parried normally, and the defender needs only one success (as the attacks’ number of success is assumed to be one). Strike True has no effect if attempted on multiple attacks (dice pool splits) in a single turn from one character.</p>`,
            ru: `<p>При применении этой силы игроку не нужно бросать, чтобы узнать, попала ли атака вампира, — она попадает автоматически. Так можно совершать только атаки Ближнего боя или Борьбы. Такие атаки считаются атаками с одним успехом и не дают дополнительных кубиков урона. Кроме того, от них можно, как обычно, уклониться, их можно блокировать или парировать, и защищающемуся нужен лишь один успех (поскольку число успехов атаки считается равным одному). Верный Удар не действует, если персонаж пытается применить его к нескольким атакам (с разделением пула кубиков) за один ход.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Wind Dance', ru: 'Танец Ветра' },
          description: {
            en: `<p>The thaumaturge invokes the power of the winds, moving in a blur. She gains a preternatural edge in avoiding her enemies’ blows, moving out of their way before the enemy has a chance to throw them.</p>`,
            ru: `<p>Тауматург призывает силу ветров и движется размытым пятном. Он получает сверхъестественное преимущество в уклонении от ударов врагов, уходя с их пути прежде, чем враг успеет их нанести.</p>`
          },
          system: {
            en: `<p>The player can dodge any number of attacks with her full dice pool in a single turn. This advantage applies only to dodges — if the character wishes to attack and dodge, the player must still split her dice pool. This power lasts for one scene.</p>`,
            ru: `<p>Игрок может уклоняться от любого числа атак за ход полным пулом кубиков. Это преимущество касается только уклонений: если персонаж хочет и атаковать, и уклоняться, игроку всё равно нужно разделить пул кубиков. Сила действует одну сцену.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Fearless Heart', ru: 'Бесстрашное Сердце' },
          description: {
            en: `<p>The vampire temporarily augments his abilities as a warrior. Through the mystical powers of blood magic, the character becomes a potent fighting force.</p>`,
            ru: `<p>Вампир временно усиливает свои воинские способности. Мистической силой магии крови персонаж становится грозной боевой силой.</p>`
          },
          system: {
            en: `<p>Fearless Heart grants the vampire an extra point in each of the Physical Attributes (Strength, Dexterity, and Stamina). These Traits may not exceed their generational maximums, though the player may use blood points to push the character’s Traits even higher. The effects last for one scene, and a character may gain its benefits only once per scene. The vampire must spend two hours in a calm and restful state following the use of Fearless Heart, or lose a blood point every 15 minutes until he rests.</p>`,
            ru: `<p>Бесстрашное Сердце даёт вампиру дополнительную точку в каждой Физической характеристике (Сила, Ловкость и Выносливость). Эти характеристики не могут превышать максимум Поколения, но игрок может тратить пункты крови, чтобы поднять их ещё выше. Эффект длится одну сцену, и персонаж может получить его преимущества только раз за сцену. После применения Бесстрашного Сердца вампир должен провести два часа в спокойствии и покое, иначе он теряет пункт крови каждые 15 минут, пока не отдохнёт.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Comrades at Arms', ru: 'Товарищи по Оружию' },
          description: {
            en: `<p>This ability extends the power of the previous abilities in the path. It allows any of the earlier effects to be applied to a group such as a pack or War Party.</p>`,
            ru: `<p>Эта способность расширяет действие предыдущих способностей пути. Она позволяет применить любой из прежних эффектов к группе, например к стае или военному походу.</p>`
          },
          system: {
            en: `<p>The player chooses one of the lower-level powers in the path, invoking it as normal. Afterward, he touches another character and (if the roll for Comrades at Arms is successful) bestows the benefit on her as well. The same power may be delivered to any number of packmates, as long as the rolls for Comrades at Arms are successful and the thaumaturge pays the appropriate blood costs.</p>`,
            ru: `<p>Игрок выбирает одну из сил пути более низкого уровня и применяет её как обычно. После этого он касается другого персонажа и (если бросок Товарищей по Оружию успешен) дарует эффект и ему. Одну и ту же силу можно передать любому числу соратников по стае, пока броски Товарищей по Оружию успешны и тауматург платит нужную цену кровью.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Path of Technomancy', ru: 'Путь Техномантии' },
      description: {
        en: `<p>The newest path to be accepted by the Tremere hierarchy as part of the Clan’s official body of knowledge, the Path of Technomancy is a relatively recent innovation, developed in the latter half of the 20th century. The path focuses on the control of electronic devices, from cellphones to laptops, and its proponents maintain that it is a prime example of the versatility of Thaumaturgy with regards to a changing world. More conservative Tremere, however, state that mixing Tremere magic with mortal science borders on treason or even blasphemy, and some European Regents have gone so far as to declare knowledge of Technomancy grounds for expulsion from their chantries. The Inner Council did approve the introduction of the path into the Clan’s grimoires, but has yet to voice any opinion on the conservative opposition to Technomancy.</p>`,
        ru: `<p>Путь Техномантии — самый новый путь, который иерархия Тремер признала частью официального свода знаний клана; это сравнительно недавнее изобретение, созданное во второй половине XX века. Путь посвящён управлению электронными устройствами, от мобильных телефонов до ноутбуков, и его сторонники утверждают, что он — яркий пример того, как гибко Тауматургия приспосабливается к меняющемуся миру. Однако более консервативные Тремер заявляют, что смешение магии Тремер со смертной наукой граничит с изменой или даже кощунством, а некоторые европейские Регенты зашли так далеко, что объявили знание Техномантии основанием для изгнания из своих капелл. Внутренний Совет одобрил включение пути в гримуары клана, но пока никак не высказался о консервативной оппозиции Техномантии.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Analyze', ru: 'Анализ' },
          description: {
            en: `<p>Mortals are constantly developing new innovations, and any vampire who would work Technomancy must be able to understand that upon which he practices his magic. The most basic power of this path allows the thaumaturge to project his perceptions into a device, granting him a temporary understanding of its purpose, the principles of its functioning, and its means of operation. This does not grant permanent knowledge, only a momentary flash of insight which fades within minutes.</p>`,
            ru: `<p>Смертные постоянно придумывают новое, и вампир, который хочет заниматься Техномантией, должен понимать то, к чему применяет свою магию. Самая простая сила этого пути позволяет тауматургу направить своё восприятие в устройство, временно понимая его назначение, принципы работы и способы управления. Это не даёт постоянных знаний, лишь мгновенную вспышку озарения, которая угасает за несколько минут.</p>`
          },
          system: {
            en: `<p>A character must touch the device in order to apply this power. The number of successes rolled determines how well the character understands this particular piece of equipment. One success allows a basic knowledge (on/off and simple functions), while three successes grant competence in operating the device, and five successes show the character the full range of the device’s potential. The knowledge lasts for a number of minutes equal to the character’s Intelligence.</p>
<p>This power can also be used to understand a non-physical technological innovation — generally a piece of software — at +2 difficulty. The character must touch the computer on which the software is installed — simply holding the flash drive or CD-ROM is not enough. Software applied remotely to a device (such as through an app store) also cannot be analyzed until it is installed.</p>`,
            ru: `<p>Чтобы применить эту силу, персонаж должен коснуться устройства. Число успехов определяет, насколько хорошо персонаж понимает именно это оборудование. Один успех даёт базовые знания (включение/выключение и простые функции), три успеха позволяют уверенно пользоваться устройством, а пять открывают персонажу все его возможности. Знание сохраняется число минут, равное Интеллекту персонажа.</p>
<p>Эту силу можно также применять, чтобы понять нефизическое технологическое изобретение (обычно программу), со сложностью +2. Персонаж должен коснуться компьютера, на котором установлена программа: просто держать флешку или компакт-диск недостаточно. Программу, установленную на устройство удалённо (например, через магазин приложений), тоже нельзя проанализировать, пока она не установлена.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Burnout', ru: 'Выгорание' },
          description: {
            en: `<p>It is usually easier to destroy than to create, and sensitive electronics are no exception to this rule. Burnout is used to cause a device’s power supply (either internal or external) to surge, damaging or destroying the target. Burnout cannot be used to directly injure another individual, although the sudden destruction of a pacemaker or a car’s fuel injection control chip can certainly create a health hazard.</p>`,
            ru: `<p>Обычно разрушать легче, чем создавать, и чувствительная электроника — не исключение. Выгорание вызывает скачок в источнике питания устройства (внутреннем или внешнем), повреждая или уничтожая цель. Выгоранием нельзя напрямую ранить другого человека, хотя внезапное уничтожение кардиостимулятора или чипа управления впрыском топлива в машине, безусловно, может угрожать здоровью.</p>`
          },
          system: {
            en: `<p>A character can use this power at a range of up to 10 times her Willpower in yards or meters, although a +1 difficulty is applied if she is not touching the target item. The number of successes determines the extent of the damage:</p>`,
            ru: `<p>Персонаж может применить эту силу на расстоянии до десятикратной Силы Воли в метрах, но если он не касается предмета, сложность повышается на +1. Число успехов определяет степень повреждения:</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'Momentary interruption of operation (one turn), but no permanent damage.'],
                  ['2 successes', 'Significant loss of function; +1 difficulty to use using the device for the rest of the scene.'],
                  ['3 successes', 'The device breaks and is inoperable until repaired.'],
                  ['4 successes', 'Even after repairs, the device’s capabilities are diminished (permanent +1 difficulty to use).'],
                  ['5 successes', 'The equipment is a total write-off; completely unsalvageable.']
                ],
                ru: [
                  ['1 успех', 'Кратковременный сбой в работе (один ход), но без постоянных повреждений.'],
                  ['2 успеха', 'Значительная потеря функций; +1 к сложности использования устройства до конца сцены.'],
                  ['3 успеха', 'Устройство ломается и не работает до ремонта.'],
                  ['4 успеха', 'Даже после ремонта возможности устройства снижены (постоянная +1 к сложности использования).'],
                  ['5 успехов', 'Оборудование полностью списано: восстановлению не подлежит.']
                ]
              },
              post: {
                en: `<p>Large enough systems, such as a server cluster or a passenger aircraft, impose a +2 to +4 difficulty (at Storyteller discretion) to affect with this power. Additionally, some systems, such as military and banking networks, may be protected against power surges and spikes, and thus possess one to five dice (Storyteller discretion again) to roll to resist this power. Each success on this roll (difficulty 6) takes away one success from the Thaumaturgy roll.</p>
<p>Burnout may be used to destroy electronic data storage, in which case three successes destroy all information on the target item, and five erase it beyond any hope of non-magical recovery.</p>`,
                ru: `<p>Достаточно крупные системы, например серверный кластер или пассажирский самолёт, повышают сложность воздействия этой силой на +2…+4 (на усмотрение Рассказчика). Кроме того, некоторые системы, например военные и банковские сети, могут быть защищены от скачков напряжения и поэтому бросают от одного до пяти кубиков (снова на усмотрение Рассказчика), чтобы сопротивляться этой силе. Каждый успех в этом броске (сложность 6) отнимает один успех у броска Тауматургии.</p>
<p>Выгорание можно применить для уничтожения электронных носителей данных: в этом случае три успеха уничтожают всю информацию на предмете, а пять стирают её так, что её уже не восстановить немагическими средствами.</p>`
              }
            }
          ]
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Encrypt/Decrypt', ru: 'Шифрование/Дешифровка' },
          description: {
            en: `<p>Electronic security is a paramount concern of governments and corporations alike. Those thaumaturges who are techno-savvy enough to understand the issues at stake have become quite enamored of this power, which allows them to scramble a device’s controls mystically, making it inaccessible to anyone else. Encrypt/Decrypt also works on electronic media; a DVD under the influence of this power displays just snow and static if played back without the owner’s approval. Some neonates have taken to calling this power “DRM.”</p>`,
            ru: `<p>Электронная безопасность — первостепенная забота и правительств, и корпораций. Тауматурги, достаточно сведущие в технике, чтобы понимать, что стоит на кону, очень полюбили эту силу: она позволяет мистически запутать управление устройством, сделав его недоступным для всех остальных. Шифрование/Дешифровка действует и на электронные носители: DVD под действием этой силы показывает лишь «снег» и помехи, если его воспроизводят без одобрения владельца. Некоторые неонаты прозвали эту силу «DRM».</p>`
          },
          system: {
            en: `<p>The character touches the device or data container that he wishes to encrypt. The player rolls normally. The number of successes scored is applied as a difficulty modifier for anyone who attempts to use the protected equipment or access the scrambled information without the assistance of the character. The caster can dispel the effect at any time by touching the target item and spending a point of Willpower.</p>
<p>This power may also be used to counter another thaumaturge’s use of Encrypt/Decrypt. The player rolls at +1 difficulty; each success negates one of the “owner’s.”</p>
<p>The effects of Encrypt/Decrypt last for a number of weeks equal to the character’s permanent Willpower rating.</p>`,
            ru: `<p>Персонаж касается устройства или носителя данных, который хочет зашифровать. Игрок бросает как обычно. Число успехов становится модификатором сложности для любого, кто пытается пользоваться защищённым оборудованием или получить доступ к зашифрованным сведениям без помощи персонажа. Заклинатель может в любой момент снять эффект, коснувшись предмета и потратив пункт Силы Воли.</p>
<p>Эту силу можно также применять против Шифрования/Дешифровки другого тауматурга. Игрок бросает со сложностью +1; каждый успех отменяет один успех «владельца».</p>
<p>Эффект Шифрования/Дешифровки длится число недель, равное постоянной Силе Воли персонажа.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Remote Access', ru: 'Удалённый Доступ' },
          description: {
            en: `<p>With this power, a skilled thaumaturge can bypass the need for physical contact to operate a device. This is not a form of telekinesis; the vampire does not manipulate the item’s controls, but rather touches it directly with the power of his mind.</p>`,
            ru: `<p>С помощью этой силы искусный тауматург может управлять устройством без физического контакта. Это не телекинез: вампир не нажимает на кнопки предмета, а касается его напрямую силой своего разума.</p>`
          },
          system: {
            en: `<p>This power may be used on any electronic device within the character’s line of sight. The number of successes rolled is the maximum number of dice from any relevant Ability that the character may use while remotely controlling the device. (For instance, if Fritz has Technology 5 and scores three successes while using Remote Access on a keypad lock, he can only apply three dots of his Technology rating to any rolls that he makes through any use of the power.) Remote Access lasts for a number of turns equal to the number of successes rolled, and can only be used on one item at a time.</p>
<p>If an item is destroyed while under the effects of Remote Access, the character takes five dice of bashing damage due to the shock of having his perceptions rudely shunted back into his own body.</p>`,
            ru: `<p>Эту силу можно применить к любому электронному устройству в поле зрения персонажа. Число успехов — это максимальное число кубиков любой подходящей Способности, которое персонаж может использовать, управляя устройством удалённо. (Например, если у Фрица Технологии 5 и он получил три успеха, применяя Удалённый Доступ к кодовому замку, то во всех бросках через эту силу он может использовать только три точки Технологий.) Удалённый Доступ длится число ходов, равное числу успехов, и одновременно его можно применять только к одному предмету.</p>
<p>Если предмет уничтожен, пока на него действует Удалённый Доступ, персонаж получает пять кубиков ударного урона от шока, когда его восприятие грубо отбрасывает обратно в тело.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Telecommute', ru: 'Телекоммутация' },
          description: {
            en: `<p>A progressive derivation of Remote Access, Telecommute allows a thaumaturge to project her consciousness into the Internet, sending her mind through network connections as fast as they can transfer her. While immersed in the network, she can use any other Technomancy power on the devices with which she makes contact.</p>`,
            ru: `<p>Телекоммутация, развитие Удалённого Доступа, позволяет тауматургу перенести своё сознание в Интернет и отправлять разум по сетевым соединениям так быстро, как они способны его передать. Погрузившись в сеть, он может применять любую другую силу Техномантии к устройствам, с которыми соприкасается.</p>`
          },
          system: {
            en: `<p>The character touches any form of communications device: a cellphone, 3G-equipped netbook, Wi-Fi tablet, or anything else that is connected directly or indirectly to the Internet. The player rolls normally and spends a Willpower point. Telecommute lasts for five minutes per success rolled, and may be extended by 10 minutes with the expenditure of another Willpower point. The number of successes indicates the maximum range that the character can project her consciousness away from her body:</p>`,
            ru: `<p>Персонаж касается любого средства связи: мобильного телефона, нетбука с 3G, планшета с Wi-Fi или чего угодно ещё, что прямо или косвенно подключено к Интернету. Игрок бросает как обычно и тратит пункт Силы Воли. Телекоммутация длится пять минут за каждый успех, и её можно продлить на 10 минут, потратив ещё один пункт Силы Воли. Число успехов определяет, на какое максимальное расстояние персонаж может удалить своё сознание от тела:</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', '25 miles/40 kilometers'],
                  ['2 successes', '250 miles/400 kilometers'],
                  ['3 successes', '1000 miles/1500 kilometers'],
                  ['4 successes', '5000 miles/8000 kilometers'],
                  ['5 successes', 'Anywhere in the world']
                ],
                ru: [
                  ['1 успех', '40 километров'],
                  ['2 успеха', '400 километров'],
                  ['3 успеха', '1500 километров'],
                  ['4 успеха', '8000 километров'],
                  ['5 успехов', 'Куда угодно в мире']
                ]
              },
              post: {
                en: `<p>While in the network, the character can apply any other Path of Technomancy power to any device or data with which she comes in contact. A loss of connection, either through the destruction of a part of the network or simply a loss of cell signal, hurls her consciousness back to her body and inflicts eight dice of bashing damage.</p>
<p>A character traveling through the Internet by means of this power can use her Path of Technomancy powers at a normal difficulty. Using any other abilities or powers while engaged thus is done at a +2 difficulty.</p>`,
                ru: `<p>Находясь в сети, персонаж может применять любую другую силу Пути Техномантии к любому устройству или данным, с которыми соприкасается. Потеря соединения, будь то из-за разрушения части сети или просто пропавшего сигнала сотовой связи, отбрасывает его сознание обратно в тело и наносит восемь кубиков ударного урона.</p>
<p>Персонаж, путешествующий по Интернету с помощью этой силы, может применять силы Пути Техномантии с обычной сложностью. Все прочие способности и силы в это время применяются со сложностью +2.</p>`
              }
            }
          ]
        }
      ]
    },
    {
      name: { en: 'The Path of the Father’s Vengeance', ru: 'Путь Мести Отца' },
      description: {
        en: `<p>This path, based loosely on a powerful thaumaturge’s interpretations of the Book of Nod, devotes itself to delivering justice to the race of Cainites. Each power supposedly has some precedent in the parables of the ancient book, and focuses on teaching the lessons of Caine via the power of blood magic. Use of this path is hotly debated in the Sabbat, as some consider it tantamount to claiming to hold Caine’s right over all vampires oneself. Camarilla vampires don’t have the same knowledge of the Book of Nod that the Sabbat do, but the path is not entirely unheard of in Tremere chantries.</p>
<p>The power of this path comes not only from the magic of blood, but also incantation of verses from the Book of Nod. For any of these powers to take effect, the caster must speak the actual condemnation. For example, to invoke the third-level power, the caster must state plainly to his target that she may eat only ashes. The subject must generally be able to hear the caster for these powers to take effect, though writing them and showing them to the subject will do.</p>
<p>These powers apply to vampires only. They do not affect mortals, ghouls, or any other supernatural creatures.</p>`,
        ru: `<p>Этот путь, вольно основанный на толкованиях Книги Нода одним могущественным тауматургом, посвящён тому, чтобы вершить правосудие над родом Каинитов. У каждой силы якобы есть прецедент в притчах древней книги, и все они направлены на то, чтобы преподавать уроки Каина силой магии крови. Применение этого пути вызывает жаркие споры в Шабаше: некоторые считают его равносильным притязанию на право Каина над всеми вампирами. Вампиры Камарильи знают Книгу Нода не так хорошо, как Шабаш, но в капеллах Тремер этот путь не совсем неизвестен.</p>
<p>Сила этого пути происходит не только из магии крови, но и из произнесения стихов Книги Нода. Чтобы любая из этих сил подействовала, заклинатель должен произнести само осуждение. Например, чтобы применить силу третьего уровня, заклинатель должен прямо сказать цели, что она может есть только пепел. Обычно субъект должен слышать заклинателя, чтобы эти силы подействовали, хотя можно и написать слова и показать их субъекту.</p>
<p>Эти силы действуют только на вампиров. На смертных, гулей и других сверхъестественных существ они не действуют.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Zillah’s Litany', ru: 'Литания Зиллы' },
          description: {
            en: `<p>Zillah, the wife of Caine, unknowingly drank from her husband and sire three times, thus becoming bonded to him. This power reveals existing blood bonds and Vinculi to the thaumaturge.</p>`,
            ru: `<p>Зилла, жена Каина, трижды, сама того не зная, пила кровь своего мужа и сира и так оказалась связана с ним Узами. Эта сила открывает тауматургу существующие Узы Крови и Винкулумы.</p>`
          },
          system: {
            en: `<p>If the subject has any blood bonds or Vinculi to other vampires, this power reveals them to the caster. Although the caster may not know the vampires in question, this power does reveal the names and gives rough psychic impressions of the individuals in question.</p>`,
            ru: `<p>Если у субъекта есть Узы Крови или Винкулумы с другими вампирами, эта сила открывает их заклинателю. Даже если заклинатель не знает этих вампиров, сила открывает их имена и даёт смутные психические впечатления о них.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'The Crone’s Pride', ru: 'Гордость Старухи' },
          description: {
            en: `<p>This power inflicts the curse of the crone, who bound Caine to her as he fled his wife’s spurning. Hideously ugly, the crone had to resort to trickery to get others to help or serve her.</p>`,
            ru: `<p>Эта сила насылает проклятие старухи, которая связала с собой Каина, когда он бежал от отвергнувшей его жены. Отвратительно уродливая, старуха была вынуждена прибегать к уловкам, чтобы другие помогали ей или служили.</p>`
          },
          system: {
            en: `<p>This power reduces the target’s Appearance to zero. All Social rolls during this time generally fail, unless the character attempts to intimidate or browbeat the subject. This power lasts for one night.</p>`,
            ru: `<p>Эта сила снижает Внешность цели до нуля. Все Социальные броски в это время обычно проваливаются, если только персонаж не пытается запугать или подавить субъекта. Сила действует одну ночь.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Feast of Ashes', ru: 'Пир Пепла' },
          description: {
            en: `<p>Primarily used against wanton or excessive vampires, this power temporarily removes a vampire’s dependency on blood. While some would say this negates the Curse of Caine, it reduces the vampire to little more than a wretched scavenger, as he must consume literal ashes, though he gains little sustenance from them.</p>`,
            ru: `<p>Эта сила, применяемая в основном против распущенных или невоздержанных вампиров, временно избавляет вампира от зависимости от крови. Хотя кто-то сказал бы, что это отменяет Проклятие Каина, на деле она низводит вампира до жалкого падальщика: ему приходится в буквальном смысле есть пепел, хотя пользы от него мало.</p>`
          },
          system: {
            en: `<p>The victim of this power can no longer consume blood, vomiting it up as he would mortal food or drink. Instead, the victim can eat only ashes, and the “blood points” he gains from this may be used only to rise each night. Ashen “blood points” may not be used to power Disciplines, raise Attributes, or feed ghouls (though actual blood points in the character’s body at the time this power is invoked may still be used for such). One blood point’s worth of ash is roughly one pint or half-liter, and any ash will do — cigarette ash, campfire leftovers, or vampire corpses destroyed by fire or sunlight. This power lasts for one week.</p>`,
            ru: `<p>Жертва этой силы больше не может пить кровь: её выворачивает, как от смертной пищи или питья. Вместо этого жертва может есть только пепел, и «пункты крови», которые он даёт, можно использовать лишь для того, чтобы пробуждаться каждую ночь. Пепельные «пункты крови» нельзя тратить на Дисциплины, повышение характеристик или кормление гулей (хотя настоящие пункты крови, бывшие в теле персонажа в момент применения силы, по-прежнему можно так тратить). Один пункт крови — это примерно пол-литра пепла, и подойдёт любой пепел: сигаретный, остатки костра или прах вампиров, уничтоженных огнём или солнцем. Сила действует одну неделю.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Uriel’s Disfavor', ru: 'Немилость Уриэля' },
          description: {
            en: `<p>This power invokes the darkness of the Angel of Death. All but the dimmest of light causes the subject excruciating pain, and some artificial forms of bright light may even damage the vampire. Uriel delivered God’s curse on Caine, shielding him in the blackness of his wings.</p>`,
            ru: `<p>Эта сила призывает тьму Ангела Смерти. Любой свет, кроме самого тусклого, причиняет субъекту мучительную боль, а некоторые виды яркого искусственного света могут даже ранить вампира. Уриэль передал Каину Божье проклятие, укрыв его чернотой своих крыльев.</p>`
          },
          system: {
            en: `<p>The presence of any light makes the subject uncomfortable, and bright light of any kind — flashlights, headlights, etc. — inflict one health level of aggravated damage on the character for every turn he remains under its direct focus. Most vampires who suffer this curse elect to sleep for the duration, hiding away in the darkness of their havens until they can walk again among the living without pain. This power lasts for one week.</p>`,
            ru: `<p>Любой свет причиняет субъекту неудобство, а яркий свет любого рода — фонарики, фары и т. п. — наносит персонажу один уровень аггравированного урона за каждый ход, проведённый прямо в луче. Большинство вампиров под этим проклятием предпочитают проспать весь его срок, прячась во тьме своих убежищ, пока снова не смогут ходить среди живых без боли. Сила действует одну неделю.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Valediction', ru: 'Прощальное Слово' },
          description: {
            en: `<p>Many Sabbat rightfully fear this power, though very few have ever seen it used. It levies a punishment for breaking one of Caine’s greatest commandments — the ban against diablerie. As most Sabbat attain their power and station through some measure of diablerie, they must reconcile their beliefs with the admonitions of Caine, and this power engenders a great sense of humility.</p>`,
            ru: `<p>Многие в Шабаше справедливо боятся этой силы, хотя очень немногие видели её в действии. Она карает за нарушение одной из величайших заповедей Каина — запрета на диаблери. Поскольку большинство членов Шабаша добиваются силы и положения в той или иной мере через диаблери, им приходится примирять свои убеждения с предостережениями Каина, и эта сила внушает великое смирение.</p>`
          },
          system: {
            en: `<p>When this power takes effect, the subject immediately reverts to her original Generation. This change may entail losing points in certain Traits due to generational maximums. This power lasts for one week, after which any Traits reduced to higher-Generation maximums return to normal. It takes three turns to speak the full verse that implements this power’s effects.</p>`,
            ru: `<p>Когда сила начинает действовать, субъект немедленно возвращается к своему исходному Поколению. Это может означать потерю точек в некоторых характеристиках из-за максимумов Поколения. Сила действует одну неделю, после чего все характеристики, сниженные до максимумов более высокого Поколения, возвращаются к норме. Чтобы произнести весь стих, запускающий эффект этой силы, нужно три хода.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'Thaumaturgical Countermagic', ru: 'Тауматургическая Контрмагия' },
      description: {
        en: `<p>This is less of a path than it is a separate Discipline, as the power to resist Thaumaturgy can be taught independently of Thaumaturgy, even to those Kindred who are incapable of mastering the simplest ritual. Though the techniques of Thaumaturgical Countermagic are not officially taught outside Clan Tremere, unofficial methods are likely to exist. Any non-Tremere who displays the ability to resist Thaumaturgy quickly becomes the subject of potentially fatal scrutiny from the entirety of Clan Tremere.</p>
<p><strong>System:</strong> Thaumaturgical Countermagic is treated as a separate Discipline, although it uses the usual rules for Thaumaturgy (including experience costs and the fact that it is limited to only five levels). It cannot be taken as a character’s primary path, and a rating in it does not allow the character to perform rituals.</p>
<p>The use of Thaumaturgical Countermagic is treated as a free action in combat and does not require a split dice pool. To oppose a Thaumaturgy power or ritual, a character must have a Thaumaturgical Countermagic rating equal to or greater than the rating of that power or ritual. The player spends a blood point and rolls the number of dice indicated by the character’s Thaumaturgical Countermagic rating (difficulty equal to the difficulty of the power in use). Each success cancels one of the opposing thaumaturge’s successes.</p>
<p>Thaumaturgical Countermagic is only at full effectiveness when used against Thaumaturgy. It works with halved dice pools against Necromancy and other mystical Disciplines, and is completely ineffective against non-vampiric magics and powers.</p>
<p>Thaumaturgical Countermagic can be learned by characters who are unable to learn Thaumaturgy (e.g., those with the Merit Magic Resistance). Any non-Tremere character with a rating in this power automatically gains the Flaw Clan Enmity (Tremere), receiving no freebie points for it. This power cannot be taken during character creation and cannot be spontaneously developed. Whether the character has Thaumaturgy as an in-Clan power or not, it costs the same as any other non-Clan Discipline to learn.</p>`,
        ru: `<p>Это скорее отдельная Дисциплина, чем путь, ведь способность противостоять Тауматургии можно преподавать независимо от Тауматургии, даже Сородичам, неспособным освоить простейший ритуал. Хотя официально приёмам Тауматургической Контрмагии вне клана Тремер не учат, неофициальные методы, вероятно, существуют. Любой не-Тремер, проявивший способность противостоять Тауматургии, быстро становится объектом пристального и, возможно, смертельно опасного внимания всего клана Тремер.</p>
<p><strong>Система:</strong> Тауматургическая Контрмагия считается отдельной Дисциплиной, хотя подчиняется обычным правилам Тауматургии (включая стоимость в опыте и ограничение пятью уровнями). Её нельзя взять основным путём персонажа, и рейтинг в ней не позволяет проводить ритуалы.</p>
<p>Применение Тауматургической Контрмагии в бою считается свободным действием и не требует разделения пула кубиков. Чтобы противостоять силе или ритуалу Тауматургии, у персонажа должен быть рейтинг Тауматургической Контрмагии не ниже уровня этой силы или ритуала. Игрок тратит пункт крови и бросает число кубиков, определяемое рейтингом Тауматургической Контрмагии персонажа (сложность равна сложности применяемой силы). Каждый успех отменяет один успех противостоящего тауматурга.</p>
<p>В полную силу Тауматургическая Контрмагия действует только против Тауматургии. Против Некромантии и других мистических Дисциплин она работает с уменьшенным вдвое пулом кубиков, а против невампирской магии и сил совершенно бесполезна.</p>
<p>Тауматургическую Контрмагию могут изучать персонажи, неспособные изучить Тауматургию (например, с Достоинством «Сопротивление магии»). Любой персонаж не из клана Тремер с рейтингом в этой силе автоматически получает Недостаток «Вражда клана (Тремер)», не получая за него свободных очков. Эту силу нельзя взять при создании персонажа, и она не может развиться спонтанно. Независимо от того, клановая ли у персонажа Тауматургия, её изучение стоит столько же, сколько любой неклановой Дисциплины.</p>`
      },
      sections: [
        {
          title: { en: 'Countermagic Levels', ru: 'Уровни контрмагии' },
          content: { en: '', ru: '' },
          tables: [
            {
              headers: {
                en: ['Level', 'Effect'],
                ru: ['Уровень', 'Эффект']
              },
              rows: {
                en: [
                  ['•', 'Two dice of countermagic. The character can attempt to cancel only those powers and rituals that directly affect him, his garments, and objects on his person.'],
                  ['••', 'Four dice of countermagic.'],
                  ['•••', 'Six dice of countermagic. The character can attempt to cancel a Thaumaturgy power that affects anyone or anything in physical contact with him.'],
                  ['••••', 'Eight dice of countermagic.'],
                  ['•••••', 'Ten dice of countermagic. The character can now attempt to cancel a power or ritual that targets anything within a radius equal to his Willpower in yards or meters, or one that is being used or performed within that same radius.']
                ],
                ru: [
                  ['•', 'Два кубика контрмагии. Персонаж может пытаться отменить только те силы и ритуалы, что непосредственно действуют на него, его одежду и предметы при нём.'],
                  ['••', 'Четыре кубика контрмагии.'],
                  ['•••', 'Шесть кубиков контрмагии. Персонаж может пытаться отменить силу Тауматургии, действующую на кого-либо или что-либо в физическом контакте с ним.'],
                  ['••••', 'Восемь кубиков контрмагии.'],
                  ['•••••', 'Десять кубиков контрмагии. Теперь персонаж может пытаться отменить силу или ритуал, нацеленные на что угодно в радиусе, равном его Силе Воли в метрах, или применяемые в этом радиусе.']
                ]
              }
            }
          ]
        }
      ],
      powers: []
    },
    {
      name: { en: 'Weather Control', ru: 'Управление Погодой' },
      description: {
        en: `<p>Command over the weather has long been a staple power of wizards both mortal and immortal, and this path is said to predate the Tremere by millennia. The proliferation of usage of this path outside the Clan tends to confirm this theory; Weather Control is quite common outside the Tremere, and even outside the Camarilla. Lower levels of this path allow subtle manipulations, while higher stages of mastery allow a vampire to call up raging storms. The area affected by this power is usually rather small, no more than three or four miles (five to six kilometers) in diameter, and the changes the power wreaks are not always immediate.</p>
<p><strong>System:</strong> The number of successes rolled indicates how long it takes the weather magic to take effect. One success indicates an entire day may pass before the weather changes to the thaumaturge’s liking, while a roll with five successes brings an almost instant effect.</p>
<p>The difficulty of the Willpower roll necessary to invoke this power may change depending on the current local weather conditions and the weather the character is attempting to create. The Storyteller should impose a bonus (-1 or -2 difficulty) for relatively minor shifts, such as clearing away a light drizzle or calling lightning when a severe thunderstorm is already raging. Conversely, a penalty (+1 or +2 difficulty) should be applied when the desired change is at odds with the current conditions, such as summoning the same light drizzle in the middle of the Sahara Desert or calling down lightning from a cloudless sky.</p>
<p>If the character tries to strike a specific target with lightning, the player must roll <strong>Perception + Occult</strong> (difficulty 6 if the target is standing in open terrain, 8 if he is under shelter, or 10 if he is inside but near a window) in addition to the base roll to use Thaumaturgy. Otherwise the bolt goes astray, with the relative degree of failure of the roll determining where exactly the lightning strikes.</p>
<p>Effects of the power default to the maximum area available unless the caster states that he’s attempting to affect a smaller area. At Storyteller discretion, an additional Willpower roll (difficulty 6) may be required to keep the change in the weather under control.</p>
<p>Weather Control is not the sort of power that lends itself well to indoor application. While certain of the path’s uses (changes of temperature, high winds, and possibly even fog) do make a certain amount of sense in interior settings, others (precipitation of any sort, lightning) don’t. The difficulty for all rolls to use Weather Control indoors is at +2, and the Storyteller should feel free to disallow any proposed uses that don’t make sense.</p>
<p>Individual power descriptions are not provided for this path, as the general principle is fairly consistent. Instead, the strongest weather phenomenon possible at each level is listed.</p>`,
        ru: `<p>Власть над погодой издавна была излюбленной силой чародеев, смертных и бессмертных, и говорят, что этот путь старше Тремер на тысячелетия. То, как широко этот путь распространён за пределами клана, склонно подтверждать эту теорию: Управление Погодой весьма обычно вне Тремер и даже вне Камарильи. Низшие уровни пути позволяют тонкие изменения, а высшие ступени мастерства позволяют вампиру вызывать бушующие бури. Область действия этой силы обычно довольно мала, не больше 5–6 километров в диаметре, и вызванные ею перемены наступают не всегда сразу.</p>
<p><strong>Система:</strong> число успехов определяет, сколько времени нужно погодной магии, чтобы подействовать. Один успех означает, что до того, как погода изменится по желанию тауматурга, может пройти целый день, а бросок с пятью успехами даёт почти мгновенный эффект.</p>
<p>Сложность броска Силы Воли, нужного для применения этой силы, может меняться в зависимости от текущей местной погоды и погоды, которую персонаж пытается создать. Рассказчик должен давать бонус (−1 или −2 к сложности) за сравнительно небольшие изменения, например чтобы разогнать лёгкую морось или вызвать молнию, когда уже бушует сильная гроза. И наоборот, штраф (+1 или +2 к сложности) нужно давать, когда желаемое изменение противоречит текущим условиям, например чтобы вызвать ту же лёгкую морось посреди Сахары или обрушить молнию с безоблачного неба.</p>
<p>Если персонаж пытается поразить молнией определённую цель, игрок помимо основного броска Тауматургии должен бросить <strong>Восприятие + Оккультные Знания</strong> (сложность 6, если цель стоит на открытой местности, 8, если она под укрытием, или 10, если она в помещении, но у окна). Иначе разряд уходит в сторону, и степень неудачи броска определяет, куда именно ударит молния.</p>
<p>По умолчанию эффект силы охватывает максимальную доступную площадь, если заклинатель не заявляет, что пытается воздействовать на меньшую. На усмотрение Рассказчика может потребоваться дополнительный бросок Силы Воли (сложность 6), чтобы удержать изменение погоды под контролем.</p>
<p>Управление Погодой плохо подходит для применения в помещении. Хотя некоторые применения пути (изменение температуры, сильный ветер и, возможно, даже туман) в помещении в какой-то мере имеют смысл, другие (любые осадки, молнии) — нет. Сложность всех бросков на Управление Погодой в помещении повышается на +2, и Рассказчик вправе запретить любые применения, которые не имеют смысла.</p>
<p>Отдельные описания сил для этого пути не приводятся, поскольку общий принцип довольно постоянен. Вместо этого указано самое сильное погодное явление, доступное на каждом уровне.</p>`
      },
      sections: [
        {
          title: { en: 'Weather Levels', ru: 'Уровни погоды' },
          content: { en: '', ru: '' },
          tables: [
            {
              headers: {
                en: ['Level', 'Strongest Phenomenon'],
                ru: ['Уровень', 'Самое сильное явление']
              },
              rows: {
                en: [
                  ['•', '<strong>Fog:</strong> Vision is slightly impaired and sounds are muffled; a +1 difficulty is imposed on all Perception rolls that involve sight and hearing, and the effective range of all ranged attacks are halved. <strong>Light breeze:</strong> A +1 difficulty is imposed on all Perception rolls that involve smell. <strong>Minor temperature change:</strong> It is possible to raise or lower the local temperature by up to 10 degrees Fahrenheit or 5 degrees Celsius.'],
                  ['••', '<strong>Rain or snow:</strong> As Fog, but Perception rolls are impaired to a much greater extent; the difficulty modifier for all such rolls rises to +2. In addition, the difficulty on all Drive rolls increases by two.'],
                  ['•••', '<strong>High Winds:</strong> The wind speed rises to around 30 miles per hour or 50 kilometers per hour, with gusts of up to twice that. Ranged attacks are much more difficult: +1 to firearm attacks and +2 to thrown weapons and archery. In addition, during fierce gusts, Dexterity rolls (difficulty 6) may be required to keep characters from being knocked over by the winds. When gale-force winds are in effect, papers go flying, objects get picked up by the winds and hurled with abandon, and other suitably cinematic effects are likely. <strong>Moderate temperature change:</strong> The local temperature can be raised or lowered by up to 20 degrees Fahrenheit or 10 degrees Celsius.'],
                  ['••••', '<strong>Storm:</strong> This has the effects of both Rain and High Winds.'],
                  ['•••••', '<strong>Lightning Strike:</strong> This attack inflicts 10 dice of lethal damage. Body armor does not add to the target’s dice pool to soak this attack.']
                ],
                ru: [
                  ['•', '<strong>Туман:</strong> зрение слегка ухудшается, звуки приглушаются; все броски Восприятия, связанные со зрением и слухом, получают +1 к сложности, а эффективная дальность всех дистанционных атак уменьшается вдвое. <strong>Лёгкий ветерок:</strong> все броски Восприятия, связанные с обонянием, получают +1 к сложности. <strong>Небольшое изменение температуры:</strong> можно поднять или опустить местную температуру на 5 градусов Цельсия.'],
                  ['••', '<strong>Дождь или снег:</strong> как Туман, но броски Восприятия страдают гораздо сильнее; модификатор сложности всех таких бросков возрастает до +2. Кроме того, сложность всех бросков Вождения повышается на два.'],
                  ['•••', '<strong>Сильный ветер:</strong> скорость ветра возрастает примерно до 50 километров в час, с порывами вдвое сильнее. Дистанционные атаки становятся гораздо труднее: +1 к атакам из огнестрельного оружия и +2 к метательному оружию и стрельбе из лука. Кроме того, при сильных порывах могут потребоваться броски Ловкости (сложность 6), чтобы персонажей не сбило с ног. Когда дует штормовой ветер, летают бумаги, ветер подхватывает и швыряет предметы, и вполне вероятны прочие эффектные кинематографические последствия. <strong>Умеренное изменение температуры:</strong> местную температуру можно поднять или опустить на 10 градусов Цельсия.'],
                  ['••••', '<strong>Буря:</strong> даёт эффекты и Дождя, и Сильного ветра.'],
                  ['•••••', '<strong>Удар молнии:</strong> эта атака наносит 10 кубиков летального урона. Бронежилет не добавляет кубиков к пулу поглощения цели против этой атаки.']
                ]
              }
            }
          ]
        }
      ],
      powers: []
    }
  ],
  rituals: {
    title: { en: 'Rituals', ru: 'Ритуалы' },
    description: {
      en: `<p>Rituals are Thaumaturgical formulas, meticulously researched and prepared, that create powerful magical effects. Rituals are less versatile than paths, as their effects are singular and straightforward, but they are better suited to specific ends.</p>
<p>All thaumaturges have the ability to use rituals, though each individual ritual must be learned separately. By acquainting herself with the arcane practice of blood magic, the caster gains the capacity to manipulate these focused effects.</p>
<p>Thaumaturgical rituals are rated from 1 to 5, each level corresponding to both the level of mastery of Thaumaturgy the would-be caster must possess and the relative power of the ritual itself. Unless stated otherwise, a ritual requires five minutes per level to cast.</p>
<p>Casting rituals requires a successful <strong>Intelligence + Occult</strong> roll, for which the difficulty equals 3 + the level of the ritual (maximum 9). Only one success is required for a ritual to work, though certain spells may require more successes or have variable effects based on how well the caster’s roll goes. Should a roll to activate a ritual fail, the Storyteller is encouraged to create strange occurrences or side effects, or even make it appear that the ritual was successful, only to reveal its failure at a later time. A botched ritual roll may even indicate a catastrophic failure or summon an ill-tempered demon.</p>
<p>Rituals sometimes require special ingredients or reagents to work — these are noted in each ritual’s description. Common components include herbs, animal bones, ceremonial items, feathers, eye of newt, tongue of toad, etc. Acquiring magical components for a powerful ritual may form the basis for an entire story.</p>
<p>At the first level of Thaumaturgy, the vampire automatically gains a single Level One ritual. To learn further rituals, the thaumaturge must find someone to teach him, or learn the ritual from a scroll, tome, or other archive. Learning a new ritual can take anywhere from a few nights (Level One ritual) to months or years (Level Five ritual). Some mystics have studied individual rituals for decades, or even centuries.</p>`,
      ru: `<p>Ритуалы — это тауматургические формулы, тщательно изученные и подготовленные, создающие мощные магические эффекты. Ритуалы менее гибки, чем пути, ведь их эффекты единичны и прямолинейны, зато они лучше подходят для конкретных целей.</p>
<p>Все тауматурги способны пользоваться ритуалами, хотя каждый ритуал нужно изучать отдельно. Знакомясь с таинственной практикой магии крови, заклинатель обретает способность управлять этими сосредоточенными эффектами.</p>
<p>Тауматургические ритуалы оцениваются от 1 до 5; каждый уровень соответствует и уровню владения Тауматургией, необходимому заклинателю, и относительной силе самого ритуала. Если не сказано иное, проведение ритуала занимает пять минут за каждый уровень.</p>
<p>Для проведения ритуала нужен успешный бросок <strong>Интеллект + Оккультные Знания</strong> со сложностью 3 + уровень ритуала (максимум 9). Чтобы ритуал сработал, нужен лишь один успех, хотя некоторым заклинаниям может требоваться больше успехов или их эффект может зависеть от того, насколько удачен бросок заклинателя. Если бросок на активацию ритуала неудачен, Рассказчику стоит придумать странные происшествия или побочные эффекты или даже сделать вид, что ритуал удался, и раскрыть неудачу позже. Провал броска ритуала может даже означать катастрофическую неудачу или призыв злобного демона.</p>
<p>Иногда для ритуалов нужны особые ингредиенты или реагенты — они указаны в описании каждого ритуала. Обычные компоненты — травы, кости животных, церемониальные предметы, перья, глаз тритона, язык жабы и т. д. Добыча магических компонентов для мощного ритуала может стать основой целой истории.</p>
<p>На первом уровне Тауматургии вампир автоматически получает один ритуал первого уровня. Чтобы изучить другие ритуалы, тауматург должен найти того, кто его научит, или выучить ритуал по свитку, фолианту или другому хранилищу знаний. Изучение нового ритуала может занять от нескольких ночей (ритуал первого уровня) до месяцев или лет (ритуал пятого уровня). Некоторые мистики изучали отдельные ритуалы десятилетиями и даже веками.</p>`
    },
    levels: [
      {
        level: 1,
        title: { en: 'Level One Rituals', ru: 'Ритуалы первого уровня' },
        rituals: [
          {
            name: { en: 'Bind the Accusing Tongue', ru: 'Связывание Обвиняющего Языка' },
            description: {
              en: `<p>This ancient ritual is said to have been one of the first developed by the Tremere and a primary reason for the lack of cohesive opposition to their expansion. Bind the Accusing Tongue lays a compulsion upon the subject that prevents him from speaking ill of the caster, allowing the thaumaturge to commit literally unspeakable acts without fear of reprisal.</p>`,
              ru: `<p>Говорят, что этот древний ритуал был одним из первых, созданных Тремер, и одной из главных причин того, что их экспансии так и не встретили сплочённого сопротивления. Связывание Обвиняющего Языка налагает на субъекта принуждение, не дающее ему дурно говорить о заклинателе, так что тауматург может совершать в буквальном смысле несказанные деяния, не боясь возмездия.</p>`
            },
            system: {
              en: `<p>The caster must have a picture or other image or effigy of the ritual’s target, a lock of the target’s hair, and a black silken cord. The caster winds the cord around the hair and image while intoning the ritual’s vocal component. Once the ritual is complete, the target must score more successes on a Willpower roll (difficulty of the caster’s Thaumaturgy rating + 3) than the caster scored in order to say anything negative about the caster. The ritual lasts until the target succeeds at this roll or the silk cord is unwound, at which point the image and the lock of hair crumble to dust.</p>`,
              ru: `<p>Заклинателю нужны фотография, другое изображение или изваяние цели ритуала, прядь волос цели и чёрный шёлковый шнур. Заклинатель обматывает шнуром волосы и изображение, произнося словесную часть ритуала. Когда ритуал завершён, цель, чтобы сказать что-либо дурное о заклинателе, должна получить в броске Силы Воли (сложность равна рейтингу Тауматургии заклинателя + 3) больше успехов, чем получил заклинатель. Ритуал действует, пока цель не преуспеет в этом броске или пока шёлковый шнур не размотают; тогда изображение и прядь волос рассыпаются в прах.</p>`
            }
          },
          {
            name: { en: 'Blood Rush', ru: 'Прилив Крови' },
            description: {
              en: `<p>This ritual allows the vampire to create the sensation of drinking blood in himself without actually feeding. The ritual can be used for pleasure, but it is more often used to prevent frenzy when confronted with fresh blood. The vampire must carry the fang of a predatory animal on his person for this ritual to work.</p>`,
              ru: `<p>Этот ритуал позволяет вампиру вызвать у себя ощущение питья крови, не питаясь на самом деле. Ритуал можно использовать для удовольствия, но чаще его применяют, чтобы не впасть в Безумие при виде свежей крови. Чтобы ритуал сработал, вампир должен носить при себе клык хищного зверя.</p>`
            },
            system: {
              en: `<p>Performance of the ritual results in the Beast being kept in check automatically. Blood Rush allows the vampire to resist hunger-based frenzy for up to one hour, at which point the Cainite feels hungry again (assuming he did before). This ritual takes only one turn to enact.</p>`,
              ru: `<p>Проведение ритуала автоматически сдерживает Зверя. Прилив Крови позволяет вампиру сопротивляться Безумию от голода до одного часа, после чего Каинит снова чувствует голод (если чувствовал до этого). Проведение ритуала занимает всего один ход.</p>`
            }
          },
          {
            name: { en: 'Communicate with Kindred Sire', ru: 'Связь с Сиром' },
            description: {
              en: `<p>By enacting this ritual, the caster may join minds with her sire, speaking telepathically with him over any distance. The communication may continue until the ritual expires or until either party ends the conversation. The caster must possess an item once owned by her sire for the ritual to work.</p>`,
              ru: `<p>Проведя этот ритуал, заклинатель может соединить свой разум с разумом сира и телепатически говорить с ним на любом расстоянии. Общение может продолжаться, пока не истечёт срок ритуала или пока одна из сторон не прервёт разговор. Чтобы ритуал сработал, у заклинателя должна быть вещь, когда-то принадлежавшая сиру.</p>`
            },
            system: {
              en: `<p>The caster must meditate for 30 minutes to create the connection. Conversation may be maintained for 10 minutes per success on the activation roll.</p>`,
              ru: `<p>Чтобы установить связь, заклинатель должен медитировать 30 минут. Разговор можно поддерживать 10 минут за каждый успех в броске активации.</p>`
            }
          },
          {
            name: { en: 'Defense of the Sacred Haven', ru: 'Защита Священного Убежища' },
            description: {
              en: `<p>This ritual prevents sunlight from entering an area within 20 feet (six meters) of this ritual’s casting. A mystical darkness blankets the area, keeping the baleful light at bay. Sunlight reflects off windows or magically fails to pass through doors or other portals. To invoke this ritual’s protection, the caster draws sigils in her own blood on all the affected windows and doors. The ritual lasts as long as the thaumaturge stays within the 20-foot (6-meter) radius.</p>`,
              ru: `<p>Этот ритуал не даёт солнечному свету проникнуть в область радиусом 6 метров от места проведения. Область окутывает мистическая тьма, удерживающая губительный свет. Солнечный свет отражается от окон или магическим образом не проходит сквозь двери и другие проёмы. Чтобы призвать защиту ритуала, заклинатель рисует своей кровью знаки на всех окнах и дверях в этой области. Ритуал действует, пока тауматург остаётся в пределах этого 6-метрового радиуса.</p>`
            },
            system: {
              en: `<p>This ritual requires one hour to perform, during which the caster recites incantations and inscribes glyphs. One blood point is required for this ritual to work.</p>`,
              ru: `<p>Проведение ритуала занимает один час, в течение которого заклинатель произносит заклинания и чертит знаки. Для ритуала нужен один пункт крови.</p>`
            }
          },
          {
            name: { en: 'Deflection of Wooden Doom', ru: 'Отражение Деревянной Гибели' },
            description: {
              en: `<p>This ritual protects the caster from being staked, whether she is resting or active. While this ritual is in effect, the first stake that would pierce the vampire’s heart disintegrates in the attacker’s hand. A stake merely held near the caster is unaffected; for this ritual to work, the stake must actively be used in an attempt to impale the vampire.</p>`,
              ru: `<p>Этот ритуал защищает заклинателя от кола, отдыхает он или бодрствует. Пока действует ритуал, первый кол, который пронзил бы сердце вампира, рассыпается в руке нападающего. На кол, который просто держат рядом с заклинателем, ритуал не действует: чтобы он сработал, колом должны действительно пытаться пронзить вампира.</p>`
            },
            system: {
              en: `<p>The caster must surround herself with a circle of wood for a full hour. Any wood will work: furniture, sawdust, raw timber, 2’ x 4’s, whatever. The circle must remain unbroken, however. At the end of the hour, the vampire places a wooden splinter under her tongue. If this splinter is removed, the ritual is nullified. This ritual lasts until the following dawn or dusk.</p>`,
              ru: `<p>Заклинатель должен целый час провести в круге из дерева. Подойдёт любое дерево: мебель, опилки, необработанные брёвна, доски — что угодно. Однако круг должен оставаться непрерывным. По истечении часа вампир кладёт под язык деревянную щепку. Если щепку вынуть, ритуал теряет силу. Ритуал действует до следующего рассвета или заката.</p>`
            }
          },
          {
            name: { en: 'Devil’s Touch', ru: 'Касание Дьявола' },
            description: {
              en: `<p>Thaumaturges use this ritual to place curses upon mortals who earn their ire. Using this ritual marks an individual invisibly, causing all those who come in contact with him to receive him poorly. The mortal is treated as the most loathsome individual conceivable, and all who deal with him do everything in their power to make him miserable. Even bums spit at an afflicted individual, and children taunt him and barrage him with vulgarities.</p>`,
              ru: `<p>Тауматурги применяют этот ритуал, чтобы проклинать смертных, навлёкших на себя их гнев. Ритуал невидимо помечает человека, так что все, кто с ним сталкивается, принимают его дурно. К смертному относятся как к самому отвратительному человеку, какого только можно вообразить, и все, кто имеет с ним дело, изо всех сил стараются сделать его несчастным. Даже бродяги плюют в проклятого, а дети дразнят его и осыпают непристойностями.</p>`
            },
            system: {
              en: `<p>The effects of this ritual last one night, disappearing as the sun rises. The mortal (it doesn’t work on vampires) must be present when the ritual is invoked, and a penny must be placed somewhere on his person (in a pocket, shoe, etc.).</p>`,
              ru: `<p>Эффект ритуала длится одну ночь и исчезает с восходом солнца. Смертный (на вампиров ритуал не действует) должен присутствовать при проведении ритуала, и на нём где-нибудь должна оказаться монетка (в кармане, ботинке и т. п.).</p>`
            }
          },
          {
            name: { en: 'Domino of Life', ru: 'Маска Жизни' },
            description: {
              en: `<p>A vampire wanting or needing to simulate a human characteristic can do so once Domino of Life is cast. For one entire night, the vampire can eat, breathe, maintain a normal body temperature, assume a human flesh tone, or display some other single trait of humankind she desires. Note that only one trait can be replicated in this fashion. The vampire must have a vial of fresh human blood on his person to maintain this ritual.</p>`,
              ru: `<p>Вампир, которому нужно или хочется изобразить человеческую черту, может сделать это, проведя Маску Жизни. Целую ночь вампир может есть, дышать, сохранять нормальную температуру тела, иметь человеческий цвет кожи или проявлять какую-то другую черту человека по своему выбору. Учтите, что так можно воспроизвести только одну черту. Чтобы поддерживать ритуал, вампир должен носить при себе флакон свежей человеческой крови.</p>`
            },
            system: {
              en: `<p>Using this ritual adds one die to the caster’s dice pools when attempting to pass as human. Unless onlookers are especially wary, the Domino of Life should fool them into thinking the caster is mortal — not that they should have any reason to suspect otherwise.</p>`,
              ru: `<p>Ритуал добавляет один кубик к пулам кубиков заклинателя, когда он пытается сойти за человека. Если наблюдатели не особенно насторожены, Маска Жизни должна убедить их, что заклинатель смертен (впрочем, у них и нет причин подозревать иное).</p>`
            }
          },
          {
            name: { en: 'Engaging the Vessel of Transference', ru: 'Сосуд Переноса' },
            description: {
              en: `<p>This ritual enchants a container to fill itself with blood from any living or unliving being who holds it, replacing the volume of blood taken with an equal amount previously held inside the container. When the ritual is enacted, the vessel (which must be between the size of a small cup and a one-gallon/four-liter jug) is sealed full of the caster’s blood and inscribed with the Hermetic sigil which empowers the ritual. Whenever an individual touches the container with his bare skin, he feels a slight chill against his flesh but no further discomfort. The container continues to exchange the blood it contains until it is opened. The two most common uses of this ritual are to covertly create a blood bond and to obtain a sample of a subject’s blood for ritual or experimental purposes.</p>`,
              ru: `<p>Этот ритуал зачаровывает сосуд так, что он наполняется кровью любого живого или неживого существа, которое его держит, заменяя взятый объём крови равным количеством того, что было в сосуде раньше. При проведении ритуала сосуд (размером от маленькой чашки до четырёхлитрового кувшина) запечатывают наполненным кровью заклинателя и наносят на него герметический знак, питающий ритуал. Когда кто-то касается сосуда голой кожей, он ощущает лёгкий холодок, но больше никакого неудобства. Сосуд продолжает обменивать кровь, пока его не откроют. Чаще всего этот ритуал используют, чтобы тайно создать Узы Крови или добыть образец крови субъекта для ритуалов или опытов.</p>`
            },
            system: {
              en: `<p>This ritual takes three hours to enact (reduced by 15 minutes for each success on the casting roll) and requires one blood point (although not necessarily the caster’s blood), which is sealed inside the container. The ritual only switches blood between itself and a subject if it is touched with bare skin — even thin cotton gloves keep it from activating.</p>
<p>Individuals with at least four dots in Occult recognize the Hermetic sigil with two successes on an <strong>Intelligence + Occult</strong> roll (difficulty 8).</p>`,
              ru: `<p>Проведение ритуала занимает три часа (минус 15 минут за каждый успех в броске) и требует одного пункта крови (не обязательно крови заклинателя), который запечатывают в сосуде. Ритуал обменивает кровь между собой и субъектом, только если к сосуду прикасаются голой кожей: даже тонкие хлопковые перчатки не дают ему сработать.</p>
<p>Персонажи хотя бы с четырьмя точками Оккультных Знаний узнают герметический знак при двух успехах в броске <strong>Интеллект + Оккультные Знания</strong> (сложность 8).</p>`
            }
          },
          {
            name: { en: 'Illuminate the Trail of Prey', ru: 'Освещение Следа Добычи' },
            description: {
              en: `<p>This ritual causes the path of the subject’s passing to glow in a manner that only the vampire can see. The tracks shine distinctly, but only to the eyes of the caster. Even airplane trajectories and animal tracks shine with unhealthy light. The ritual is nullified if the target wades through or immerses himself in water, or if he reaches the destination of his journey. The caster must burn a length of white satin ribbon that has been in her possession for at least 24 hours for this ritual to take effect.</p>`,
              ru: `<p>Этот ритуал заставляет путь, которым прошёл субъект, светиться так, что это видит только вампир. Следы ясно сияют, но лишь для глаз заклинателя. Даже траектории самолётов и звериные следы сияют нездоровым светом. Ритуал теряет силу, если цель переходит воду вброд или погружается в неё либо если она добирается до цели своего пути. Чтобы ритуал подействовал, заклинатель должен сжечь отрез белой атласной ленты, пробывшей у него хотя бы 24 часа.</p>`
            },
            system: {
              en: `<p>The thaumaturge must have a mental picture of or know the name of her prey. The individual’s wake glows with a level of brightness dependent on how long it has been since he passed that way — old tracks burn less brightly, while fresh tracks blaze.</p>`,
              ru: `<p>Тауматург должен представлять себе облик добычи или знать её имя. След светится тем ярче, чем меньше времени прошло с тех пор, как субъект там прошёл: старые следы горят тускло, а свежие пылают.</p>`
            }
          },
          {
            name: { en: 'Incantation of the Shepherd', ru: 'Заклинание Пастуха' },
            description: {
              en: `<p>This ritual enables the caster to mystically locate all members of his herd. While intoning the ritual’s vocal component, he spins in a slow circle with a glass object of some sort held to each of his eyes. At the end of the ritual, he has a subliminal sense of the direction and distance to each of his regular vessels.</p>`,
              ru: `<p>Этот ритуал позволяет заклинателю мистически найти всех членов своего стада. Произнося словесную часть ритуала, он медленно вращается на месте, приложив к каждому глазу по стеклянному предмету. По окончании ритуала он подсознательно чувствует направление и расстояние до каждого из своих постоянных сосудов.</p>`
            },
            system: {
              en: `<p>This ritual gives the character the location (relative to him) of every member of his Herd. If he does not have the Herd Background, Incantation of the Shepherd locates the closest three mortals from whom the caster has fed at least three times each. This ritual has a maximum range of 10 miles or 15 kilometers times the character’s Herd Background, or five miles (eight kilometers) if he has no points in that Background.</p>`,
              ru: `<p>Ритуал сообщает персонажу местоположение (относительно него) каждого члена его Стада. Если у него нет Предыстории «Стадо», Заклинание Пастуха находит трёх ближайших смертных, кровью каждого из которых заклинатель питался хотя бы трижды. Максимальная дальность ритуала — 15 километров, умноженные на Предысторию «Стадо», или 8 километров, если у персонажа нет точек в этой Предыстории.</p>`
            }
          },
          {
            name: { en: 'Purity of Flesh', ru: 'Чистота Плоти' },
            description: {
              en: `<p>The caster cleanses her body of all foreign material with this ritual. To perform it, she meditates on bare earth or stone while surrounded by a circle of 13 sharp stones. Over the course of the ritual, the caster is slowly purged of all physical impurities: dirt, alcohol, drugs, poison, bullets lodged in the flesh, and tattoo ink are equally affected, slowly rising to the surface of the caster’s skin and flaking away as a gritty gray film that settles within the circle. Any jewelry, makeup, or clothes that the caster is wearing are also dissolved.</p>`,
              ru: `<p>С помощью этого ритуала заклинатель очищает тело от всех инородных веществ. Чтобы провести его, он медитирует на голой земле или камне, окружённый кругом из 13 острых камней. В ходе ритуала тело заклинателя медленно избавляется от всех физических примесей: грязь, алкоголь, наркотики, яд, засевшие в плоти пули и татуировочные чернила — всё это одинаково медленно поднимается к поверхности кожи и отшелушивается песчаной серой плёнкой, оседающей внутри круга. Все украшения, косметика и одежда на заклинателе тоже растворяются.</p>`
            },
            system: {
              en: `<p>The player spends one blood point before rolling. Purity of Flesh removes all physical items from the caster’s body, but does not remove enchantments, mind control, or diseases of the blood.</p>`,
              ru: `<p>Перед броском игрок тратит один пункт крови. Чистота Плоти удаляет из тела заклинателя все физические предметы, но не снимает чар, контроля над разумом или болезней крови.</p>`
            }
          },
          {
            name: { en: 'Wake with Evening’s Freshness', ru: 'Пробуждение с Вечерней Свежестью' },
            description: {
              en: `<p>This ritual allows a vampire to awaken at any sign of danger, especially during the day. If any potentially harmful circumstances arise, the caster immediately rises, ready to face the problem. This ritual requires the ashes of burned feathers to be spread over the area in which the Kindred wishes to sleep.</p>`,
              ru: `<p>Этот ритуал позволяет вампиру проснуться при любом признаке опасности, особенно днём. При любых потенциально опасных обстоятельствах заклинатель немедленно встаёт, готовый встретить угрозу. Для ритуала нужно рассыпать пепел от сожжённых перьев там, где Сородич собирается спать.</p>`
            },
            system: {
              en: `<p>This ritual must be performed immediately before the vampire goes to sleep for the day. Any interruption to the ceremonial casting renders the ritual ineffective. If danger arises, the caster awakens and may ignore the Humanity/Path dice pool limit rule for the first two turns of consciousness. Thereafter, the penalty takes effect, but the thaumaturge will have already risen and will be able to address problematic situations.</p>`,
              ru: `<p>Ритуал нужно провести непосредственно перед тем, как вампир ляжет спать на день. Любое прерывание церемонии делает ритуал бесполезным. При опасности заклинатель просыпается и в первые два хода бодрствования может не учитывать правило об ограничении пулов кубиков Человечностью/Путём. После этого штраф вступает в силу, но тауматург уже встанет и сможет разбираться с проблемами.</p>`
            }
          },
          {
            name: { en: 'Widow’s Spite', ru: 'Злоба Вдовы' },
            description: {
              en: `<p>This ritual causes a pain, itch, or other significant (but not deadly) sensation in the subject. Similar in effect to legendary “voodoo doll” effects, this ritual is used more out of scorn or malice than actual enmity. In fact, it requires a wax or cloth doll that resembles the target, which bleeds when the power takes effect.</p>`,
              ru: `<p>Этот ритуал вызывает у субъекта боль, зуд или другое заметное (но не смертельное) ощущение. Похожий по действию на легендарные «куклы вуду», этот ритуал применяют скорее из презрения или злобы, чем из настоящей вражды. Для него нужна восковая или тряпичная кукла, похожая на цель; когда сила действует, кукла кровоточит.</p>`
            },
            system: {
              en: `<p>The ceremonial doll must resemble, however rudely, the victim of the ritual. It produces no mechanical effect, other than a simple physical stimulus. The caster may determine where on the subject’s body the pain or itch appears.</p>`,
              ru: `<p>Церемониальная кукла должна, пусть и грубо, походить на жертву ритуала. Кроме простого физического ощущения, ритуал не даёт игрового эффекта. Заклинатель может выбрать, где на теле субъекта появится боль или зуд.</p>`
            }
          }
        ]
      },
      {
        level: 2,
        title: { en: 'Level Two Rituals', ru: 'Ритуалы второго уровня' },
        rituals: [
          {
            name: { en: 'Blood Walk', ru: 'Путь по Крови' },
            description: {
              en: `<p>A thaumaturge casts this ritual on a blood sample from another vampire. Blood Walk is used to trace the subject’s Kindred lineage and the blood bonds in which the subject is involved.</p>`,
              ru: `<p>Тауматург проводит этот ритуал над образцом крови другого вампира. Путь по Крови позволяет проследить родословную субъекта среди Сородичей и Узы Крови, в которых он участвует.</p>`
            },
            system: {
              en: `<p>This ritual requires three hours to cast, reduced by 15 minutes for each success on the roll. It requires one blood point from the subject. Each success allows the caster to “see back” one Generation (to a limit of the Fourth Generation — the Third Generation do not give up their secrets so easily), giving the caster both the true name of the ancestor and an image of his face. The caster also learns the Generation and Clan or bloodline from which the subject is descended. With three successes, the caster also learns the identities of all parties with whom the subject shares a blood bond, either as regnant or thrall.</p>`,
              ru: `<p>Проведение ритуала занимает три часа, минус 15 минут за каждый успех в броске. Для него нужен один пункт крови субъекта. Каждый успех позволяет заклинателю «заглянуть» на одно Поколение назад (до Четвёртого Поколения: Третье Поколение не выдаёт свои тайны так легко), узнав и истинное имя предка, и облик его лица. Заклинатель также узнаёт Поколение и клан или линию крови, к которым принадлежит субъект. При трёх успехах заклинатель узнаёт также всех, с кем субъект связан Узами Крови, будь то как господин или как раб.</p>`
            }
          },
          {
            name: { en: 'Burning Blade', ru: 'Пылающий Клинок' },
            description: {
              en: `<p>Developed during Clan Tremere’s troubled inception, Burning Blade allows a caster to temporarily enchant a melee weapon to inflict unhealable wounds on supernatural creatures. While this ritual is in effect, the weapon flickers with an unholy greenish flame.</p>`,
              ru: `<p>Пылающий Клинок, созданный в трудные времена зарождения клана Тремер, позволяет заклинателю временно зачаровать оружие ближнего боя так, чтобы оно наносило сверхъестественным существам незаживающие раны. Пока действует ритуал, оружие мерцает нечестивым зеленоватым пламенем.</p>`
            },
            system: {
              en: `<p>This ritual can only be cast on melee weapons. The caster must cut the palm of her weapon hand during the ritual — with the weapon if it is edged, otherwise with a sharp stone. This inflicts a single health level of lethal damage, which cannot be soaked but may be healed normally. The player spends three blood points, which are absorbed by the weapon. Once the ritual is cast, the weapon inflicts aggravated damage on all supernatural creatures for the next few successful attacks, one per success rolled. Multiple castings of Burning Blade cannot be “stacked” for longer durations. Furthermore, the wielder of the weapon cannot choose to do normal damage and “save up” aggravated strikes — each successful attack uses one aggravated strike until there are none left, at which point the weapon reverts to inflicting normal damage.</p>`,
              ru: `<p>Ритуал можно провести только над оружием ближнего боя. Во время ритуала заклинатель должен порезать ладонь руки, в которой держит оружие: самим оружием, если оно режущее, а иначе острым камнем. Это наносит один уровень летального урона, который нельзя поглотить, но можно залечить как обычно. Игрок тратит три пункта крови, которые впитывает оружие. После проведения ритуала оружие наносит аггравированный урон всем сверхъестественным существам в течение нескольких следующих успешных атак, по одной за каждый успех в броске. Несколько проведений Пылающего Клинка нельзя «складывать» ради большей продолжительности. Кроме того, владелец оружия не может по желанию наносить обычный урон, «приберегая» аггравированные удары: каждая успешная атака расходует один аггравированный удар, пока они не кончатся, после чего оружие снова наносит обычный урон.</p>`
            }
          },
          {
            name: { en: 'Donning the Mask of Shadows', ru: 'Маска Теней' },
            description: {
              en: `<p>This ritual renders its subject translucent; her form appears dark and smoky, and the sounds of her footsteps are muffled. While it does not create true invisibility, the Mask of Shadows makes the subject much less likely to be detected by sight or hearing.</p>`,
              ru: `<p>Этот ритуал делает субъекта полупрозрачным: его облик кажется тёмным и дымчатым, а звук шагов приглушается. Хотя это не настоящая невидимость, Маска Теней сильно уменьшает вероятность того, что субъекта заметят глазами или на слух.</p>`
            },
            system: {
              en: `<p>This ritual may be simultaneously cast on a number of subjects equal to the caster’s Occult rating; each individual past the first adds five minutes to the base casting time. Individuals under the Mask of Shadows can only be detected if the observer possesses a power (such as Auspex) sufficient to penetrate Obfuscate 3. The Mask of Shadows lasts a number of hours equal to the number of successes rolled when it is cast or until the caster voluntarily lowers it.</p>`,
              ru: `<p>Ритуал можно провести одновременно над числом субъектов, равным Оккультным Знаниям заклинателя; каждый субъект после первого добавляет пять минут к базовому времени проведения. Обнаружить персонажей под Маской Теней может только наблюдатель с силой (например, Прорицанием), достаточной, чтобы видеть сквозь Затемнение 3. Маска Теней действует число часов, равное числу успехов при проведении, или пока заклинатель добровольно её не снимет.</p>`
            }
          },
          {
            name: { en: 'Eyes of the Night Hawk', ru: 'Глаза Ночного Ястреба' },
            description: {
              en: `<p>This ritual allows the vampire to see through the eyes of a bird, and to hear through its ears. The bird chosen must be a predatory bird, and the vampire must touch it when initiating this ritual. At the end of this ritual, the caster must put out the bird’s eyes, or suffer blindness herself.</p>`,
              ru: `<p>Этот ритуал позволяет вампиру видеть глазами птицы и слышать её ушами. Птица должна быть хищной, и вампир должен коснуться её, начиная ритуал. По окончании ритуала заклинатель должен выколоть птице глаза, иначе ослепнет сам.</p>`
            },
            system: {
              en: `<p>The vampire is able to mentally control where the bird travels for the duration of the ritual. The bird will not necessarily perform any other action than flight — the caster cannot command it to fight, pick up and return an object, or scratch a target. The bird returns to the vampire after finishing its flight. If the vampire does not put out the bird’s eyes, she suffers a three-night period of blindness. This ritual ceases effect at sunrise.</p>`,
              ru: `<p>Пока действует ритуал, вампир может мысленно направлять полёт птицы. Птица не обязательно будет делать что-то кроме полёта: заклинатель не может приказать ей драться, подобрать и принести предмет или поцарапать цель. Закончив полёт, птица возвращается к вампиру. Если вампир не выколет птице глаза, он слепнет на три ночи. Ритуал прекращает действие на рассвете.</p>`
            }
          },
          {
            name: { en: 'Machine Blitz', ru: 'Удар по Машинам' },
            description: {
              en: `<p>Machines go haywire when this ritual is cast. It takes effect instantly and lasts as long as the vampire concentrates on it. This ritual may be used to kill car engines, erase flash drives, drain the battery of a cellphone, stop life-support machines, et cetera. Essentially, Machine Blitz stops any machine more complex than a rope-and-pulley. The thaumaturge must have a scrap of rusted metal in her possession for this ritual to work, though some vampires use a variant that requires a knot steeped in human saliva to be untied.</p>`,
              ru: `<p>Когда проводится этот ритуал, машины сходят с ума. Он действует мгновенно и длится, пока вампир на нём сосредоточен. Ритуалом можно заглушить двигатель машины, стереть флешку, разрядить аккумулятор мобильного телефона, остановить аппараты жизнеобеспечения и т. д. По сути, Удар по Машинам останавливает любую машину сложнее верёвки с блоком. Чтобы ритуал сработал, у тауматурга должен быть при себе кусочек ржавого металла, хотя некоторые вампиры используют вариант, в котором нужно развязать узел, пропитанный человеческой слюной.</p>`
            },
            system: {
              en: `<p>This ritual only stops machines; it does not grant any control over them. The effects of this ritual are invisible and appear to be coincidental.</p>`,
              ru: `<p>Ритуал только останавливает машины и не даёт никакой власти над ними. Его эффекты невидимы и выглядят как совпадение.</p>`
            }
          },
          {
            name: { en: 'Principal Focus of Vitae Infusion', ru: 'Средоточие Витэ' },
            description: {
              en: `<p>This ritual imbues a quantity of blood within an object small enough for the vampire to carry in both hands. (The object may not be any larger than this, though it may be as small as a dime.) After the ritual is conducted, the object takes on a reddish hue and becomes slick to the touch. At a mental command, the caster may release the object from its enchantment, causing it to break down into a pool of blood. This blood may serve whatever purpose the vampire desires; many thaumaturges wear enchanted baubles to ensure they have emergency supplies of vitae.</p>`,
              ru: `<p>Этот ритуал вкладывает некоторое количество крови в предмет, который вампир может унести в обеих руках. (Предмет не может быть больше, но может быть совсем маленьким, размером с монетку.) После ритуала предмет приобретает красноватый оттенок и становится скользким на ощупь. Мысленным приказом заклинатель может снять с предмета чары, и тот распадается лужей крови. Эту кровь можно использовать для чего угодно; многие тауматурги носят зачарованные безделушки, чтобы всегда иметь запас витэ на крайний случай.</p>`
            },
            system: {
              en: `<p>An object may store only one blood point of vitae. If a Kindred wishes to make an infused focus for an ally, she may do so, but the blood contained within must be her own. (If the ally then drinks the blood, he is one step closer to the blood bond). The ally must be present at the creation of the focus.</p>`,
              ru: `<p>Предмет может хранить только один пункт витэ. Если Сородич хочет сделать такое средоточие для союзника, он может, но кровь в нём должна быть его собственной. (Если союзник выпьет эту кровь, он станет на шаг ближе к Узам Крови.) Союзник должен присутствовать при создании средоточия.</p>`
            }
          },
          {
            name: { en: 'Recure of the Homeland', ru: 'Исцеление Родной Землёй' },
            description: {
              en: `<p>The vampire calls on the power of the earth to heal grave wounds she may have received. The thaumaturge must use at least a handful of dirt from the city or town of her mortal birth and recite a litany of her mortal family tree as she casts this ritual.</p>`,
              ru: `<p>Вампир взывает к силе земли, чтобы исцелить полученные тяжёлые раны. Проводя этот ритуал, тауматург должен использовать хотя бы горсть земли из города или посёлка, где он родился смертным, и перечислять нараспев своё смертное родословное древо.</p>`
            },
            system: {
              en: `<p>The Cainite must mix the earth with two points of her own blood to make a healing paste. One handful will heal one aggravated wound, and only one handful can be used per night. This ritual can only be used on the vampire who knows it.</p>`,
              ru: `<p>Каинит должен смешать землю с двумя пунктами своей крови, чтобы получить целебную пасту. Одна горсть исцеляет одну аггравированную рану, и за ночь можно использовать только одну горсть. Ритуал действует только на того вампира, который его знает.</p>`
            }
          },
          {
            name: { en: 'Ward Versus Ghouls', ru: 'Оберег от Гулей' },
            description: {
              en: `<p>Wary Tremere created this ritual to protect themselves from the minions of vengeful rivals. By invoking this ritual, the caster creates a glyph that causes great pain to any ghouls who come in contact with it. The Kindred pours a point’s worth of blood over the object he wishes to ward (a piece of parchment, a coin, a doorknob, etc.), and recites the incantation, which takes 10 minutes. In 10 hours, the magical ward is complete, and will inflict excruciating pain on any ghoul unfortunate enough to touch the warded object.</p>`,
              ru: `<p>Осторожные Тремер создали этот ритуал, чтобы защититься от приспешников мстительных соперников. Проводя этот ритуал, заклинатель создаёт знак, причиняющий сильную боль любому гулю, который его коснётся. Сородич выливает пункт крови на предмет, который хочет защитить (кусок пергамента, монету, дверную ручку и т. п.), и произносит заклинание, что занимает 10 минут. Через 10 часов магический оберег готов и причиняет мучительную боль любому гулю, имевшему несчастье коснуться защищённого предмета.</p>`
            },
            system: {
              en: `<p>Ghouls who touch warded objects suffer three dice of lethal damage. This damage occurs again if the ghoul touches the object further; indeed, a ghoul who consciously wishes to touch a warded object must spend a point of Willpower to do so.</p>
<p>This ritual wards only one object — if inscribed on the side of a car, the ward affects only that door or fender, not the whole car. Wards may be placed on weapons, even bullets, though this usually works best on small-caliber weapons. Bullets often warp upon firing, however, and for a ward to remain intact on a fired round, the player needs five successes on the Firearms roll.</p>`,
              ru: `<p>Гули, коснувшиеся защищённого предмета, получают три кубика летального урона. Урон повторяется, если гуль касается предмета снова; более того, гуль, который сознательно хочет коснуться защищённого предмета, должен потратить для этого пункт Силы Воли.</p>
<p>Этот ритуал защищает только один предмет: если нанести оберег на бок машины, он действует только на эту дверцу или крыло, а не на всю машину. Обереги можно наносить на оружие и даже на пули, хотя лучше всего это работает с оружием малого калибра. Однако пули при выстреле часто деформируются, и чтобы оберег на выпущенной пуле остался цел, игроку нужно пять успехов в броске Стрельбы.</p>`
            }
          },
          {
            name: { en: 'Warding Circle versus Ghouls', ru: 'Охранный Круг от Гулей' },
            description: {
              en: `<p>This ritual is enacted in a manner similar to that of Ward versus Ghouls, but creates a circle centered on the caster into which a ghoul cannot pass without being burned. The circle can be made as large and as permanent as the caster desires, as long as she is willing to pay the necessary price. Many Tremere chantries and havens are protected by this and other Warding Circle rituals.</p>`,
              ru: `<p>Этот ритуал проводится примерно так же, как Оберег от Гулей, но создаёт круг с центром в заклинателе, в который гуль не может войти, не обжёгшись. Круг можно сделать сколь угодно большим и долговечным, если заклинатель готов заплатить нужную цену. Многие капеллы и убежища Тремер защищены этим и другими ритуалами Охранного Круга.</p>`
            },
            system: {
              en: `<p>The ritual requires three blood points of mortal blood. The caster determines the size of the warding circle when it is cast; the default radius is 10 feet/3 meters, and every 10-foot/3-meter increase raises the difficulty by one, to a maximum of 9 (one additional success is required for every increase past the number necessary to raise the difficulty to 9). The player spends one blood point for every 10 feet/3 meters of radius and rolls. The ritual takes the normal casting time if it is to be short-term (lasting for the rest of the night) or one night if it is to be long-term (lasting a year and a day).</p>
<p>Once the warding circle is established, any ghoul who attempts to cross its boundary feels a tingle on his skin and a slight breeze on his face — a successful <strong>Intelligence + Occult</strong> roll (difficulty 8) identifies this as a warding circle. If the ghoul attempts to press on, he must roll more successes on a Willpower roll (difficulty of the caster’s Thaumaturgy rating + 3) than the caster rolled when establishing the ward. Failure indicates that the ward blocks his passage and inflicts three dice of bashing damage, and his next roll to attempt to enter the circle is at +1 difficulty. If the ghoul leaves the circle and attempts to enter it again, he must repeat the roll. Attempts to leave the circle are not blocked.</p>`,
              ru: `<p>Для ритуала нужно три пункта смертной крови. Заклинатель определяет размер охранного круга при проведении; базовый радиус — 3 метра, и каждое увеличение на 3 метра повышает сложность на один, максимум до 9 (за каждое увеличение сверх того, что подняло сложность до 9, нужен ещё один успех). Игрок тратит один пункт крови за каждые 3 метра радиуса и бросает. Ритуал проводится за обычное время, если он краткосрочный (действует до конца ночи), или за одну ночь, если он долгосрочный (действует год и один день).</p>
<p>Когда охранный круг создан, любой гуль, пытающийся пересечь его границу, чувствует покалывание кожи и лёгкий ветерок на лице; успешный бросок <strong>Интеллект + Оккультные Знания</strong> (сложность 8) позволяет понять, что это охранный круг. Если гуль пытается пройти дальше, он должен получить в броске Силы Воли (сложность равна рейтингу Тауматургии заклинателя + 3) больше успехов, чем заклинатель при создании оберега. Неудача означает, что оберег преграждает ему путь и наносит три кубика ударного урона, а его следующий бросок на попытку войти в круг получает +1 к сложности. Если гуль выходит из круга и снова пытается войти, он должен повторить бросок. Выходу из круга ничто не мешает.</p>`
            },
            systemPost: {
              en: `<p><strong>Other Warding Circle Rituals:</strong> The Tremere have access to several other Warding Circle rituals: Warding Circle versus Lupines (Level Three), Warding Circle versus Kindred (Level Four), and Warding Circles versus Spirits, Ghosts, and Demons (Level Five). Each Warding Circle ritual must be learned separately. The material components required for each warding circle are the same as those needed for the corresponding ward, but in larger amounts. The effects against the targeted beings are the same as for Warding Circle versus Ghouls.</p>`,
              ru: `<p><strong>Другие ритуалы Охранного Круга:</strong> Тремер доступны и другие ритуалы Охранного Круга: Охранный Круг от Люпинов (третий уровень), Охранный Круг от Сородичей (четвёртый уровень) и Охранные Круги от Духов, Призраков и Демонов (пятый уровень). Каждый ритуал Охранного Круга нужно изучать отдельно. Материальные компоненты для каждого охранного круга те же, что и для соответствующего оберега, но в больших количествах. Действие на соответствующих существ такое же, как у Охранного Круга от Гулей.</p>`
            }
          }
        ]
      },
      {
        level: 3,
        title: { en: 'Level Three Rituals', ru: 'Ритуалы третьего уровня' },
        rituals: [
          {
            name: { en: 'Clinging of the Insect', ru: 'Цепкость Насекомого' },
            description: {
              en: `<p>This ritual allows the caster to cling to walls or ceilings, as would a spider. She may even crawl along these surfaces (as long as they can support her). Use of this power seriously discomfits mortal onlookers. The character must place a live spider under her tongue for the duration of the ritual (though the spider may die while in the thaumaturge’s mouth without canceling the power).</p>`,
              ru: `<p>Этот ритуал позволяет заклинателю держаться на стенах или потолках, как паук. Он может даже ползать по этим поверхностям (если они выдерживают его вес). Применение этой силы сильно смущает смертных наблюдателей. На всё время ритуала персонаж должен держать под языком живого паука (хотя паук может умереть во рту тауматурга, не отменяя силы).</p>`
            },
            system: {
              en: `<p>The character may move at half her normal rate while climbing walls or ceilings. This power lasts for one scene, or until the vampire spits out the spider.</p>`,
              ru: `<p>Карабкаясь по стенам или потолкам, персонаж может двигаться с половиной своей обычной скорости. Сила действует одну сцену или пока вампир не выплюнет паука.</p>`
            }
          },
          {
            name: { en: 'Flesh of Fiery Touch', ru: 'Огненное Касание Плоти' },
            description: {
              en: `<p>This defensive ritual inflicts painful burns on anyone who deliberately touches the subject’s skin. It requires the subject to swallow a small glowing ember, which does put off some vampires with low pain thresholds. Some vain thaumaturges use this ritual purely for its subsidiary effect of darkening the subject’s skin to a healthy sun-bronzed hue.</p>`,
              ru: `<p>Этот защитный ритуал наносит болезненные ожоги любому, кто намеренно касается кожи субъекта. Для него субъект должен проглотить маленький тлеющий уголёк, что отталкивает некоторых вампиров с низким болевым порогом. Некоторые тщеславные тауматурги применяют этот ритуал исключительно ради его побочного эффекта: кожа субъекта темнеет до здорового загорелого оттенка.</p>`
            },
            system: {
              en: `<p>Flesh of Fiery Touch takes two hours to cast (reduced by 10 minutes per success). It requires a small piece of wood, coal, or other common fuel source, which ignites and is swallowed at the end of the ritual. The subject who swallows the red-hot ember receives a single aggravated health level of damage (difficulty 6 to soak with Fortitude). Until the next sunset, anyone who touches the subject’s flesh receives a burn that inflicts a single aggravated health level of damage (again, difficulty 6 to soak with Fortitude). The victim must voluntarily touch the subject; this damage is not inflicted if the victim is touched or accidentally comes in contact with the subject.</p>
<p>This ritual darkens the subject’s skin to that which would be obtained by long-term exposure to the sun in a mortal. The tone is slightly unnatural and metallic, and is clearly artificial to any observer who succeeds in a <strong>Perception + Medicine</strong> roll (difficulty 8).</p>`,
              ru: `<p>Проведение Огненного Касания Плоти занимает два часа (минус 10 минут за каждый успех). Для него нужен маленький кусочек дерева, угля или другого обычного топлива, который в конце ритуала воспламеняется и проглатывается. Субъект, глотающий раскалённый уголёк, получает один уровень аггравированного урона (сложность поглощения Стойкостью 6). До следующего заката любой, кто касается плоти субъекта, получает ожог, наносящий один уровень аггравированного урона (снова сложность поглощения Стойкостью 6). Жертва должна коснуться субъекта по своей воле: урон не наносится, если субъект касается жертвы или она случайно соприкасается с ним.</p>
<p>Ритуал придаёт коже субъекта такой оттенок, какой у смертного появился бы после долгого пребывания на солнце. Тон слегка неестественный и металлический, и любой наблюдатель, преуспевший в броске <strong>Восприятие + Медицина</strong> (сложность 8), видит, что он искусственный.</p>`
            }
          },
          {
            name: { en: 'Incorporeal Passage', ru: 'Бесплотный Проход' },
            description: {
              en: `<p>Use of this ritual allows the thaumaturge to make herself insubstantial. The caster becomes completely immaterial and thus is able to walk through walls, pass through closed doors, escape manacles, etc. The caster also becomes invulnerable to physical attacks for the duration of the ritual. The caster must follow a straight path through any physical objects, and may not draw back. Thus, a Kindred may walk through a solid wall, but may not walk down through the earth (as it would be impossible to reach the other side before the ritual lapsed). This ritual requires that the caster carry a shard from a shattered mirror to hold her image.</p>`,
              ru: `<p>Этот ритуал позволяет тауматургу стать бесплотным. Заклинатель становится совершенно нематериальным и может проходить сквозь стены и закрытые двери, освобождаться от кандалов и т. п. На время ритуала заклинатель также становится неуязвим для физических атак. Сквозь физические объекты заклинатель должен двигаться по прямой и не может повернуть назад. Так, Сородич может пройти сквозь сплошную стену, но не может уйти вниз сквозь землю (ведь добраться до другой стороны, прежде чем действие ритуала закончится, невозможно). Для ритуала заклинатель должен нести осколок разбитого зеркала, в котором отражается его образ.</p>`
            },
            system: {
              en: `<p>This ritual lasts a number of hours equal to the number of successes scored on a <strong>Wits + Survival</strong> roll (difficulty 6). The caster may prematurely end the ritual (and, thus, her incorporeality) by turning the mirror shard away so that it no longer reflects her image.</p>`,
              ru: `<p>Ритуал длится число часов, равное числу успехов в броске <strong>Сообразительность + Выживание</strong> (сложность 6). Заклинатель может досрочно прекратить ритуал (а значит, и свою бесплотность), отвернув осколок зеркала так, чтобы тот больше не отражал его образ.</p>`
            }
          },
          {
            name: { en: 'Mirror of Second Sight', ru: 'Зеркало Второго Зрения' },
            description: {
              en: `<p>This object is an oval mirror no less than four inches (10 cm) wide and no more than 18 inches (45 cm) in length. It looks like a normal mirror, but once created, the vampire can use it to see the supernatural: It reflects the true form of Lupines and faeries, and enables the owner to see ghosts as they move though the Underworld. The caster creates the mirror by bathing an ordinary mirror in a quantity of her own blood while reciting a ritual incantation.</p>`,
              ru: `<p>Этот предмет — овальное зеркало шириной не меньше 10 см и длиной не больше 45 см. Оно выглядит как обычное зеркало, но после создания вампир может с его помощью видеть сверхъестественное: оно отражает истинный облик люпинов и фей и позволяет владельцу видеть призраков, движущихся по Подземному миру. Заклинатель создаёт зеркало, омывая обычное зеркало некоторым количеством своей крови и произнося ритуальное заклинание.</p>`
            },
            system: {
              en: `<p>The ritual requires one point of the vampire’s blood. Thereafter, the mirror reflects images of other supernatural creatures’ true forms — werewolves appear in their hulking man-wolf shapes, magi glow in a scintillating nimbus, ghosts become visible (in the mirror), and so on. Sometimes, the mirror also reveals those possessed of True Faith in clouds of golden light.</p>`,
              ru: `<p>Для ритуала нужен один пункт крови вампира. После этого зеркало отражает истинный облик других сверхъестественных существ: оборотни предстают в громадном облике человековолка, маги светятся мерцающим ореолом, призраки становятся видимы (в зеркале) и т. д. Иногда зеркало также показывает обладателей Истинной Веры в облаках золотого света.</p>`
            }
          },
          {
            name: { en: 'Pavis of Foul Presence', ru: 'Щит Отвратного Присутствия' },
            description: {
              en: `<p>The Tremere joke privately that this is their “ritual for the Ventrue.” Kindred who invoke the Presence Discipline on the subject of this ritual find the effects of their Discipline reversed, as if they had used the power on themselves. For example, a vampire using Presence to instill fear in a Kindred under the influence of this ritual feels the fear herself; a vampire summoning the caster is instead drawn to the thaumaturge’s location. This ritual is an unbroken secret among the Tremere, and the Warlocks maintain that its use is unknown outside their Clan. The magical component for this ritual is a length of blue silken cord, which must be worn around the caster’s neck.</p>`,
              ru: `<p>Тремер в узком кругу шутят, что это их «ритуал для Вентру». Сородичи, применяющие Дисциплину Присутствие к субъекту этого ритуала, обнаруживают, что действие их Дисциплины обращено вспять, как будто они применили силу к самим себе. Например, вампир, внушающий Присутствием страх Сородичу под действием этого ритуала, сам испытывает страх; вампир, призывающий заклинателя, сам притягивается туда, где находится тауматург. Этот ритуал — нерушимая тайна Тремер, и Чернокнижники утверждают, что за пределами их клана о нём не знают. Материальный компонент ритуала — отрез синего шёлкового шнура, который заклинатель должен носить на шее.</p>`
            },
            system: {
              en: `<p>This ritual lasts against a number of effects equal to the successes rolled, or until the sunrise after it is enacted. Note that the Presence Discipline power must actually succeed before being reversed by the ritual. As such, only powers that specifically target the caster (and thus, require a roll to succeed) can be reversed — “passive” powers such as Majesty are not affected.</p>`,
              ru: `<p>Ритуал действует против числа эффектов, равного числу успехов, или до восхода солнца после его проведения. Учтите, что сила Присутствия должна сначала действительно сработать, прежде чем ритуал обратит её вспять. Поэтому обратить можно только силы, нацеленные именно на заклинателя (и потому требующие для успеха броска); «пассивные» силы вроде Величия не затрагиваются.</p>`
            }
          },
          {
            name: { en: 'Sanguine Assistant', ru: 'Кровавый Помощник' },
            description: {
              en: `<p>Thaumaturges often need laboratory assistants whom they can trust implicitly. This ritual allows the intrepid vampire to conjure a temporary servant. To cast the ritual, the thaumaturge slices open his arm and bleeds into a specially prepared earthen bowl. The ritual sucks in and animates whatever random unimportant items the wizard happens to have lying around his workshop — glass beakers, dissection tools, pencils, crumpled papers, semiprecious stones — and binds the materials together into a small humanoid form animated by the power of the ritual and the blood. Oddly enough, this ritual almost never takes in any tool that the caster finds himself needing during the assistant’s lifespan, nor does it take the physical components of any other ritual nor any living thing. The servant has no personality to speak of at first, but gradually adopts the mannerisms and thought processes that the thaumaturge desires in an ideal servant. Sanguine Assistants are temporary creations, but some vampires become fond of their tiny accomplices and create the same one whenever the need arises.</p>`,
              ru: `<p>Тауматургам часто нужны помощники в лаборатории, которым можно безоговорочно доверять. Этот ритуал позволяет отважному вампиру сотворить временного слугу. Чтобы провести ритуал, тауматург вскрывает себе руку и сцеживает кровь в особым образом подготовленную глиняную чашу. Ритуал втягивает и оживляет случайные ненужные вещи, что валяются в мастерской чародея, — стеклянные колбы, инструменты для вскрытия, карандаши, скомканные бумаги, полудрагоценные камни — и скрепляет эти материалы в маленькую человекоподобную фигурку, оживлённую силой ритуала и крови. Как ни странно, ритуал почти никогда не забирает инструменты, которые понадобятся заклинателю, пока помощник существует, и не берёт ни материальных компонентов других ритуалов, ни живых существ. Поначалу у слуги нет никакой личности, но постепенно он перенимает манеры и образ мыслей, какие тауматург хотел бы видеть в идеальном слуге. Кровавые Помощники — творения временные, но некоторые вампиры привязываются к своим крошечным сообщникам и создают одного и того же всякий раз, когда в нём возникает нужда.</p>`
            },
            system: {
              en: `<p>The player spends five blood points and rolls. The servant created by the ritual stands a foot (30 cm) high and appears as a roughly humanoid shape composed of whatever the ritual sucked in for its own use. It lasts for one night per success rolled. At the end of the last night, the assistant crawls into the bowl used for its creation and falls apart. The assistant can be reanimated through another application of this ritual; if the caster so desires, it re-forms from the same materials with the same memories and personality.</p>
<p>A Sanguine Assistant has Strength and Stamina of 1, and Dexterity and Mental Attributes equal to those of the caster. It begins with no Social Attributes to speak of, but gains one dot per night in Charisma and Manipulation until its ratings are equal to those of the caster. It has all of the caster’s Abilities at one dot lower than his own. A Sanguine Assistant is a naturally timid creature and flees if attacked, though it will try to defend its master’s life at the cost of its own. It has no Disciplines of its own, but has a full understanding of all of its master’s Thaumaturgical knowledge and can instruct others if so commanded. A Sanguine Assistant is impervious to any mind-controlling Disciplines or magic, so completely is it bound to its creator’s will.</p>`,
              ru: `<p>Игрок тратит пять пунктов крови и бросает. Слуга, созданный ритуалом, ростом 30 см и выглядит как грубо человекоподобная фигура из всего, что ритуал втянул для своих нужд. Он существует одну ночь за каждый успех. В конце последней ночи помощник забирается в чашу, в которой был создан, и распадается. Помощника можно оживить снова, проведя ритуал ещё раз; если заклинатель пожелает, он воссоздаётся из тех же материалов с теми же воспоминаниями и личностью.</p>
<p>У Кровавого Помощника Сила и Выносливость 1, а Ловкость и Ментальные характеристики равны характеристикам заклинателя. Поначалу Социальных характеристик у него практически нет, но каждую ночь он получает по точке Обаяния и Манипулирования, пока они не сравняются с характеристиками заклинателя. У него все Способности заклинателя, но на точку ниже. Кровавый Помощник по природе робок и при нападении убегает, хотя будет защищать жизнь хозяина ценой собственной. Своих Дисциплин у него нет, но он в полной мере понимает все тауматургические знания хозяина и по приказу может обучать других. Кровавый Помощник неуязвим для любых Дисциплин или магии контроля над разумом — настолько полно он подчинён воле создателя.</p>`
            }
          },
          {
            name: { en: 'Shaft of Belated Quiescence', ru: 'Древко Запоздалого Покоя' },
            description: {
              en: `<p>This ritual turns an ordinary stake of rowan wood into a particularly vicious weapon. When the stake penetrates a vampire’s body, the tip breaks off and begins working its way through the victim’s flesh to his heart. The trip may take several minutes or several nights, depending on where the stake struck. The stake eludes attempts to dig it out, burrowing farther into the victim’s body to escape surgery. The only Kindred who are immune to this internal attack are those who have had their hearts removed by Serpentis.</p>`,
              ru: `<p>Этот ритуал превращает обычный рябиновый кол в особенно жестокое оружие. Когда кол пронзает тело вампира, его остриё обламывается и начинает пробираться сквозь плоть жертвы к сердцу. Путь может занять несколько минут или несколько ночей, в зависимости от того, куда попал кол. Остриё ускользает от попыток его вырезать, зарываясь глубже в тело жертвы, чтобы избежать операции. Невосприимчивы к этой внутренней атаке лишь те Сородичи, кто извлёк своё сердце с помощью Серпентиса.</p>`
            },
            system: {
              en: `<p>The ritual takes five hours to enact, minus 30 minutes per success. The stake must be carved of rowan wood, coated with three blood points of the caster’s blood, and blackened in an oak-wood fire. When the ritual is complete, the stake is enchanted to act as described above.</p>
<p>An attack with a Shaft of Belated Quiescence is performed as with a normal stake: a <strong>Dexterity + Melee</strong> roll (difficulty 6, modified as per the normal combat rules; the attack does not need to specifically target the heart) with a lethal damage rating of Strength + 1. If at least one health level of damage is inflicted after the target rolls to soak, the tip of the stake breaks off and begins burrowing. If not, the stake may be used to make subsequent attacks until it strikes deep enough to activate.</p>
<p>Once the tip of the stake is in the victim’s body, the Storyteller begins an extended roll of the caster’s Thaumaturgy rating (difficulty 9), rolling once per hour of game time. Successes on this roll are added to the successes scored in the initial attack. This represents the tip’s progress toward the victim’s heart. A botch indicates that the tip has struck a bone and all accumulated successes are lost (including those from the initial attack roll). Removing the part of the body where the tip impacted (such as a Tzimisce turning into blood or a vampire cutting off their arm) may stop the tip’s progress, depending on the number of successes acquired and the Storyteller’s discretion. When the shaft accumulates a total of 15 successes, it reaches the victim’s heart. This paralyzes Kindred and is instantly fatal to mortals and ghouls.</p>
<p>Attempts to surgically remove the tip of the shaft can be made with an extended <strong>Dexterity + Medicine</strong> roll made once per hour (difficulty 7 for Kindred and 8 for mortals). The surgeon must accumulate a number of successes equal to those currently held by the shaft in order to remove the tip. Once surgery begins, however, the shaft begins actively evading the surgeon’s probes, and its rolls are made once every 30 minutes for the duration of the surgery attempt. Each individual surgery roll that scores less than three successes inflicts an additional unsoakable level of lethal damage on the patient.</p>
<p>Shaft of Belated Quiescence may be performed on other wooden impaling weapons, such as spears, arrows, practice swords, and pool cues, provided that they are made of rowan wood. It may not, however, create a Bullet of Belated Quiescence.</p>`,
              ru: `<p>Проведение ритуала занимает пять часов, минус 30 минут за каждый успех. Кол должен быть вырезан из рябины, покрыт тремя пунктами крови заклинателя и закопчён в огне из дубовых дров. По завершении ритуала кол зачарован и действует, как описано выше.</p>
<p>Атака Древком Запоздалого Покоя проводится как обычной атакой колом: бросок <strong>Ловкость + Ближний бой</strong> (сложность 6 с обычными боевыми модификаторами; атаке не нужно целиться именно в сердце), урон летальный, Сила + 1. Если после броска поглощения цели нанесён хотя бы один уровень урона, остриё кола обламывается и начинает зарываться. Если нет, колом можно атаковать и дальше, пока он не войдёт достаточно глубоко, чтобы сработать.</p>
<p>Когда остриё кола оказывается в теле жертвы, Рассказчик начинает продлённый бросок рейтинга Тауматургии заклинателя (сложность 9), по одному броску за час игрового времени. Успехи этого броска прибавляются к успехам первой атаки. Это продвижение острия к сердцу жертвы. Провал означает, что остриё наткнулось на кость, и все накопленные успехи пропадают (включая успехи броска первой атаки). Удаление части тела, куда вошло остриё (например, если Цимисх обращается в кровь или вампир отрубает себе руку), может остановить продвижение острия — в зависимости от числа набранных успехов и на усмотрение Рассказчика. Когда древко наберёт в общей сложности 15 успехов, оно достигает сердца жертвы. Это парализует Сородича и мгновенно убивает смертных и гулей.</p>
<p>Попытаться хирургически извлечь остриё можно продлённым броском <strong>Ловкость + Медицина</strong>, по одному броску в час (сложность 7 для Сородичей и 8 для смертных). Чтобы извлечь остриё, хирург должен набрать столько же успехов, сколько сейчас у древка. Однако как только начинается операция, древко начинает активно уклоняться от зондов хирурга, и его броски совершаются раз в 30 минут, пока длится попытка операции. Каждый отдельный бросок хирурга, давший меньше трёх успехов, наносит пациенту дополнительный непоглощаемый уровень летального урона.</p>
<p>Древко Запоздалого Покоя можно провести и над другим деревянным колющим оружием — копьями, стрелами, тренировочными мечами, бильярдными киями, — если оно сделано из рябины. Однако создать Пулю Запоздалого Покоя этим ритуалом нельзя.</p>`
            }
          },
          {
            name: { en: 'Ward versus Lupines', ru: 'Оберег от Люпинов' },
            description: {
              en: `<p>This wards an object in a manner identical to that of the Level Two ritual Ward Versus Ghouls, except that it affects werewolves.</p>`,
              ru: `<p>Этот ритуал защищает предмет точно так же, как ритуал второго уровня Оберег от Гулей, но действует на оборотней.</p>`
            },
            system: {
              en: `<p>Ward versus Lupines behaves exactly as does Ward versus Ghouls, but it affects werewolves rather than ghouls. The ritual requires a handful of silver dust rather than a blood point.</p>`,
              ru: `<p>Оберег от Люпинов действует в точности как Оберег от Гулей, но против оборотней, а не гулей. Вместо пункта крови для ритуала нужна горсть серебряной пыли.</p>`
            }
          }
        ]
      },
      {
        level: 4,
        title: { en: 'Level Four Rituals', ru: 'Ритуалы четвёртого уровня' },
        rituals: [
          {
            name: { en: 'Bone of Lies', ru: 'Кость Лжи' },
            description: {
              en: `<p>This ritual enchants a mortal bone so that anyone who holds it must tell the truth. The bone in question is often a skull, though any part of the skeleton will do — some casters use strings of teeth, necklaces of finger joints, or wands fashioned from ribs or arms. The bone grows blacker as it compels its holder to tell the truth, until it has turned completely ebony and has no magic left.</p>
<p>This ritual binds the spirit of the individual to whom the bone belonged in life; it is this spirit who wrests the truth from the potential liar. The spirit absorbs the lies intended to be told by the bone’s holder, and as it compels more truth, it becomes more and more corrupt. If summoned forth, this spirit reflects the sins it has siphoned from the defeated liar (in addition to anger over its unwilling servitude). For this reason, anonymous bones are often used in the ritual, and the bone is commonly buried after it has been used to its full extent. A specific bone may never be used twice for this ritual, though different bones from the same corpse can.</p>`,
              ru: `<p>Этот ритуал зачаровывает кость смертного так, что любой, кто её держит, должен говорить правду. Часто это череп, хотя подойдёт любая часть скелета: некоторые заклинатели используют нитки зубов, ожерелья из фаланг пальцев или жезлы из рёбер или костей рук. Принуждая держащего говорить правду, кость чернеет, пока не станет совсем эбеновой и магии в ней не останется.</p>
<p>Ритуал привязывает дух того, кому кость принадлежала при жизни; именно этот дух вырывает правду у потенциального лжеца. Дух впитывает ложь, которую собирался сказать держащий кость, и чем больше правды он вынуждает сказать, тем больше портится. Если призвать этот дух, он отражает грехи, которые высосал из побеждённого лжеца (не говоря уже о гневе за невольное рабство). Поэтому для ритуала часто используют безымянные кости, а исчерпанную кость обычно хоронят. Одну и ту же кость нельзя использовать для ритуала дважды, хотя разные кости одного трупа можно.</p>`
            },
            system: {
              en: `<p>The bone imbued with this magical power must be at least 200 years old and must absorb 10 blood points on the night that the ritual is cast. Each lie the holder wishes to tell consumes one of these blood points, and the holder must speak the truth immediately thereafter. When all 10 blood points have been consumed, the bone’s magic ceases to work.</p>`,
              ru: `<p>Кость, наделяемая этой магической силой, должна быть не моложе 200 лет и в ночь проведения ритуала должна впитать 10 пунктов крови. Каждая ложь, которую хочет сказать держащий кость, расходует один из этих пунктов крови, и держащий должен тут же сказать правду. Когда все 10 пунктов крови израсходованы, магия кости перестаёт действовать.</p>`
            }
          },
          {
            name: { en: 'Firewalker', ru: 'Идущий по Огню' },
            description: {
              en: `<p>This ritual imbues the vampire with an unnatural resistance to fire. Only a foolish vampire would actually attempt to walk on or through fire, but this ritual does grant an advanced tolerance to flame. Some Sabbat use this ritual to show off, while other thaumaturges use it only for martial concerns. To enact the ritual, the caster must cut off the end of one of his fingers and burn it in a Thaumaturgical circle.</p>`,
              ru: `<p>Этот ритуал наделяет вампира неестественной стойкостью к огню. Только глупый вампир на самом деле попытается пройти по огню или сквозь него, но ритуал действительно даёт повышенную устойчивость к пламени. Некоторые члены Шабаша используют этот ритуал, чтобы покрасоваться, а другие тауматурги — только для боевых целей. Чтобы провести ритуал, заклинатель должен отрезать кончик одного из своих пальцев и сжечь его в тауматургическом круге.</p>`
            },
            system: {
              en: `<p>Cutting off one’s finger does not do any health levels of damage, but it hurts like hell and requires a Willpower roll to perform. This ritual may be cast on other vampires (at the expense of the caster’s fingertips...). If the subject has no Fortitude, he may soak fire with his Stamina for the duration of this ritual. If the vampire has Fortitude, he may soak fire with his <strong>Stamina + Fortitude</strong> for the duration of the ritual. This ritual lasts one hour.</p>`,
              ru: `<p>Отрезание пальца не наносит уровней урона, но адски больно, и для этого нужен бросок Силы Воли. Ритуал можно провести над другими вампирами (за счёт кончиков пальцев заклинателя…). Если у субъекта нет Стойкости, на время ритуала он может поглощать урон от огня Выносливостью. Если у вампира есть Стойкость, на время ритуала он может поглощать урон от огня <strong>Выносливостью + Стойкостью</strong>. Ритуал действует один час.</p>`
            }
          },
          {
            name: { en: 'Heart of Stone', ru: 'Каменное Сердце' },
            description: {
              en: `<p>A vampire under the effect of this ritual experiences the transformation suggested by the ritual’s name: his heart is completely transmuted to solid rock, rendering him virtually impervious to staking. The subsidiary effects of the transformation, however, seem to follow the Hermetic laws of sympathetic magic: The vampire’s emotional capacity becomes almost nonexistent, and his ability to relate to others suffers as well.</p>`,
              ru: `<p>Вампир под действием этого ритуала переживает превращение, о котором говорит его название: его сердце полностью превращается в камень, что делает его практически неуязвимым для кола. Однако побочные эффекты превращения, похоже, следуют герметическим законам симпатической магии: эмоциональная способность вампира почти исчезает, и его умение находить общий язык с другими тоже страдает.</p>`
            },
            system: {
              en: `<p>This ritual requires nine hours (reduced by one hour for every success). It can only be cast on oneself. The caster lies naked on a flat stone surface and places a bare candle over his heart. The candle burns down to nothing over the course of the ritual, causing one aggravated health level of damage (difficulty 5 to soak with Fortitude).</p>
<p>At the end of the ritual, the caster’s heart hardens to stone. The caster gains a number of additional dice equal to twice his Thaumaturgy rating to soak any attack that aims for his heart and is completely impervious to the effects of a <a href="disciplines.html#thaumaturgy/shaft-of-belated-quiescence">Shaft of Belated Quiescence</a>. Additionally, the difficulty to use all Presence or other emotionally manipulative powers on him is increased by three due to his emotional isolation. The drawbacks are as follows: the caster’s Conscience/Conviction and Empathy scores drop to 1 (or to 0 if they already were at 1) and all dice pools for Social rolls except those involving Intimidation are halved (including those required to use Disciplines). All Merits that the character has pertaining to positive social interaction are neutralized. Heart of Stone lasts as long as the caster wishes it to.</p>`,
              ru: `<p>Ритуал занимает девять часов (минус один час за каждый успех). Его можно провести только над собой. Заклинатель лежит обнажённым на плоской каменной поверхности и ставит над сердцем голую свечу. За время ритуала свеча сгорает дотла, нанося один уровень аггравированного урона (сложность поглощения Стойкостью 5).</p>
<p>В конце ритуала сердце заклинателя каменеет. Заклинатель получает дополнительные кубики, равные удвоенному рейтингу Тауматургии, для поглощения любой атаки, нацеленной в сердце, и полностью неуязвим для <a href="disciplines.html#thaumaturgy/shaft-of-belated-quiescence">Древка Запоздалого Покоя</a>. Кроме того, из-за его эмоциональной изоляции сложность применения к нему Присутствия и других сил эмоциональной манипуляции повышается на три. Недостатки таковы: Совесть/Убеждённость и Эмпатия заклинателя падают до 1 (или до 0, если уже были равны 1), а все пулы кубиков Социальных бросков, кроме связанных с Запугиванием, уменьшаются вдвое (включая те, что нужны для применения Дисциплин). Все Достоинства персонажа, связанные с благоприятным общением, перестают действовать. Каменное Сердце действует, сколько пожелает заклинатель.</p>`
            }
          },
          {
            name: { en: 'Splinter Servant', ru: 'Слуга-Щепка' },
            description: {
              en: `<p>Another ritual designed to enchant a stake, Splinter Servant is a progressive development of Shaft of Belated Quiescence. (The two rituals, however, are mutually exclusive.) A Splinter Servant consists of a stake carved from a tree which has nourished itself on the dead. The stake must be bound in wax-sealed nightshade twine. When the binding is torn off, the Splinter Servant leaps to life, animating itself and attacking whomever the wielder commands — or the wielder, if she is too slow in assigning a target. The servant splits itself into a roughly humanoid form and begins single-mindedly trying to impale the target’s heart. Its exertions tear it apart within a few minutes, but if it pierces its victim’s heart before it destroys itself, it is remarkably difficult to remove, as pieces tend to remain behind if the main portion is yanked out.</p>`,
              ru: `<p>Ещё один ритуал для зачарования кола, Слуга-Щепка — развитие Древка Запоздалого Покоя. (Однако эти два ритуала взаимоисключающие.) Слуга-Щепка — это кол, вырезанный из дерева, питавшегося мёртвыми. Кол нужно обмотать бечёвкой из паслёна, запечатанной воском. Когда обмотку срывают, Слуга-Щепка оживает и нападает на того, на кого укажет владелец, — или на самого владельца, если тот замешкается с выбором цели. Слуга расщепляется в грубо человекоподобную форму и начинает с одержимостью пытаться пронзить сердце цели. Собственные усилия разрывают его за несколько минут, но если он пронзит сердце жертвы раньше, чем уничтожит себя, извлечь его на редкость трудно: когда выдёргивают основную часть, обломки обычно остаются внутри.</p>`
            },
            system: {
              en: `<p>The ritual requires 12 hours to cast, minus one per success, and the servant must be created as described above. When the binding is torn off, the character who holds it must point the servant at its target and verbally command it to attack during the same turn. If this command is not given, the servant attacks the closest living or unliving being, usually the unfortunate individual who currently carries it.</p>
<p>A Splinter Servant always aims for the heart. It has an attack dice pool of the caster’s <strong>Wits + Occult</strong>, a damage dice pool of the caster’s Thaumaturgy rating, and a maximum movement rate of 30 yards or meters per turn. Note that these values are those of the caster who created the servant, not the individual who activates it. A Splinter Servant cannot fly, but can leap its full movement rating every turn. Every action it takes is to attack or move toward its target; it cannot dodge or split its dice pool to perform multiple attacks. The servant makes normal stake attacks that aim for the heart (difficulty 9), and its success is judged as per the rules for a normal staking. A Splinter Servant has three health levels, and attacks directed against it are made at +3 difficulty due to its small size and erratic movement patterns.</p>
<p>A Splinter Servant has an effective life of five combat turns per success rolled in its creation. If it has not impaled its victim by the last turn of its life, the servant collapses into a pile of ordinary, inanimate splinters. Three successes on a Dexterity roll (difficulty 8) are required to remove a Splinter Servant from a victim’s heart without leaving behind shards of the stake.</p>`,
              ru: `<p>Проведение ритуала занимает 12 часов, минус один час за каждый успех, и слугу нужно создать так, как описано выше. Когда обмотку срывают, персонаж, держащий слугу, должен в тот же ход направить его на цель и устно приказать атаковать. Если приказа нет, слуга нападает на ближайшее живое или неживое существо — обычно на того бедолагу, что его держит.</p>
<p>Слуга-Щепка всегда целится в сердце. Его пул атаки равен <strong>Сообразительности + Оккультным Знаниям</strong> заклинателя, пул урона — рейтингу Тауматургии заклинателя, а максимальная скорость — 30 метров за ход. Учтите, что это значения заклинателя, создавшего слугу, а не того, кто его активирует. Слуга-Щепка не умеет летать, но каждый ход может прыгнуть на всю свою скорость. Каждое его действие — атака или движение к цели; он не может уклоняться или делить пул кубиков для нескольких атак. Слуга совершает обычные атаки колом в сердце (сложность 9), и их успех определяется по правилам обычного пронзания колом. У Слуги-Щепки три уровня здоровья, а атаки против него совершаются со сложностью +3 из-за его малого размера и беспорядочных движений.</p>
<p>Слуга-Щепка существует пять боевых ходов за каждый успех при его создании. Если к последнему ходу своего существования он не пронзил жертву, слуга рассыпается грудой обычных неподвижных щепок. Чтобы извлечь Слугу-Щепку из сердца жертвы, не оставив внутри обломков кола, нужно три успеха в броске Ловкости (сложность 8).</p>`
            }
          },
          {
            name: { en: 'Ward versus Kindred', ru: 'Оберег от Сородичей' },
            description: {
              en: `<p>This warding ritual functions exactly as do Ward versus Ghouls and Ward versus Lupines, but it inflicts injury upon Cainites.</p>`,
              ru: `<p>Этот охранный ритуал действует в точности как Оберег от Гулей и Оберег от Люпинов, но ранит Каинитов.</p>`
            },
            system: {
              en: `<p>Ward versus Kindred behaves exactly as does Ward versus Ghouls, but it affects vampires rather than ghouls. The ritual requires a blood point of the caster’s own blood and does not affect the caster.</p>`,
              ru: `<p>Оберег от Сородичей действует в точности как Оберег от Гулей, но против вампиров, а не гулей. Для ритуала нужен пункт собственной крови заклинателя, и на самого заклинателя оберег не действует.</p>`
            }
          }
        ]
      },
      {
        level: 5,
        title: { en: 'Level Five Rituals', ru: 'Ритуалы пятого уровня' },
        rituals: [
          {
            name: { en: 'Blood Contract', ru: 'Кровавый Договор' },
            description: {
              en: `<p>This ritual creates an unbreakable agreement between the two parties who sign it. The contract must be written in the caster’s blood and signed in the blood of whoever applies their name to the document. This ritual takes three nights to enact fully, after which both parties are compelled to fulfill the terms of the contract.</p>`,
              ru: `<p>Этот ритуал создаёт нерушимое соглашение между двумя сторонами, которые его подписывают. Договор нужно написать кровью заклинателя и подписать кровью каждого, кто ставит под документом своё имя. Полное проведение ритуала занимает три ночи, после чего обе стороны вынуждены выполнять условия договора.</p>`
            },
            system: {
              en: `<p>This ritual is best handled by the Storyteller, who may bring those who sign the blood contract into compliance by whatever means necessary (it is not unknown for demons to materialize and enforce adherence to certain blood contracts). The only way to terminate the ritual is to complete the terms of the contract or to burn the document itself — attempts to add a clause forbidding burning the contract have resulted in the contract spontaneously combusting upon completion of the ritual. One blood point is consumed in the creation of the document, and an additional blood point is consumed by those who sign it.</p>`,
              ru: `<p>Этот ритуал лучше всего вести Рассказчику, который может любыми необходимыми средствами заставить подписавших кровавый договор его соблюдать (известны случаи, когда для исполнения некоторых кровавых договоров являлись демоны). Прекратить действие ритуала можно, только выполнив условия договора или сжегши сам документ; попытки добавить пункт, запрещающий сжигать договор, приводили к тому, что договор самовозгорался по завершении ритуала. На создание документа расходуется один пункт крови, и ещё по одному пункту крови тратят подписавшие.</p>`
            }
          },
          {
            name: { en: 'Enchant Talisman', ru: 'Зачарование Талисмана' },
            description: {
              en: `<p>This ritual is the first taught to most Tremere once they have attained mastery of their first path. Create Talisman allows the caster to enchant a personal magical item (the fabled wizard’s staff) to act as an amplifier for her will and thaumaturgical might. Many talismans are laden with additional rituals (such as every ward known to the caster). The physical appearance of a talisman varies, but it must be a rigid object close to a yard or a meter long. Swords and walking sticks are the most common talismans, but some innovative or eccentric thaumaturges have enchanted violins, shotguns, pool cues, and classroom pointers.</p>`,
              ru: `<p>Этому ритуалу большинство Тремер учат первым, когда они овладевают своим первым путём. Сотворение Талисмана позволяет заклинателю зачаровать личный магический предмет (легендарный посох чародея), чтобы он усиливал его волю и тауматургическую мощь. Многие талисманы несут дополнительные ритуалы (например, все известные заклинателю обереги). Внешний вид талисмана бывает разным, но это должен быть жёсткий предмет длиной около метра. Чаще всего талисманами служат мечи и трости, но некоторые изобретательные или эксцентричные тауматурги зачаровывали скрипки, дробовики, бильярдные кии и школьные указки.</p>`
            },
            system: {
              en: `<p>This ritual requires six hours per night for one complete cycle of the moon, beginning and ending on the new moon. Over this time, the vampire carefully prepares her talisman, carving it with Hermetic runes that signify her true name and the sum total of her thaumaturgical knowledge. The player spends one blood point per night and makes an extended roll of <strong>Intelligence + Occult</strong> (difficulty 8), one roll per week. If a night’s work is missed or if the four rolls do not accumulate at least 20 net successes, the talisman is ruined and the process must be begun again.</p>
<p>A completed talisman gives the caster several advantages. When the character is holding the talisman, the difficulty of all magic that targets her is increased by one. The player receives two extra dice when rolling for uses of the character’s primary path and one extra die when rolling for the character’s ritual castings. If the talisman is used as a weapon, it gives the player an additional die to roll to hit. If the thaumaturge is separated from her talisman, a successful <strong>Perception + Occult</strong> roll (difficulty 7) gives her its location.</p>
<p>If a talisman is in the possession of another individual, it gives that individual three additional dice to roll when using any form of magic against the talisman’s owner. At the Storyteller’s discretion, rituals that target the caster and use her talisman as a physical component may have greatly increased effects.</p>
<p>A thaumaturge may only have one talisman at a time. Ownership of a talisman may not be transferred — each individual must create her own.</p>`,
              ru: `<p>Ритуал требует шести часов каждую ночь на протяжении полного лунного цикла, начинаясь и заканчиваясь в новолуние. За это время вампир тщательно готовит талисман, вырезая на нём герметические руны, обозначающие его истинное имя и всю совокупность его тауматургических знаний. Игрок тратит один пункт крови за ночь и совершает продлённый бросок <strong>Интеллект + Оккультные Знания</strong> (сложность 8), по одному броску в неделю. Если хотя бы одна ночь работы пропущена или четыре броска в сумме не дают хотя бы 20 чистых успехов, талисман испорчен и всё нужно начинать сначала.</p>
<p>Готовый талисман даёт заклинателю ряд преимуществ. Пока персонаж держит талисман, сложность любой магии, нацеленной на него, повышается на один. Игрок получает два дополнительных кубика при бросках на применение основного пути персонажа и один дополнительный кубик при бросках на проведение ритуалов. Если талисман используется как оружие, игрок получает дополнительный кубик на попадание. Если тауматурга разлучили с талисманом, успешный бросок <strong>Восприятие + Оккультные Знания</strong> (сложность 7) открывает ему, где талисман.</p>
<p>Если талисман попал к кому-то другому, тот получает три дополнительных кубика при применении любой магии против владельца талисмана. На усмотрение Рассказчика ритуалы, нацеленные на заклинателя и использующие его талисман как материальный компонент, могут давать сильно увеличенный эффект.</p>
<p>У тауматурга может быть только один талисман за раз. Владение талисманом нельзя передать: каждый должен создать свой.</p>`
            }
          },
          {
            name: { en: 'Escape to a True Friend', ru: 'Побег к Истинному Другу' },
            description: {
              en: `<p>Escape to a True Friend allows the caster to travel to the person whose friendship and trust she most values. The ritual has a physical component of a yard-wide/meter-wide circle charred into the bare ground or floor. The caster may step into the circle at any time and speak the true name of her friend. She is instantly transported to that individual, wherever he may be at the moment. She does not appear directly in front of him, but materializes in a location within a few minutes’ walk that is out of sight of any observer. The circle may be reused indefinitely, as long as it is unmarred.</p>`,
              ru: `<p>Побег к Истинному Другу позволяет заклинателю переместиться к человеку, чью дружбу и доверие он ценит больше всего. Материальная часть ритуала — выжженный на голой земле или полу круг диаметром в метр. Заклинатель может в любой момент шагнуть в круг и произнести истинное имя своего друга. Он мгновенно переносится к этому человеку, где бы тот ни был. Он появляется не прямо перед ним, а в месте в нескольких минутах ходьбы, скрытом от глаз наблюдателей. Круг можно использовать сколько угодно раз, пока он не повреждён.</p>`
            },
            system: {
              en: `<p>This ritual takes six hours a night for six nights to cast, reduced by one night for every two successes. Each night requires the sacrifice of three of the caster’s own blood points, which are poured into the circle. Once the circle is complete, the transport may be attempted at any time. The caster may take one other individual with her when she travels, or a maximum amount of “cargo” equal to her own weight.</p>`,
              ru: `<p>Проведение ритуала занимает по шесть часов за ночь в течение шести ночей, минус одна ночь за каждые два успеха. Каждую ночь нужно жертвовать три пункта собственной крови заклинателя, выливая их в круг. Когда круг завершён, перенос можно совершить в любой момент. Заклинатель может взять с собой ещё одного человека или «груз» массой не больше собственной.</p>`
            }
          },
          {
            name: { en: 'Paper Flesh', ru: 'Бумажная Плоть' },
            description: {
              en: `<p>This dreadful ritual enfeebles the subject, making her skin brittle and weak. Humors rise to the surface and flesh tightens around bones and scales away at the slightest touch. Used against physically tough opponents, this ritual strips away the inherent resilience of the vampiric body, leaving it a fragile, dry husk. The thaumaturge must inscribe his subject’s true name (which is much harder to discern for elders than it is for young vampires) on a piece of paper, which he uses to cut himself and then burns to cinders.</p>`,
              ru: `<p>Этот страшный ритуал ослабляет субъекта, делая его кожу ломкой и слабой. Соки выступают на поверхность, плоть обтягивает кости и отслаивается от малейшего прикосновения. Применённый против физически крепких противников, ритуал лишает вампирское тело присущей ему стойкости, оставляя хрупкую сухую оболочку. Тауматург должен написать истинное имя субъекта (которое у старейшин узнать гораздо труднее, чем у молодых вампиров) на листе бумаги, порезаться им и затем сжечь его дотла.</p>`
            },
            system: {
              en: `<p>This ritual causes the subject’s Stamina and Fortitude (if any) to drop to 1 each. For every Generation below Eighth, the subject retains one extra point of Stamina or Fortitude (keeping Fortitude first, though she may not exceed her original scores). For example, a vampire of the Fourth Generation with Fortitude targeted by Paper Flesh would drop to a <strong>Stamina + Fortitude</strong> score of 6 (assuming the score was 6 or more to begin with). This ritual lasts one night.</p>`,
              ru: `<p>Ритуал снижает Выносливость и Стойкость (если она есть) субъекта до 1 каждую. За каждое Поколение ниже восьмого субъект сохраняет одну дополнительную точку Выносливости или Стойкости (в первую очередь сохраняется Стойкость, но не выше исходных значений). Например, вампир четвёртого Поколения со Стойкостью под действием Бумажной Плоти опустится до суммы <strong>Выносливость + Стойкость</strong>, равной 6 (если она изначально была 6 или больше). Ритуал действует одну ночь.</p>`
            }
          },
          {
            name: { en: 'Ward versus Spirits', ru: 'Оберег от Духов' },
            description: {
              en: `<p>This warding ritual functions exactly as Ward versus Ghouls, but it inflicts injury upon spirits. Several other versions of this ward exist, each geared toward a particular type of non-physical being.</p>`,
              ru: `<p>Этот охранный ритуал действует в точности как Оберег от Гулей, но ранит духов. Существует несколько других вариантов этого оберега, каждый из которых направлен против определённого вида нефизических существ.</p>`
            },
            system: {
              en: `<p>Ward versus Spirits behaves exactly as does Ward versus Ghouls, but it affects spirits (including those summoned or given physical form by Thaumaturgy Paths such as Elemental Mastery). The material component for Ward versus Spirits is a handful of pure sea salt.</p>
<p>The other versions of this ward, also Level Five rituals, are Ward versus Ghosts and Ward versus Demons. Each of these three Level Five wards affects its respective target on both the physical and spiritual planes. Ward versus Ghosts requires a handful of powdered marble from a tombstone, while Ward versus Demons requires a vial of holy water.</p>`,
              ru: `<p>Оберег от Духов действует в точности как Оберег от Гулей, но против духов (включая призванных или получивших физическую форму с помощью тауматургических путей вроде Власти над Стихиями). Материальный компонент Оберега от Духов — горсть чистой морской соли.</p>
<p>Другие варианты этого оберега, тоже ритуалы пятого уровня, — Оберег от Призраков и Оберег от Демонов. Каждый из этих трёх оберегов пятого уровня действует на свою цель как в физическом, так и в духовном мире. Для Оберега от Призраков нужна горсть мраморной пыли с надгробия, а для Оберега от Демонов — флакон святой воды.</p>`
            }
          }
        ]
      }
    ]
  }
});
