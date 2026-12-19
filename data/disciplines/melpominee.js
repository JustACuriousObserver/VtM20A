// melpominee: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('melpominee', {
  name: { en: 'Melpominee', ru: 'Мелпомена' },
  clans: { en: 'Daughters of Cacophony', ru: 'Дочери Какофонии' },
  description: {
    en: `<p>Named for Melpomene, the Greek Muse of tragedy, the unique Discipline of the Daughters of Cacophony is one of speech and song. The powers of this Discipline explore the various uses of the voice for both benefit and harm. As is the case with mortal art, it is not always clear which of those directions these powers take. No character may have a rating in Melpominee higher than her Performance rating. Melpominee affects the subject’s soul as well as the ears; thus, it works perfectly well on deaf subjects, and has caused at least one known breach of the Masquerade due to this effect. Additionally, the powers of Melpominee work only on those who are present when it is used — Daughters of Cacophony cannot record Melpominee effects, send them across radio waves, or have them streamed over the Internet.</p>
<p>Daughters of Cacophony can use some of the powers of the Melpominee Discipline in concert, as it were. If more than one Siren uses the same level of this Discipline simultaneously, the difficulty for the roll falls by one for each Daughter involved beyond the first. The difficulty cannot fall lower than 3, however. The Discipline levels that can benefit from this rule are noted below.</p>`,
    ru: `<p>Уникальная Дисциплина Дочерей Какофонии, названная в честь Мелпомены, греческой музы трагедии, — это Дисциплина речи и песни. Её силы исследуют разные способы использовать голос как во благо, так и во вред. Как и в смертном искусстве, не всегда ясно, в какую сторону обратятся эти силы. Ни у одного персонажа рейтинг Мелпомены не может быть выше его Исполнения. Мелпомена действует на душу субъекта так же, как на его уши, поэтому прекрасно действует и на глухих — из-за этого произошло как минимум одно известное нарушение Маскарада. Кроме того, силы Мелпомены действуют только на тех, кто присутствует при их применении: Дочери Какофонии не могут записывать эффекты Мелпомены, передавать их по радио или транслировать через Интернет.</p>
<p>Дочери Какофонии могут применять некоторые силы Мелпомены, так сказать, хором. Если несколько Сирен одновременно применяют один и тот же уровень этой Дисциплины, сложность броска снижается на один за каждую Дочь сверх первой. Однако сложность не может опуститься ниже 3. Уровни Дисциплины, к которым применимо это правило, отмечены ниже.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'The Missing Voice', ru: 'Пропавший Голос' },
      description: {
        en: `<p>The character can “throw” her voice anywhere within her line of sight. This enables the Daughter to carry on surreptitious conversations, sing duets with herself, or cause any number of distractions. This power can also be combined with other Melpominee powers to disguise their source (and some Daughters use it to conceal the fact that Melpominee powers do not function through recorded media).</p>`,
        ru: `<p>Персонаж может «перебросить» свой голос в любое место в пределах видимости. Так Дочь может вести тайные разговоры, петь дуэтом сама с собой или устраивать сколько угодно отвлекающих манёвров. Эту силу можно также сочетать с другими силами Мелпомены, чтобы скрыть их источник (а некоторые Дочери используют её, чтобы скрыть то, что силы Мелпомены не действуют через записи).</p>`
      },
      system: {
        en: `<p>This power functions automatically as long as the character wills it. However, using The Missing Voice while performing any action other than speech or singing incurs a penalty of two dice on that action due to the disruption of the character’s concentration.</p>`,
        ru: `<p>Сила действует автоматически, пока персонаж того желает. Однако применение Пропавшего Голоса во время любого действия, кроме речи или пения, даёт штраф в два кубика к этому действию из-за нарушения сосредоточенности.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Phantom Speaker', ru: 'Призрачный Голос' },
      description: {
        en: `<p>The Daughter can project her voice to any individual she has personally met. Distance is no object, but it must be night wherever the target presently is. The vampire can sing, talk, or otherwise project her voice in any way she sees fit (including other uses of Melpominee), but she cannot hear what she is saying, and therefore suffers a +1 difficulty to any rolls accompanying her utterance. For instance, the vampire could project her voice to an enemy in an attempt to intimidate him, but would suffer a +1 to the difficulty of the <strong>Charisma + Intimidation</strong> roll.</p>`,
        ru: `<p>Дочь может донести свой голос до любого, с кем лично встречалась. Расстояние не имеет значения, но там, где сейчас находится цель, должна быть ночь. Вампир может петь, говорить или как угодно иначе передавать голос (включая другие применения Мелпомены), но не слышит, что говорит, и поэтому получает +1 к сложности любых бросков, сопровождающих её слова. Например, вампир может донести голос до врага, пытаясь его запугать, но получит +1 к сложности броска <strong>Обаяние + Запугивание</strong>.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Wits + Performance</strong> (difficulty 7) and spends a blood point. Each success allows one turn of speech; three or more successes allow speech for an entire scene.</p>`,
        ru: `<p>Игрок бросает <strong>Сообразительность + Исполнение</strong> (сложность 7) и тратит пункт крови. Каждый успех даёт один ход речи; три или больше успехов позволяют говорить всю сцену.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Madrigal', ru: 'Мадригал' },
      illustrationAlt: {
        en: 'A Daughter of Cacophony sings into a silver microphone. Golden threads of song drift toward the men weeping at a card table.',
        ru: 'Дочь Какофонии поёт в серебристый микрофон. Золотые нити её песни тянутся к рыдающим мужчинам за карточным столом.'
      },
      description: {
        en: `<p>Music has the power to sway the listener, engendering specific emotions through artful lyrics, pounding crescendo, or haunting melody. The Daughters of Cacophony can tap into music’s power, forcing listeners to feel whatever they wish. The emotion becomes so powerful that the listener must act, though what a listener does isn’t something the Siren can directly control.</p>`,
        ru: `<p>Музыка способна влиять на слушателя, вызывая определённые чувства искусными стихами, нарастающим крещендо или завораживающей мелодией. Дочери Какофонии умеют черпать силу музыки, заставляя слушателей чувствовать то, что им угодно. Чувство становится настолько сильным, что слушатель вынужден действовать, хотя что именно он сделает, Сирена напрямую не определяет.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Charisma + Performance</strong> (difficulty 7). Each success instills the chosen emotion in a fifth of the Kindred’s audience (more than five successes have no additional effect). The Storyteller decides precisely which members of the audience are affected. Characters may resist this power for the duration of the scene with the expenditure of a Willpower point, but only if they have reason to believe that they are being controlled by outside individuals. The song the vampire sings must also reflect the emotion she wishes to engender — no one’s going to mob the concert security no matter how well she sings “High Hopes,” but they might if she performs “I Predict a Riot.”</p>
<p>Affected individuals should act in accordance with their Natures — enraged Conformists would join a riot but not start one, aroused Bravos may force their attentions on the object of their desire, and jealous Directors may send cronies after their rivals.</p>
<p>Multiple Daughters may use this Discipline in concert.</p>`,
        ru: `<p>Игрок бросает <strong>Обаяние + Исполнение</strong> (сложность 7). Каждый успех внушает выбранное чувство пятой части слушателей Сородича (больше пяти успехов дополнительного эффекта не дают). Кого именно из слушателей это затронет, решает Рассказчик. Персонажи могут сопротивляться этой силе до конца сцены, потратив пункт Силы Воли, но лишь если у них есть причины полагать, что ими управляет кто-то извне. Песня вампира должна также отражать чувство, которое он хочет вызвать: никто не бросится на охрану концерта, как бы хорошо она ни пела «High Hopes», но после «I Predict a Riot» — вполне могут.</p>
<p>Затронутые персонажи должны действовать в соответствии со своими Натурами: разъярённые Конформисты присоединятся к беспорядкам, но не начнут их, возбуждённые Задиры могут навязать своё внимание предмету желания, а ревнивые Распорядители могут натравить своих подручных на соперников.</p>
<p>Несколько Дочерей могут применять эту силу хором.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Siren’s Beckoning', ru: 'Зов Сирены' },
      description: {
        en: `<p>The Daughters of Cacophony don’t spread madness as surely (or as visibly) as the Malkavians, but their songs are definitely detrimental to one’s sanity. With this power, the Daughter can drive any listener to madness. Most of the time, the victim is too fascinated to realize that he should leave the area and block out the music from his mind.</p>`,
        ru: `<p>Дочери Какофонии сеют безумие не так верно (и не так заметно), как Малкавианы, но их песни определённо вредят рассудку. С помощью этой силы Дочь может довести до безумия любого слушателя. Чаще всего жертва слишком заворожена, чтобы понять, что ей нужно уйти и выбросить музыку из головы.</p>`
      },
      system: {
        en: `<p>Siren’s Beckoning requires an extended, resisted roll. The player rolls <strong>Manipulation + Performance</strong> (difficulty equal to the target’s current Willpower); the victim resists with a Willpower roll (difficulty equal to the singer’s <strong>Appearance + Performance</strong>). If the singer accumulates five more successes than the victim at any point, the hapless soul acquires a new derangement or Psychological Flaw of the Storyteller’s choice. This derangement normally lasts for one night, with an additional night per success over five. With a total of 20 net successes, the Daughter can make it permanent.</p>
<p>Multiple Daughters may use this Discipline in concert.</p>`,
        ru: `<p>Зов Сирены требует продлённого состязательного броска. Игрок бросает <strong>Манипулирование + Исполнение</strong> (сложность равна текущей Силе Воли цели); жертва сопротивляется броском Силы Воли (сложность равна <strong>Внешности + Исполнению</strong> певицы). Если в какой-то момент певица наберёт на пять успехов больше, чем жертва, несчастный получает новый психоз или Психологический Недостаток по выбору Рассказчика. Обычно этот психоз длится одну ночь плюс ещё одну ночь за каждый успех сверх пяти. Набрав в сумме 20 чистых успехов, Дочь может сделать его постоянным.</p>
<p>Несколько Дочерей могут применять эту силу хором.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Virtuosa', ru: 'Виртуоз' },
      description: {
        en: `<p>Most of the low-level Melpominee powers can only be used on one target at a time. When the Daughter reaches this level of mastery in her Discipline, she can “entertain” a wider audience. Each member of the audience hears the same message.</p>`,
        ru: `<p>Большинство низших сил Мелпомены можно применять только к одной цели за раз. Достигнув этого уровня мастерства, Дочь может «развлекать» более широкую аудиторию. Каждый слушатель слышит одно и то же послание.</p>`
      },
      system: {
        en: `<p>The Daughter may use Phantom Speaker or Siren’s Beckoning on a number of targets equal to her <strong>Stamina + Performance</strong>. The player must spend one blood point for every five targets beyond the first.</p>`,
        ru: `<p>Дочь может применять Призрачный Голос или Зов Сирены к числу целей, равному её <strong>Выносливости + Исполнению</strong>. Игрок должен тратить один пункт крови за каждые пять целей сверх первой.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Shattering Crescendo', ru: 'Сокрушительное Крещендо' },
      description: {
        en: `<p>The Daughter can sing powerfully enough to rend flesh, split skin, and crack bone. While some Kindred unfortunate enough to witness this power make reference to the fact that even mortal singers can shatter glass at the right frequency, others note that volume and intensity don’t seem to matter when a Daughter employs Shattering Crescendo. The Siren can sing a soothing lullaby and still kill a target.</p>`,
        ru: `<p>Дочь может петь так мощно, что рвёт плоть, рассекает кожу и раскалывает кости. Одни Сородичи, имевшие несчастье видеть эту силу, вспоминают, что даже смертные певцы могут разбить стекло на нужной частоте, но другие отмечают, что громкость и напор, похоже, не имеют значения, когда Дочь применяет Сокрушительное Крещендо. Сирена может петь успокаивающую колыбельную и всё равно убить цель.</p>`
      },
      system: {
        en: `<p>Use of this power requires that the victim be within hearing range (characters with hearing difficulties — or Heightened Senses — are affected at the same range as other victims). The player spends one blood point and rolls <strong>Manipulation + Performance</strong> (difficulty of the target’s <strong>Stamina + Fortitude</strong>). Each success inflicts one health level of aggravated damage, which may not be soaked. If using this power on an inanimate object, the Storyteller determines how many dice (if any) the object may use to “soak” and how many successes are needed to completely shatter it.</p>
<p>Multiple Daughters may use this Discipline in concert.</p>`,
        ru: `<p>Для этой силы жертва должна находиться в пределах слышимости (персонажи с нарушениями слуха — или с Обостренными Чувствами — затрагиваются на том же расстоянии, что и остальные). Игрок тратит один пункт крови и бросает <strong>Манипулирование + Исполнение</strong> (сложность равна <strong>Выносливости + Стойкости</strong> цели). Каждый успех наносит один уровень аггравированного урона, который нельзя поглотить. Если сила применяется к неодушевлённому предмету, Рассказчик определяет, сколько кубиков (если вообще) предмет может использовать для «поглощения» и сколько успехов нужно, чтобы разбить его полностью.</p>
<p>Несколько Дочерей могут применять эту силу хором.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Persistent Echo', ru: 'Неумолкающее Эхо' },
      description: {
        en: `<p>The Daughter can sing, speak, or even use a Melpominee power and leave the effect hanging in the air, waiting for someone to come along and hear it. The character can control who can trigger her latent song, meaning that combined with Shattering Crescendo or Siren’s Beckoning, this power can be used as a trap.</p>`,
        ru: `<p>Дочь может петь, говорить или даже применить силу Мелпомены и оставить эффект висеть в воздухе, ожидая, пока кто-нибудь придёт и услышит его. Персонаж может определить, кто способен запустить её затаившуюся песню, поэтому в сочетании с Сокрушительным Крещендо или Зовом Сирены эту силу можно использовать как ловушку.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Stamina + Performance</strong> (difficulty 8) and spends a blood point. Each success yields one turn of speech that may be left to be heard later. If the player wishes to time-delay another Melpominee power, the roll for that power must be made at +1 difficulty. The echo stays suspended for a maximum number of nights equal to twice the vampire’s <strong>Stamina + Performance</strong> before fading.</p>
<p>The Kindred may choose to make the echo audible to anyone who stands in her position for the duration of the power — in effect, an endlessly looped mystic recording. Conversely, she may choose for it to fade away once it is heard for the first time. She may also choose to leave it dormant until activated by the presence of a specific individual with whom she is familiar. If the echo is made a one-time-only effect, all traces of the power disappear once the vampire’s words echo to the intended recipient.</p>
<p>If a character uses Heightened Senses in an area where an “unactivated” echo exists, he will hear a faint murmur. Three successes on a <strong>Perception + Occult</strong> roll (difficulty 8) are necessary to hear the message, and a botch on this roll will deafen the listener for the rest of the night.</p>
<p>Multiple Daughters may use this Discipline in concert.</p>`,
        ru: `<p>Игрок бросает <strong>Выносливость + Исполнение</strong> (сложность 8) и тратит пункт крови. Каждый успех даёт один ход речи, которую можно оставить, чтобы её услышали позже. Если игрок хочет отсрочить другую силу Мелпомены, бросок на эту силу совершается со сложностью +1. Эхо висит в воздухе не больше числа ночей, равного удвоенной сумме <strong>Выносливость + Исполнение</strong> вампира, а затем угасает.</p>
<p>Сородич может сделать эхо слышимым для любого, кто встанет на его место, пока действует сила, — по сути, бесконечно повторяющаяся мистическая запись. Или же он может сделать так, чтобы эхо угасло, как только его впервые услышат. Он может также оставить его спящим, пока его не пробудит присутствие определённого знакомого ему человека. Если эхо одноразовое, все следы силы исчезают, как только слова вампира отзовутся для намеченного слушателя.</p>
<p>Если персонаж применяет Обостренные Чувства там, где есть «неактивированное» эхо, он услышит слабый шёпот. Чтобы расслышать послание, нужно три успеха в броске <strong>Восприятие + Оккультные Знания</strong> (сложность 8), а провал этого броска оглушает слушателя до конца ночи.</p>
<p>Несколько Дочерей могут применять эту силу хором.</p>`
      }
    }
  ]
});
