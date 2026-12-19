// dementation: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('dementation', {
  name: { en: 'Dementation', ru: 'Помешательство' },
  clans: { en: 'Malkavian', ru: 'Малкавиан' },
  bloodlines: { en: 'Malkavian Antitribu', ru: 'Малкавианы-антитрибу' },
  description: {
    en: `<p>Dementation is the Discipline that allows a vampire to focus and channel madness into the minds of those around him. Though it's the natural legacy of the Malkavians, practitioners of Dementation need not actually be mad to use the Discipline… but it helps.</p>
<p>Disturbingly, Dementation doesn't actually make their victims mad, but rather it seems to break down the doors to the hidden darkness of the target's mind, releasing into the open whatever is found there. The Malkavians claim that this is because insanity is the next logical step in mental evolution, a transhumanist advancement of what modern people consider consciousness. Other Kindred scoff that this reasoning is an outright justification for the chaos that Dementation brings. They don't scoff too loudly, however, lest the Malkavian advance their consciousness next.</p>`,
    ru: `<p>Помешательство — это Дисциплина, позволяющая вампиру фокусировать и направлять безумие в разумы окружающих. Хотя это природное наследие Малкавиан, практикующему Помешательство не обязательно быть безумным, чтобы использовать эту Дисциплину… но это помогает.</p>
<p>Пугает то, что Помешательство не делает жертв безумными само по себе, а скорее взламывает двери к скрытой тьме в разуме жертвы, выпуская наружу всё, что там обнаруживается. Малкавиан утверждают, что так происходит потому, что безумие — это следующий логический шаг ментальной эволюции, трансгуманистическое продвижение того, что современные люди считают сознанием. Другие Сородичи насмехаются над подобными рассуждениями, называя их откровенным оправданием хаоса, который несёт Помешательство. Впрочем, насмехаются они не слишком громко — как бы Малкавиан не продвинул их сознание следующим.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Passion', ru: 'Страсть' },
      description: {
        en: `<p>The vampire stirs his victim's emotions, either heightening them to a fevered pitch or blunting them until the target is completely desensitized. The Cainite may not choose which emotion is affected; she may only amplify or dull emotions already present in the target. In this way, a vampire can inflame mild irritation into quivering rage or atrophy true love into casual interest.</p>`,
        ru: `<p>Вампир будоражит эмоции жертвы, либо разжигая их до лихорадочного накала, либо притупляя настолько, что жертва полностью утрачивает чувствительность. Каинит не может выбирать, какая именно эмоция будет затронута; он может лишь усиливать или приглушать эмоции, уже присутствующие в жертве. Таким образом, вампир может раздуть лёгкое раздражение до неудержимой ярости или превратить истинную любовь в поверхностный интерес.</p>`
      },
      system: {
        en: `<p>The character talks to her victim, and the vampire's player rolls <strong>Charisma + Empathy</strong> (difficulty equals the victim's Humanity or Path rating). The number of successes determines the duration of the altered state of feeling. Effects of this power might include one- or two-point additions or subtractions to difficulties of frenzy rolls, Virtue rolls, rolls to resist Presence powers, etc.</p>`,
        ru: `<p>Персонаж разговаривает со своей жертвой, и игрок вампира делает бросок <strong>Харизма + Эмпатия</strong> (сложность равна значению Человечности или Пути жертвы). Количество успехов определяет продолжительность изменённого эмоционального состояния. Эффекты этой способности могут включать увеличение или уменьшение сложности на одну-две единицы для бросков на безумие, бросков Добродетелей, бросков на сопротивление способностям Присутствия и т. д.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One turn'],
            ['2 successes', 'One hour'],
            ['3 successes', 'One night'],
            ['4 successes', 'One week'],
            ['5 successes', 'One month'],
            ['6+ successes', 'Three months']
          ],
          ru: [
            ['1 успех', 'Один ход'],
            ['2 успеха', 'Один час'],
            ['3 успеха', 'Одна ночь'],
            ['4 успеха', 'Одна неделя'],
            ['5 успехов', 'Один месяц'],
            ['6+ успехов', 'Три месяца']
          ]
        }
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'The Haunting', ru: 'Наваждение' },
      illustrationAlt: {
        en: 'A Malkavian whispers to a diner who recoils as pale faces emerge in the rain on the window.',
        ru: 'Малкавиан шепчет что-то посетителю закусочной. Он в ужасе отшатывается от бледных лиц, проступающих на мокром стекле.'
      },
      description: {
        en: `<p>The vampire manipulates the sensory centers of his victim's brain, flooding the victim's senses with visions, sounds, scents, or feelings that aren't really there. The images, regardless of the sense to which they appeal, are only fleeting "glimpses," barely perceptible to the victim. The vampire using Dementation cannot control what the victim perceives, but may choose which sense is affected.</p>
<p>The "haunting" effects occur mainly when the victim is alone, and mostly at night. They may take the form of the subject's repressed fears, guilty memories, or anything else that the Storyteller finds dramatically appropriate. The effects are never pleasant or unobtrusive, however. The Storyteller should let her imagination run wild when describing these sensory impressions; the victim may well feel as if she is going mad, or as if the world is.</p>`,
        ru: `<p>Вампир манипулирует сенсорными центрами мозга жертвы, затопляя её чувства видениями, звуками, запахами или ощущениями, которых на самом деле нет. Образы, независимо от того, к какому чувству они взывают, представляют собой лишь мимолётные «проблески», едва уловимые для жертвы. Вампир, использующий Помешательство, не может контролировать, что именно воспринимает жертва, но может выбрать, какое чувство будет затронуто.</p>
<p>Эффекты «наваждения» проявляются главным образом когда жертва одна, и преимущественно по ночам. Они могут принимать форму подавленных страхов индивидуума, мучительных воспоминаний или чего угодно другого, что Рассказчик сочтёт драматически уместным. Однако эффекты никогда не бывают приятными или ненавязчивыми. Рассказчику следует дать волю воображению при описании этих сенсорных впечатлений; жертва вполне может ощущать, что сходит с ума — или что с ума сходит весь мир.</p>`
      },
      system: {
        en: `<p>After the vampire speaks to the victim, the player spends a blood point and rolls <strong>Manipulation + Subterfuge</strong> (difficulty of his victim's <strong>Perception + Self-Control/Instinct</strong>). The number of successes determines the length of the sensory "visitations." The precise effects are up to the Storyteller, though particularly eerie or harrowing apparitions can certainly reduce dice pools for a turn or two after the manifestation.</p>`,
        ru: `<p>После того как вампир заговорит с жертвой, игрок тратит пункт крови и делает бросок <strong>Манипулирование + Хитрость</strong> (сложность равна <strong>Восприятию + Самоконтролю/Инстинкту</strong> жертвы). Количество успехов определяет длительность сенсорных «наваждений». Точные эффекты определяются Рассказчиком, хотя особенно жуткие или ужасающие явления могут уменьшить запас кубиков на ход или два после проявления.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One night'],
            ['2 successes', 'Two nights'],
            ['3 successes', 'One week'],
            ['4 successes', 'One month'],
            ['5 successes', 'Three months'],
            ['6+ successes', 'One year']
          ],
          ru: [
            ['1 успех', 'Одна ночь'],
            ['2 успеха', 'Две ночи'],
            ['3 успеха', 'Одна неделя'],
            ['4 успеха', 'Один месяц'],
            ['5 успехов', 'Три месяца'],
            ['6+ успехов', 'Один год']
          ]
        }
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Eyes of Chaos', ru: 'Глаза Хаоса' },
      description: {
        en: `<p>This peculiar power allows the vampire to take advantage of the fleeting clarity hidden in insanity. She may scrutinize the "patterns" of a person's soul, the convolutions of a vampire's inner nature, or even random events in nature itself. The Kindred with this power can discern the most well-hidden psychoses, or gain insight into a person's true self. Malkavians with this power often have (or claim to have) knowledge of the moves and countermoves of the great Jyhad, or the patterns of fate.</p>`,
        ru: `<p>Эта необычная способность позволяет вампиру воспользоваться мимолётной ясностью, сокрытой в безумии. Он может изучать «узоры» человеческой души, извивы внутренней природы вампира или даже случайные события в самой природе. Сородич, владеющий этой способностью, может различить самые тщательно скрытые психозы или обрести понимание истинной сущности человека. Малкавиан, обладающие этой способностью, нередко владеют (или утверждают, что владеют) знанием ходов и контрходов великого Джихада, или узоров самой судьбы.</p>`
      },
      system: {
        en: `<p>This power allows a vampire to determine a person's true Nature, among other things. The vampire concentrates for a turn, then her player rolls <strong>Perception + Occult</strong>. The difficulty depends on the intricacy of the pattern. Discerning the Nature of a stranger would be difficulty 9, a casual acquaintance would be an 8, and an established ally a 6. The vampire could also read the message locked in a coded missive (difficulty 7), or even see the doings of an invisible hand in such events as the pattern of falling leaves (difficulty 6). Almost anything might contain some hidden insight, no matter how trivial or meaningless. The patterns are present in most things, but are often so intricate they can keep a vampire spellbound for hours while she tries to understand their message.</p>
<p>This is a potent power, subject to adjudication. Storytellers, this power is an effective way to introduce plot threads for a chronicle, reveal an overlooked clue, foreshadow important events, or communicate critical information a player seeks. Important to its use, though, is delivering the information properly. Secrets revealed via Eyes of Chaos are never simple facts; they're tantalizing symbols adrift in a sea of madness. Describe the results of this power in terms of allegory: "The man before you appears as a crude marionette, with garish features painted in bright stage makeup, and strings vanishing up into the night sky." Avoid stating plainly, "You learn that this ghoul is the minion of a powerful Methuselah."</p>`,
        ru: `<p>Эта способность позволяет вампиру определить, среди прочего, истинную Натуру человека. Вампир концентрируется в течение одного хода, после чего его игрок делает бросок <strong>Восприятие + Оккультные Знания</strong>. Сложность зависит от замысловатости узора. Распознать Натуру незнакомца — сложность 9, случайного знакомого — 8, устоявшегося союзника — 6. Вампир также может прочесть послание, скрытое в зашифрованном письме (сложность 7), или даже увидеть действия невидимой руки в таких событиях, как рисунок падающих листьев (сложность 6). Почти всё может содержать скрытое откровение, каким бы незначительным или бессмысленным оно ни казалось. Узоры присутствуют в большинстве вещей, но часто столь замысловаты, что могут держать вампира зачарованным часами, пока тот пытается постичь их послание.</p>
<p>Это мощная способность, применение которой требует рассудительности. Рассказчики, эта способность — эффективный способ ввести сюжетные нити хроники, раскрыть упущенную улику, предвосхитить важные события или передать ключевую информацию, которую ищет игрок. Однако важно правильно подавать информацию. Тайны, раскрытые через Глаза Хаоса, никогда не являются простыми фактами; это манящие символы, плывущие в море безумия. Описывайте результаты этой способности в аллегориях: «Человек перед тобой выглядит как грубая марионетка, с аляповатыми чертами, нарисованными яркой сценической краской, а нити исчезают в ночном небе.» Избегайте простых формулировок вроде «Ты узнаёшь, что этот гуль — приспешник могущественного Мафусаила.»</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Voice of Madness', ru: 'Голос Безумия' },
      description: {
        en: `<p>By merely addressing his victims aloud, the Kindred can drive targets into fits of blind rage or fear, forcing them to abandon reason and higher thought. Victims are plagued by hallucinations of their subconscious demons, and try to flee or destroy their hidden shames. Tragedy almost always follows in the wake of this power's use, though offending Malkavians often claim that they were merely encouraging people to act "according to their natures." Unfortunately for the vampire concerned, he runs a very real risk of falling prey to his own voice's power.</p>`,
        ru: `<p>Просто обращаясь к жертвам вслух, Сородич может вогнать их в приступы слепой ярости или ужаса, вынуждая отбросить разум и высокие помыслы. Жертв преследуют галлюцинации их подсознательных демонов, и они пытаются бежать от скрытого позора или уничтожить его. Трагедия почти всегда следует по пятам за применением этой способности, хотя провинившиеся Малкавиан часто утверждают, что лишь побуждали людей действовать «согласно их натуре». К несчастью для самого вампира, он подвергается вполне реальному риску пасть жертвой силы собственного голоса.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and makes a <strong>Manipulation + Empathy</strong> roll (difficulty 7). One target is affected per success, although all potential victims must be listening to the vampire's voice.</p>
<p>Affected victims fly immediately into frenzy or a blind fear like Rötschreck. Kindred or other creatures capable of frenzy, such as Lupines, may make a frenzy check or Rötschreck test (Storyteller's choice as to how they are affected) at +2 difficulty to resist the power. Mortals are automatically affected and don't remember their actions while berserk. The frenzy or fear lasts for a scene, though vampires and Lupines may test as usual to snap out of it.</p>
<p>The vampire using Voice of Madness must also test for frenzy or Rötschreck upon invoking this power, though his difficulty to resist is one lower than normal. If the initial roll to invoke this power is a failure, however, the roll to resist the frenzy is one higher than normal. If the roll to invoke this power is a botch, the frenzy or Rötschreck response is automatic.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Манипулирование + Эмпатия</strong> (сложность 7). Одна цель подвергается воздействию за каждый успех, хотя все потенциальные жертвы должны слышать голос вампира.</p>
<p>Затронутые жертвы немедленно впадают в безумие или слепой ужас наподобие Ротшерка. Сородичи или другие существа, способные впадать в безумие, такие как Люпины, могут совершить проверку на безумие или Ротшерк (по выбору Рассказчика) с +2 к сложности, чтобы сопротивляться этой способности. Смертные подвергаются воздействию автоматически и не помнят своих действий в состоянии бешенства. Безумие или страх длится одну сцену, хотя вампиры и Люпины могут проверять сопротивление как обычно, чтобы прийти в себя.</p>
<p>Вампир, применяющий Голос Безумия, также должен проверить себя на безумие или Ротшерк при активации этой способности, хотя его сложность сопротивления на единицу ниже обычной. Однако если начальный бросок на активацию этой способности неудачен, бросок на сопротивление безумию на единицу выше обычного. Если бросок на активацию этой способности провален, безумие или Ротшерк наступает автоматически.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Total Insanity', ru: 'Полное Безумие' },
      description: {
        en: `<p>The vampire coaxes the madness from the deepest recesses of her target's mind, focusing it into an overwhelming wave of insanity. This power has driven countless victims, vampire and mortal alike, to unfortunate ends.</p>`,
        ru: `<p>Вампир выманивает безумие из глубочайших закоулков разума жертвы, фокусируя его в сокрушительную волну сумасшествия. Эта способность привела бесчисленное множество жертв, как вампиров, так и смертных, к прискорбному концу.</p>`
      },
      system: {
        en: `<p>The Kindred must gain her target's undivided attention for at least one full turn to enact this power. The player spends a blood point and rolls <strong>Manipulation + Intimidation</strong> (difficulty of her victim's current Willpower points). If the roll is successful, the victim is afflicted with five derangements of the Storyteller's choice. The number of successes determines the duration.</p>`,
        ru: `<p>Сородич должен завладеть безраздельным вниманием жертвы не менее чем на один полный ход, чтобы применить эту способность. Игрок тратит пункт крови и делает бросок <strong>Манипулирование + Запугивание</strong> (сложность равна значению временной Силы Воли жертвы). При успешном броске жертва получает пять психозов по выбору Рассказчика. Количество успехов определяет продолжительность.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One turn'],
            ['2 successes', 'One night'],
            ['3 successes', 'One week'],
            ['4 successes', 'One month'],
            ['5+ successes', 'One year']
          ],
          ru: [
            ['1 успех', 'Один ход'],
            ['2 успеха', 'Одна ночь'],
            ['3 успеха', 'Одна неделя'],
            ['4 успеха', 'Один месяц'],
            ['5+ успехов', 'Один год']
          ]
        }
      },
      systemPost: {
        en: `<p>On a botch… well, the Storyteller can decide what a vampire inflicts upon herself by attempting to incite the primal hells lurking within the darkest recesses of a victim's mind.</p>
<p>The victim (or the target of a botch) can spend a number of Willpower points equal to the successes rolled to end the duration prematurely. The Storyteller decides when such Willpower points can be spent (such as after a therapy session or after a friend has managed to prove a particular delusion to be false).</p>`,
        ru: `<p>При провале… что ж, Рассказчик может решить, что вампир обрушивает на себя, попытавшись пробудить первобытный ужас, таящийся в глубочайших закоулках разума жертвы.</p>
<p>Жертва (или цель провала) может потратить количество пунктов Силы Воли, равное числу набранных успехов, чтобы досрочно прекратить действие. Рассказчик решает, когда могут быть потрачены эти пункты Силы Воли (например, после сеанса терапии или после того, как другу удалось доказать ложность определённого бредового убеждения).</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Lingering Malaise', ru: 'Затяжной Недуг' },
      description: {
        en: `<p>While lesser Dementation powers allow a vampire to inflict temporary (though often long-lasting) madness upon a victim, elders of the Clan have developed the ability to infect the minds of their victims with permanent maladies. Lingering Malaise causes permanent psychological shifts within the victim, making him, as one Gangrel elder remarked, "an honorary Lunatic."</p>`,
        ru: `<p>В то время как способности Помешательства низших уровней позволяют вампиру насылать временное (хотя зачастую и долгосрочное) безумие на жертву, старейшины Клана развили способность заражать разумы своих жертв постоянными недугами. Затяжной Недуг вызывает постоянные психологические сдвиги в жертве, делая её, как заметил один старейшина Гангрел, «почётным Лунатиком».</p>`
      },
      system: {
        en: `<p>The character speaks to his victim for at least a minute, describing the derangement that Lingering Malaise will inflict. The player rolls <strong>Manipulation + Empathy</strong> (difficulty equal to the victim's current Willpower points); the victim resists with a Willpower roll (using his permanent Willpower at difficulty 8). If the user of Lingering Malaise scores more successes, the victim gains a permanent derangement chosen by the individual who inflicts it. Lingering Malaise may only be used to inflict one derangement per night on any given victim, though multiple attempts may be made until the derangement takes hold.</p>`,
        ru: `<p>Персонаж разговаривает со своей жертвой не менее минуты, описывая психоз, который наложит Затяжной Недуг. Игрок делает бросок <strong>Манипулирование + Эмпатия</strong> (сложность равна значению временной Силы Воли жертвы); жертва сопротивляется броском Силы Воли (используя значение постоянной Силы Воли при сложности 8). Если применяющий Затяжной Недуг набирает больше успехов, жертва получает постоянный психоз по выбору того, кто его насылает. Затяжной Недуг может быть использован для наложения лишь одного психоза за ночь на конкретную жертву, хотя можно совершать несколько попыток, пока психоз не укоренится.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Shattered Mirror', ru: 'Расколотое Зеркало' },
      description: {
        en: `<p>Although Dementation's low-level effects are primarily to initiate or promote insanity rather than to create it spontaneously, some of its more potent manifestations are not as subtle. The wielder of this fearsome power can transfer her own deranged mindset into the psyche of a hapless victim, spreading her own brand of insanity like a virus.</p>`,
        ru: `<p>Хотя эффекты Помешательства низших уровней направлены главным образом на то, чтобы инициировать или усилить безумие, а не порождать его спонтанно, некоторые из более мощных проявлений лишены подобной тонкости. Обладатель этой грозной способности может перенести собственное помешанное мировосприятие в психику несчастной жертвы, распространяя своё безумие подобно вирусу.</p>`
      },
      system: {
        en: `<p>The vampire must establish eye contact with her intended victim to apply this power. The player then rolls <strong>Charisma + Subterfuge</strong> (difficulty equal to the target's current Willpower points) resisted by the target's <strong>Wits + Self-Control/Instinct</strong> (difficulty equal to the Dementation user's current Willpower points). If the aggressor wins, the target gains all of her derangements and Mental Flaws for a period of time determined by the number of net successes the aggressor scored:</p>`,
        ru: `<p>Вампир должен установить зрительный контакт с предполагаемой жертвой, чтобы применить эту способность. Затем игрок делает бросок <strong>Харизма + Хитрость</strong> (сложность равна значению временной Силы Воли цели) в противоброске с <strong>Сообразительностью + Самоконтролем/Инстинктом</strong> жертвы (сложность равна значению временной Силы Воли применяющего Помешательство). Если агрессор побеждает, жертва получает все его психозы и Ментальные Недостатки на период, определяемый количеством чистых успехов агрессора:</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One hour'],
            ['2 successes', 'One night'],
            ['3 successes', 'One week'],
            ['4 successes', 'One month'],
            ['5 successes', 'Six months'],
            ['6+ successes', 'One year per success over 5']
          ],
          ru: [
            ['1 успех', 'Один час'],
            ['2 успеха', 'Одна ночь'],
            ['3 успеха', 'Одна неделя'],
            ['4 успеха', 'Один месяц'],
            ['5 успехов', 'Шесть месяцев'],
            ['6+ успехов', 'Один год за каждый успех свыше 5']
          ]
        }
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Restructure', ru: 'Перестройка' },
      description: {
        en: `<p>The elder with this fearsome power has the ability to twist his victims' psyches at their most basic levels, warping their very beings. The subject of Restructure retains her memories, but her outlook on life changes completely, as if she has undergone a sudden epiphany or religious conversion. This effect goes much deeper than the implantation of a derangement; it actually performs a complete rewrite of the victim's personality.</p>`,
        ru: `<p>Старейшина, обладающий этой устрашающей способностью, может извращать психику жертв на самом глубинном уровне, деформируя саму их сущность. Жертва Перестройки сохраняет свои воспоминания, но её взгляд на жизнь меняется полностью, словно она пережила внезапное откровение или религиозное обращение. Этот эффект проникает куда глубже, чем внедрение психоза; он фактически осуществляет полную перезапись личности жертвы.</p>`
      },
      system: {
        en: `<p>As the description says, this power allows the vampire to change his target's Nature to one more suitable to his ends. To accomplish this, the character must make eye contact with his intended victim. The player rolls <strong>Manipulation + Subterfuge</strong> (difficulty equals the victim's <strong>Wits + Subterfuge</strong>). If he rolls a number of successes equal to or greater than the target's Self-Control/Instinct, the target's Nature changes to whatever the player using Restructure desires. This effect is permanent and can be undone only by another application of Restructure (though subtle differences from the character's original Nature may still remain, as it is impossible for such a fundamental change to occur flawlessly). A botch on this roll changes the character's own Nature to that of his intended victim.</p>`,
        ru: `<p>Как и следует из описания, эта способность позволяет вампиру изменить Натуру жертвы на более подходящую для его целей. Для этого персонаж должен установить зрительный контакт с предполагаемой жертвой. Игрок делает бросок <strong>Манипулирование + Хитрость</strong> (сложность равна <strong>Сообразительности + Хитрости</strong> жертвы). Если он набирает количество успехов, равное или превышающее значение Самоконтроля/Инстинкта жертвы, Натура жертвы изменяется на ту, которую пожелает применяющий Перестройку. Этот эффект перманентен и может быть отменён лишь повторным применением Перестройки (хотя тонкие отличия от первоначальной Натуры персонажа могут сохраниться, поскольку невозможно, чтобы столь фундаментальное изменение произошло безупречно). Провал при этом броске изменяет собственную Натуру персонажа на Натуру его предполагаемой жертвы.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Personal Scourge', ru: 'Личный Бич' },
      description: {
        en: `<p>Similar to the Auspex power of Psychic Assault, this fearsome ability allows the elder to turn the very strength of her victim's mind against him, inflicting physical harm with the power of his own will. Victims of this self-powered attack spontaneously erupt in lacerations and bruises, spraying blood in every direction and howling in agony. Those who have observed such an attack with Auspex note that the victim's aura swirls with violent psychosis and erupts outward in writhing appendages — a sight that can make even the most jaded Tzimisce quail.</p>`,
        ru: `<p>Подобно способности Прорицания «Психическая Атака», эта устрашающая способность позволяет старейшине обратить силу разума жертвы против неё самой, причиняя физический вред мощью собственной воли жертвы. Тела жертв этой самоподпитывающейся атаки спонтанно покрываются рваными ранами и ушибами, кровь хлещет во все стороны, и они воют от агонии. Те, кто наблюдал подобную атаку при помощи Прорицания, отмечают, что аура жертвы бушует неистовым психозом и извергается наружу извивающимися отростками — зрелище, способное заставить содрогнуться даже самого пресыщенного Цимисхи.</p>`
      },
      system: {
        en: `<p>The vampire must touch or establish eye contact with her target. The player rolls <strong>Manipulation + Empathy</strong> (difficulty equal to the target's <strong>Stamina + Self-Control/Instinct</strong>) and spends two Willpower points. For a number of turns equal to the number of successes rolled, the victim rolls his own permanent Willpower as lethal damage against himself. This damage can be soaked with his own Humanity or Path of Enlightenment (difficulty 6); Fortitude does not add to this soak dice pool, nor does body armor. He may take no actions during this time other than thrashing and gibbering; this includes spending blood to heal.</p>`,
        ru: `<p>Вампир должен коснуться цели или установить с ней зрительный контакт. Игрок делает бросок <strong>Манипулирование + Эмпатия</strong> (сложность равна <strong>Выносливости + Самоконтролю/Инстинкту</strong> жертвы) и тратит два пункта Силы Воли. На протяжении числа ходов, равного количеству набранных успехов, жертва бросает собственную постоянную Силу Воли как летальный урон против самой себя. Этот урон может быть поглощён собственной Человечностью или Путём Просветления жертвы (сложность 6); Стойкость не добавляется к этому запасу кубиков поглощения, как и нательная броня. Жертва не может предпринимать никаких действий в это время, кроме как биться в конвульсиях и бессвязно бормотать; это включает и трату крови для исцеления.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Lunatic Eruption', ru: 'Извержение Безумия' },
      description: {
        en: `<p>This fearsome ability is only known to have been applied a few times in recorded Kindred history, most spectacularly during the final nights of the last battle of Carthage. It is effectively a psychic nuclear bomb, used to incite every intelligent being within several miles (kilometers) into an orgy of bloodlust and rage. It is suspected that the Malkavians have used the threat of this power as a bargaining chip in several key negotiations.</p>`,
        ru: `<p>Известно, что эта устрашающая способность была применена лишь несколько раз за всю записанную историю Сородичей, наиболее впечатляющим образом — в последние ночи финальной битвы за Карфаген. Фактически это психическая ядерная бомба, способная вверечь каждое разумное существо в радиусе нескольких километров в оргию кровожадности и ярости. Подозревают, что Малкавиан использовали угрозу этой способности как козырь в нескольких ключевых переговорах.</p>`
      },
      system: {
        en: `<p>The player spends four Willpower points and rolls <strong>Stamina + Intimidation</strong> (difficulty 8). The area of effect is determined by the number of successes scored:</p>`,
        ru: `<p>Игрок тратит четыре пункта Силы Воли и делает бросок <strong>Выносливость + Запугивание</strong> (сложность 8). Зона поражения определяется количеством набранных успехов:</p>`
      },
      table: {
        headers: { en: ['Successes', 'Area of Effect'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One city block'],
            ['2 successes', 'An entire neighborhood'],
            ['3 successes', 'A large downtown area'],
            ['4 successes', 'Several neighborhoods'],
            ['5 successes', 'An entire metropolitan area (approximately 30 miles or 45 kilometers)'],
            ['6 successes', 'An additional 10 miles or 15 kilometers for every success past 5']
          ],
          ru: [
            ['1 успех', 'Один городской квартал'],
            ['2 успеха', 'Целый район'],
            ['3 успеха', 'Большая часть центра города'],
            ['4 успеха', 'Несколько районов'],
            ['5 успехов', 'Целый мегаполис (примерно 45 километров)'],
            ['6 успехов', 'Дополнительные 15 километров за каждый успех свыше 5']
          ]
        }
      },
      systemPost: {
        en: `<p>Within this area, all sentient creatures fall prey to their baser instincts. Mortals spontaneously riot, looting and burning between bouts of mass violence. Kindred enter hunger-induced frenzies, draining dry as many vessels as they can sink their fangs into. An entire city can quite literally be driven temporarily insane by this power. Lunatic Eruption's effects persist until the next sunrise, and anyone entering its area of effect (centered on the site at which it was used, not on the character who applied it) falls under its spell. However, momentum may carry the violence spawned by this power much farther — and keep it going much longer — than the power itself can force.</p>
<p>Victims of Lunatic Eruption may resist with Self-Control/Instinct rolls (difficulty equal to the Dementation user's permanent Willpower rating); each success provides one hour of lucidity, which most wise individuals use to leave the power's area of effect (leaving the "blast radius" removes the power's influence). The source of Lunatic Eruption may be pinpointed if a character is using Heightened Senses or an equivalent power at the time it is used; this is automatic and requires no roll. However, this grants no knowledge of what actually happened — the observer simply "feels" a massive psychic shockwave explode from the character using the power.</p>`,
        ru: `<p>В пределах этой зоны все разумные существа оказываются во власти своих низменных инстинктов. Смертные спонтанно поднимают бунт, мародёрствуя и поджигая всё между приступами массового насилия. Сородичи впадают в голодное безумие, осушая столько сосудов, сколько смогут вонзить в них свои клыки. Этой способностью можно в буквальном смысле довести до временного безумия целый город. Эффекты Извержения Безумия сохраняются до следующего рассвета, и любой, кто входит в зону поражения (центрированную на месте использования, а не на персонаже, применившем способность), попадает под её чары. Однако инерция может пронести порождённое этой способностью насилие гораздо дальше — и поддерживать его гораздо дольше, — чем способна принудить сама сила.</p>
<p>Жертвы Извержения Безумия могут сопротивляться бросками Самоконтроля/Инстинкта (сложность равна значению постоянной Силы Воли применяющего Помешательство); каждый успех даёт один час ясности рассудка, который большинство благоразумных индивидуумов используют, чтобы покинуть зону поражения (выход за пределы «радиуса взрыва» снимает влияние способности). Источник Извержения Безумия может быть определён, если персонаж использует «Обострённые Чувства» или равнозначную способность в момент применения; это происходит автоматически и не требует броска. Однако это не даёт знания о том, что именно произошло — наблюдатель просто «чувствует» мощную психическую ударную волну, исходящую от персонажа, применившего способность.</p>`
      }
    }
  ]
});
