// spiritus: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('spiritus', {
  name: { en: 'Spiritus', ru: 'Спиритус' },
  clans: { en: 'Ahrimanes', ru: 'Ахриманы' },
  description: {
    en: `<p>The Discipline of Spiritus opens the vampire up to worlds and vistas — and methods of feeding — that most Kindred can never touch. Vampires are spiritually dead, unable to create life. The shamanic ritual that created the Ahrimanes, though, allowed a spiritual connection between the undead and the vast, living world all around them. While the vampire can barely scratch the surface of what living shamans can accomplish, the Discipline of Spiritus is still formidable.</p>`,
    ru: `<p>Дисциплина Спиритус открывает вампиру миры и горизонты — и способы питания, — недоступные большинству Сородичей. Вампиры мертвы духовно и не способны создавать жизнь. Однако шаманский ритуал, создавший Ахриманов, установил духовную связь между немёртвыми и огромным живым миром вокруг. Хотя вампир едва ли может повторить даже малую часть того, на что способны живые шаманы, Дисциплина Спиритус всё равно грозна.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Aid from Spirits', ru: 'Помощь Духов' },
      description: {
        en: `<p>Spirits are everywhere, but invisible to most living (and unliving) beings. This power allows the vampire to briefly rouse the spirit of an object, making that object perform its intended function better and more efficiently. It in no way makes the spirit well-disposed toward the vampire — not that this usually matters to the Ahrimane.</p>`,
        ru: `<p>Духи повсюду, но большинство живых (и неживых) существ их не видят. Эта сила позволяет вампиру ненадолго пробудить дух предмета, чтобы тот лучше и эффективнее выполнял своё назначение. Она никак не располагает духа к вампиру — впрочем, Ахриману это обычно и неважно.</p>`
      },
      system: {
        en: `<p>The character touches the object, and the player spends a blood point and rolls <strong>Manipulation + Occult</strong> (difficulty 6). If the roll succeeds, the player receives a bonus to her dice pool using that item, equal to the number of successes rolled. For example, if the character uses this power on a gun and the player rolls three successes, she then receives a +3 to her next Firearms roll made with that gun. Unused bonuses fade at the end of the scene, and multiple uses of this power do not combine (the most recent use trumps any previous uses). The character can, however, use the power on multiple objects she uses in the same scene, so long as she has the blood for it.</p>`,
        ru: `<p>Персонаж касается предмета, а игрок тратит пункт крови и бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность 6). При успехе игрок получает бонус к пулу кубиков при использовании этого предмета, равный числу успехов. Например, если персонаж применяет силу к пистолету и игрок получает три успеха, его следующий бросок Стрельбы из этого пистолета получает +3. Неиспользованные бонусы пропадают в конце сцены, и несколько применений силы не складываются (последнее применение отменяет предыдущие). Однако персонаж может применить силу к нескольким предметам, которыми пользуется в одной сцене, если у него хватает крови.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Summon Spirit Beasts', ru: 'Призыв Духов-Зверей' },
      illustrationAlt: {
        en: 'An Ahrimane calls an alligator out of the bayou. Its spectral tail solidifies as it surges through the water.',
        ru: 'Вампирша из рода Ахриманов призывает духа аллигатора. Он вырывается из воды, и его призрачный хвост обретает плоть.'
      },
      description: {
        en: `<p>The vampire might not fully understand the link between “animal” and “animal-spirit,” but spirits of aggressive animals are usually more than willing to take on a physical body and fight for the vampire. Spirits of curious animals, meanwhile, seem to enjoy unlocking doors or following people. With this power, the Ahrimane can summon up the spirit of an animal indigenous to the area and send it to do what comes naturally.</p>
<p>The spirit assumes the corporeal form of the appropriate animal, and is capable of whatever the animal would normally be able to do. The animal can follow simple telepathic commands, and is slightly more intelligent than a normal animal would be (but still not as intelligent as a person).</p>`,
        ru: `<p>Вампир может не вполне понимать связь между «зверем» и «духом зверя», но духи агрессивных животных обычно более чем охотно принимают физическое тело и сражаются за вампира. Духам любопытных животных, в свою очередь, похоже, нравится открывать двери или следить за людьми. С помощью этой силы Ахриман может призвать дух животного, обитающего в этой местности, и отправить его делать то, что ему свойственно.</p>
<p>Дух принимает телесный облик соответствующего животного и способен на всё, на что способно это животное. Он может выполнять простые телепатические приказы и немного умнее обычного животного (но всё равно не так умён, как человек).</p>`
      },
      system: {
        en: `<p>The animal summoned must be native to the area — just because the local zoo hosts a tiger doesn’t mean there are tiger-spirits running about. The player must spend one blood point and roll <strong>Charisma + Animal Ken</strong> (difficulty 7). The number of successes indicates how long the spirit remains material. The spirits have the same number of health levels their physical counterparts would normally have. If they are reduced to Incapacitated, they discorporate.</p>`,
        ru: `<p>Призванное животное должно водиться в этой местности: если в местном зоопарке живёт тигр, это не значит, что вокруг бегают духи тигров. Игрок должен потратить один пункт крови и бросить <strong>Обаяние + Знание Животных</strong> (сложность 7). Число успехов определяет, как долго дух остаётся материальным. У духов столько же уровней здоровья, сколько обычно у их физических собратьев. Если они доведены до состояния «Недееспособен», они развоплощаются.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration'],
            ru: ['Успехи', 'Продолжительность']
          },
          rows: {
            en: [
              ['1 Success', 'One Turn'],
              ['2 Successes', 'Five Turns'],
              ['3 Successes', 'One Hour'],
              ['4 Successes', 'One Night'],
              ['5 Successes', 'One Week']
            ],
            ru: [
              ['1 успех', 'Один ход'],
              ['2 успеха', 'Пять ходов'],
              ['3 успеха', 'Один час'],
              ['4 успеха', 'Одна ночь'],
              ['5 успехов', 'Одна неделя']
            ]
          }
        }
      ]
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Aspect of the Beast', ru: 'Облик Зверя' },
      description: {
        en: `<p>Instead of calling up animal spirits, the vampire learns to emulate aspects of those spirits herself. In this way, she can become faster, stronger, tougher, or gain the special powers of nearly any animal, provided that the spirit is local to the area.</p>`,
        ru: `<p>Вместо того чтобы призывать духов животных, вампир учится сам перенимать черты этих духов. Так он может стать быстрее, сильнее, выносливее или получить особые способности почти любого животного, если дух этого животного обитает в этой местности.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Manipulation + Occult</strong> (difficulty 7). The power lasts for one turn per success, unless otherwise noted. Some examples of aspects are given below, though the player and Storyteller are welcome to make up others:</p>
<p><strong>Beaver’s Bite</strong> — This makes the Ahrimane’s bite strong and sharp enough to cut through almost any substance (though it does no additional damage to living or unliving targets).</p>
<p><strong>Chameleon’s Colors</strong> — The Ahrimane becomes capable of changing color to suit the environment (-2 difficulties to all Stealth rolls involving hiding).</p>
<p><strong>Ears of the Hare</strong> — The Ahrimane can hear as well as a rabbit, reducing the difficulty of Perception rolls involving hearing by two.</p>
<p><strong>Falcon’s Eye</strong> — The Ahrimane can see great distances as if she had the eyes of a falcon (-3 to all Perception rolls involving vision).</p>
<p><strong>Ferocity of the Cougar</strong> — All Courage rolls are made at -2 difficulty.</p>
<p><strong>Leapfrog</strong> — This grants the Ahrimane the ability to leap three times the normal height and distance.</p>
<p><strong>Nose of the Hound</strong> — The Ahrimane’s sense of smell is far greater than that of a mortal. She can even track by scent with on a <strong>Perception + Survival</strong> roll (difficulty set by Storyteller).</p>
<p><strong>Serpent’s Venom</strong> — The Ahrimane’s bite transmits a venomous toxin that causes two health levels of damage in living victims per turn. The damage continues until the toxin is removed or nullified, or until the Ahrimane’s spirit power ends.</p>
<p><strong>Sound of the Cricket</strong> — This grants the power to produce an annoying, grating sound loud enough to deafen those nearby. The target suffers a +4 to all Perception rolls related to hearing for the next scene unless he succeeds on a Willpower roll (difficulty 7).</p>
<p><strong>Squirrel’s Balance</strong> — The Ahrimane can move about in the branches and limbs of trees or across tightropes with little fear of falling. All such Athletics rolls have their difficulties decreased by two.</p>
<p><strong>Strength of the Bear</strong> — This gives the Ahrimane two extra dots of Strength.</p>
<p><strong>Swiftness of the Stag</strong> — The Ahrimane can move at twice her normal running speed.</p>`,
        ru: `<p>Игрок тратит пункт крови и бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность 7). Если не указано иное, сила действует один ход за каждый успех. Ниже приведены примеры черт, но игрок и Рассказчик могут придумать и другие:</p>
