// mytherceria: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('mytherceria', {
  name: { en: 'Mytherceria', ru: 'Мифецерия' },
  clans: { en: 'Kiasyd', ru: 'Киасиды' },
  description: {
    en: `<p>Whatever odd commingling of blood which produced the Kiasyd has led to a number of weird effects, not least of which is the Mytherceria Discipline. This collection of powers mimics the abilities of faeries — or at least, that’s the best guess of the Kindred who are familiar with it. The Kiasyd use this power to alter and beguile the minds of their foes, as well as to force others to tell the truth. The Kiasyd do not, in general, teach this Discipline to those outside the bloodline, and supposedly it would require oaths sworn on the lifeblood of the student to learn.</p>`,
    ru: `<p>Какое бы странное смешение крови ни породило Киасидов, оно привело к ряду причудливых последствий, и не последнее из них — Дисциплина Мифецерия. Этот набор сил подражает способностям фей — по крайней мере, так полагают знакомые с ней Сородичи. Киасиды используют эту силу, чтобы изменять и морочить разум врагов, а также чтобы заставлять других говорить правду. Обычно Киасиды не учат этой Дисциплине никого вне своей линии крови, и, говорят, чтобы её изучить, ученику пришлось бы принести клятвы на собственной крови.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Folderol', ru: 'Чепуха' },
      description: {
        en: `<p>The Kiasyd can cleave truth from lies. The exact effect varies from vampire to vampire. Some Kiasyd experience bleeding from the eyes or ears when they hear a lie, while some Weirdlings’ eyes glow when told a falsehood. Whatever the effect, this power detects lies, not mistakes, meaning that a target has to know he is lying in order for this power to work.</p>`,
        ru: `<p>Киасид может отделять правду от лжи. Точный эффект у разных вампиров разный. У одних Киасидов, когда они слышат ложь, кровоточат глаза или уши, у других Чудаков, когда им лгут, светятся глаза. Каким бы ни был эффект, сила распознаёт ложь, а не ошибки, то есть цель должна знать, что лжёт, чтобы сила сработала.</p>`
      },
      system: {
        en: `<p>The character knows when a target is deliberately lying. No roll or expenditure is necessary for this power to work, but the character must deliberately activate it. Note that this power does not provide any insight into what the truth might be, nor does it enable the vampire to tell if a target is simply stating something false that he believes to be true.</p>`,
        ru: `<p>Персонаж знает, когда цель намеренно лжёт. Для этой силы не нужно ни броска, ни трат, но персонаж должен сознательно её активировать. Учтите, что сила никак не подсказывает, в чём может быть правда, и не позволяет вампиру понять, говорит ли цель неправду, в которую сама верит.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Fae Sight', ru: 'Зрение Фей' },
      description: {
        en: `<p>The Kiasyd’s knowledge of magic isn’t just theoretical. Their strangely-colored eyes are capable of detecting the arcane energies of the fae, as well as magic from other, more esoteric sources. They are not, however, capable of using this power to detect the residue of ghosts or vampiric magic.</p>`,
        ru: `<p>Знание Киасидов о магии не только теоретическое. Их глаза странного цвета способны замечать таинственные энергии фей, а также магию других, более экзотических источников. Однако замечать этой силой следы призраков или вампирской магии они не способны.</p>`
      },
      system: {
        en: `<p>The Kiasyd sees faeries and other fae-touched mortals for what they really are, with no roll required. Additionally, the player can detect any form of magic that does not stem from ghosts or the undead, including magic from mages, werewolves, and other such odd sources. The character can recognize these for what they truly are, provided he has seen similar effects before.</p>`,
        ru: `<p>Киасид видит фей и других смертных, отмеченных феями, такими, какие они есть, без броска. Кроме того, игрок может замечать любую магию, не исходящую от призраков или немёртвых, включая магию магов, оборотней и других подобных необычных источников. Персонаж может распознать, что это такое на самом деле, если уже видел похожие эффекты.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Aura Absorption', ru: 'Поглощение Ауры' },
      description: {
        en: `<p>The Kiasyd is capable of seeing images of events and emotions past by touching an object or an area. However, unlike the Auspex Power The Spirit’s Touch, this power absorbs the images, making them harder for other beings with similar powers to access. Anyone attempting to use this power, Spirit’s Touch, or a similar ability to see what the Kiasyd has seen finds that the images are hard to hold, slipping through his mind’s eye like minnows through a stream.</p>`,
        ru: `<p>Киасид способен видеть образы прошлых событий и чувств, касаясь предмета или места. Однако в отличие от силы Прорицания «Прикосновение Духа» эта сила поглощает образы, затрудняя доступ к ним другим существам с похожими силами. Любой, кто пытается этой силой, Прикосновением Духа или похожей способностью увидеть то, что видел Киасид, обнаруживает, что образы трудно удержать: они ускользают от его внутреннего взора, как мальки в ручье.</p>`
      },
      system: {
        en: `<p>The player must make a <strong>Perception + Empathy</strong> roll. The difficulty is determined by the Storyteller based on the age of the impressions and the mental and spiritual strength of the person who left them. The number of successes determines the amount of information gained, both in terms of images of the scene when the object was being held or touched, and the nature of the person who was holding the object. One scene-type image and one aspect of the person’s identity (Nature, Demeanor, aura, name, sex, or age) becomes clear for each success the player garners on the roll. Anyone attempting to use this power or The Spirit’s Touch on the same object subsequently must accumulate more successes than the Kiasyd did to get any impression at all. The first Kiasyd’s successes subtract from the number of successes scored by anyone trying to read the object thereafter.</p>`,
        ru: `<p>Игрок должен совершить бросок <strong>Восприятие + Эмпатия</strong>. Сложность определяет Рассказчик в зависимости от давности впечатлений и душевной и духовной силы того, кто их оставил. Число успехов определяет объём полученных сведений — и образы сцены, когда предмет держали или касались его, и природу того, кто его держал. Каждый успех в броске проясняет один образ сцены и одну сторону личности человека (Натуру, Маску, ауру, имя, пол или возраст). Любой, кто впоследствии применяет эту силу или Прикосновение Духа к тому же предмету, должен набрать больше успехов, чем Киасид, чтобы получить хоть какое-то впечатление. Успехи первого Киасида вычитаются из успехов любого, кто пытается прочесть предмет после него.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Chanjelin Ward', ru: 'Оберег Шанжелена' },
      illustrationAlt: {
        en: 'A black-eyed Kiasyd draws a chalk ward on a library door. A thief sees the same doors and stairs repeating into the distance.',
        ru: 'Черноглазый Киасид чертит мелом оберег на двери библиотеки. Перед вором тянутся бесконечные ряды одинаковых дверей и лестниц.'
      },
      description: {
        en: `<p>The vampire inscribes a ward on an object, a location, or a person. That ward disorients and befuddles anyone that sees it, meaning that even if an intruder can penetrate a Weirdling’s security and steal an object of value, he’s unlikely to be able to find his way to the exit. Spiteful Kiasyd use these wards as punishment — one story tells of a Weirdling that drew a ward on an enemy’s shirt as dawn approached, and then watched (from safety) as the unfortunate vampire burned in the sun, unable to remember which way to run.</p>`,
        ru: `<p>Вампир наносит оберег на предмет, место или человека. Этот оберег сбивает с толку и морочит любого, кто его видит, так что даже если чужак проникнет сквозь защиту Чудака и украдёт что-то ценное, он вряд ли найдёт дорогу к выходу. Злопамятные Киасиды используют такие обереги как наказание: рассказывают о Чудаке, который на рассвете нарисовал оберег на рубашке врага, а затем (из безопасного места) смотрел, как несчастный вампир горит на солнце, не в силах вспомнить, куда бежать.</p>`
      },
      system: {
        en: `<p>The vampire creating the ward inscribes the symbol in a visible location — on a library door, bookshelf, or an individual’s clothing — and the player rolls <strong>Intelligence + Larceny</strong> (difficulty 7 for inanimate objects, or the subject’s current Willpower +2). Anyone entering the warded area or touching the warded object loses two dice from her Intelligence dice pools as long as she maintains contact with or proximity to the ward. Additionally, anyone seeing the ward becomes addled and lost unless she succeeds on a <strong>Wits + Investigation</strong> roll (difficulty 8). The Kiasyd is immune to his own wards. The glyphs last for a duration indicated by the number of successes on the <strong>Intelligence + Larceny</strong> roll:</p>`,
        ru: `<p>Вампир, создающий оберег, наносит символ на видное место — на дверь библиотеки, книжную полку или одежду человека, — и игрок бросает <strong>Интеллект + Воровство</strong> (сложность 7 для неодушевлённых предметов или текущая Сила Воли субъекта +2). Любой, кто входит в защищённую область или касается защищённого предмета, теряет два кубика из пулов Интеллекта, пока остаётся в контакте с оберегом или рядом с ним. Кроме того, любой, кто видит оберег, теряется и сбивается с пути, если не преуспеет в броске <strong>Сообразительность + Расследование</strong> (сложность 8). Киасид невосприимчив к собственным оберегам. Знаки действуют в течение времени, определяемого числом успехов в броске <strong>Интеллект + Воровство</strong>:</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration'],
            ru: ['Успехи', 'Продолжительность']
          },
          rows: {
            en: [
              ['1 success', 'One hour'],
              ['2 successes', 'One night'],
              ['3 successes', 'One week'],
              ['4 successes', 'One month'],
              ['5 successes', 'One year']
            ],
            ru: [
              ['1 успех', 'Один час'],
              ['2 успеха', 'Одна ночь'],
              ['3 успеха', 'Одна неделя'],
              ['4 успеха', 'Один месяц'],
              ['5 успехов', 'Один год']
            ]
          }
        }
      ]
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'The Riddle Phantastique', ru: 'Фантастическая Загадка' },
      description: {
        en: `<p>The Kiasyd whispers a riddle to an opponent, and the riddle consumes his mind. The target can do nothing until he solves the riddle, and no one can help him — answers provided by others, even correct answers, fail to counteract this affliction.</p>`,
        ru: `<p>Киасид шепчет противнику загадку, и загадка поглощает его разум. Цель ничего не может делать, пока не разгадает её, и никто не может ей помочь: ответы, данные другими, даже верные, не снимают этого наваждения.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Occult</strong> (difficulty of the victim’s current Willpower). After a successful roll, the victim can do nothing but sit and ponder the Riddle until she accumulates three times the riddler’s successes. The subject rolls <strong>Wits + Occult</strong> (difficulty 8, plus or minus the number of derangements the victim has, at the Storyteller’s discretion). She makes this roll as soon as she is told the Riddle, and then once per hour until she has gathered enough successes. Should the victim botch on a roll to solve the Riddle, she takes one level of lethal damage as the mystical enigma racks her body, and she loses all successes from the accumulated total. This damage cannot be healed until the Riddle has been solved. The riddler can end this trance by telling the victim the answer, but no one else can.</p>`,
        ru: `<p>Игрок бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность равна текущей Силе Воли жертвы). После успешного броска жертва может лишь сидеть и размышлять над Загадкой, пока не наберёт втрое больше успехов, чем загадавший. Субъект бросает <strong>Сообразительность + Оккультные Знания</strong> (сложность 8, плюс или минус число психозов жертвы, на усмотрение Рассказчика). Первый бросок совершается, как только жертве загадали Загадку, а затем раз в час, пока она не наберёт достаточно успехов. Если жертва проваливает бросок на разгадку, она получает один уровень летального урона, поскольку мистическая головоломка терзает её тело, и теряет все накопленные успехи. Этот урон нельзя залечить, пока Загадка не разгадана. Загадавший может прервать этот транс, сказав жертве ответ, но больше никто не может.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Steal the Mind', ru: 'Похищение Разума' },
      description: {
        en: `<p>Legends tell of the Fair Folk taking the memories and faculties of their victims, leaving these hapless people drooling idiots for the rest of their lives. While modern thinking is that these stories actually referred to stroke victims, elder Kiasyd display a power with a similar effect. The victim of Steal the Mind loses his memories and all knowledge he has accumulated. The Kiasyd gains these memories for a short time, and generally uses this time to inscribe them before they revert to the original owner… assuming the Weirdling lets that happen.</p>`,
        ru: `<p>Легенды рассказывают, как Дивный Народ забирал воспоминания и способности своих жертв, оставляя несчастных слюнявыми идиотами до конца жизни. Хотя по нынешним представлениям эти истории на самом деле говорили о жертвах инсульта, старейшины Киасидов проявляют силу с похожим эффектом. Жертва Похищения Разума теряет воспоминания и все накопленные знания. Киасид ненадолго получает эти воспоминания и обычно использует это время, чтобы записать их, прежде чем они вернутся к прежнему владельцу… если Чудак это позволит.</p>`
      },
      system: {
        en: `<p>The player selects a mortal or supernatural target and rolls <strong>Perception + Subterfuge</strong> (difficulty equal to the target’s current Willpower). While the Kiasyd has “stolen” her subject’s mind, she retains her own consciousness, but has complete access to all of the subject’s thoughts and memories. Subjects have no knowledge that they have been affected in this manner, though any attempts to harm them — by the Kiasyd or anyone else — return their wits to them immediately. Subjects have no access to their Knowledges while this power is active, but Talents and most Skills (those that work on muscle memory) are still present. The Storyteller might need to exercise discretion as to which Abilities are lost.</p>
<p>Those who are victims of this power for long periods of time may starve, though they will eat food presented to them. The number of successes determines the duration of the effect, though the Kiasyd may return the subject’s mind at any time before this period ends. If the victim dies before the memories return, the Weirdling keeps them. If the Kiasyd kills the target to keep his memory, the character may need to roll for degeneration depending on what Path they follow — Kiasyd on Humanity must always roll.</p>`,
        ru: `<p>Игрок выбирает смертную или сверхъестественную цель и бросает <strong>Восприятие + Хитрость</strong> (сложность равна текущей Силе Воли цели). Пока Киасид «похитил» разум субъекта, он сохраняет собственное сознание, но имеет полный доступ ко всем мыслям и воспоминаниям субъекта. Субъекты не знают, что на них так подействовали, но любая попытка им навредить — Киасидом или кем-либо ещё — немедленно возвращает им рассудок. Пока сила действует, у субъектов нет доступа к их Знаниям, но Таланты и большинство Навыков (тех, что держатся на мышечной памяти) остаются. Какие именно Способности теряются, возможно, придётся решать Рассказчику.</p>
<p>Те, кто долго остаётся жертвой этой силы, могут умереть от голода, хотя едят поданную им еду. Число успехов определяет длительность эффекта, хотя Киасид может вернуть субъекту разум в любой момент до конца этого срока. Если жертва умирает до того, как воспоминания вернутся, Чудак оставляет их себе. Если Киасид убивает цель, чтобы сохранить её память, персонажу, возможно, придётся бросать на деградацию в зависимости от его Пути — Киасиды на Человечности должны бросать всегда.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration'],
            ru: ['Успехи', 'Продолжительность']
          },
          rows: {
            en: [
              ['1 Success', '10 minutes'],
              ['2 Successes', 'One hour'],
              ['3 Successes', 'One night'],
              ['4 Successes', 'One week'],
              ['5 Successes', 'One month']
            ],
            ru: [
              ['1 успех', '10 минут'],
              ['2 успеха', 'Один час'],
              ['3 успеха', 'Одна ночь'],
              ['4 успеха', 'Одна неделя'],
              ['5 успехов', 'Один месяц']
            ]
          }
        }
      ]
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Absorb the Mind', ru: 'Поглощение Разума' },
      description: {
        en: `<p>This power, similar to Steal the Mind, allows the vampire to absorb Abilities from her victim. These traits are transferred permanently; the victim loses the knowledge, and the Kindred gains it. Absorb the Mind is an extremely invasive and insidious power, and fortunately only a bare handful of Kindred in the world know of it.</p>`,
        ru: `<p>Эта сила, похожая на Похищение Разума, позволяет вампиру поглощать Способности жертвы. Эти характеристики переходят навсегда: жертва теряет знания, а Сородич их получает. Поглощение Разума — крайне вторгающаяся и коварная сила, и, к счастью, во всём мире о ней знает лишь горстка Сородичей.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Perception + Empathy</strong> (difficulty equal to the target’s current Willpower). The target may resist with a Willpower roll (difficulty equal to the Kiasyd’s current Willpower). The difference between the two determines the effect. If the target gets more successes, he resists completely and the Kiasyd may never use Absorb the Mind on this target again. The Kiasyd, if successful, may select a combination of Abilities to her satisfaction.</p>
<p>Taking some of a victim’s Ability dots may leave a remainder — the Kiasyd need not take all of a subject’s dots in a given Ability. For example, a character with three dots in Occult, from whom a Kiasyd steals one, retains an Occult of 2. If a Kiasyd takes fewer dots than she already has in a given Ability, these points do not serve to raise her own rating. (In the previous example, the Kiasyd would not increase his Occult rating if he already had a rating of one or more, as he took only one dot.) If the Kiasyd fails in an attempt to use this power on a target, no subsequent attempt can be made on that target for a year and a day.</p>
<p>In all cases, the maximum to which the Kiasyd can raise an Ability is the level the target has in that Ability, so if a victim has only one dot in Law and the Kiasyd gets 2 successes, she can’t gain 2 dots in Law. Generational restrictions do apply: a Sixth-Generation Kiasyd can have a maximum of seven dots in an Ability, for example. All losses of Abilities on the part of the victim are permanent, though they may be returned to their original levels via experience-point expenditure.</p>`,
        ru: `<p>Игрок бросает <strong>Восприятие + Эмпатия</strong> (сложность равна текущей Силе Воли цели). Цель может сопротивляться броском Силы Воли (сложность равна текущей Силе Воли Киасида). Эффект определяет разница между ними. Если у цели больше успехов, она полностью сопротивляется, и Киасид больше никогда не может применять к ней Поглощение Разума. При успехе Киасид может выбрать сочетание Способностей по своему усмотрению.</p>
<p>Если забрать лишь часть точек Способности жертвы, остаток может сохраниться: Киасиду не обязательно забирать все точки субъекта в Способности. Например, персонаж с тремя точками Оккультных Знаний, у которого Киасид похитил одну, сохраняет Оккультные Знания 2. Если Киасид забирает меньше точек, чем у него уже есть в этой Способности, его рейтинг не растёт. (В примере выше Киасид не повысил бы свои Оккультные Знания, если бы у него уже был рейтинг 1 или выше, ведь он забрал только одну точку.) Если Киасиду не удалось применить эту силу к цели, повторить попытку против этой цели нельзя год и один день.</p>
<p>В любом случае Киасид может поднять Способность не выше уровня, который есть у цели, так что если у жертвы всего одна точка Права, а Киасид получил 2 успеха, он не может получить 2 точки Права. Ограничения Поколения действуют: например, у Киасида шестого Поколения может быть максимум семь точек в Способности. Все потери Способностей у жертвы постоянны, хотя их можно вернуть к прежнему уровню за опыт.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Effect'],
            ru: ['Успехи', 'Эффект']
          },
          rows: {
            en: [
              ['1 Success', 'Steal 1 dot'],
              ['2 Successes', 'Steal 2 dots in one Ability'],
              ['3 Successes', 'Steal 3 dots in up to two Abilities'],
              ['4 Successes', 'Steal 4 dots in up to three Abilities'],
              ['5 Successes', 'Steal 5 dots in up to four Abilities']
            ],
            ru: [
              ['1 успех', 'Похищение 1 точки'],
              ['2 успеха', 'Похищение 2 точек в одной Способности'],
              ['3 успеха', 'Похищение 3 точек не больше чем в двух Способностях'],
              ['4 успеха', 'Похищение 4 точек не больше чем в трёх Способностях'],
              ['5 успехов', 'Похищение 5 точек не больше чем в четырёх Способностях']
            ]
          }
        }
      ]
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'The Grandest Trick', ru: 'Величайший Обман' },
      description: {
        en: `<p>The Kiasyd can fool himself into believing that he is not, and has never been, a vampire. This trick lasts for a short time, during which the character gives up all blessings (but loses all drawbacks) of being Kindred. He retains all of his other knowledge, but the magic of the Grandest Trick deftly prevents him from figuring out the truth (notes that explain the truth vanish, knowledge of clues that would lead him to it don’t make sense, etc.). The Grandest Trick is useful for throwing vampire hunters off a character’s scent, but also for gathering information that can only be obtained during the day. Rumors among younger Kiasyd also persist that some elders of the bloodline use the Grandest Trick to meet during the day once every 50 years, exchanging documents and letters that, for that day, make no sense to any of them. It is only after the Trick wears off that they remember who they are and can read what their Clanmates wrote.</p>`,
        ru: `<p>Киасид может убедить себя, что он не вампир и никогда им не был. Этот обман длится недолго, и всё это время персонаж отказывается от всех даров (но и избавляется от всех недостатков) бытия Сородичем. Он сохраняет все прочие знания, но магия Величайшего Обмана ловко мешает ему понять правду (записки, объясняющие правду, исчезают, известные ему улики, которые привели бы к ней, теряют смысл и т. д.). Величайший Обман полезен, чтобы сбить охотников на вампиров со следа, а также чтобы добыть сведения, которые можно получить только днём. Среди молодых Киасидов ходят слухи, что некоторые старейшины линии раз в 50 лет с помощью Величайшего Обмана встречаются днём, обмениваясь документами и письмами, которые в тот день никому из них не понятны. Лишь когда Обман проходит, они вспоминают, кто они, и могут прочесть написанное собратьями.</p>`
      },
      system: {
        en: `<p>The player spends eight blood points and makes a Willpower roll (difficulty 9). If this roll is successful, the character becomes mortal at the next sunrise for a duration determined by the number of successes on the roll. The Kiasyd knows, however subliminally, the duration of the power, and he automatically attempts to return to safety, should daylight be a problem at the power’s end. After this power ends, the Kiasyd retains all memories of his brief return to the world of mortals. During his time as a mortal, the character’s Traits are limited to ratings of 5 (which return to their original levels when the character becomes a vampire again), and the character has no access to her Disciplines. Likewise, the character may not use blood points for any vampiric benefits while mortal.</p>`,
        ru: `<p>Игрок тратит восемь пунктов крови и совершает бросок Силы Воли (сложность 9). При успехе персонаж со следующим восходом становится смертным на время, определяемое числом успехов. Киасид, пусть и подсознательно, знает срок действия силы и автоматически стремится вернуться в безопасное место, если к концу действия силы дневной свет станет проблемой. Когда сила заканчивается, Киасид сохраняет все воспоминания о своём кратком возвращении в мир смертных. Пока персонаж смертен, его характеристики ограничены значением 5 (они возвращаются к прежним уровням, когда персонаж снова становится вампиром), и у него нет доступа к Дисциплинам. Точно так же, будучи смертным, персонаж не может тратить пункты крови на какие-либо вампирские преимущества.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration'],
            ru: ['Успехи', 'Продолжительность']
          },
          rows: {
            en: [
              ['1 success', '10 minutes'],
              ['2 successes', 'One hour'],
              ['3 successes', 'Four hours'],
              ['4 successes', '12 hours'],
              ['5 successes', '24 hours']
            ],
            ru: [
              ['1 успех', '10 минут'],
              ['2 успеха', 'Один час'],
              ['3 успеха', 'Четыре часа'],
              ['4 успеха', '12 часов'],
              ['5 успехов', '24 часа']
            ]
          }
        }
      ]
    }
  ]
});
