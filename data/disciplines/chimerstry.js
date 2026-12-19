// chimerstry: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('chimerstry', {
  name: { en: 'Chimerstry', ru: 'Химерия' },
  clans: { en: 'Ravnos', ru: 'Равнос' },
  bloodlines: { en: 'Brahman, Ravnos Antitribu', ru: 'Брахманы, Равнос-антитрибу' },
  description: {
    en: `<p>The Ravnos are known as masters of illusion, although the reason why is lost to history. Rumors abound of Ravnos ghûls, rakshasas, and shapeshifters, but whatever its origins, Chimerstry remains a potent and powerful weapon for the Deceivers. The Discipline is, fundamentally, an art of conjuration that converts the vampire's will into phantoms that confound the senses and technology alike. Even vampires fall under the sway of the Ravnos' illusory world, unless they have a strong enough grasp of Auspex. The Ravnos often use this power to swindle and seduce their victims into acts that work out badly for the victim (but great for the Ravnos).</p>
<p>Illusions created by Chimerstry can be seen for what they are by a victim who "proves" the illusion's falsehood (e.g., a person who walks up to an illusory wall, expresses his disbelief in it, and puts his hand through it effectively banishes the illusion), and explicitly incredible illusions are seen as false immediately (e.g., dragons breathing fire or gravity working in reverse). Sometimes, frequent targets of Chimerstry end up attempting to disbelieve everything around them, leading to derangements (and, quite often, to the amusement of the Ravnos).</p>`,
    ru: `<p>Равнос известны как мастера иллюзий, хотя причина этого затерялась в истории. Ходят многочисленные слухи о гулях, ракшасах и оборотнях Равнос, но каково бы ни было происхождение Химерии, она остается грозным и могущественным оружием Обманщиков. Эта Дисциплина по своей сути является искусством наваждения, превращающим волю вампира в фантомы, способные обмануть и чувства, и технику. Даже вампиры попадают под чары иллюзорного мира Равнос, если только их владение Прорицанием недостаточно развито. Равнос часто используют эту способность, чтобы обманывать и соблазнять своих жертв на поступки, которые оборачиваются для жертв скверно (зато замечательно — для Равнос).</p>
<p>Иллюзии, созданные при помощи Химерии, могут быть распознаны жертвой, которая «доказывает» их ложность (например, человек, подошедший к иллюзорной стене, выразивший в неё неверие и просунувший сквозь неё руку, фактически рассеивает иллюзию), а явно невероятные иллюзии распознаются как фальшивые немедленно (например, огнедышащие драконы или гравитация, действующая в обратную сторону). Иногда жертвы, часто подвергающиеся воздействию Химерии, начинают пытаться не верить во всё вокруг себя, что ведет к психозам (и, нередко, к немалому развлечению Равнос).</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Ignis Fatuus', ru: 'Блуждающий Огонёк' },
      description: {
        en: `<p>The vampire may conjure a minor, static mirage that confounds one sense. For instance, he may evoke a sulfurous stench, the appearance of stigmata, or the shatter of broken glass. Note that though tactile illusions can be felt, they have no real substance; an invisible but tactile wall cannot confine anyone, and invisible razor-wire causes no real damage. Similarly, the vampire must know the characteristics of what he's creating. While it's easy enough to estimate what a knife wound might look like, falsifying a person's voice or a photograph of a childhood home requires knowledge of the details.</p>`,
        ru: `<p>Вампир может создать незначительный, статичный мираж, обманывающий одно чувство. Например, он может вызвать серный запах, видимость стигматов или звук бьющегося стекла. Следует отметить, что хотя осязательные иллюзии можно почувствовать, они лишены реальной субстанции; невидимая, но осязаемая стена не способна никого удержать, а невидимая колючая проволока не причиняет настоящего урона. Точно так же вампир должен знать характеристики того, что создает. Хотя довольно просто прикинуть, как выглядит ножевая рана, подделать чей-то голос или фотографию родного дома требует знания деталей.</p>`
      },
      system: {
        en: `<p>The player spends a point of Willpower for the vampire to create this illusion. The volume of smells, ambient lighting, smoke clouds, and the like are limited to roughly 20 cubic feet (half a cubic meter) per dot the vampire has in Chimerstry. The illusion lasts until the vampire leaves its vicinity (such as stepping out of the room) or until another person sees through it somehow. The Cainite may also end the illusion at any time with no effort.</p>`,
        ru: `<p>Игрок тратит пункт Силы Воли, чтобы вампир создал эту иллюзию. Объем запахов, рассеянного света, клубов дыма и тому подобного ограничен примерно половиной кубического метра за каждую точку Химерии, которой обладает вампир. Иллюзия длится до тех пор, пока вампир не покинет её окрестности (например, не выйдет из комнаты) или пока кто-нибудь не разоблачит её тем или иным образом. Каинит также может прекратить действие иллюзии в любой момент без каких-либо усилий.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Fata Morgana', ru: 'Фата Моргана' },
      description: {
        en: `<p>The Cainite can now create illusions that appeal to all the senses, though they remain static. For example, the vampire could make a filthy cellar appear as an opulent ballroom, though she could not create a glittering chandelier or a score of graceful dancers. Again, the illusion has no solid presence, though it's easy enough to fool an enraptured visitor with suggestions of what she might expect. A bucket of brackish water is as cool as chilled champagne, after all.</p>`,
        ru: `<p>Каинит теперь может создавать иллюзии, воздействующие на все чувства, хотя они по-прежнему остаются статичными. Например, вампир мог бы сделать грязный подвал похожим на роскошный бальный зал, но не смог бы создать сверкающую люстру или множество грациозных танцоров. Повторимся, иллюзия не имеет реального присутствия, хотя достаточно легко обмануть зачарованного гостя намёками на то, что он должен ожидать. Ведро солоноватой воды столь же прохладно, как охлажденное шампанское, в конце концов.</p>`
      },
      system: {
        en: `<p>The player spends a Willpower point and a blood point to create the illusion. These static images remain until dispelled, in much the same way that an Ignis Fatuus illusion does.</p>`,
        ru: `<p>Игрок тратит пункт Силы Воли и пункт крови, чтобы создать иллюзию. Эти статичные образы существуют до тех пор, пока не будут рассеяны, точно так же, как иллюзии, созданные при помощи Блуждающего Огонька.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Apparition', ru: 'Наваждение' },
      illustrationAlt: {
        en: 'A Ravnos raises her open palm as a translucent white horse leaps from a crumbling fresco into the ballroom.',
        ru: 'Вампирша из клана Равнос поднимает раскрытую ладонь, и с осыпающейся фрески в бальный зал выпрыгивает полупрозрачный белый конь.'
      },
      description: {
        en: `<p>Not really a power unto itself, Apparition allows a vampire to give motion to an illusion created with Ignis Fatuus or Fata Morgana. Thus, the Cainite could create the illusion of a living being, running water, fluttering drapes, or a roaring fire.</p>`,
        ru: `<p>Не являясь самостоятельной способностью как таковой, Наваждение позволяет вампиру придать движение иллюзии, созданной при помощи Блуждающего Огонька или Фата Морганы. Таким образом, Каинит может создать иллюзию живого существа, бегущей воды, развевающихся штор или ревущего пламени.</p>`
      },
      system: {
        en: `<p>The creator spends one blood point to make the illusion move in one significant way, or in any number of subtle ways. For example, the vampire could create the illusion of a lurking mugger lurching at her victim, or she could create the illusion of a desolate street, down which a chill wind blows trash while a streetlamp flickers and hums. Taking complicated actions besides maintaining the illusion — that is, anything that would require a dice roll — first requires success on a Willpower roll, resulting in the dissolution of the false construct if the roll fails.</p>
<p>Once the creator stops concentrating on the illusion, it can continue in simple, repetitive motions — roughly speaking, anything that can be described in a simple sentence, such as a guard walking back and forth in front of a steel door. After that, the vampire cannot regain control over the illusion — she can either allow it to continue moving as ordered, or let it fade as described under Ignis Fatuus.</p>`,
        ru: `<p>Создатель тратит один пункт крови, чтобы заставить иллюзию двигаться одним значительным образом, или любым количеством малозаметных способов. Например, вампир мог бы создать иллюзию затаившегося грабителя, бросающегося на жертву, или иллюзию пустынной улицы, по которой холодный ветер гоняет мусор, пока фонарь мерцает и гудит. Совершение сложных действий помимо поддержания иллюзии — то есть всего, что потребовало бы броска кубиков — прежде всего требует успешного броска Силы Воли; при неудачном броске ложная конструкция рассеивается.</p>
<p>Когда создатель прекращает концентрироваться на иллюзии, она может продолжать совершать простые, повторяющиеся движения — грубо говоря, всё, что можно описать простым предложением, например, охранник, расхаживающий взад и вперёд перед стальной дверью. После этого вампир не может вновь обрести контроль над иллюзией — он может либо позволить ей продолжать двигаться, как было задано, либо дать ей рассеяться, как описано в разделе «Блуждающий Огонёк».</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Permanency', ru: 'Постоянство' },
      description: {
        en: `<p>This power, also used in conjunction with Ignis Fatuus or Fata Morgana, allows a mirage to persist even when the vampire cannot see it. In this way, Ravnos often cloak their temporary havens in false trappings of luxury, or ward off trespassers with illusory guard dogs.</p>`,
        ru: `<p>Эта способность, также применяемая совместно с Блуждающим Огоньком или Фата Морганой, позволяет миражу существовать, даже когда вампир не может его видеть. Таким образом, Равнос часто укутывают свои временные убежища в фальшивое убранство роскоши или отпугивают незваных гостей иллюзорными сторожевыми псами.</p>`
      },
      system: {
        en: `<p>The vampire need only spend a blood point, and the illusion becomes permanent until dissolved (including "programmed" illusions like those created by Apparition).</p>`,
        ru: `<p>Вампиру достаточно потратить пункт крови, и иллюзия становится постоянной до тех пор, пока не будет рассеяна (включая «запрограммированные» иллюзии, подобные тем, что создаются при помощи Наваждения).</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Horrid Reality', ru: 'Ужасающая Реальность' },
      description: {
        en: `<p>Rather than create simple illusions, the vampire can now project hallucinations directly into a victim's mind. The target of these illusions believes completely that the images are real; a hallucinatory fire can burn him, an imaginary noose can strangle him, and an illusory wall can block him. This power affects only one person at a time; though others can see the illusion, it doesn't impact them in the same way. Other people can try to convince the victim that his terrors are not real, but he won't believe them. Note that targets with enough dots in Auspex can still attempt to roll for Seeing the Unseen.</p>`,
        ru: `<p>Вместо того чтобы создавать простые иллюзии, вампир теперь может проецировать галлюцинации прямо в разум жертвы. Цель этих иллюзий полностью верит в то, что образы реальны; галлюцинаторный огонь может обжечь его, воображаемая петля может задушить, а иллюзорная стена — преградить путь. Эта способность воздействует лишь на одного человека за раз; хотя другие могут видеть иллюзию, она не воздействует на них таким же образом. Окружающие могут попытаться убедить жертву, что её ужасы не реальны, но она им не поверит. Обратите внимание, что цели с достаточным количеством точек в Прорицании всё ещё могут попытаться совершить бросок «Узреть Незримое».</p>`
      },
      system: {
        en: `<p>A Horrid Reality illusion costs two Willpower points to set in motion and lasts for an entire scene (though its effects may last longer; see below). If the vampire is trying to injure his victim, his player must roll <strong>Manipulation + Subterfuge</strong> (difficulty of the victim's <strong>Perception + Self-Control/Instinct</strong>). Each success inflicts one health level of lethal damage on the victim that cannot be soaked — the Cainite assaults the victim's mind and perceptions, not his body. If the player wishes to inflict less damage or change it to bashing, he may announce a maximum amount of damage before rolling the dice. Secondary effects (such as frenzy rolls for illusory fire) may also occur.</p>
<p>The victim heals all his damage instantaneously if he can be convinced that the damage he took was illusory, but convincing him may take some doing, such as with at least two successes on a <strong>Charisma + Empathy</strong> roll (difficulty equal to the <strong>Manipulation + Subterfuge</strong> of the Cainite using Horrid Reality). The target must be convinced of the attack's illusory nature within 24 hours of its taking place, or it becomes too well established in his memory, and he will have to heal the damage using blood (if a vampire) or over time (if mortal).</p>
<p>This power cannot actually kill its victims (though a target with a heart condition may well die from fright). A victim "killed" by an illusory attack loses consciousness or enters torpor.</p>`,
        ru: `<p>Иллюзия Ужасающей Реальности стоит два пункта Силы Воли и длится целую сцену (хотя её последствия могут длиться дольше; см. ниже). Если вампир пытается ранить жертву, его игрок должен сделать бросок <strong>Манипулирование + Хитрость</strong> (сложность равна <strong>Восприятию + Самоконтролю/Инстинкту</strong> жертвы). Каждый успех наносит один уровень здоровья летального урона жертве, который невозможно поглотить — Каинит атакует разум и чувства жертвы, а не её тело. Если игрок желает нанести меньший урон или сделать его ударным, он может объявить максимальный объём урона перед броском кубиков. Также возможны побочные эффекты (такие как броски на безумие от иллюзорного пламени).</p>
<p>Жертва исцеляет весь полученный урон мгновенно, если её удаётся убедить, что полученные повреждения были иллюзорными, однако убедить её может быть непросто — для этого требуется не менее двух успехов в броске <strong>Харизма + Эмпатия</strong> (сложность равна <strong>Манипулированию + Хитрости</strong> Каинита, применившего Ужасающую Реальность). Цель должна быть убеждена в иллюзорной природе атаки в течение 24 часов после её применения, иначе ложные воспоминания слишком прочно укореняются в памяти, и жертве придётся исцелять урон при помощи крови (если вампир) или со временем (если смертный).</p>
<p>Эта способность не может по-настоящему убить жертву (хотя жертва с больным сердцем вполне может умереть от страха). Жертва, «убитая» иллюзорной атакой, теряет сознание или впадает в торпор.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'False Resonance', ru: 'Ложный Резонанс' },
      description: {
        en: `<p>Illusions of living or unliving beings are all well and good until someone decides to read the illusion's mind or its aura. The automatic failure to perceive any sense of the target's thoughts or emotions will usually be passed off as bad luck, lack of concentration, or whatever reason any Kindred might construct to explain why he didn't succeed in gleaning information through supernatural means. A vampire can use False Resonance to overlay auras and thoughts on illusions, as well as leave a trace that other emotionally resonant powers can detect later.</p>`,
        ru: `<p>Иллюзии живых или неживых существ хороши до тех пор, пока кто-нибудь не решит прочитать мысли иллюзии или её ауру. Автоматическая неспособность уловить какие-либо мысли или эмоции цели обычно списывается на невезение, недостаток концентрации или любую другую причину, которую Сородич мог бы придумать, чтобы объяснить свою неудачу в получении информации сверхъестественными средствами. Вампир может использовать Ложный Резонанс, чтобы наложить ауры и мысли на иллюзии, а также оставить след, который другие эмоционально чувствительные способности смогут обнаружить впоследствии.</p>`
      },
      system: {
        en: `<p>This power automatically applies to any other use of Chimerstry as the user wishes. In effect, any attempt to use Auspex, the Dementation power Eyes of Chaos, or similar sensory powers that generates five or fewer successes will detect an aura, thoughts, Demeanor or whatever the power would normally detect. Thoughts won't be exceptionally complex, and will relate to whatever is going on around the illusion in a mundane and simplistic way. Auras will consist of colors related to specific emotions (anger, sadness, hatred, love, and happiness) and will not show much complexity beyond that. Spirit's Touch can pick up the same emotional resonance until the next sunrise.</p>`,
        ru: `<p>Эта способность автоматически применяется к любому другому использованию Химерии по желанию пользователя. Фактически, любая попытка использовать Прорицание, способность Помешательства «Глаза Хаоса» или схожие сенсорные способности, набравшая пять или менее успехов, обнаружит ауру, мысли, Маску или то, что данная способность обычно обнаруживает. Мысли не будут исключительно сложными и будут касаться происходящего вокруг иллюзии обыденным и примитивным образом. Ауры будут состоять из цветов, соответствующих определённым эмоциям (гнев, печаль, ненависть, любовь, счастье) и не будут демонстрировать большей сложности. «Прикосновение Духа» может уловить тот же эмоциональный резонанс вплоть до следующего рассвета.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Fatuus Mastery', ru: 'Мастерство Иллюзий' },
      description: {
        en: `<p>A Ravnos with Fatuus Mastery has no restriction on how often she may use the first three levels (Ignis Fatuus, Fata Morgana, and Apparition) and can maintain or control illusions with minimal concentration or fatigue. Kindred who rely on the high cost of Chimerstry to limit a vampire's ability to use illusions are in for a very rude surprise when they encounter a Cainite with this power.</p>`,
        ru: `<p>Равнос, владеющий Мастерством Иллюзий, не имеет ограничений на частоту использования первых трёх уровней (Блуждающий Огонёк, Фата Моргана и Наваждение) и может поддерживать или контролировать иллюзии с минимальной концентрацией или усталостью. Сородичей, полагающихся на высокую стоимость Химерии как ограничитель способности вампира использовать иллюзии, ждёт весьма неприятный сюрприз, когда они столкнутся с Каинитом, владеющим этой способностью.</p>`
      },
      system: {
        en: `<p>Fatuus Mastery negates the Willpower and blood cost for using the first three levels of Chimerstry. In addition, the Kindred may direct movement for a number of illusions equal to his Intelligence without intense concentration. Furthermore, the character can maintain the illusion as long as it remains within his Willpower rating in miles (or about one and a half times that in kilometers), although he may not make it react to events around it if he has no way to perceive those events.</p>`,
        ru: `<p>Мастерство Иллюзий отменяет затраты Силы Воли и крови для использования первых трёх уровней Химерии. Кроме того, Сородич может управлять движением количества иллюзий, равного его Интеллекту, без интенсивной концентрации. Более того, персонаж может поддерживать иллюзию, пока та остаётся в пределах расстояния, равного значению его Силы Воли в милях (примерно полтора раза от этого значения в километрах), хотя он не сможет заставить её реагировать на происходящие вокруг события, если не имеет возможности эти события воспринимать.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Shared Nightmare', ru: 'Общий Кошмар' },
      description: {
        en: `<p>Even though Horrid Reality is visible to all onlookers, it can only inflict "damage" on one victim. With Shared Nightmare, a vampire can inflict her tormented visions on a crowd.</p>`,
        ru: `<p>Хотя Ужасающая Реальность видна всем наблюдателям, она может наносить «урон» лишь одной жертве. При помощи Общего Кошмара вампир может обрушить свои мучительные видения на целую толпу.</p>`
      },
      system: {
        en: `<p>To use this power, the player must spend two Willpower points, plus one blood point per target. The player rolls <strong>Manipulation + Subterfuge</strong> once, but compares the results against each target individually. The difficulty is still each victim's <strong>Perception + Self-Control/Instinct</strong>.</p>`,
        ru: `<p>Для использования этой способности игрок должен потратить два пункта Силы Воли плюс один пункт крови за каждую цель. Игрок делает один бросок <strong>Манипулирование + Хитрость</strong>, но сравнивает результат с каждой целью по отдельности. Сложность по-прежнему равна <strong>Восприятию + Самоконтролю/Инстинкту</strong> каждой жертвы.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Far Fatuus', ru: 'Дальний Мираж' },
      description: {
        en: `<p>This power allows a Kindred to project illusions to any area he can see or visualize. Under most circumstances, accomplishing this requires him to have visited the location in question before he can project illusions there. Although more difficult, a vampire may project illusions on the basis of a description, a photo, or a video clip.</p>`,
        ru: `<p>Эта способность позволяет Сородичу проецировать иллюзии в любую область, которую он может видеть или представить. В большинстве случаев для этого необходимо, чтобы вампир ранее посещал данное место. Хотя это сложнее, вампир может проецировать иллюзии на основе описания, фотографии или видеозаписи.</p>`
      },
      system: {
        en: `<p>The difficulty for using Far Fatuus depends on the user's familiarity with the location. The player must roll <strong>Perception + Subterfuge</strong> to affect the location. Once this roll is successful, the vampire may then use any other Chimerstry power on that location.</p>`,
        ru: `<p>Сложность использования Дальнего Миража зависит от степени знакомства пользователя с локацией. Игрок должен сделать бросок <strong>Восприятие + Хитрость</strong>, чтобы воздействовать на локацию. При успешном броске вампир может использовать любую другую способность Химерии в этом месте.</p>`
      },
      table: {
        headers: { en: ['Difficulty', 'Familiarity'], ru: ['Сложность', 'Степень знакомства'] },
        rows: {
          en: [
            ['6', 'As familiar as one\'s haven; currently viewing with Clairvoyance or Psychic Projection'],
            ['7', 'Visited three or more times'],
            ['8', 'Visited once; viewing on a live feed'],
            ['9', 'Described in detail; seen it in a video or have an undoctored photo']
          ],
          ru: [
            ['6', 'Так же знакомо, как собственное убежище; наблюдение при помощи Ясновидения или Духовной Проекции'],
            ['7', 'Посещалось три или более раз'],
            ['8', 'Посещалось один раз; наблюдение в прямой трансляции'],
            ['9', 'Описано в подробностях; видел в видеозаписи или имеет неотредактированную фотографию']
          ]
        }
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Suspension of Disbelief', ru: 'Подавление Недоверия' },
      description: {
        en: `<p>A Ravnos with this power can imbue her Chimerstry with a sense of reality that makes it easier for viewers to believe in the illusion. No matter how strange or surreal the illusion is, an onlooker will accept it as real. If the illusion is wildly unrealistic (fire-breathing dragons, a pack of aliens), once it is no longer in his sight, the observer will question what he saw and eventually deny the event ever happened. A vampire can also use this power to make something appear unbelievable, whether it's real or not. In this case, observers will write off what they're seeing as some kind of trick or hallucination.</p>`,
        ru: `<p>Равнос, владеющий этой способностью, может наделить свою Химерию чувством реальности, облегчающим зрителям веру в иллюзию. Каким бы странным или сюрреалистичным ни был мираж, наблюдатель примет его за реальность. Если иллюзия совершенно нереалистична (огнедышащие драконы, стая инопланетян), как только она покинет поле зрения наблюдателя, тот начнёт подвергать сомнению увиденное и в конце концов отвергнет произошедшее. Вампир также может использовать эту способность, чтобы заставить нечто выглядеть невероятным, будь то реальным или нет. В таком случае наблюдатели спишут увиденное на какой-то трюк или галлюцинацию.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Subterfuge</strong> (difficulty 7). The number of successes determines how many witnesses are affected. If the player uses the power to make something look unbelievable, Auspex will show the thing in question to be an illusion unless the Auspex rating is not high enough to penetrate the Kindred's Chimerstry.</p>`,
        ru: `<p>Игрок делает бросок <strong>Манипулирование + Хитрость</strong> (сложность 7). Количество успехов определяет, сколько свидетелей будет затронуто. Если игрок использует способность, чтобы заставить нечто выглядеть невероятным, Прорицание покажет объект как иллюзию, если только значение Прорицания недостаточно высоко, чтобы пробить Химерию Сородича.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Five people'],
            ['2 successes', '10 people'],
            ['3 successes', '25 people'],
            ['4 successes', '50 people'],
            ['5 successes', 'Everyone who can see it']
          ],
          ru: [
            ['1 успех', 'Пять человек'],
            ['2 успеха', '10 человек'],
            ['3 успеха', '25 человек'],
            ['4 успеха', '50 человек'],
            ['5 успехов', 'Все, кто может это видеть']
          ]
        }
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Synesthesia', ru: 'Синестезия' },
      description: {
        en: `<p>A Cainite who masters this power can shuffle others' senses around to suit his preferences. He can select one target and inflict a serious, disorienting, and all-encompassing case of synesthesia upon her, making it impossible for her to interact meaningfully with the real world for the power's duration. The vampire has complete control over how the target's senses work and can manipulate them to suit. For example, he may decide that she smells all sounds as varieties of nauseating stenches, or more subtly, he may exchange pain for pleasure. Used against a crowd, sensations are randomly shuffled, so one man will see what the woman next to him sees, but hears what the man 15 feet behind him hears and feels what the child a block away feels. The end result is extremely disorienting for all victims.</p>`,
        ru: `<p>Каинит, овладевший этой способностью, может перетасовывать чужие чувства по своему усмотрению. Он может выбрать одну цель и наложить на неё серьёзный, дезориентирующий и всеобъемлющий приступ синестезии, лишая её возможности осмысленно взаимодействовать с реальным миром на время действия способности. Вампир полностью контролирует, как работают чувства цели, и может манипулировать ими по желанию. Например, он может решить, что жертва ощущает все звуки как разновидности тошнотворной вони, или, более тонко, может поменять местами боль и удовольствие. При использовании против толпы ощущения перетасовываются случайным образом: один человек видит то, что видит стоящая рядом женщина, но слышит то, что слышит мужчина в пяти метрах позади него, и чувствует то, что ощущает ребёнок в квартале от него. Конечный результат крайне дезориентирует всех жертв.</p>`
      },
      system: {
        en: `<p>When used against a single victim, the player must spend one Willpower point and roll <strong>Manipulation + Intimidation</strong> (difficulty is victim's current Willpower points). For use against crowds, the difficulty is 7, and the power affects everyone within the vampire's line of sight and subtracts one point from Perception per success rolled. Victims whose Perception has been reduced to zero can only sit down and wait for the disorientation to end. Duration against a single victim is determined below. Against a crowd, the power persists until sunrise.</p>`,
        ru: `<p>При использовании против одной жертвы игрок должен потратить один пункт Силы Воли и сделать бросок <strong>Манипулирование + Запугивание</strong> (сложность равна значению временной Силы Воли жертвы). При использовании против толпы сложность равна 7, и способность воздействует на всех в поле зрения вампира, вычитая одну точку Восприятия за каждый набранный успех. Жертвы, чьё Восприятие снижено до нуля, могут лишь сесть и ждать окончания дезориентации. Длительность воздействия на одну жертву определяется по таблице ниже. Против толпы способность действует до рассвета.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One week'],
            ['2 successes', 'One month'],
            ['3 successes', 'Six months'],
            ['4 successes', 'One year'],
            ['5 successes', 'Permanent']
          ],
          ru: [
            ['1 успех', 'Одна неделя'],
            ['2 успеха', 'Один месяц'],
            ['3 успеха', 'Шесть месяцев'],
            ['4 успеха', 'Один год'],
            ['5 успехов', 'Навсегда']
          ]
        }
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Mayaparisatya', ru: 'Майяпарисатья' },
      description: {
        en: `<p>This expression of Chimerstry allows the Cainite to directly alter or create real objects or creatures, although such changes are of finite duration. A vampire with this power can transform the air around a rival Kindred into fire or render a locked door insubstantial. A more harrowing use of this power enables the vampire to force an object out of existence by transforming it into nothing more than a wisp of its former reality.</p>`,
        ru: `<p>Это проявление Химерии позволяет Каиниту непосредственно изменять или создавать реальные объекты или существ, хотя подобные изменения имеют ограниченную продолжительность. Вампир, обладающий этой способностью, может превратить воздух вокруг Сородича-соперника в пламя или сделать запертую дверь бесплотной. Ещё более пугающее применение этой способности позволяет вампиру удалить объект из существования, превратив его в не более чем призрачный отголосок прежней реальности.</p>`
      },
      system: {
        en: `<p>To use this power, the player must spend 10 blood points and one permanent Willpower point and roll <strong>Manipulation + Subterfuge</strong>. Difficulty for the roll is 6 for affecting inanimate objects, and the victim's Willpower rating for affecting characters. This power can affect anything within miles (kilometers) of the vampire, as long as the character is aware of the target in some way. If used with Far Fatuus, the effects are centered on the chosen location. This power can affect a number of conscious targets equal to the Kindred's Willpower per use.</p>
<p>When dealing with inanimate objects, the number of successes determines how drastic the alteration may be. No matter how many successes the player rolls, the duration is always a scene. This power can affect any objects of a type within the vampire's targeted area.</p>`,
        ru: `<p>Для использования этой способности игрок должен потратить 10 пунктов крови и одну точку постоянной Силы Воли, а затем сделать бросок <strong>Манипулирование + Хитрость</strong>. Сложность броска равна 6 для воздействия на неодушевлённые предметы и значению Силы Воли жертвы для воздействия на персонажей. Эта способность может воздействовать на всё в пределах нескольких километров от вампира, при условии, что персонаж каким-либо образом осведомлён о цели. При использовании вместе с Дальним Миражом эффекты сосредоточены на выбранной локации. Эта способность может воздействовать на количество сознательных целей, равное значению Силы Воли Сородича за одно применение.</p>
<p>При воздействии на неодушевлённые предметы количество успехов определяет, насколько радикальным может быть изменение. Независимо от количества набранных успехов, длительность эффекта всегда равна одной сцене. Эта способность может воздействовать на любые предметы данного типа в пределах целевой области вампира.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Render an object harmless (swords won\'t cut, firearms won\'t shoot), create a large volume of obscuring smoke'],
            ['2 successes', 'Change an object into another object (turn candles into tarantulas, etc.)'],
            ['3 successes', 'Render the object insubstantial, make smoke solid'],
            ['4 successes', 'Cause drastic changes (stone becomes highly flammable)'],
            ['5 successes', 'Cause the environment to behave illogically (gravity twists sideways, rivers stand still as hills flow upward)'],
            ['6+ successes', 'Delete any offending material objects from existence. This effect is permanent (to use this on conscious targets, follow the system described below).']
          ],
          ru: [
            ['1 успех', 'Сделать предмет безвредным (мечи не режут, огнестрельное оружие не стреляет), создать большой объём непроглядного дыма'],
            ['2 успеха', 'Превратить один предмет в другой (свечи в тарантулов и т. д.)'],
            ['3 успеха', 'Сделать предмет бесплотным, сделать дым твёрдым'],
            ['4 успеха', 'Вызвать радикальные изменения (камень становится крайне горючим)'],
            ['5 успехов', 'Заставить окружение вести себя нелогично (гравитация поворачивается вбок, реки застывают, а холмы текут вверх)'],
            ['6+ успехов', 'Стереть любые неугодные материальные объекты из существования. Этот эффект перманентен (для воздействия на разумные цели используйте систему, описанную ниже).']
          ]
        }
      },
      systemPost: {
        en: `<p>When using the power on conscious targets, consult the table above for alterations (such as forcing the victim into another form or transforming her into a different substance). If using the power to negate the victim's existence, the power inflicts two levels of unsoakable aggravated damage per success. If the power doesn't kill the victim, subtract one dot of Strength and Stamina per success. The damage must be healed normally, but the lost Attributes return at the end of the scene. Victims of this power look hazy and insubstantial. Victims destroyed with this power simply vanish.</p>`,
        ru: `<p>При использовании способности на разумные цели, обратитесь к таблице выше для получения информации об изменениях (например, при превращении жертвы в другую форму или в другое вещество). Если способность используется для уничтожения жертвы, она наносит два уровня непоглощяемого аггравированного урона за каждый успех. Если способность не убивает жертву, за каждый успех вычитайте одну точку Силы и Выносливости. Урон должен быть восстановлен обычным способом, но потерянные Атрибуты возвращаются в конце сцены. Жертвы этой способности выглядят расплывчатыми и неосязаемыми. Жертвы, уничтоженные этой способностью, просто исчезают.</p>`
      }
    }
  ]
});
