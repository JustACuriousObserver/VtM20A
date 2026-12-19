// koldunic_sorcery: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('koldunic_sorcery', {
  name: { en: 'Koldunic Sorcery', ru: 'Колдовское Чародейство' },
  clans: { en: 'Kolduns', ru: 'Колдуны' },
  description: {
    en: `<p>The actual casting of Koldunic sorcery requires more than a clumsy exertion of will. Such magic demands perfection of form and mastery of the appropriate lore. The caster’s player spends one blood point and rolls (Attribute) + Occult against a difficulty of the power’s level + 3, with the specific Attribute listed for each path or “way.” Vampires always use the base Attribute, ignoring any bonuses gained from blood expenditure or other Disciplines. All kolduns must select one of the ways listed below as their primary path.</p>`,
    ru: `<p>Само сотворение колдовских чар требует большего, чем неуклюжее усилие воли. Такая магия требует безупречной формы и владения нужными знаниями. Игрок заклинателя тратит один пункт крови и бросает <strong>(Атрибут) + Оккультные Знания</strong> со сложностью, равной уровню силы + 3; нужный Атрибут указан для каждого пути. Вампиры всегда используют базовый Атрибут, без бонусов от траты крови или других Дисциплин. Каждый колдун должен выбрать один из перечисленных ниже путей основным.</p>`
  },
  paths: [
    {
      name: { en: 'The Way of Earth', ru: 'Путь Земли' },
      description: {
        en: `<p>Capable of great destruction and great healing, the earth is the womb of life and the sepulcher of death. It drinks all blood violently spilled upon its soil, and so mirrors the vampire. It is by association with the earth as a source of strength that a koldun enacts his will.</p>
<p><strong>Attribute:</strong> Stamina</p>`,
        ru: `<p>Способная и на великое разрушение, и на великое исцеление, земля — это лоно жизни и гробница смерти. Она впитывает всю кровь, жестоко пролитую на её почву, и тем подобна вампиру. Колдун исполняет свою волю, связывая себя с землёй как источником силы.</p>
<p><strong>Атрибут:</strong> Выносливость</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Grasping Soil', ru: 'Хватающая Почва' },
          description: {
            en: `<p>A koldun invoking this power may command earth to rise in a spray of dirt and crawl up a victim’s legs. This power can only command soil, not stone, and may only target victims standing on the earth.</p>`,
            ru: `<p>Колдун, применяющий эту силу, может приказать земле подняться фонтаном грязи и поползти вверх по ногам жертвы. Эта сила повелевает только почвой, а не камнем, и действует только на жертв, стоящих на земле.</p>`
          },
          system: {
            en: `<p>The koldun may direct any patch of earth within a 100-foot/30-meter radius to ensnare a target for two turns per success rolled. Animated dirt ascends and constricts midway between the victim’s knees and hips, holding her fast unless her player scores five successes on <strong>Strength + Survival</strong> roll (difficulty 6). It is also possible to use this power as an attack, in which case the grasping earth crushes once and then releases. Used in this manner, each success on the casting inflicts one level of lethal damage. Such damage manifests as broken legs and crushed feet.</p>`,
            ru: `<p>Колдун может заставить любой участок земли в радиусе 30 метров опутать цель на два хода за каждый выпавший успех. Ожившая земля поднимается и сжимает жертву примерно посередине между коленями и бёдрами, удерживая её, пока её игрок не наберёт пять успехов в броске <strong>Сила + Выживание</strong> (сложность 6). Эту силу можно применить и как атаку: тогда хватающая земля сдавливает один раз и отпускает. При таком применении каждый успех в броске сотворения наносит один уровень летального урона. Такой урон выглядит как сломанные ноги и раздавленные ступни.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Endurance of Stone', ru: 'Твёрдость Камня' },
          description: {
            en: `<p>Drawing the essence of earth into himself, a koldun may gain a measure of its preternatural resilience. Under the effects of this power, a vampire’s skin resembles a horrid fusion of flesh and stone that cracks and flows impossibly with every movement.</p>`,
            ru: `<p>Вбирая в себя суть земли, колдун может обрести долю её сверхъестественной стойкости. Под действием этой силы кожа вампира напоминает жуткий сплав плоти и камня, который немыслимо трескается и течёт при каждом движении.</p>`
          },
          system: {
            en: `<p>A successful activation roll grants the koldun two extra dots of Stamina for the rest of the scene. These dots are considered part of the character’s natural Stamina and may aid in any uses of that Attribute, including soak.</p>`,
            ru: `<p>Успешный бросок активации даёт колдуну две дополнительные точки Выносливости до конца сцены. Эти точки считаются частью естественной Выносливости персонажа и помогают при любом использовании этого Атрибута, включая поглощение.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Hungry Earth', ru: 'Голодная Земля' },
          description: {
            en: `<p>Expanding on the power of Grasping Soil, a koldun may use this power to drag a victim into the earth. He need only gesture and the soil beneath his victim opens like the maw of a great beast. This power may ensnare any victim who stands upon the earth within 100 feet/30 meters of the koldun.</p>`,
            ru: `<p>Развивая силу Хватающей Почвы, колдун может с помощью этой силы затянуть жертву под землю. Ему достаточно сделать жест, и земля под жертвой разверзается, как пасть огромного зверя. Эта сила может поймать любую жертву, стоящую на земле в пределах 30 метров от колдуна.</p>`
          },
          system: {
            en: `<p>Like Grasping Soil, every success on the activation roll leaves the victim immobile for one turn. However, the difficulty of the <strong>Strength + Survival</strong> roll to break free increases to 8 and doing so still requires five successes. As the earth continues to shift and grasp while the power remains active, this roll must be made as a single (though repeatable) attempt rather than an extended test. In addition, beings trapped in the crushing pit suffer one level of lethal damage each turn. Beings capable of soaking this damage may do so, but at difficulty 7. At the end of the power’s duration, the earth yawns once more to release the victim.</p>`,
            ru: `<p>Как и в Хватающей Почве, каждый успех в броске активации обездвиживает жертву на один ход. Однако сложность броска <strong>Сила + Выживание</strong>, чтобы вырваться, повышается до 8, и для этого по-прежнему нужно пять успехов. Поскольку земля продолжает двигаться и хватать, пока действует сила, этот бросок делается как одна (хотя и повторяемая) попытка, а не как продлённое действие. Кроме того, существа, попавшие в сдавливающую яму, получают один уровень летального урона каждый ход. Существа, способные поглощать такой урон, могут это делать, но со сложностью 7. Когда действие силы заканчивается, земля снова разверзается и выпускает жертву.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Root of Vitality', ru: 'Корень Жизни' },
          description: {
            en: `<p>As with Hungry Earth, the koldun may direct the land to bury any target standing on the earth within a 100-foot/30-meter radius. Yet this power is far more benevolent in its intent, if no less disturbing in its manifestation. The soil ripples, parting and closing like some obscene womb as it draws the target a full yard beneath the surface. Living beings entombed in this fashion do not suffocate, as the enchanted soil pumps air from above in undulating breaths. Better still, the fertile essence of the earth presses upon her flesh and restores it to new health. Still, the process is highly disturbing and unnatural, especially as targets remain wholly aware in silent, helpless immobility for the full duration. It is possible for a koldun to heal himself with this power.</p>`,
            ru: `<p>Как и с Голодной Землёй, колдун может приказать земле похоронить любую цель, стоящую на земле в радиусе 30 метров. Но намерения этой силы гораздо милосерднее, хотя проявляется она не менее тревожно. Почва идёт волнами, раскрываясь и смыкаясь, словно какое-то непристойное лоно, и затягивает цель на целый метр под поверхность. Живые существа, погребённые так, не задыхаются: заколдованная почва волнообразными вдохами накачивает воздух сверху. Более того, плодородная суть земли давит на плоть цели и возвращает ей здоровье. И всё же процесс очень тревожен и неестественен, особенно потому, что цели всё это время остаются в полном сознании, безмолвные и беспомощно неподвижные. Колдун может исцелить этой силой и себя.</p>`
          },
          system: {
            en: `<p>The player spends as many blood points as desired (which may require multiple turns depending on Generation) and makes the activation roll. Each success permits the earth to heal two levels of bashing damage or one level of lethal damage. Healing aggravated damage requires two successes per level. The total number of health levels that may be restored with each use of this power is the number of blood points invested or the number of successes on the activation roll, whichever is lower. Any blood points spent beyond the number of successes drain away to no effect. The actual healing process takes one turn per bashing level, one minute per lethal level, and one hour per aggravated level. Once the healing is complete or the power is interrupted through determined excavation, the earth expels the target back to the surface.</p>`,
            ru: `<p>Игрок тратит столько пунктов крови, сколько пожелает (на это может уйти несколько ходов в зависимости от Поколения), и совершает бросок активации. Каждый успех позволяет земле исцелить два уровня ударного урона или один уровень летального. Исцеление аггравированного урона требует двух успехов за уровень. Общее число уровней здоровья, которые можно восстановить за одно применение силы, равно числу вложенных пунктов крови или числу успехов в броске активации, смотря что меньше. Пункты крови, потраченные сверх числа успехов, уходят впустую. Само исцеление занимает один ход на уровень ударного урона, одну минуту на уровень летального и один час на уровень аггравированного. Когда исцеление закончено или сила прервана упорными раскопками, земля выталкивает цель обратно на поверхность.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Kupala’s Fury', ru: 'Ярость Купалы' },
          description: {
            en: `<p>Mortals pray in fear when the mountains shake. They fear the wrath of the Old Gods, and rightfully so. This is not a power used lightly or capriciously, because it represents one of the greatest weapons available to Koldunic Sorcery.</p>`,
            ru: `<p>Смертные в страхе молятся, когда дрожат горы. Они боятся гнева Старых Богов, и не зря. Этой силой не пользуются легкомысленно или по прихоти, ведь это одно из величайших орудий Колдовского Чародейства.</p>`
          },
          system: {
            en: `<p>This power requires a Willpower point in addition to the usual cost and activation roll. The koldun smites the earth with his fist, and his anger flows through the soil to any target in his line of sight. The quake erupts outward from that point, inflicting 10 dice of lethal damage on everything and everyone in the area of effect. Most wooden structures collapse entirely and even buildings of concrete and steel may grow cracked and pitted with superficial damage from the shaking earth. This tremor lasts one turn and affects an area determined by the number of successes rolled. It is not possible to apply fewer successes than those rolled.</p>`,
            ru: `<p>Помимо обычной цены и броска активации, эта сила требует пункта Силы Воли. Колдун бьёт кулаком по земле, и его гнев течёт сквозь почву к любой цели в пределах прямой видимости. Землетрясение расходится от этой точки, нанося 10 кубиков летального урона всему и всем в области действия. Большинство деревянных строений полностью рушится, и даже здания из бетона и стали могут покрыться трещинами и выбоинами от сотрясения земли. Толчок длится один ход и охватывает область, определяемую числом выпавших успехов. Применить меньше успехов, чем выпало, нельзя.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Area'],
                ru: ['Успехи', 'Область']
              },
              rows: {
                en: [
                  ['1 success', 'One house or single storefront'],
                  ['2 successes', 'Five lesser structures or a small city block'],
                  ['3 successes', 'An entire side street or a large city block'],
                  ['4 successes', 'Multiple square blocks or a large structure (like a stadium)'],
                  ['5 successes', 'An entire neighborhood or massive industrial complex']
                ],
                ru: [
                  ['1 успех', 'Один дом или отдельный магазин'],
                  ['2 успеха', 'Пять небольших строений или маленький городской квартал'],
                  ['3 успеха', 'Целая улица или большой городской квартал'],
                  ['4 успеха', 'Несколько кварталов или крупное сооружение (например, стадион)'],
                  ['5 успехов', 'Целый район или огромный промышленный комплекс']
                ]
              }
            }
          ]
        }
      ]
    },
    {
      name: { en: 'The Way of Wind', ru: 'Путь Ветра' },
      description: {
        en: `<p>Subtler than mastery over earth, this way evokes the air in the breath of the living and last rattle of a dying man. In stillness or motion, koldun turn all aspects of air to their unliving design.</p>
<p><strong>Attribute:</strong> Perception</p>`,
        ru: `<p>Тоньше власти над землёй, этот путь пробуждает воздух в дыхании живых и в последнем хрипе умирающего. В покое или в движении колдуны подчиняют все стороны воздуха своему немёртвому замыслу.</p>
<p><strong>Атрибут:</strong> Восприятие</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Breath of Whispers', ru: 'Дыхание Шёпота' },
          description: {
            en: `<p>Even in their absence, koldun instill deep fear in their servants. This power carries the vampire’s words on a light breeze and returns with the target’s reply. The vampire need only address the target by name and forcibly mimic a deep exhalation of breath as he speaks his message.</p>`,
            ru: `<p>Даже в своё отсутствие колдуны внушают слугам глубокий страх. Эта сила несёт слова вампира на лёгком ветерке и возвращается с ответом цели. Вампиру нужно лишь назвать цель по имени и, произнося послание, нарочито изобразить глубокий выдох.</p>`
          },
          system: {
            en: `<p>Every time the koldun wishes to send a new message via this power, his player makes the usual activation roll. However, the player need only spend blood the first time the power is used during a given scene. Each success permits one turn of speech. After the vampire concludes the message, swift winds carry it to its destination. Within a minute, the target hears the koldun as if the vampire whispered in his ear. He may reply or remain silent, but anything he says within a number of turns equal to the koldun’s successes flies back to the koldun. This power may bring words to anyone within a mile (one and a half kilometers) who is not in a sealed room. While using this power, a koldun must concentrate fully. Any disturbance breaks the communication.</p>`,
            ru: `<p>Каждый раз, когда колдун хочет отправить этой силой новое послание, игрок совершает обычный бросок активации. Однако тратить кровь нужно только при первом применении силы за сцену. Каждый успех даёт один ход речи. Когда вампир заканчивает послание, быстрые ветры несут его к адресату. В течение минуты цель слышит колдуна, словно вампир шепчет ей на ухо. Она может ответить или промолчать, но всё, что она скажет за число ходов, равное успехам колдуна, улетает обратно к колдуну. Эта сила может донести слова до любого, кто находится в пределах полутора километров и не в герметично закрытой комнате. Применяя эту силу, колдун должен полностью сосредоточиться. Любая помеха обрывает связь.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Biting Gale', ru: 'Пронизывающий Ветер' },
          description: {
            en: `<p>Vengeful koldun sought to invoke a wind as chill as air atop the Carpathian Mountains. This power achieves that end, unleashing a cutting wind that can freeze a man’s blood in his veins as it swirls through an area of his choosing. Besides its obvious combat applications, this power also facilitates a dramatic entrance for those so inclined.</p>`,
            ru: `<p>Мстительные колдуны стремились вызвать ветер, холодный, как воздух на вершинах Карпат. Эта сила достигает этой цели, выпуская режущий ветер, способный заморозить кровь в жилах человека, кружащий по выбранной колдуном области. Помимо очевидного боевого применения, эта сила также позволяет эффектно появиться тем, кто к этому склонен.</p>`
          },
          system: {
            en: `<p>With a successful activation roll, the koldun summons a freezing wind within a maximum of a 100-yard/meter radius. Anyone caught in this frigid blast suffers one die of bashing damage each turn (which may be soaked normally), loses two dice from all Dexterity pools, and moves at half normal speed. The winds last as long as the koldun wills, provided he maintains concentration. Any non-reflexive actions on the part of the vampire cause the winds to still and dissipate. This includes any movement.</p>`,
            ru: `<p>При успешном броске активации колдун вызывает ледяной ветер в радиусе до 100 метров. Каждый, кто попал под этот морозный порыв, получает каждый ход один кубик ударного урона (его можно поглотить как обычно), теряет два кубика из всех пулов Ловкости и движется с половинной скоростью. Ветры дуют, сколько пожелает колдун, пока он сохраняет сосредоточенность. Любые нерефлекторные действия вампира заставляют ветры стихнуть и рассеяться. Это относится и к любому передвижению.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Breeze of Lethargy', ru: 'Ветер Оцепенения' },
          description: {
            en: `<p>Although they cannot induce immediate sleep, the winds evoked by this power bring growing exhaustion and numbing weariness through every muscle. Victims of this power often smell a hint of bittersweet smoke before they fall entranced.</p>`,
            ru: `<p>Ветры, вызванные этой силой, не могут сразу усыпить, но приносят нарастающее изнеможение и онемелую усталость в каждую мышцу. Жертвы этой силы часто чуют лёгкий запах горьковато-сладкого дыма, прежде чем впасть в оцепенение.</p>`
          },
          system: {
            en: `<p>For two turns per success, the koldun creates a wind inflicting extreme lethargy within a 200-foot/60-meter radius. Players of characters caught in this wind must roll <strong>Stamina + Survival</strong> (difficulty 8). This roll is made once every ten minutes of exposure. Failure means the character halves all dice pools involving physical actions for the remaining duration of the wind and halves all movement rates for the scene. A botch puts the character to sleep (or a state of light torpor for vampires) for the scene. Sleeping characters awaken if prodded, shaken, or otherwise manhandled, though they move slowly and may suffer halved dice pools if the wind persists.</p>`,
            ru: `<p>На два хода за каждый успех колдун создаёт ветер, вызывающий сильнейшую вялость, в радиусе 60 метров. Игроки персонажей, попавших под этот ветер, должны бросить <strong>Выносливость + Выживание</strong> (сложность 8). Этот бросок делается раз в десять минут пребывания под ветром. При неудаче персонаж уменьшает вдвое все пулы кубиков физических действий, пока дует ветер, и вдвое все скорости передвижения до конца сцены. Провал усыпляет персонажа (вампира погружает в лёгкий торпор) до конца сцены. Спящие персонажи просыпаются, если их толкнуть, потрясти или как-то иначе грубо потревожить, хотя двигаются медленно и могут получать половинные пулы кубиков, пока ветер не утих.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Ride the Tempest', ru: 'Оседлать Бурю' },
          description: {
            en: `<p>A koldun employing this power moves at incredible speeds as he rides along the winds. While traveling with this power, a vampire assumes a blurred form that coalesces as he reaches his destination.</p>`,
            ru: `<p>Колдун, применяющий эту силу, движется с невероятной скоростью, оседлав ветры. Путешествуя так, вампир принимает размытый облик, который снова уплотняется, когда он достигает цели.</p>`
          },
          system: {
            en: `<p>With a successful activation roll, the koldun fades into the wind and flies at 250 mph/400 kph to his destination. This power cannot effectively function in caves, buildings, or other enclosed areas. Outside, the vampire’s flight navigates all obstacles. Once the koldun arrives at his destination or the scene ends, the vampire descends to earth and solidifies.</p>`,
            ru: `<p>При успешном броске активации колдун растворяется в ветре и летит к месту назначения со скоростью 400 км/ч. В пещерах, зданиях и других замкнутых пространствах эта сила толком не работает. Снаружи вампир в полёте огибает все препятствия. Когда колдун достигает места назначения или заканчивается сцена, вампир опускается на землю и снова обретает плоть.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Tempest', ru: 'Буря' },
          description: {
            en: `<p>Applying fury magnified by blood and will, a koldun may project the full measure of his anger into the night sky. Churning gray clouds blot out stars and moon, unleashing spiraling gusts and a driving downpour of freezing rain. Lightning arcs overhead, with each thunderous flash casting jagged shadows.</p>`,
            ru: `<p>Обратив ярость, умноженную кровью и волей, колдун может излить весь свой гнев в ночное небо. Бурлящие серые тучи закрывают звёзды и луну, обрушивая закрученные порывы ветра и хлещущий ледяной ливень. Над головой изгибаются молнии, и каждая громовая вспышка отбрасывает рваные тени.</p>`
          },
          system: {
            en: `<p>With a successful activation roll and a point of Willpower (in addition to the usual blood), a koldun may conjure a terrible storm. It takes six hours for the clouds to gather and thicken overhead, minus one hour for every success rolled. If this results in a duration of less than one hour, the clouds blossom outward from directly overhead like a black canopy, filling the sky in mere minutes. Once the clouds form, the rain begins to fall in torrents and the lightning begins. The storm persists at full strength for one hour per success rolled. It gradually dissipates over the hour following that. During the peak of its fury, the storm may cause flooding and certainly chills any exposed mortal to the bone (1 die of unsoakable bashing damage every five minutes of full exposure). Lightning strikes regularly, far more than a usual storm. Indeed, for a cost of one Willpower point, a koldun may direct lightning at a foe using his <strong>Perception + Occult</strong> (difficulty 6). A successful strike inflicts 10 dice of lethal damage (which can be soaked normally). Only one such attack may be made each turn.</p>`,
            ru: `<p>При успешном броске активации и трате пункта Силы Воли (вдобавок к обычной крови) колдун может вызвать страшную бурю. Тучам нужно шесть часов, чтобы собраться и сгуститься над головой, минус один час за каждый выпавший успех. Если так получается меньше часа, тучи расползаются прямо над головой, как чёрный полог, заполняя небо за считанные минуты. Когда тучи собрались, начинается проливной дождь и молнии. Буря бушует в полную силу один час за каждый выпавший успех, а затем постепенно рассеивается в течение следующего часа. На пике ярости буря может вызвать наводнение и наверняка пробирает до костей любого смертного под открытым небом (1 кубик ударного урона, который нельзя поглотить, за каждые пять минут полного воздействия). Молнии бьют постоянно, гораздо чаще, чем в обычную грозу. Более того, ценой одного пункта Силы Воли колдун может направить молнию во врага с помощью <strong>Восприятие + Оккультные Знания</strong> (сложность 6). Успешный удар наносит 10 кубиков летального урона (его можно поглотить как обычно). Так можно атаковать только раз за ход.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Way of Water', ru: 'Путь Воды' },
      description: {
        en: `<p>Largely practiced by koldun with havens near a large water source, this way can raise watery spirit slaves and dash a ship to splinters. More subtly, the vampire may lurk in the depths or conjure illusions to confound and dazzle his foes.</p>
<p><strong>Attribute:</strong> Wits</p>`,
        ru: `<p>Этот путь, которым в основном владеют колдуны, чьи убежища стоят у большого водоёма, позволяет поднимать водных духов-рабов и разбивать корабли в щепки. Более тонко вампир может таиться в глубинах или вызывать иллюзии, чтобы сбить с толку и ослепить врагов.</p>
<p><strong>Атрибут:</strong> Сообразительность</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Pool of Lies', ru: 'Омут Лжи' },
          description: {
            en: `<p>This versatile power creates three-dimensional illusions along the surface of a water source. How a koldun uses such illusions depends on his temperament and will. It is just as easy to feign a divine visitation as a cunning seduction.</p>`,
            ru: `<p>Эта разносторонняя сила создаёт объёмные иллюзии на поверхности воды. Как колдун применяет такие иллюзии, зависит от его нрава и воли. Изобразить явление божества так же легко, как хитрое обольщение.</p>`
          },
          system: {
            en: `<p>With a successful activation roll, the koldun may project an illusion on any water surface in line of sight. The illusion may speak and move however the vampire wishes, though it has no substance and cannot step beyond the bounds of the water. The phantom lasts one turn per success rolled, after which it slowly dissipates into fine mist. It is possible to extend this lifespan with subsequent activations of the power, each of which stack in determining final duration. Rolls to extend an illusion’s duration add one to the base difficulty, but require no blood. Once an illusion fades away, it must be cast anew.</p>`,
            ru: `<p>При успешном броске активации колдун может спроецировать иллюзию на любую водную поверхность в пределах прямой видимости. Иллюзия может говорить и двигаться, как пожелает вампир, хотя у неё нет плоти и она не может выйти за пределы воды. Фантом держится один ход за каждый выпавший успех, после чего медленно рассеивается мелкой дымкой. Этот срок можно продлить последующими применениями силы, которые складываются при определении итоговой длительности. Броски на продление иллюзии проводятся с базовой сложностью +1, но не требуют крови. Когда иллюзия растаяла, её нужно творить заново.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Watery Haven', ru: 'Водное Убежище' },
          description: {
            en: `<p>Just as the Gangrel meld with the earth, so may a koldun with this power sink beneath the water to escape the sun. The vampire does not so much submerge as merge with the water. Though his slumbering form may be visible at odd angles from above, only the most determined splashing can disturb his rest.</p>`,
            ru: `<p>Как Гангрел сливаются с землёй, так и колдун с этой силой может уйти под воду, спасаясь от солнца. Вампир не столько погружается, сколько сливается с водой. Хотя под некоторыми углами сверху можно разглядеть его спящее тело, потревожить его покой может лишь самый упорный плеск.</p>`
          },
          system: {
            en: `<p>This power requires no blood. If the player gains two or more successes on the activation roll, the vampire sinks into the water as per the Protean power Earth Meld. A body of water must be at least two feet deep and as large in other dimensions as the vampire’s body to contain him. Catching a glimpse of a hidden koldun in the water requires a successful <strong>Perception + Alertness</strong> roll (difficulty 8).</p>`,
            ru: `<p>Эта сила не требует крови. Если игрок получает два или больше успехов в броске активации, вампир погружается в воду, как с силой Превращения «Слияние с Землёй». Чтобы вместить вампира, водоём должен быть глубиной не меньше 60 сантиметров и по другим измерениям не меньше тела вампира. Чтобы заметить спрятавшегося в воде колдуна, нужен успешный бросок <strong>Восприятие + Внимательность</strong> (сложность 8).</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Fog Over Sea', ru: 'Туман над Морем' },
          description: {
            en: `<p>Moving with the unnatural grace of a ghost, a koldun employing this power may stride across water as readily as land, leaving nary a ripple to mark his passing. Some vampires delight in using this power in conjunction with Pool of Lies to conjure phantasms to attend them.</p>`,
            ru: `<p>Двигаясь с неестественной грацией призрака, колдун, применяющий эту силу, может шагать по воде так же легко, как по суше, не оставляя ни ряби. Некоторые вампиры с удовольствием сочетают эту силу с Омутом Лжи, вызывая фантомов себе в свиту.</p>`
          },
          system: {
            en: `<p>For every success on the activation roll, the koldun may walk on water for one scene or one hour, whichever is longer. A koldun may choose to drop the effects of this power in order to submerge or swim; however, the vampire may not walk on water again unless he reactivates the power.</p>`,
            ru: `<p>За каждый успех в броске активации колдун может ходить по воде одну сцену или один час, смотря что дольше. Колдун может отказаться от действия этой силы, чтобы нырнуть или поплыть, но снова ходить по воде сможет, только применив силу заново.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Minions of the Deep', ru: 'Слуги Глубин' },
          illustrationAlt: {
            en: 'A koldun lets blood drip from his fingers into a lake. A wolf made of water rises from the ripples.',
            ru: 'Колдун роняет в озеро капли крови. Из расходящихся по воде кругов поднимается волк, сотканный из волн.'
          },
          description: {
            en: `<p>By dripping his blood into a body of water, a koldun may summon or rouse embodied water elementals to serve him for a night. Such minions are infallibly loyal, if not especially clever. Despite their liquid form, they are solid enough to grab a man and drag him to a watery grave or pummel him like the crashing surf.</p>`,
            ru: `<p>Капая кровью в водоём, колдун может призвать или пробудить воплощённых водных элементалей, которые будут служить ему одну ночь. Такие слуги безупречно верны, хоть и не особенно умны. Несмотря на жидкую форму, они достаточно плотны, чтобы схватить человека и утащить его в водяную могилу или избить его, как бьющий прибой.</p>`
          },
          system: {
            en: `<p>The player spends one Willpower point and makes the standard activation roll. With success, the player may spend blood to summon elemental minions. This blood must be dripped or flung into a body of water, which may require multiple turns depending on generational limits for blood expenditure.</p>
<p>Once the last drop of blood falls, the water rises into whatever form the koldun desires. The caster may create as many minions as blood points spent, though not more than the total number of successes rolled. Regardless of their form, the spirits have a rating equal to the vampire’s Wits in all Traits. These beings have no Knowledges and no Skills apart from Stealth. Furthermore, their Mental and Social Attributes are considered to have a rating of 1 except in passive or defensive situations (such as to resist persuasion or mind-control).</p>
<p>Water elementals soak and otherwise suffer damage as vampires, including from sunlight. Fire harms them less, inflicting bashing damage only. Moreover, the watery creatures may extinguish flames with their liquid bodies, though not without suffering injury. An elemental who leaves the body of water that spawned it suffers one level of aggravated damage per hour. Minions regenerate one level of damage of any kind (including aggravated) each turn they remain in contact with a large body of water, but do not otherwise heal. Unless destroyed, summoned minions last until the next dawn before collapsing into inanimate puddles.</p>`,
            ru: `<p>Игрок тратит один пункт Силы Воли и совершает обычный бросок активации. При успехе игрок может тратить кровь, чтобы призвать слуг-элементалей. Эту кровь нужно накапать или плеснуть в водоём, на что может уйти несколько ходов из-за ограничений Поколения на трату крови.</p>
<p>Когда падает последняя капля крови, вода поднимается в любой облик, какой пожелает колдун. Заклинатель может создать столько слуг, сколько потратил пунктов крови, но не больше общего числа выпавших успехов. Каков бы ни был их облик, у духов во всех характеристиках значение, равное Сообразительности вампира. У этих существ нет Знаний и нет Навыков, кроме Скрытности. Кроме того, их Ментальные и Социальные Атрибуты считаются равными 1, кроме пассивных или защитных ситуаций (например, при сопротивлении убеждению или контролю разума).</p>
<p>Водные элементали поглощают и получают урон как вампиры, в том числе от солнечного света. Огонь вредит им меньше, нанося только ударный урон. Кроме того, водные создания могут тушить огонь своими жидкими телами, хотя и не без вреда для себя. Элементаль, покинувший водоём, из которого появился, получает один уровень аггравированного урона в час. Слуги восстанавливают один уровень урона любого типа (включая аггравированный) за каждый ход, проведённый в контакте с большим водоёмом, но иначе не исцеляются. Если их не уничтожить, призванные слуги существуют до следующего рассвета, а затем растекаются безжизненными лужами.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Doom Tide', ru: 'Гибельный Прилив' },
          description: {
            en: `<p>Many ships lie at the bottom of the Black Sea, shattered by the whirlpools of the koldun. Victims of this power must fight with every ounce of their strength or fall into the whirling, airless depths below.</p>`,
            ru: `<p>Множество кораблей лежит на дне Чёрного моря, разбитые водоворотами колдунов. Жертвы этой силы должны бороться изо всех сил, иначе их затянет в кружащиеся безвоздушные глубины.</p>`
          },
          system: {
            en: `<p>The player spends a Willpower point in addition to the usual blood. For every success on the activation roll, the resulting whirlpool has a radius of five feet/1.5 meters, centered anywhere in the vampire’s line of sight. Whirlpools have a base Strength of 15, increasing by 5 dots per success after the first. Victims must successfully oppose this Strength with their own <strong>Strength + Survival</strong> (difficulty 8) in order to break free. Those who fail are sucked into the depths and pounded with crushing currents. Living beings drown normally, while vampires and other non-breathing creatures simply remain trapped helplessly in the vortex. This power lasts for one scene.</p>`,
            ru: `<p>Помимо обычной крови игрок тратит пункт Силы Воли. За каждый успех в броске активации радиус водоворота составляет 1,5 метра; центр может быть в любой точке в пределах прямой видимости вампира. Базовая Сила водоворотов равна 15 и растёт на 5 точек за каждый успех после первого. Жертвы должны успешно противопоставить этой Силе свою <strong>Сила + Выживание</strong> (сложность 8), чтобы вырваться. Тех, кому это не удалось, затягивает в глубину и бьёт сокрушительными течениями. Живые существа тонут как обычно, а вампиры и другие недышащие создания просто остаются беспомощно пойманными в воронке. Сила действует одну сцену.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Way of Fire', ru: 'Путь Огня' },
      description: {
        en: `<p>The ancient anathema of vampires, the element of fire offers the most powerful and dangerous tool available to koldun. The Way of Fire shares aspects with the Way of Earth, in that it focuses more on magma and fiery rock than pure, naked flame.</p>
<p><strong>Attribute:</strong> Manipulation</p>`,
        ru: `<p>Древнее проклятие вампиров, стихия огня даёт колдунам самое мощное и опасное орудие. У Пути Огня есть общие черты с Путём Земли: он больше сосредоточен на магме и раскалённом камне, чем на чистом, голом пламени.</p>
<p><strong>Атрибут:</strong> Манипулирование</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Fiery Courage', ru: 'Огненная Отвага' },
          description: {
            en: `<p>No vampire can master an element he fears, so this power dims that fear to a mere ember of its former intensity.</p>`,
            ru: `<p>Ни один вампир не может овладеть стихией, которой боится, поэтому эта сила приглушает страх до слабого уголька прежней силы.</p>`
          },
          system: {
            en: `<p>Once learned, this power is permanent and requires no activation roll or blood. The koldun subtracts his rating in the Way of Fire from the difficulty of Courage rolls to resist Rötschreck from exposure or proximity to flame. This power does not aid in resisting the panic that accompanies sunlight or any other causes apart from actual fire. If this reduces the difficulty of a Courage roll below two, the koldun simply does not succumb to the Red Fear. Koldun never risk Rötschreck from fire and magma they conjure.</p>`,
            ru: `<p>Освоенная однажды, эта сила действует постоянно и не требует броска активации или крови. Колдун вычитает свой уровень Пути Огня из сложности бросков Смелости, чтобы противостоять Рётшреку от огня или его близости. Эта сила не помогает против паники от солнечного света или других причин, кроме настоящего огня. Если сложность броска Смелости так снижается ниже двух, колдун просто не поддаётся Красному Страху. Колдуны никогда не рискуют впасть в Рётшрек от огня и магмы, которые вызвали сами.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Combust', ru: 'Воспламенение' },
          description: {
            en: `<p>The Cainite’s eyes flash vivid orange with sorcerous power as superheated air coils around the target. In moments, the target bursts into spontaneous flame.</p>`,
            ru: `<p>Глаза Каинита ярко вспыхивают оранжевым от чародейской силы, и вокруг цели закручивается раскалённый воздух. Через мгновение цель вспыхивает самовозгоранием.</p>`
          },
          system: {
            en: `<p>For every success on the activation roll, the target suffers one level of aggravated damage. This attack may be dodged, but not blocked, and can affect living (or unliving) beings at +2 difficulty. It is only possible to make one fiery attack per turn.</p>`,
            ru: `<p>За каждый успех в броске активации цель получает один уровень аггравированного урона. От этой атаки можно уклониться, но нельзя её блокировать, и на живых (или немёртвых) существ она действует со сложностью +2. За ход можно совершить только одну огненную атаку.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Wall of Magma', ru: 'Стена Магмы' },
          description: {
            en: `<p>The koldun raises his hand and the earth splits, spraying a wall of glowing magma 10 feet/3 meters high. Normally, this wall forms a 10-foot/3-meter radius circle around the vampire, although the sorcerer can raise other shapes with practice and skill.</p>`,
            ru: `<p>Колдун поднимает руку, и земля раскалывается, выбрасывая стену светящейся магмы высотой 3 метра. Обычно эта стена образует круг радиусом 3 метра вокруг вампира, хотя с практикой и мастерством чародей может придавать ей другие очертания.</p>`
          },
          system: {
            en: `<p>The wall of magma summoned with this power has a lifespan of two turns per success rolled. If the koldun wishes to release the magma along a shape other than a protective circle, increase the base difficulty by one. Characters cannot approach a wall of molten rock without a Courage roll (difficulty 8), and even then, the close blistering heat inflicts a level of aggravated damage. Actual contact with the lava increases the damage to three levels and raises the soak difficulty to 9, assuming any sort of soak is possible. The koldun takes no damage from his proximity to the summoned magma (although contact with it still damages him as normal).</p>`,
            ru: `<p>Стена магмы, вызванная этой силой, держится два хода за каждый выпавший успех. Если колдун хочет выпустить магму не защитным кругом, а в другой форме, базовая сложность повышается на один. Персонажи не могут приблизиться к стене расплавленного камня без броска Смелости (сложность 8), и даже тогда палящий жар вблизи наносит уровень аггравированного урона. Прямой контакт с лавой повышает урон до трёх уровней и сложность поглощения до 9, если поглощение вообще возможно. Колдун не получает урона от близости вызванной магмы (хотя контакт с ней ранит его как обычно).</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Heat Wave', ru: 'Волна Жара' },
          description: {
            en: `<p>The koldun acts as a conduit for steam geysers and channels a blast of desiccating air at a victim within line of sight. This fiery wind appears as a rippling heat wave enveloping the victim. Individuals slain with this gruesome power appear as withered, mummified husks.</p>`,
            ru: `<p>Колдун становится проводником для паровых гейзеров и направляет поток иссушающего воздуха на жертву в пределах прямой видимости. Этот огненный ветер выглядит как дрожащая волна жара, окутывающая жертву. Убитые этой жуткой силой выглядят как высохшие мумифицированные оболочки.</p>`
          },
          system: {
            en: `<p>On a successful activation roll, the victim suffers five levels of lethal damage that may be soaked by beings capable of such. Vampire targets also lose five blood points, regardless of the damage inflicted.</p>`,
            ru: `<p>При успешном броске активации жертва получает пять уровней летального урона, которые могут поглотить существа, способные на это. Цели-вампиры также теряют пять пунктов крови независимо от нанесённого урона.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Volcanic Blast', ru: 'Вулканический Взрыв' },
          description: {
            en: `<p>At the final mastery of Way of Fire, a koldun commands lava to explode from the ground in a huge geyser. The molten rock spews across a wide swath before crashing to earth and flowing in all directions. Anything in the path of the molten rock burns, melts, or vaporizes within moments. The caster may direct the lava to erupt anywhere in his line of sight.</p>`,
            ru: `<p>На вершине мастерства Пути Огня колдун приказывает лаве вырваться из земли огромным гейзером. Расплавленный камень выплёскивается на широкую полосу, затем обрушивается на землю и растекается во все стороны. Всё на пути расплавленного камня за считанные мгновения сгорает, плавится или испаряется. Заклинатель может направить извержение лавы в любую точку в пределах прямой видимости.</p>`
          },
          system: {
            en: `<p>This power costs one Willpower point in addition to a blood point. For every success on the activation roll, the initial lava burst lasts one turn. The rivers of burning liquid rock then flow sluggishly for twice this duration before suddenly cooling and hardening. Even if an object survives the heat, it now lies trapped beneath the rock. Anything that makes contact with lava (including the koldun) suffers a minimum of three levels of aggravated damage. For objects that don’t have health levels, the Storyteller must decide how many turns they last before melting or erupting into their own inferno. A botch on this power opens the lava geyser under an unintended target, possibly the koldun himself.</p>`,
            ru: `<p>Помимо пункта крови эта сила стоит одного пункта Силы Воли. За каждый успех в броске активации первоначальный выброс лавы длится один ход. Затем реки жидкого горящего камня медленно текут вдвое дольше, после чего внезапно остывают и твердеют. Даже если предмет пережил жар, теперь он заключён под камнем. Всё, что соприкасается с лавой (включая колдуна), получает как минимум три уровня аггравированного урона. Для предметов без уровней здоровья Рассказчик решает, сколько ходов они продержатся, прежде чем расплавиться или вспыхнуть собственным пожаром. Провал открывает лавовый гейзер под непредусмотренной целью, возможно, под самим колдуном.</p>`
          }
        }
      ]
    }
  ]
});
