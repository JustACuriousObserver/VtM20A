// auspex: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('auspex', {
  name: { en: 'Auspex', ru: 'Прорицание' },
  clans: { en: 'Malkavian, Toreador, Tremere, Tzimisce', ru: 'Малкавианы, Тореадор, Тремер, Цимисхи' },
  bloodlines: { en: 'Assamite Viziers, Brahman, Cappadocians, Dominate Malkavians, Harbingers of Skulls, Kolduns, Malkavian Antitribu, Nagaraja, Noiad, Old Clan Tzimisce, Salubri, Salubri Antitribu, Telyavelic Tremere, Toreador Antitribu, Tremere Antitribu, Ventrue Antitribu, Wu Zao', ru: 'Ассамиты-визири, Брахманы, Вентру-антитрибу, Каппадокийцы, Колдуны, Малкавианы с Доминированием, Малкавианы-антитрибу, Нагараджа, Нойды, Предвестники Черепов, Салюбри, Салюбри-антитрибу, Тельявельские Тремеры, Тореадор-антитрибу, Тремер-антитрибу, У Цзао, Цимисхи Старого Клана' },
  description: {
    en: `<p>Auspex gives the vampire uncanny sensory abilities. She starts with the capacity to heighten her natural senses significantly, but as she grows in power, she can perceive psychic auras and read the thoughts of another being. Auspex can also pierce through mental illusions such as those created by Obfuscate.</p>
<p>However, a vampire with Auspex needs to be careful. Her increased sensory sensitivity can cause her to be drawn in by beautiful things or stunned by loud noises or pungent smells. Sudden or dynamic events can disorient an Auspex-using character unless her player makes a Willpower roll to block them out (difficulty of at least 4, although the more potent the source of distraction, the higher the difficulty). Failure overwhelms the character's senses, making her oblivious to her surroundings for a turn or two. While the Malkavians and Toreador are more prone to these kinds of distractions, the Tremere and Tzimisce aren't immune.</p>
<p>Dots in <strong>Perception</strong> are very useful for using Auspex powers, as more successes help the character gain more sensory information.</p>`,
    ru: `<p>Прорицание дарует вампиру невероятные способности восприятия. Прежде всего Прорицание значительно усиливает все чувства Сородича, но это всего лишь начало. Развив свои способности, вампир может видеть ауры и читать мысли других существ. Кроме того, Прорицание способно проникать сквозь маскировку, создаваемую ментальными иллюзиями, такими как Затемнение.</p>
<p>Однако вампиру следует быть осторожным, ведь эта обостренная чувствительность заставляет его отвлекаться на красивые предметы, вздрагивать от громких звуков или испытывать ошеломление от омерзительных запахов. Внезапные динамичные события могут дезориентировать персонажа, применяющего Прорицание, если только тот не сделает бросок Силы Воли (минимальная сложность 4, но чем мощнее источник раздражения, тем выше сложность), чтобы отгородиться от них. Неудача потрясает чувства вампира, и в результате он перестает воспринимать окружающее на один или два хода. Малкавианы и Тореадоры наиболее восприимчивы к подобным раздражителям. Сородичи из кланов Тремер и Цимисхи лучше управляют своим чувственным восприятием, но и они не ограждены от случайных отвлекающих событий.</p>
<p>Высокое значение <strong>Восприятия</strong> — отличное подспорье при использовании «Прорицания». Чем лучше бросок, тем больше сенсорной информации получит персонаж.</p>`
  },
  specialSection: {
    title: { en: 'Seeing the Unseen', ru: 'Узреть Незримое' },
    content: {
      en: `<p>Auspex enables Kindred to perceive many things beyond the limits of lesser senses. Among its many uses, Auspex can detect the presence of a supernatural being who is hidden from normal sight (a vampire using Obfuscate, for example, or a ghost) or pierce illusions created by the Discipline of Chimerstry. Note: "Normal sight" includes regular, non-Auspex use of the Awareness skill.</p>
<p><strong>Obfuscate:</strong> When a vampire tries to use her heightened perceptions to notice a Kindred hidden with Obfuscate, she detects the subject's presence if her Auspex rating is higher than his Obfuscate, and she succeeds at a <strong>Perception + Awareness</strong> roll (difficulty equals 7 minus the number of dots by which her Auspex exceeds his Obfuscate). Conversely, if the target's Obfuscate outranks her Auspex, he remains undiscovered. If the two ratings are equal, both characters make a resisted roll of <strong>Perception + Awareness</strong> (Auspex user) against <strong>Manipulation + Subterfuge</strong> (Obfuscate user). The difficulty for both rolls is 7, and the character with the most successes wins.</p>
<p><strong>Chimerstry:</strong> Likewise, vampires with Auspex may seek to penetrate illusions created with Chimerstry. The Auspex-wielder must actively seek to pierce the illusion (i.e., the player must tell the Storyteller that his character is trying to detect an illusion). The Auspex-user and Chimerstry-wielder then compare relative ratings, per Obfuscate, above. The process is otherwise identical to piercing Obfuscate.</p>
<p><strong>Other Powers:</strong> Since the powers of beings like magi and wraiths function differently from vampiric Disciplines, a simple comparison of relative ratings isn't applicable. To keep things simple, both characters make a resisted roll. The vampire rolls <strong>Perception + Awareness</strong>, while the subject rolls <strong>Manipulation + Subterfuge</strong>. Again, the difficulty is 7, and the character with the most successes wins.</p>`,
      ru: `<p>Прорицание позволяет Сородичу воспринимать множество вещей, недоступных смертным. Помимо иных способов применения, Прорицание способно обнаружить присутствие сверхъестественного существа, скрытого от обычного взора (вампира, использующего Затемнение, мага, скрывающегося под невидимостью, призрака) или проникнуть сквозь иллюзию, созданную Дисциплиной Химерия.</p>
<p><strong>Затемнение:</strong> Когда вампир пытается использовать свое обостренное восприятие, чтобы заметить Сородича, скрывающегося под Затемнением, он определяет присутствие индивидуума, если значение его Прорицания выше значения Затемнения прячущегося. И наоборот, если значение Затемнения цели превышает значение Прорицания, она остается незамеченной. Если оба значения равны, оба персонажа делают противопоставляемый бросок <strong>Восприятие + Хитрость</strong> (персонаж, использующий Прорицание) против <strong>Манипулирования + Хитрости</strong> (использующий Затемнение). Сложность обоих бросков 7, побеждает персонаж с наибольшим количеством успехов.</p>
<p><strong>Химерия:</strong> Схожим образом, вампиры, владеющие Прорицанием, могут пытаться проникнуть сквозь иллюзии, создаваемые Химерией. Владеющий Прорицанием должен активно пытаться проникнуть сквозь иллюзию (т.е., игрок должен сказать Рассказчику, что его персонаж пытается определить иллюзию). Владеющий Прорицанием и владеющий Химерией затем сравнивают значения дисциплин, как и в описанным выше случае с Затемнением. Во всех прочих отношениях процесс идентичен проникновению сквозь Затемнение.</p>
<p><strong>Другие Способности:</strong> Поскольку способности существ вроде магов и призраков работают иначе, чем вампирские Дисциплины, простое сравнение относительных значений не применимо. Чтобы упростить дело, оба персонажа делают противопоставляемый бросок. Вампир делает бросок <strong>Восприятие + Хитрость</strong>, а его противник — <strong>Манипулирование + Хитрость</strong>. Сложность опять-таки 7, и побеждает персонаж, набравший больше успехов.</p>`
    }
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Heightened Senses', ru: 'Обостренные Чувства' },
      description: {
        en: `<p>This power increases the acuity of all of the vampire's senses, effectively doubling the clarity and range of sight, hearing, and smell. While her senses of taste and touch extend no farther than normal, they likewise become far more distinct; the vampire could taste the hint of liquor in a victim's blood or feel the give of the board concealing a hollow space in the floor. The Kindred may magnify her senses at will, sustaining this heightened focus for as long as she desires. At the Storyteller's option, this may make hunting easier.</p>
<p>Occasionally, this talent provides extrasensory or even precognitive insights. These brief, unfocused glimpses may be odd premonitions, flashes of empathy, or eerie feelings of foreboding. The vampire has no control over these perceptions, but with practice can learn to interpret them with a fair degree of accuracy.</p>
<p>Expanded senses come at a price, however. Bright lights, loud noises and strong smells present a hazard while the vampire uses this power. In addition to the possibility for distraction, an especially sudden or potent stimulus (like the glare of a spotlight or a clap of thunder) can blind or deafen the Kindred for an hour or more.</p>`,
        ru: `<p>Эта способность обостряет все чувства вампира, эффективно удваивая четкость и поле зрения, пределы слышимости и обоняния. Хотя чувства осязания и вкуса не простираются дальше обычного, они также становятся куда более острыми; вампир способен ощутить слабый привкус спиртного в крови жертвы или почувствовать прогибание доски, скрывающей выемку под полом. Сородич может усиливать свои чувства просто по желанию, поддерживая обостренную чувствительность так долго, как пожелает. По усмотрению Рассказчика, это помогает облегчить охоту.</p>
<p>Иногда это умение дарует экстрасенсорные или даже провидческие прозрения. Эти короткие рассеянные вспышки могут быть странными предчувствиями, проблесками эмпатии или дурными предзнаменованиями. Вампир не может управлять этими ощущениями, но с практикой может научиться интерпретировать их с некоторой степенью точности.</p>
<p>Усиленные чувства, впрочем, имеют свою цену. Пока вампир использует эту способность, яркий свет, громкие звуки и сильные запахи представляют опасность. Вдобавок к упомянутой выше возможности потери концентрации, особенно внезапный раздражитель — вроде вспышки прожектора или удара грома — способен ослепить или оглушить Сородича на час или более.</p>`
      },
      system: {
        en: `<p>It takes a reflexive action to activate this ability, but no roll or other cost is required. In certain circumstances, dice rolls associated with using the character's senses (such as <strong>Perception + Alertness</strong>) decrease in difficulty by a number equal to the character's Auspex rating when the power is engaged.</p>
<p>The Storyteller may also use this power to see if the character perceives a threat. In this case, the Storyteller privately rolls the character's unmodified Auspex rating, applying whatever difficulty he feels best suits the circumstances. For example, sensing that a pistol is pointed at the back of the character's head may require a roll of difficulty 5, while the sudden realization that a rival for Primogen is planning her assassination may require a 9. Note that even this "precognition" comes only as a result of interpreting details the Kindred is able to notice. It's not an all-purpose insight or miraculous revelation.</p>
<p>At the character's discretion, she may selectively heighten one specific sense, rather than leaving them all on. In these cases, the difficulty to perceive stimuli using that sense drops by one, but the difficulty to avoid distraction or temporary bedazzlement increases by one.</p>
<p>This power does not let characters see in pitch darkness, as does Eyes of the Beast, but it does reduce difficulty penalties to act in such darkness from +2 to +1, and the character may make ranged attacks in pitch darkness if she can hear, smell, or otherwise detect her foe.</p>`,
        ru: `<p>Способность активируется рефлекторным действием, но не требует бросков или траты чего-либо. В определённых обстоятельствах, бросок использующий чувства персонажа (<strong>Восприятие + Внимание</strong>, к примеру) понижает сложность на количество точек Прорицания персонажа, если эта способность активна.</p>
<p>Рассказчик может использовать эту способность если персонаж чувствует опасность. В этом случае, рассказчик делает тайный бросок <strong>Прорицания</strong> персонажа без дополнительных модификаторов, с подходящей обстоятельствам сложностью. Например, сложность почувствовать пистолет, целящийся персонажу в затылок, будет равна 5; почувствовать момент, когда враждебный Примоген замышляет убийство персонажа будет иметь сложность 9. Однако, такое "Предвидение" всё ещё результат интерпретации деталей, которые персонаж способен заметить. Это не инструмент чудотворных откровений.</p>
<p>По желанию персонажа, он может усилить только одно конкретное чувство, а не все разом. В этом случае, сложность восприятия связанного с этим чувством <strong>понижается на единицу</strong>, но сложность сопротивления раздражителям <strong>повышается на единицу</strong>.</p>
<p>Эта способность не позволяет персонажу видеть в кромешной тьме, как «Глаза Зверя», но позволяет уменьшить штрафы на действия в кромешной темноте с +2 до +1, и персонаж может производить в кромешной тьме атаки дальнего боя, если он способен слышать, обонять или иным способом чувствовать противника.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Aura Perception', ru: 'Восприятие Ауры' },
      illustrationAlt: {
        en: 'A Toreador watches a woman at a bar as streaks of orange, red and blue flare around her.',
        ru: 'Тореадор различает оранжевые, алые и голубые всполохи ауры вокруг женщины у барной стойки.'
      },
      description: {
        en: `<p>Using this power, the vampire can perceive the psychic "auras" that radiate from mortals and supernatural beings alike. These halos comprise a shifting series of colors that take practice to discern with clarity. Even the simplest individual has many shifting hues within his aura; strong emotions predominate, while momentary impressions or deep secrets flash through in streaks and swirls.</p>
<p>The colors change in sympathy with the subject's emotional state, blending into new tones in a constantly dancing pattern. The stronger the emotions involved, the more intense the hues become. A skilled vampire can learn much from her subject by reading the nuances of color and brilliance in the aura's flow.</p>
<p>Aside from perceiving emotional states, vampires use Aura Perception to detect supernatural beings. The colors in Kindred auras, while intense, are quite pale; mage halos often flare and crackle with arcane power; the race of shapeshifters has strikingly bright, almost frantic, auras; ghosts have weak auras that flicker fitfully like a dying flame; and faerie creatures' radiance is shot through with capricious rainbow hues.</p>`,
        ru: `<p>Применяя эту способность вампир может видеть нематериальные «ауры», излучаемые как смертными, так и сверхъестественными существами. Эти ореолы состоят из серий меняющихся цветов, и требуется практика, чтобы четко их различать. Даже у самого простого индивидуума в ауре множество меняющихся оттенков; сильные эмоции превалируют, а мгновенные впечатления или глубокие тайны мелькают полосками и завихрениями.</p>
<p>Цвета меняются в соответствии с эмоциональным состоянием индивидуума, перетекая в новые оттенки непрестанно пляшущим узором. Чем сильнее указанные эмоции, тем более интенсивными становятся оттенки. Опытный вампир может многое узнать об индивидууме, читая нюансы цветов и яркость течения ауры.</p>
<p>Помимо восприятия эмоционального состояния, вампиры используют «Восприятие Ауры» для определения сверхъестественных существ. Цвета в аурах Сородичей, пусть и четкие, но довольно бледные; ауры магов часто вспыхивают и мерцают сдерживаемой силой; у оборотней поразительно яркие, почти яростные ореолы; у призраков слабые ауры, лихорадочно мерцающие, словно гаснущее пламя; а сияние фей пронизано радужными оттенками.</p>`
      },
      system: {
        en: `<p>After the character stares at the subject for at least a few seconds, the player rolls <strong>Perception</strong> + <strong>Empathy</strong> (difficulty 8); each success indicates how much of the subject's aura the character sees and understands (see the table below). A failure indicates that the play of colors and patterns yields no prevailing impression. A botch indicates a false or erroneous interpretation.</p>
<p>A character may choose to perform a very cursory aura scan of a large area like a nightclub's dance floor or the audience in a gallery. In this case, the player decides which characteristic of auras she's looking for, and that's the only information she's able to glean if the roll is successful.</p>
<p>The character may focus in on a particular subject's aura only once per scene with any degree of clarity. Any subsequent attempts that result in failure should be considered botches. After 24 hours, the character may try again at no penalty.</p>
<p>It is possible, though difficult, to sense the aura of a being who is otherwise invisible to normal sight.</p>`,
        ru: `<p>После того как персонаж всмотрится в существо по крайней мере несколько секунд, игрок делает бросок <strong>Восприятие</strong> + <strong>Эмпатия</strong> (сложность 8); каждый успех определяет, насколько хорошо персонаж видит и понимает ауру (см. таблицу ниже). Неудача означает что персонаж не смог истолковать увиденное. Провал означает неверное или ложное толкование.</p>
<p>Персонаж может решить устроить обширное чтение ауры (весь ночной клуб, или вся картинная галерея). В этом случае, он выбирает, ауры с какими характеристиками он ищет, и замечает только искомые ауры.</p>
<p>Персонаж может точно прочитать ауру одного конкретного существа только один раз за сцену. Каждая следущая неудачная попытка должна быть расценена как провал — персонаж легко может выдать желаемое за действительное — но успешные проверки всё ещё возможны. Через 24 часа, этот штраф снимается.</p>
<p>Можно, пусть это и сложно, почувствовать ауру существа, которое иначе невидимо для обычного зрения.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во успехов', 'Результат'] },
        rows: {
          en: [
            ['1 success', 'Can distinguish only the shade (pale or bright).'],
            ['2 successes', 'Can distinguish the main color.'],
            ['3 successes', 'Can recognize the color patterns.'],
            ['4 successes', 'Can detect subtle shifts.'],
            ['5 successes', 'Can identify mixtures of color and pattern.']
          ],
          ru: [
            ['1 успех', 'Можно разобрать лишь оттенок (бледная или яркая)'],
            ['2 успеха', 'Можно разобрать основной цвет'],
            ['3 успеха', 'Можно разобрать цвет узоров'],
            ['4 успеха', 'Можно разобрать мелкие изменения'],
            ['5 успехов', 'Можно идентифицировать смеси цветов и узора']
          ]
        }
      },
      extraTable: {
        title: { en: 'Aura Colors', ru: 'Цвета Ауры' },
        headers: { en: ['Condition', 'Aura Color'], ru: ['Состояние', 'Цвет ауры'] },
        rows: {
          en: [
            ['Afraid', '#ffa500', 'Orange'],
            ['Aggressive', '#660099', 'Purple'],
            ['Angry', '#ff0000', 'Red'],
            ['Bitter', '#964b00', 'Brown'],
            ['Calm', '#42aaff', 'Light Blue'],
            ['Compassionate', '#ffc0cb', 'Pink'],
            ['Conservative', '#e6e6fa', 'Lavender'],
            ['Depressed', '#808080', 'Gray'],
            ['Desirous or Lustful', '#960018', 'Deep Red'],
            ['Distrustful', '#90ee90', 'Light Green'],
            ['Envious', '#013220', 'Dark Green'],
            ['Excited', '#8b00ff', 'Violet'],
            ['Generous', '#fc0fc0', 'Rose'],
            ['Happy', '#e32636', 'Vermilion'],
            ['Hateful', '#000000', 'Black'],
            ['Idealistic', '#ffff00', 'Yellow'],
            ['Innocent', '#ffffff', 'White'],
            ['Lovestruck', '#0000ff', 'Blue'],
            ['Obsessed', '#00ff00', 'Green'],
            ['Sad', '#c0c0c0', 'Silver'],
            ['Spiritual', '#ffd700', 'Gold'],
            ['Suspicious', '#000080', 'Dark Blue'],
            ['Anxious', null, 'Scrambled like static'],
            ['Confused', null, 'Mottled, shifting colors'],
            ['Diablerist', null, 'Black veins in aura'],
            ['Daydreaming', null, 'Sharp flickering colors'],
            ['Frenzied', null, 'Rapidly rippling colors'],
            ['Psychotic', null, 'Hypnotic, swirling colors'],
            ['Vampire', null, 'Aura colors are pale'],
            ['Ghoul', null, 'Pale blotches in the aura'],
            ['Magic Use', null, 'Myriad sparkles in aura'],
            ['Werebeast', null, 'Bright, vibrant aura'],
            ['Ghost', null, 'Weak, intermittent aura'],
            ['Faerie', null, 'Rainbow highlights in aura']
          ],
          ru: [
            ['Страх', '#ffa500', 'Оранжевый'],
            ['Агрессивность', '#660099', 'Тёмно-пурпурный'],
            ['Гнев', '#ff0000', 'Красный'],
            ['Горечь', '#964b00', 'Коричневый'],
            ['Спокойствие', '#42aaff', 'Голубой'],
            ['Сострадание', '#ffc0cb', 'Розовый'],
            ['Консервативность', '#e6e6fa', 'Лавандовый'],
            ['Подавленность', '#808080', 'Серый'],
            ['Желание или похоть', '#960018', 'Темно-красный'],
            ['Недоверие', '#90ee90', 'Салатовый'],
            ['Зависть', '#013220', 'Темно-зеленый'],
            ['Волнение', '#8b00ff', 'Фиолетовый'],
            ['Великодушие', '#fc0fc0', 'Ярко-розовый'],
            ['Счастье', '#e32636', 'Ализариновый'],
            ['Ненависть', '#000000', 'Черный'],
            ['Идеализм', '#ffff00', 'Желтый'],
            ['Невинность', '#ffffff', 'Белый'],
            ['Влюбленность', '#0000ff', 'Синий'],
            ['Одержимость', '#00ff00', 'Зеленый'],
            ['Печаль', '#c0c0c0', 'Серебристый'],
            ['Одухотворенность', '#ffd700', 'Золотистый'],
            ['Подозрительность', '#000080', 'Темно-синий'],
            ['Смущение', null, 'Пятнистые, меняющиеся цвета'],
            ['Диаблерист', null, 'Черные прожилки в ауре'],
            ['Мечтательность', null, 'Резкие, трепещущие цвета'],
            ['Безумие', null, 'Быстро пульсирующие цвета'],
            ['Сумасшествие', null, 'Гипнотические, вихрящиеся цвета'],
            ['Вампир', null, 'Соответствующий цвет бледный'],
            ['Использующий магию', null, 'Бессчетные искры в ауре'],
            ['Оборотень', null, 'Яркая, трепещущая аура'],
            ['Призрак', null, 'Слабая, пульсирующая аура'],
            ['Фея', null, 'Радужные линии в ауре']
          ]
        }
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: "The Spirit's Touch", ru: 'Прикосновение Духа' },
      description: {
        en: `<p>When someone handles an object for any length of time, he leaves a psychic impression on the item. A vampire with this level of Auspex can "read" these sensations, learning who handled the object, when he last held it, and what was done with it recently. (For these purposes, a corpse counts as an "object" and can be read accordingly.) These visions are seldom clear and detailed, registering more like a kind of "psychic snapshot." Still, the Kindred can learn much even from such a glimpse. Although most visions concern the last person to handle the item, a long-time owner leaves a stronger impression than someone who held the object briefly.</p>
<p>Gleaning information from the spiritual residue requires the vampire to hold the object and enter a shallow trance. She is only marginally aware of her surroundings while using The Spirit's Touch, but a loud noise or jarring physical sensation breaks the trance instantly.</p>`,
        ru: `<p>Когда кто-нибудь держит предмет в течение некоторого времени, он оставляет на объекте душевный отпечаток. Вампир, владеющий данным уровнем «Прорицания» способен «считывать» эти ощущения, узнавая, кто держал предмет, когда его в последний раз держали, и что недавно делалось им. В этом смысле, труп будет считаться объектом и может быть "считан" схожим образом. Видения эти редко бывают четкими и детальными, и воспринимаются скорее как некие «моментальный снимок души». Однако Сородич может немало извлечь даже из подобного проблеска. Хотя большинство видений относятся к последнему индивидууму, державшему предмет, долговременные владельцы оставляют более сильный отпечаток, чем те, кто держали объект недолго.</p>
<p>Чтобы извлечь информацию из оставленного душой отпечатка, вампир должен взять предмет и погрузиться в неглубокий транс. Во время использования «Прикосновения Духа», он лишь отдаленно осознает происходящее вокруг себя, но громкий шум или резкое физическое воздействие немедленно прервут транс.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Perception</strong> + <strong>Empathy</strong>. The difficulty is determined by the age of the impressions and the mental and spiritual strength of the person or event that left them. Sensing information from a pistol used for a murder hours ago may require a 4, while learning who owned a bloodstained puppet fashioned a century ago might be a 9.</p>
<p>The greater the individual's emotional connection to the object, the stronger the impression he leaves on it — and the more information the Kindred can glean from it. Events involving strong emotions (a giftgiving, a torture, a long family history) likewise leave stronger impressions than short or casual contact do. Assume that each success offers one piece of information, as per the chart below.</p>
<p>At the Storyteller's discretion, some impressions on objects may be so strong — a knife plunged into Caesar's breast, the tip of the Spear of Destiny, a fang pulled from the maw of Dracula — that any use of this power may be deemed a success.</p>`,
        ru: `<p>Игрок делает бросок <strong>Восприятие</strong> + <strong>Эмпатия</strong>. Сложность определяется давностью отпечатков и ментальной и духовной силой личности или события, оставившего их. Восприятие сведений о пистолете, пару часов назад использованном в убийстве, может идти со сложностью 4, а для выяснении того, кто является хозяином найденного несколько дней назад комплекта ключей, сложность может быть 9.</p>
<p>Чем сильнее эмоциональная связь индивидуума с объектом, тем более сильный отпечаток он на нем оставляет — и тем больше сведений может извлечь оттуда Сородич. Кроме того, события, связанные с сильными переживаниями (дарение, пытки, долгая семейная история), также оставляют более сильные отпечатки, чем короткое и случайное соприкосновение. Считайте, что каждый успех обеспечивает одним элементом информации, согласно таблице ниже.</p>
<p>По усмотрению Рассказчика, некоторые отпечатки — кинжал, которым зарезали Цезаря; Копьё Лонгина; клык Дракулы — несут такой сильный отпечаток, что его невозможно не почувствовать.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Information'], ru: ['Кол-во Успехов', 'Информация'] },
        rows: {
          en: [
            ['Botch', 'The character is overwhelmed by psychic impressions for the next 30 minutes and unable to act.'],
            ['Failure', 'No information of value.'],
            ['1 success', 'Very basic information: the last owner\'s gender or hair color, for instance.'],
            ['2 successes', 'A second piece of basic information.'],
            ['3 successes', 'More useful information about the last owner, such as age and state of mind the last time he used the item.'],
            ['4 successes', 'The person\'s name.'],
            ['5+ successes', 'A wealth of information: nearly anything you want to know about the person\'s relationship with that object is available.']
          ],
          ru: [
            ['Провал', 'Персонаж ошарашен психическим воздействием и не способен предпринимать никаких действий следущие полчаса.'],
            ['Неудача', 'Никакой ценной информации.'],
            ['1 успех', 'Очень основная информция: пол человека оставившего отпечаток, цвет его волос, например.'],
            ['2 успеха', 'Второй отрывок основной информации.'],
            ['3 успеха', 'Более полезная информация, возраст или намерения человека оставившего отпечаток.'],
            ['4 успеха', 'Имя человека.'],
            ['5+ успехов', 'Полнота информации: практически всё что вы хотите знать о человеке оставшем отпечаток.']
          ]
        }
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Telepathy', ru: 'Телепатия' },
      description: {
        en: `<p>The vampire projects a portion of her consciousness into a nearby mortal's mind, creating a mental link through which she can communicate wordlessly or even read the target's deepest thoughts. The Kindred "hears" in her own mind the thoughts plucked from a subject as if they were spoken to her.</p>
<p>This is one of the most potent vampiric abilities, since, given time, a Kindred can learn virtually anything from a subject without him ever knowing. The Tremere and Tzimisce in particular find this power especially useful in gleaning secrets from others, or for directing their mortal followers with silent precision.</p>`,
        ru: `<p>Вампир проецирует часть своего сознания в разум находящегося поблизости смертного, создавая ментальную связь, через которую он может общаться без слов или даже читать самые сокровенные мысли цели. Сородич «слышит» в собственном сознании вытянутые из объекта мысли, так, словно они были сказаны ему вслух.</p>
<p>Эта одна из самых могущественных способностей вампира, поскольку при наличии времени, Сородич может узнать об индивидууме практически все, а тот даже и не заметит. Тремер и Цимисхи считают это умение особенно полезным для выведывания чужих тайн, или для направления своих смертных последователей с безмолвной точностью.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Intelligence</strong> + <strong>Subterfuge</strong> (difficulty of the subject's <strong>current Willpower points</strong>). Projecting thoughts into the target's mind requires one success. The subject recognizes that the thoughts come from somewhere other than his own consciousness, though he cannot discern their actual origin without a successful <strong>Perception + Awareness</strong> roll (difficulty equal to the vampire's <strong>Manipulation + Subterfuge</strong>).</p>
<p>To read minds, one success must be rolled for each item of information plucked or each layer of thought pierced. Deep secrets or buried memories are harder to obtain than surface emotions or unspoken comments, requiring five or more successes to access.</p>
<p>Reading thoughts with Telepathy does not commonly work upon the undead mind. A character may expend a Willpower point to make the effort, making the roll normally afterward. Likewise, it is equally difficult to read the thoughts of other supernatural creatures. However, the character may project her thoughts without expending a Willpower point. These thoughts, however, are still obviously intrusions into the target's mind, but the character may attempt to disguise her mental "voice" with a roll of <strong>Manipulation + Subterfuge</strong> (difficulty equals the target's <strong>Perception + Awareness</strong>) so the target doesn't recognize her as the "speaker."</p>
<p>Storytellers are encouraged to describe thoughts as flowing streams of impressions and images, rather than as a sequence of prose. Instead of making flat statements, describe fleeting visions: a couple kissing in a doorway, white-knuckled hands on a steering wheel, the roar of an engine — and above all, a blazing anger coupled with emotional agony. Such descriptions not only add to the story, but also force the player to interpret what her character gleans.</p>`,
        ru: `<p>Игрок делает бросок <strong>Интеллект</strong> + <strong>Хитрость</strong> (сложность равна <strong>текущему количеству пунктов Силы Воли</strong> объекта). Для проецирования мыслей в разум объекта требуется один успех. Объект осознает, что мысли исходят не из его собственного сознания, хотя и не способен установить их истинный источник без броска <strong>Восприятие</strong> + <strong>Восприимчивость</strong> (Сложность равна <strong>Манипулирование + Хитрость</strong> вампира).</p>
<p>Для чтения мыслей, требуется выбросить один успех на каждую полученную единицу информации или каждый уровень сознания, через который удается проникнуть. Глубокие тайны и похороненные воспоминания получить куда сложнее, чем поверхностные эмоции или неозвученные комментарии, и чтобы добраться до них, требуется пять или более успехов.</p>
<p>«Телепатия» как правило не срабатывает с разумом не-мертвых. Персонаж может потратить пункт Силы Воли, чтобы предпринять попытку, после чего делается обычный бросок. Точно так же сложно прочесть мысли сверхъестественных существ. Однако, персонаж может проецировать свои мысли без трат пунктов Силы Воли. Эти мысли всё еще очевидно чужеродны для цели, но персонаж применяющий телепатию, может попытаться сокрыть себя как их источник броском <strong>Манипулирование + Хитрость</strong> (сложность равна <strong>Восприятие + Восприимчивость</strong> цели).</p>
<p>Рассказчикам стоит описывать мысли как поток образов и впечатлений, а не как последовательные фразы. Вместо прямых заявлений, описывайте череду сменяющихся образов: парочка, страстно целующаяся в дверном проеме; побелевшие костяшки пальцев на руле; рёв мотора — и надо всем этим ослепительная ярость одновременно с эмоциональной болью. Подобное описание не только обогащает историю, но также вынуждает игрока самому решать, что же прочел его персонаж.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Psychic Projection', ru: 'Духовная Проекция' },
      description: {
        en: `<p>The Kindred with this awesome ability projects her senses out of her physical shell, stepping from her body as an entity of pure thought. The vampire's astral form is immune to physical damage or fatigue, and can "fly" with blinding speed anywhere across the earth — or even underground — so long as she remains below the moon's orbit.</p>
<p>The Kindred's material form lies in a torpid state while her astral self is active, and the vampire isn't aware of anything that befalls her body until she returns to it. An ephemeral silver cord connects the Kindred's psyche to her body. If this cord is severed, her consciousness becomes stranded in the astral plane (the realm of ghosts, spirits, and shades). Attempting to return to the vampire's physical shell is a long and terrifying ordeal, especially since there is no guarantee that she will accomplish the journey successfully. This significant danger keeps many Kindred from leaving their bodies for long, but those who dare can learn much.</p>`,
        ru: `<p>При помощи этого поразительного умения Сородич проецирует собственное восприятие за пределы своей физической оболочки, покидая тело в виде сущности, состоящей из чистой мысли. Астральная форма вампира неуязвима для физического урона или усталости, и способна «летать» с молниеносной скоростью где угодно на земле — или даже под землей — до тех пор, пока остается ниже лунной орбиты.</p>
<p>Пока его астральная половина активна, физическая форма Сородича лежит в торпороподобном состоянии, и вампир не осознает ничего, что происходит с его телом, до тех пор, пока не вернется к нему. Душа и тело Сородича соединяются эфемерным серебряным жгутом. Если этот жгут разорвать, сознание останется затерянным на астральном плане, в царстве призраков, духов и теней. Попытки вернуться к физической оболочке вампира — долгое и пугающее предприятие, особенно потому что не существует гарантии того, что путешествие окажется успешным. Эта серьезная опасность удерживает многих Сородичей от того, чтобы покидать свое тело надолго, но те, кто осмеливаются, могут многое узнать.</p>`
      },
      system: {
        en: `<p>Journeying in astral form requires the player to expend a <strong>point of Willpower</strong> and make a <strong>Perception + Awareness</strong> roll. Difficulty varies depending on the distance and complexity of the intended trip; 5 is within sight, 7 is nearby or to a familiar location, and 9 reflects a trip far from familiar territory. The greater the number of successes rolled, the more focused the character's astral presence is, and the easier it is for her to reach her desired destination.</p>
<p>Failure means the character is unable to separate her consciousness from her body, while a botch can have nasty consequences — flinging her astral form to a random destination on Earth or in the spirit realm, or hurtling toward the desired destination so forcefully that the silver cord snaps.</p>
<p>Each scene in Psychic Projection requires another point of Willpower and a new roll. Failure indicates that the vampire has lost her way and must retrace the path of her silver cord. A botch at this stage means the cord snaps, stranding the character's psychic form in the mysterious astral plane.</p>
<p>An astral form may travel at great speeds (roughly 1,500 kilometres per hour as a general guide) and carries no clothing or material objects of any kind. Interaction with the physical world is impossible while using Psychic Projection. At best, the character may <strong>spend a Willpower point</strong> to manifest as a ghostlike shape. This apparition lasts one turn before fading away; while she can't affect anything physically during this time, the character can speak.</p>
<p>Despite lacking physical substance, an astral character can use Auspex normally. At the Storyteller's discretion, such a character may employ some or all Animalism, Dementation, Dominate, Necromancy, Obtenebration, Presence, Thaumaturgy, and similar non-corporeal powers she has, though this typically requires a minimum of three successes on the initial Psychic Projection roll.</p>
<p>If two astral shapes encounter one another, they interact as if they were solid. They may talk, touch, and even fight as if both were in the material world. Since they have no physical bodies, astral characters seeking to interact "physically" substitute Mental and Social Traits for Physical ones (<strong>Wits</strong> replaces <strong>Dexterity</strong>, <strong>Manipulation</strong> supplants <strong>Strength</strong>, and <strong>Intelligence</strong> replaces <strong>Stamina</strong>). Due to the lack of a material form, the only real way to damage another psychic entity is to cut its silver cord. When fighting this way, consider Willpower points to be health levels; when a combatant loses all of her Willpower, the cord is severed.</p>`,
        ru: `<p>Чтобы путешествовать в астральной форме, игрок должен потратить <strong>пункт Силы Воли</strong> и сделать бросок <strong>Восприятие + Восприимчивость</strong>. Сложность зависит от расстояния и трудности желаемого странствия; 5 — покуда хватает взгляда, а 9 означает путешествие далеко от знакомой территории. Чем больше выброшено успехов, тем лучше сфокусировано астральное присутствие персонажа, и тем проще ему добраться до желаемого пункта назначения.</p>
<p>Неудача означает, что персонаж не смог отделить свое сознание от тела, а провал может вызвать пренеприятнейшие последствия — заброску астральной формы в случайную локацию на земле или в мире духов, или настолько стремительное продвижение к желаемому пункту назначения, что серебряный жгут обрывается.</p>
<p>Смена курса или продвижение к следующему пункту назначения требует еще одного <strong>пункта Силы Воли</strong> и нового броска. Неудача указывает, что вампир потерял дорогу и должен вернуться назад по своему серебряному жгуту. Провал на этой стадии означает, что жгут лопается, оставляя духовную форму персонажа на загадочном астральном плане.</p>
<p>Астральная форма может двигаться с огромной скоростью (примерно 1500 км/ч) и у нее с собой нет никакой одежды или каких-либо иных материальных объектов. Во время использования «Духовной Проекции» взаимодействие с материальным миром невозможно. В лучшем случае персонаж может потратить <strong>пункт Силы Воли</strong>, чтобы показаться в виде призрачной фигуры. Это видение существует один ход, прежде чем истаять; хотя персонаж в это время и не способен ни на что повлиять физически, он может говорить.</p>
<p>Несмотря на отсутствие материальной сущности, персонаж в астральной форме может пользоваться «Прорицанием» как обычно. По усмотрению Рассказчика, он может применять любые имеющиеся у него способности Анимализма, Помешательства, Доминирования, Некромантии, Власти над Тенью, Присутствия и/или Тауматургии, но для этого обычно требуется хотя бы три успеха в изначальном броске «Духовной Проекции».</p>
<p>Если две астральных формы встречаются, они могут взаимодействовать так, словно они материальны. Они могут разговаривать, соприкасаться и даже сражаться друг с другом, как если бы находились в материальном мире. Поскольку у них нет физических тел, астральные персонажи, желающие взаимодействовать «физически», заменяют Ментальными и Социальными характеристиками Физические (<strong>Сообразительность</strong> заменяет <strong>Ловкость</strong>, <strong>Манипулирование</strong> становится <strong>Силой</strong>, и <strong>Интеллект</strong> заменяет <strong>Выносливость</strong>). Из-за отсутствия материальной формы, единственный реальный способ повредить другой духовной сущности — оборвать ее серебряный жгут. При подобной схватке пункты Силы Воли считаются уровнями здоровья; когда сражающийся теряет всю свою Силу Воли, жгут обрывается.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Clairvoyance', ru: 'Ясновидение' },
      description: {
        en: `<p>By using Clairvoyance, a vampire can perceive distant events without using Psychic Projection. By concentrating on a familiar person, place, or object, a character can observe the subject's immediate vicinity while staying aware of her own surroundings.</p>`,
        ru: `<p>При помощи «Ясновиденья» вампир может наблюдать за происходящими далеко событиями, не пользуясь «Духовной Проекцией». Сосредоточившись на знакомом индивидууме, месте или предмете, персонаж может осмотреть область, где находится этот объект, продолжая осозновать и собственное окружение.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Perception</strong> + <strong>Empathy</strong> (difficulty 6) and describes the target she's trying to look in on. If the roll is successful, the character can then perceive the events and environment surrounding the desired target for one turn per success. Other Auspex powers may be used on the scene being viewed; these are rolled normally. Clairvoyance does split the vampire's perceptions between what she is viewing at a distance and what is taking place around her. As a result, while using this power, a character is at +3 difficulty on all rolls relating to actions that affect her physical surroundings.</p>`,
        ru: `<p>Игрок делает бросок <strong>Восприятие</strong> + <strong>Эмпатия</strong> (сложность 6) и описывает цель, на которую хочет взглянуть. Если бросок успешен, персонаж может затем наблюдать за событиями и местностью вокруг желаемой цели на один ход за каждый успех. В обозреваемом месте можно использовать и другие способности «Прорицания»; для этого делаются стандартные броски. «Ясновиденье» разделяет восприятие вампира между тем, что он наблюдает на расстоянии и тем, что творится рядом с ним. Поэтому во время использования этой способности персонаж получает +3 к сложности всех бросков, воздействующих на то, что окружает его физически.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Prediction', ru: 'Предсказание' },
      description: {
        en: `<p>Some people are capable of finishing their friends' sentences. Elder vampires with Prediction sometimes begin their friends' sentences. Prediction is a constant low-level telepathic scan of the minds of everyone the character is in proximity to. While this power does not give the vampire the details of his neighbors' conscious thoughts, it does provide a wealth of cues as to the subjects' moods, suppressed reflexes, and attitudes toward the topic of conversation.</p>`,
        ru: `<p>Некоторые умеют заканчивать предложения, начатые их друзьями. Старые вампиры владеющие «Предсказанием» иногда начинают предложения своих друзей. «Предсказание» это постоянное низкоуровневое телепатическое сканирование мыслей всех, находящихся поблизости с персонажем. Пусть эта способность и не открывает вампиру подробностей сознательных мыслей тех, кто находится рядом, она обеспечивает огромным количеством намеков на их настроения, подавленные реакции и отношение к предмету разговора.</p>`
      },
      system: {
        en: `<p>Whenever the character is in conversation and either participant in the discussion makes a Social roll, the player may pre-empt the roll to spend a blood point and make a <strong>Perception</strong> + <strong>Empathy</strong> roll (difficulty of the target's <strong>Manipulation + Subterfuge</strong>). Each success is an additional die that can be applied to the player's Social roll or subtracted from the dice pool of the Social roll being made against the character.</p>`,
        ru: `<p>Когда персонаж беседует и любой из участников разговора делает Социальный бросок, игрок может перехватить бросок, потратить пункт крови и сделать бросок <strong>Восприятие</strong> + <strong>Эмпатия</strong> (сложность равна <strong>Манипулированию + Хитрости</strong> цели). Каждый успех станет дополнительным кубиком, который можно добавить к Социальному броску игрока или отнять от запаса кубиков Социального броска, который производится против персонажа.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Telepathic Communication', ru: 'Телепатическая Связь' },
      description: {
        en: `<p>Telepathy allows a character to pick up only the surface thoughts of other individuals, and to speak to one at a time. With Telepathic Communication, a character can form a more powerful link between his mind and that of other subjects, allowing them to converse in words, concepts, and sensory images at the speed of thought (and without the need for Willpower expenditure, unlike with Telepathy). Vampires with this level of Auspex can act as "switchboard operators," creating a telepathic web that allows all participants to share thoughts with some or all other members of the network as they choose.</p>`,
        ru: `<p>«Телепатия» позволяет персонажу воспринимать только поверхностные мысли других индивидуумов и общаться с одним единовременно. При помощи «Телепатической Связи» персонаж может создать связь между собственным разумом и разумами других индивидуумов, позволяя им со скоростью мысли общаться посредством слов, идей и ощущений. Вампиры, обладающие этим уровнем «Прорицания», могут выступать в качестве «операторов коммутатора», создавая телепатическую сеть, которая позволяет всем участникам делиться мыслями с другим или со всеми сразу участниками сети.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Charisma</strong> + <strong>Empathy</strong> (difficulty equals the target's <strong>current Willpower points</strong>) to establish contact, although a willing subject may allow the vampire access and thus obviate the need for a roll. The maximum range at which a subject may be contacted and the maximum number of individuals who may be linked simultaneously with this power depends on the Auspex rating of the vampire who initiates contact (see the table below).</p>`,
        ru: `<p>Игрок делает бросок <strong>Харизма</strong> + <strong>Эмпатия</strong> (сложность равна <strong>текущему запасу пунктов Силы Воли</strong> цели), чтобы установить контакт, хотя добровольный участник может открыть вампиру доступ и таким образом устранить необходимость в броске. Максимальное расстояние, на котором можно связаться с объектом, и максимальное количество индивидуумов, которых можно одновременно связать, зависит от значения «Прорицания» вампира, инициирующего контакт (смотри таблицу ниже).</p>`
      },
      table: {
        headers: { en: ['Auspex Rating', 'No. of Targets', 'Approx. Range'], ru: ['Рейтинг Прорицания', 'Кол-во целей', 'Примерное расстояние'] },
        rows: {
          en: [
            ['Auspex 6', '3 subjects', '800 km'],
            ['Auspex 7', 'Perception rating', '1,500 km'],
            ['Auspex 8', 'Perception + Empathy', '800 km per point of Intelligence'],
            ['Auspex 9', '2× (Perception + Empathy)', '1,500 km per point of Intelligence']
          ],
          ru: [
            ['Прорицание 6', '3 цели', '800 километров'],
            ['Прорицание 7', 'Рейтинг Восприятия', '1500 километров'],
            ['Прорицание 8', 'Восприятие + Эмпатия', '800 км за рейтинг Интеллекта'],
            ['Прорицание 9', '2× (Восприятие + Эмпатия)', '1500 км за рейтинг Интеллекта']
          ]
        }
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Karmic Sight', ru: 'Кармическое Зрение' },
      description: {
        en: `<p>The power of Aura Perception allows a vampire to take a brief glimpse at the soul of a subject. This power takes Aura Perception several steps forward, allowing a vampire who has mastered Auspex to probe the inner workings of a subject's mind and soul.</p>`,
        ru: `<p>Способность «Восприятия Ауры» позволяет вампиру ненадолго взглянуть на душу субъекта. Эта способность продвигает «Восприятие Ауры» значительно вперёд, позволяя вампиру, освоившему Прорицание, исследовать глубинные движения разума и души субъекта.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Perception</strong> + <strong>Empathy</strong> (difficulty equals the subject's <strong>current Willpower</strong>). The degree of success determines the information gained.</p>`,
        ru: `<p>Игрок делает бросок <strong>Восприятие</strong> + <strong>Эмпатия</strong> (сложность равна значению <strong>постоянной Силы Воли</strong> цели). То, какая информация получена, определяется степенью успешности броска.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во успехов', 'Эффект'] },
        rows: {
          en: [
            ['Botch', "The character gains a Derangement or Flaw similar to one of the target's for one night, at Storyteller discretion."],
            ['1 success', 'As per five successes on an Aura Perception roll.'],
            ['2 successes', "Subject's Nature, Demeanor, and Humanity or Path can be determined."],
            ['3 successes', "Any outside influences on the subject's mind or soul, such as Dominate or a demonic pact, can be detected."],
            ['4 successes', "Subject's Willpower, Humanity or Path, and Virtue ratings can be determined."],
            ['5+ successes', 'The state of the subject\'s karma may be determined. This reveals the general balance between "good" and "bad" actions the subject has performed. If the plot merits it, the character may receive visions of incidents in the subject\'s past that radically altered his destiny. Some fate-related Merits and Flaws (e.g. Dark Fate) can be identified as well.']
          ],
          ru: [
            ['Провал', 'Персонаж на одну ночь получает психоз или Психологический/Ментальный/Сверхъестественный Недостаток цели, по выбору Рассказчика.'],
            ['1 успех', 'Как при пяти успехах в броске «Восприятия Ауры».'],
            ['2 успеха', 'Можно определить Натуру, Маску и Человечность/Путь субъекта.'],
            ['3 успеха', 'Можно выявить любые внешние воздействия на разум или душу субъекта, вроде Доминирования или сделки с демоном.'],
            ['4 успеха', 'Можно узнать значения Силы Воли, Человечности/Пути и Добродетелей субъекта.'],
            ['5+ успехов', 'Можно выяснить состояние кармы субъекта. Это открывает общее соотношение «хороших» и «плохих» поступков, совершённых субъектом. Если сюжет этому способствует, персонаж может получить видения событий из прошлого субъекта, которые радикально изменили его судьбу. При такой степени успешности можно выявить некоторые Достоинства и Недостатки, связанные с судьбой.']
          ]
        }
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Mirror Reflex', ru: 'Зеркало Действий' },
      description: {
        en: `<p>This power was developed by a Toreador elder who made a fearsome reputation through her fencing prowess, acting as a hired champion in dozens of Ventrue duels. Mirror Reflex is similar to Prediction in that it is in essence a low-level telepathic scan of an opponent, but this power taps into physical (rather than social) reflexes, allowing the character to anticipate an enemy's moves in personal combat.</p>`,
        ru: `<p>Эта способность была разработана старейшиной-Тореадором, прославившемся своими навыками фехтовальщика и выступавшим в качестве наёмного бойца во множестве поединков Вентру. «Зеркало Действий» похоже на «Предсказание» в том плане, что по сути является низкоуровневым телепатическим сканированием противника, но эта способность исследует физические (а не социальные) рефлексы, позволяя персонажу предугадывать любые действия противника в ближнем бою.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Perception</strong> + the <strong>combat skill the opponent is using</strong> (difficulty of the subject's <strong>Manipulation + combat skill in use</strong>). Each success is an additional die that can be applied to the character's dice pools during the next turn of combat for any actions taken against the scanned opponent. The use of Mirror Reflex does take one combat action, and the power has a maximum range in metres equal to the character's Willpower rating.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Восприятие</strong> + <strong>боевой навык, используемый противником</strong> (сложность равна <strong>Манипулированию + используемому боевому навыку</strong>). Каждый успех — это дополнительный кубик, добавляемый к запасу кубиков на следующий ход на любое действие, предпринимаемое против просканированного противника. Для применения «Зеркала Действий» требуется одно действие в бою, а дальность работы способности равна значению Силы Воли персонажа в метрах.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Psychic Assault', ru: 'Психическая Атака' },
      description: {
        en: `<p>Psychic Assault is nothing less than a direct mind-to-mind attack which uses the sheer force of an elder's will to overpower his target. Victims of Psychic Assault show little outward sign of the attack, save for nosebleeds and expressions of intense agony; all injuries inflicted by means of this psychic pressure are internal. A medical examination of a mortal victim of a Psychic Assault invariably shows the cause of death to be a heart attack or aneurysm, while vampires killed with this power decay to dust instantly, regardless of age.</p>`,
        ru: `<p>Психическое нападение — это не что иное, как прямая ментальная атака, которая бьёт по цели чистой силой воли. Жертвы психического нападения проявляют незначительные внешние признаки нападения, за исключением кровотечения из носа и выражений сильной агонии; все травмы, полученные в результате этого психического давления, являются внутренними. Медицинское обследование смертной жертвы психического нападения неизменно показывает, что причиной смерти является сердечный приступ или аневризм, в то время как вампиры, убитые этой силой, мгновенно превращаются в пыль, независимо от возраста.</p>`
      },
      system: {
        en: `<p>The character must touch or make eye contact with his target. The player spends <strong>three blood points</strong> (and a <strong>Willpower point</strong>, if assaulting a vampire or other supernatural being) and rolls <strong>Manipulation</strong> + <strong>Intimidation</strong> in a contested roll against the victim's Willpower. The result depends on the number of net successes the attacker rolls.</p>`,
        ru: `<p>Персонаж должен прикоснуться или установить зрительный контакт со своей целью. Игрок тратит <strong>три пункта крови</strong> (и <strong>один пункт силы воли</strong>, если он нападает на вампира или другое сверхъестественное существо) и бросает <strong>Манипуляцию + Запугивание</strong> со сложностью равной <strong>Силы Воли</strong> жертвы. Результат зависит от количества успехов, которые получит атакующий.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во успехов', 'Эффект'] },
        rows: {
          en: [
            ['Botch', 'The target becomes immune to the attacker\'s Psychic Assault for one night per each "1" rolled.'],
            ['Failure', 'The target is unharmed and may determine that a psychic assault is taking place by succeeding on a Perception + Awareness roll (difficulty 6).'],
            ['1 success', 'The target is shaken but unharmed. He loses a temporary Willpower point.'],
            ['2 successes', 'The target is badly frightened. He loses three temporary Willpower points and, if a vampire, must roll Courage (difficulty of the attacker\'s Auspex rating) to avoid Rötschreck.'],
            ['3 successes', 'The target loses six temporary Willpower points and, if a vampire, must roll Courage as above. If this causes him to lose his last temporary Willpower point, he loses a permanent Willpower point and receives three health levels of bashing damage (soaked normally).'],
            ['4 successes', 'The target loses all temporary Willpower points and half of his permanent Willpower points (round down) and suffers three health levels of lethal damage (soaked normally).'],
            ['5+ successes', 'The target must roll his permanent Willpower (difficulty 7). If he succeeds, apply the effect of four successes, and is also rendered unconscious for the rest of the night. If he fails, the Psychic Assault kills him instantly.']
          ],
          ru: [
            ['Провал', 'Цель становится невосприимчива к Психической Атаке, на одну ночь за каждую единицу в броске.'],
            ['Неудача', 'Цель остаётся невредима после психической атаки и может бросить Восприятие + Восприимчивость (Сложность 6) чтобы понять, что Психическая Атака имела место.'],
            ['1 успех', 'Цель напугана, но невредима. Она теряет один пункт временной Силы Воли.'],
            ['2 успеха', 'Цель сильно напугана. Она теряет три пунтка временной Силы Воли. Если цель — вампир, она должна сделать бросок Смелость (Сложность равна рейтингу Прорицания персонажа) чтобы избежать Ротшрека.'],
            ['3 успеха', 'Цель теряет шесть временных пунктов Силы Воли. Если цель — вампир, она должна сделать бросок Смелость как описано выше. Если таким образом цель теряет все временные пункты Силы Воли, цель теряет постоянный пункт Силы Воли и получает три уровня ударных повреждений (которые может поглощать).'],
            ['4 успеха', 'Цель теряет все временные пункты Силы Воли и половину своих постоянных пунктов Силы Воли, а также получает три уровня летальных повреждений.'],
            ['5+ успехов', 'Цель должна совершить бросок постоянной Силы Воли (Сложность 7). При успехе, к цели применяется эффект четырёх успехов и она теряет сознание до конца ночи. При неудаче, цель моментально погибает.']
          ]
        }
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'False Slumber', ru: 'Притворный Сон' },
      description: {
        en: `<p>Possibly the source of many Malkavians' conviction that their sire is alive and well on the astral plane, this power allows a Methuselah's spirit to leave his body while in torpor. While seemingly asleep, the vampire is able to project astrally, think, and perceive events normally.</p>`,
        ru: `<p>Возможно, эта сила — источник убеждения многих Малкавиан в том, что их отец жив и здоров на астральном плане. Эта сила позволяет духу старейшины покидать своё тело во время торпора. Пока вампир, по-видимому, спит, он способен астрально проецировать, мыслить и воспринимать события нормально.</p>`
      },
      system: {
        en: `<p>No roll is needed. This power is considered to be active whenever the vampire's body is in torpor, and astral travels are handled as per the rules for Psychic Projection. The vampire is not able to awaken physically at will, however — waking from torpor is handled per the normal rules for such an action.</p>
<p>A vampire with this power whose silver cord is severed in astral combat loses all Willpower points, as per the rules for astral combat under Psychic Projection, but is not killed. Instead, he loses the use of this Auspex power and half of his permanent Willpower points. Both the Auspex 9 power and the Willpower must be bought back with experience points. The vampire's soul slowly returns to his body over the course of a year and a day, during which time he may not be awakened from torpor by any means.</p>`,
        ru: `<p>Бросков не требуется. Эта способность считается активной всё время пребывания вампира в торпоре, и Духовная Проекция проводится по обычным правилам. Вампир не способен пробудиться по желанию, но пробуждение от торпора отыгрывается в обычной манере.</p>
<p>Вампиры обладающие этой способностью и утратившие серебряный жгут во время астрального боя не умрут. Вместо этого, он теряет способность использовать эту силу Прорицания и половину своего запаса постоянной Силы Воли. И Прорицание 9 и пункты постоянной силы воли придётся покупать заново, за опыт. Душа вампира медленно возвращается в тело в течении года и одного дня. В это время, вампира нельзя разбудить от торпора ни одним способом.</p>`
      }
    }
  ]
});
