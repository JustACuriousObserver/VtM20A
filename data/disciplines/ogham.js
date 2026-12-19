// ogham: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('ogham', {
  name: { en: 'Ogham', ru: 'Огам' },
  clans: { en: 'Lhiannan', ru: 'Лианнан' },
  description: {
    en: `<p>The Ogham Discipline is only found among the Lhiannan bloodline; they do not (some say cannot) share its secrets with those who do not suffer from their line’s curse. All Lhiannan share a splinter of a dark, once-vast, and powerful forest spirit. Ogham allows them to tap into that spirit’s power, and into its communion with free spirits of its ilk.</p>
<p>Ogham is a limited form of blood magic; it is neither as flexible nor as powerful as Tremere Thaumaturgy, nor other Clans’ blood sorcery, but within the bounds set by the Lhiannan’s territorial nature it is quite powerful. Ogham is strongest within a Lhiannan’s home territory. More than 50 miles (80 km) from her home territory, the difficulty of using Ogham increases by one across the board, as the Lhiannan’s own spirit-shard comes into conflict with unfamiliar local spirit life.</p>`,
    ru: `<p>Дисциплина Огам встречается только у линии крови Лианнан; они не делятся (а некоторые говорят — не могут делиться) её тайнами с теми, кто не несёт проклятия их линии. Все Лианнан носят в себе осколок тёмного, некогда огромного и могущественного лесного духа. Огам позволяет им черпать силу этого духа и его общность со свободными духами того же рода.</p>
<p>Огам — ограниченная форма магии крови: она не так гибка и не так могущественна, как Тауматургия Тремер или кровавое чародейство других кланов, но в пределах, заданных привязанностью Лианнан к своей территории, она весьма сильна. Сильнее всего Огам на родной территории Лианнан. Дальше 80 км от родной территории сложность применения Огама повышается на один во всех случаях, поскольку собственный осколок духа Лианнан вступает в конфликт с незнакомой местной духовной жизнью.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Consecrate the Grove', ru: 'Освящение Рощи' },
      illustrationAlt: {
        en: 'A Lhiannan drips blood in a spiral onto the moss. Oak roots coil around a woodcutter’s legs and pull him off balance.',
        ru: 'Лианнан каплями крови выводит спираль на мху. Корни дуба оплетают ноги дровосека и сбивают его с ног.'
      },
      description: {
        en: `<p>The Lhiannan with this ability can use the power of her blood to awaken the spirits of plant life in her territory; they will act in her defense against any unwelcome intruder. Roots tangle feet, grass grasps at boots, trees sway unnaturally in foes’ way, and so on. Typically the Lhiannan slits a wrist and whirls in place, or stabs a palm and walks a spiral pattern through the foliage that she wishes to awaken.</p>`,
        ru: `<p>Лианнан с этой способностью может силой своей крови пробуждать духов растений на своей территории, и те защищают её от любых незваных гостей. Корни опутывают ноги, трава цепляется за сапоги, деревья неестественно раскачиваются на пути врагов и т. д. Обычно Лианнан вскрывает себе запястье и кружится на месте или прокалывает ладонь и проходит по спирали через зелень, которую хочет пробудить.</p>`
      },
      system: {
        en: `<p>The player spends from one to three blood points, and the character must undertake the process described above. One blood point rouses the plant life in a 10-foot (3-meter) diameter; two blood points doubles that to 20 feet (6 meters); three makes it 40 feet (12 meters). Tracing the desired area takes one turn per blood point spent.</p>
<p>When the blood has been sown, the player rolls <strong>Charisma + Survival</strong> (difficulty 6). If the roll garners even one success, the plant life animates as the local spirit world is roused to action. Enemies in the area suffer a -2 to all dice pools from distraction and physical interference. Additionally, interlopers must make a <strong>Stamina + Athletics</strong> roll to avoid three dice of bashing damage from the local flora (provided the local plant life is capable of such damage; trees and brambles probably are, but a grassy meadow doesn’t contain the kind of flora necessary for such an assault). Botching this roll causes the plants to turn on the Lhiannan instead.</p>
<p>This power lasts for one scene.</p>`,
        ru: `<p>Игрок тратит от одного до трёх пунктов крови, а персонаж должен проделать описанное выше. Один пункт крови пробуждает растения на площади диаметром 3 метра; два пункта удваивают её до 6 метров; три — до 12 метров. Обход нужной площади занимает один ход за каждый потраченный пункт крови.</p>
<p>Когда кровь посеяна, игрок бросает <strong>Обаяние + Выживание</strong> (сложность 6). Если бросок даёт хотя бы один успех, растения оживают: местный мир духов пробуждается к действию. Враги в этой области получают −2 ко всем пулам кубиков из-за отвлечения и физических помех. Кроме того, чужаки должны совершить бросок <strong>Выносливость + Атлетика</strong>, чтобы избежать трёх кубиков ударного урона от местной флоры (если местные растения способны на такой урон: деревья и колючие кусты, вероятно, да, а на травянистом лугу подходящей для такого нападения флоры нет). Провал этого броска обращает растения против самой Лианнан.</p>
<p>Сила действует одну сцену.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Crimson Woad', ru: 'Багровая Вайда' },
      description: {
        en: `<p>The Lhiannan traces mystical runes or script on her own body in vitae, inviting spirits of war to infuse her and gird her for battle. While so imbued, she ignores many wounds and retains greater control of her mind as the spirits direct her Beast. The Lhiannan can also lash out at her enemies with a fierce, blood-borne attack.</p>`,
        ru: `<p>Лианнан чертит на своём теле витэ мистические руны или письмена, приглашая духов войны вселиться в неё и подготовить к бою. Пока они в ней, она не замечает многих ран и лучше владеет рассудком, поскольку духи направляют её Зверя. Лианнан может также обрушить на врагов яростную атаку, несомую кровью.</p>`
      },
      system: {
        en: `<p>The character spends one scene tracing the woad on her body; this costs one blood point. The player then rolls <strong>Intelligence + Occult</strong> (difficulty 7). Each success enables the character to ignore one die of wound penalties from injury. It also subtracts one from the difficulty to avoid frenzy or Rötschreck. This ability lasts through one scene. Additionally, if the character receives more than four health levels of damage, the mystic inscriptions are ruined, and the spirits flee her body.</p>
<p>The Lhiannan may also lash out at her enemies, adding the fury of the woad to her attack. The player may add the number of successes achieved on the above roll to the number of dice rolled for damage for a single close-combat attack (this ability can only be used once per application of Crimson Woad).</p>`,
        ru: `<p>Персонаж тратит одну сцену, нанося вайду на тело; это стоит один пункт крови. Затем игрок бросает <strong>Интеллект + Оккультные Знания</strong> (сложность 7). Каждый успех позволяет персонажу не учитывать один кубик штрафа за раны. Он также снижает на один сложность сопротивления Безумию или Рётшреку. Способность действует одну сцену. Кроме того, если персонаж получает больше четырёх уровней урона, мистические письмена разрушаются, и духи покидают её тело.</p>
<p>Лианнан может также обрушиться на врагов, добавив к атаке ярость вайды. Игрок может прибавить число успехов из броска выше к числу кубиков урона одной атаки в ближнем бою (эту способность можно применить только раз за одно применение Багровой Вайды).</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Inscribe the Curse', ru: 'Начертание Проклятия' },
      description: {
        en: `<p>The Lhiannan inscribes the name of an enemy on her body in vitae, in whatever language or set of symbols she likes. When the name is so inscribed and the Lhiannan’s enemy can see it, baleful spirits become bound to the name and enact a curse upon that enemy. The curse takes effect the moment the victim sees his name scrawled in blood.</p>`,
        ru: `<p>Лианнан пишет на своём теле витэ имя врага, на любом языке или любыми символами. Когда имя начертано и враг Лианнан его видит, к имени привязываются злобные духи и насылают на этого врага проклятие. Проклятие действует с того момента, как жертва видит своё имя, написанное кровью.</p>`
      },
      system: {
        en: `<p>The player spends three blood points. The Lhiannan must write the foe’s name in blood, and it must be displayed on a part of her body visible to intended target in order for Inscribe the Curse to take effect. The player chooses which curse to enact on the target from the list below; the curse takes effect as soon as the target sees his name. He does not need to understand the language used, but if he can comprehend it, he may resist the curse with a <strong>Wits + Occult</strong> roll (difficulty 8).</p>
<p>The curses described below expire when the glyph is erased, worn off, or defaced by the Lhiannan’s taking four or more health levels of damage. The curse works differently depending on where the Lhiannan inscribes the target’s name.</p>
<p><strong>Body:</strong> Inscribe the name on arms, legs, or belly. The victim’s body becomes ill and weak (+2 to all difficulties on Physical rolls, and all wound penalties are increased by one die) or, in the case of Cainites, the victim cannot use blood other than the one point per day necessary to remain active.</p>
<p><strong>Mind:</strong> Inscribe the name across the forehead. The foe becomes confused as parts of his mind become disconnected from one another; he must spend one Willpower point in order to attempt any Knowledge roll or use any magical ability or Discipline (other than Celerity, Fortitude, or Potence). This Willpower doesn’t buy him a success on that roll; it simply allows him to make it.</p>
<p><strong>Voice:</strong> Inscribe the name on the throat. The victim loses the power of speech; he can grunt or moan, but cannot say any words.</p>
<p><strong>Soul:</strong> Inscribe the name down the sternum and over the heart. The subject loses his will to resist the Beast: difficulties to avoid frenzy are increased by two. Nonvampires are overcome by fear. The target must flee the Lhiannan’s territory unless he succeeds in a Courage roll (difficulty 8).</p>`,
        ru: `<p>Игрок тратит три пункта крови. Лианнан должна написать имя врага кровью, и, чтобы Начертание Проклятия подействовало, оно должно быть на видимой намеченной цели части её тела. Игрок выбирает, какое проклятие наслать на цель, из списка ниже; проклятие действует, как только цель видит своё имя. Ей не нужно понимать язык, но если она его понимает, то может сопротивляться проклятию броском <strong>Сообразительность + Оккультные Знания</strong> (сложность 8).</p>
<p>Описанные ниже проклятия заканчиваются, когда знак стирают, он стирается сам или его портит то, что Лианнан получает четыре или больше уровня урона. Проклятие действует по-разному в зависимости от того, где Лианнан пишет имя цели.</p>
<p><strong>Тело:</strong> имя пишется на руках, ногах или животе. Тело жертвы становится больным и слабым (+2 к сложности всех Физических бросков, а все штрафы за раны увеличиваются на один кубик), а если жертва — Каинит, она не может тратить кровь, кроме одного пункта в сутки, нужного, чтобы оставаться активной.</p>
<p><strong>Разум:</strong> имя пишется поперёк лба. Враг теряется, поскольку части его разума отсоединяются друг от друга; он должен тратить пункт Силы Воли, чтобы попытаться совершить любой бросок Знания или применить любую магическую способность или Дисциплину (кроме Стремительности, Стойкости и Могущества). Эта Сила Воли не даёт ему успеха в броске, а лишь позволяет его совершить.</p>
<p><strong>Голос:</strong> имя пишется на горле. Жертва теряет дар речи; она может хрипеть или стонать, но не может произнести ни слова.</p>
<p><strong>Душа:</strong> имя пишется вдоль грудины и над сердцем. Субъект теряет волю сопротивляться Зверю: сложность сопротивления Безумию повышается на два. Не-вампиров охватывает страх. Цель должна бежать с территории Лианнан, если не преуспеет в броске Смелости (сложность 8).</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Moon and Sun', ru: 'Луна и Солнце' },
      description: {
        en: `<p>The life of a Cainite is dominated by two celestial bodies: the sun, which she must fear and hate; and the moon, her only safe source of light. A Lhiannan can trace ancient sigils of those two orbs on her body to gain gifts – the spirit of the moon, ever the vampire’s friend, blesses her by its current phase, while the sun’s spirit wards off some of that orb’s fiery curse.</p>`,
        ru: `<p>Жизнью Каинита правят два небесных светила: солнце, которого он должен бояться и ненавидеть, и луна, его единственный безопасный источник света. Лианнан может начертать на своём теле древние знаки этих двух светил, чтобы получить дары: дух луны, вечный друг вампира, благословляет её в соответствии со своей текущей фазой, а дух солнца отводит часть огненного проклятия этого светила.</p>`
      },
      system: {
        en: `<p>The player spends three blood points. The Lhiannan inscribes the desired sigil on her body over the course of 15 minutes. The sigil can be inscribed anywhere, but must be exposed. The character may choose to inscribe both the moon and the sun, but each symbol requires the blood expenditure and 15 minutes to trace it. She can also inscribe these sigils on any voluntary subject.</p>
<p>The sun emblem protects a vampire from the worst effects of fire and sunlight. So long as the symbol remains on the character’s body, the player makes a Stamina roll (difficulty 8) when afflicted by fire or sunlight. If the roll is successful, the damage is considered lethal and the player may roll to soak it normally. This roll must be made every time the character faces such damage.</p>
<p>The moon emblem adds one to the difficulties of Self-Control/Instinct rolls to avoid frenzy (but not Courage rolls to avoid Rötschreck). Other effects of the moon emblem depend on the current phase of the moon:</p>
<p><strong>New Moon:</strong> Add one die to Dexterity and Stealth dice pools.</p>
<p><strong>Crescent Moon:</strong> Add one die to Wits and Occult dice pools.</p>
<p><strong>Half Moon:</strong> Add one die to Perception and Subterfuge dice pools.</p>
<p><strong>Gibbous Moon:</strong> Add one die to Charisma and Expression dice pools.</p>
<p><strong>Full Moon:</strong> Add one die to Strength and Brawl dice pools.</p>`,
        ru: `<p>Игрок тратит три пункта крови. Лианнан чертит нужный знак на теле в течение 15 минут. Знак можно начертить где угодно, но он должен быть открыт. Персонаж может начертить и луну, и солнце, но каждый символ требует траты крови и 15 минут. Она может также чертить эти знаки на любом добровольце.</p>
<p>Знак солнца защищает вампира от худших последствий огня и солнечного света. Пока символ остаётся на теле персонажа, игрок при уроне от огня или солнечного света бросает Выносливость (сложность 8). При успехе урон считается летальным, и игрок может поглощать его как обычно. Этот бросок нужно совершать каждый раз, когда персонаж получает такой урон.</p>
<p>Знак луны прибавляет один к сложности бросков Самоконтроля/Инстинкта для сопротивления Безумию (но не к броскам Смелости для сопротивления Рётшреку). Прочие эффекты знака луны зависят от текущей фазы луны:</p>
<p><strong>Новолуние:</strong> +1 кубик к пулам Ловкости и Скрытности.</p>
<p><strong>Растущий серп:</strong> +1 кубик к пулам Сообразительности и Оккультных Знаний.</p>
<p><strong>Половина луны:</strong> +1 кубик к пулам Восприятия и Хитрости.</p>
<p><strong>Выпуклая луна:</strong> +1 кубик к пулам Обаяния и Самовыражения.</p>
<p><strong>Полнолуние:</strong> +1 кубик к пулам Силы и Борьбы.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Drink Dry the Earth', ru: 'Испить Землю Досуха' },
      description: {
        en: `<p>The spirit within every Lhiannan is drawn to sites of mystical energy, whether ancient stone circles, faerie rings, or dragon tracks. That spirit-shard can wrest spiritual energy out of those places of power and use it to aid the Lhiannan. A word of caution, however: stealing too much power from any mystical site renders it barren and lifeless, much as if the Cainite had consumed the very blood of the Earth. Also, wizards and werewolves frequent these same sites, and destroying these places can rouse their ire.</p>`,
        ru: `<p>Дух внутри каждой Лианнан тянется к местам мистической силы, будь то древние каменные круги, круги фей или драконьи тропы. Этот осколок духа может вырвать духовную энергию из таких мест силы и использовать её в помощь Лианнан. Однако нужно быть осторожным: если забрать у мистического места слишком много силы, оно становится бесплодным и безжизненным, будто Каинит выпил саму кровь Земли. Кроме того, эти же места посещают маги и оборотни, и разрушение таких мест может вызвать их гнев.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Perception + Occult</strong> (difficulty 8). One success determines if a given location is a suitable site (a decision generally left in the Storyteller’s hands, though a Lhiannan with a high Domain Background may have such a site within her holdings). Two or more successes on this roll grants a rough idea of the site’s power on a scale of 1 to 5. If the character wishes to tap the power of that location, she must spend a scene and one blood point marking various parts of the site with sigils of power, keys for her spirit-shard to unlock the location’s energies.</p>
<p>Once the site is prepared, the player makes a second, reflexive <strong>Perception + Occult</strong> roll (difficulty 7). Any successes beyond the site’s power rating are ignored. For each success, the player gains two dice, which she may add to any dice pools (except those to avoid frenzy or Rötschreck) for the remainder of the scene. These dice are gone when used, but the character may tap the same location again from turn to turn. The player must make the <strong>Perception + Occult</strong> roll each time. Each “drink” of the site’s energies depletes it, however, as described below.</p>
<p>The Lhiannan’s spirit-shard is a greedy thing, wearing as it does the garb of a Cainite’s Beast, and drinks the site’s energies recklessly. A Lhiannan can only garner a number of successes equal to 10 times the site’s power rating, after which point the area turns into a barren wasteland, incapable of sustaining life. This sort of activity in particular is certain to attract the attention of Lupines or wizards. A site may replenish itself over a period of years. However, a site that is tapped with Drink Dry the Earth at any point during the year is unable to replenish lost dice at all that year, and if the site is completely drained, it is irrevocably dead.</p>`,
        ru: `<p>Игрок бросает <strong>Восприятие + Оккультные Знания</strong> (сложность 8). Один успех показывает, подходит ли место (обычно это решает Рассказчик, хотя у Лианнан с высокой Предысторией «Владения» такое место может быть в её землях). Два или больше успехов дают примерное представление о силе места по шкале от 1 до 5. Если персонаж хочет зачерпнуть силу этого места, он должен потратить сцену и один пункт крови, помечая разные части места знаками силы — ключами, которыми её осколок духа отпирает энергии места.</p>
<p>Когда место подготовлено, игрок совершает второй, рефлекторный бросок <strong>Восприятие + Оккультные Знания</strong> (сложность 7). Успехи сверх рейтинга силы места не учитываются. Каждый успех даёт игроку два кубика, которые он может добавлять к любым пулам кубиков (кроме бросков сопротивления Безумию или Рётшреку) до конца сцены. Использованные кубики пропадают, но персонаж может черпать из того же места снова ход за ходом. Каждый раз игрок должен совершать бросок <strong>Восприятие + Оккультные Знания</strong>. Однако каждый «глоток» энергий истощает место, как описано ниже.</p>
<p>Осколок духа Лианнан — жадное существо, ведь он носит облачение Зверя Каинита, и пьёт энергии места безрассудно. Лианнан может набрать лишь число успехов, равное рейтингу силы места, умноженному на 10, после чего местность превращается в бесплодную пустошь, неспособную поддерживать жизнь. Такая деятельность особенно наверняка привлечёт внимание люпинов или магов. Место может восстановиться за несколько лет. Однако место, из которого черпали Испить Землю Досуха хотя бы раз за год, в этот год вовсе не восстанавливает потерянные кубики, а полностью истощённое место мертво безвозвратно.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Inscribe the Forgotten Names', ru: 'Начертание Забытых Имён' },
      description: {
        en: `<p>When the Lhiannan reaches this level of Ogham, she reverses the relationship between herself and her spirit-shard and can dominate and extract information from it. The Lhiannan’s ancient spirit knows the names of many mythical beings, and it can be bludgeoned into giving the Lhiannan one of those names so that she may invoke such a creature. These beings are dangerous, and not to be trifled with. Many are on a par with Methuselahs.</p>
<p>Inscribe the Forgotten Names allows its wielder to communicate with the being she summons, but it does not give her domination or control over that creature. She must appease it in whatever manner she can, and hope that it does not take offense at being called up.</p>`,
        ru: `<p>Достигнув этого уровня Огама, Лианнан меняет местами себя и свой осколок духа и может подчинять его и выведывать у него сведения. Древний дух Лианнан знает имена многих мифических существ, и его можно силой заставить открыть Лианнан одно из этих имён, чтобы она могла призвать такое существо. Эти существа опасны, и шутить с ними не стоит. Многие из них не уступают Мафусаилам.</p>
<p>Начертание Забытых Имён позволяет общаться с призванным существом, но не даёт власти над ним или контроля. Лианнан должна задобрить его как сумеет и надеяться, что оно не оскорбится тем, что его призвали.</p>`
      },
      system: {
        en: `<p>The player spends three blood points. The Lhiannan must spend one half hour undisturbed as blood oozes from her skin to sate the spirit-shard’s hunger. At the end of this time, the player rolls <strong>Intelligence + Occult</strong> (difficulty 9, or 8 if the character has summoned this particular being before). If the roll succeeds, a powerful creature arrives in the immediate vicinity before the end of the current scene.</p>
<p>The Storyteller is free to assign game statistics to any creature summoned. Such creatures have their own desires and demands, and many do not take kindly to being called.</p>`,
        ru: `<p>Игрок тратит три пункта крови. Лианнан должна полчаса провести без помех, пока кровь сочится из её кожи, утоляя голод осколка духа. По истечении этого времени игрок бросает <strong>Интеллект + Оккультные Знания</strong> (сложность 9 или 8, если персонаж уже призывал это существо). При успехе могущественное существо появляется поблизости до конца текущей сцены.</p>
<p>Рассказчик вправе назначить призванному существу любые игровые характеристики. У таких существ свои желания и требования, и многие из них не любят, когда их призывают.</p>`
      }
    }
  ]
});