<p><strong>Укус Бобра</strong> — укус Ахримана становится достаточно сильным и острым, чтобы перегрызть почти любое вещество (хотя дополнительного урона живым или неживым целям он не наносит).</p>
<p><strong>Окраска Хамелеона</strong> — Ахриман может менять цвет под окружающую обстановку (−2 к сложности всех бросков Скрытности, связанных с укрытием).</p>
<p><strong>Уши Зайца</strong> — Ахриман слышит, как кролик, и сложность бросков Восприятия, связанных со слухом, снижается на два.</p>
<p><strong>Глаз Сокола</strong> — Ахриман видит на большие расстояния, будто у него глаза сокола (−3 ко всем броскам Восприятия, связанным со зрением).</p>
<p><strong>Свирепость Пумы</strong> — все броски Смелости совершаются со сложностью −2.</p>
<p><strong>Чехарда</strong> — Ахриман может прыгать втрое выше и дальше обычного.</p>
<p><strong>Нюх Гончей</strong> — обоняние Ахримана гораздо острее, чем у смертного. Он может даже идти по следу по запаху броском <strong>Восприятие + Выживание</strong> (сложность определяет Рассказчик).</p>
<p><strong>Яд Змеи</strong> — укус Ахримана передаёт ядовитый токсин, наносящий живым жертвам два уровня урона за ход. Урон продолжается, пока токсин не выведут или не нейтрализуют или пока не закончится действие силы духа Ахримана.</p>
<p><strong>Стрекот Сверчка</strong> — даёт способность издавать раздражающий скрежещущий звук, достаточно громкий, чтобы оглушить окружающих. Цель получает +4 ко всем броскам Восприятия, связанным со слухом, на следующую сцену, если не преуспеет в броске Силы Воли (сложность 7).</p>
<p><strong>Равновесие Белки</strong> — Ахриман может передвигаться по ветвям деревьев или по натянутому канату почти без страха упасть. Сложность всех таких бросков Атлетики снижается на два.</p>
<p><strong>Сила Медведя</strong> — даёт Ахриману две дополнительные точки Силы.</p>
<p><strong>Быстрота Оленя</strong> — Ахриман может двигаться вдвое быстрее своей обычной скорости бега.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Engling Fury', ru: 'Ярость Энглинга' },
      description: {
        en: `<p>Spirits abound — supposedly everything, from one’s shirt to the very air, has one. The Ahrimane can take those spirits into herself, break them down, and refresh her own mental reserves. This destroys the spirit, but no repercussions have been reported.</p>`,
        ru: `<p>Духи повсюду — якобы он есть у всего, от рубашки до самого воздуха. Ахриман может вобрать этих духов в себя, расщепить их и восполнить свои душевные силы. Это уничтожает духа, но о каких-либо последствиях не сообщалось.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Intimidation</strong> (difficulty 8). Every success allows her to regain a point of Willpower, but each use of this power destroys another spirit.</p>`,
        ru: `<p>Игрок бросает <strong>Манипулирование + Запугивание</strong> (сложность 8). Каждый успех позволяет восстановить пункт Силы Воли, но каждое применение силы уничтожает ещё одного духа.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'The Wild Beast', ru: 'Дикий Зверь' },
      description: {
        en: `<p>The Ahrimane grows leaner, lithe, and strong. She hunches over slightly, her eyes become slitted and catlike, and she grows vicious claws on her hands. Her features become slightly feline, and in this form she is an even more formidable predator than usual. Animals react with fear to the Wild Beast, and mortals see her as a monster — if they see her at all.</p>`,
        ru: `<p>Ахриман становится худощавее, гибче и сильнее. Он слегка горбится, его глаза становятся узкими, кошачьими, а на руках вырастают острые когти. Его черты становятся слегка кошачьими, и в этом облике он ещё более грозный хищник, чем обычно. Животные реагируют на Дикого Зверя страхом, а смертные видят в нём чудовище — если вообще его видят.</p>`
      },
      system: {
        en: `<p>The change does not require a roll, but the player must spend two blood points. The change raises the vampire’s Strength by three, and Dexterity and Stamina each by two. Appearance falls to 0 and Manipulation is reduced by three. The vampire’s fangs inflict an extra die of damage, and she grows claws that inflict aggravated damage. The character can see in the dark, and all difficulties involving scent, hearing, and vision fall by two. The character can retain the Wild Beast form for a number of hours every night equal to her Willpower rating.</p>`,
        ru: `<p>Превращение не требует броска, но игрок должен потратить два пункта крови. Превращение повышает Силу вампира на три, а Ловкость и Выносливость — на два каждую. Внешность падает до 0, а Манипулирование снижается на три. Клыки вампира наносят дополнительный кубик урона, а на руках вырастают когти, наносящие аггравированный урон. Персонаж видит в темноте, а все сложности, связанные с обонянием, слухом и зрением, снижаются на два. Персонаж может сохранять облик Дикого Зверя каждую ночь число часов, равное его Силе Воли.</p>`
      }
    }
  ]
});
