// presence: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('presence', {
  name: { en: 'Presence', ru: 'Присутствие' },
  clans: { en: 'Brujah, Followers of Set, Toreador, Ventrue', ru: 'Бруха, Последователи Сета, Тореадор, Вентру' },
  bloodlines: { en: 'Ahrimanes, Angellis Ater, Baali, Brujah Antitribu, Daitya, Daughters of Cacophony, Lhiannan, Serpents of the Light, Telyavelic Tremere, Tlacique, Toreador Antitribu, True Brujah, Ventrue Antitribu, Warrior Setites', ru: 'Ангеллис Атер, Ахриманы, Баали, Бруха-антитрибу, Вентру-антитрибу, Дайтья, Дочери Какофонии, Змеи Света, Истинные Бруха, Лианнан, Сетиты-воины, Тельявельские Тремеры, Тласике, Тореадор-антитрибу' },
  description: {
    en: `<p>Presence is the Discipline of emotional manipulation. Vampires with this power can inspire passionate fervor or unreasoning terror in mortals and Kindred alike. In addition, unlike most Disciplines, some of Presence's powers can be used on entire crowds at one time. Presence can transcend race, religion, gender, class, and (most importantly) supernatural nature. As such, this subtle power is one of the most useful Disciplines a vampire can possess.</p>
<p>Anyone can resist Presence for one scene by spending a Willpower point and succeeding on a Willpower roll (difficulty 8), but the affected individual must keep spending points until he is no longer in the presence of the vampire (or, in the case of Summon, until the effect wears off). Vampires three or more Generations lower than the wielder need only spend a single Willpower to ignore the Presence for an entire night and need not roll Willpower to do so.</p>
<p>The major drawback of Presence is that it controls only the emotions. It causes others to feel a certain way toward the vampire, but does not give her outright control over them. While people weigh strongly the orders that the vampire declares, their minds are still their own. Suicidal or ridiculous directives don't sound any more sensible just because the person giving them is unusually fascinating. Still, inspired eloquence or significant wealth used in combination with this Discipline can enable the vampire to urge others along a desired course.</p>
<p>The <strong>Brujah</strong>, <strong>Followers of Set</strong>, <strong>Toreador</strong>, and <strong>Ventrue</strong> Clans are all adept in this Discipline. The Ventrue are arguably the most skilled with its application, however, due to their ability to use Presence and Dominate in efficient combination.</p>`,
    ru: `<p>Присутствие — дисциплина манипулирования эмоциями. Сородичи, практикующие Присутствие могут вызывать фанатичную усердие, нежную страсть или невыразимый ужас как в смертных, так и в бессмертных. Более того, в отличие от большинства Дисциплин, некоторые из проявлений Присутствия можно применять на большом количестве народа одновременно. Эта Дисциплина не зависит от расы, вероисповедания, пола, класса и (что самое важное) сверхъестественной природы. Эта способность — одна из самых полезных вампирских Дисциплин.</p>
<p>Любой может сопротивляться Присутствию один ход, потратив пункт Силы Воли и сделав успешный бросок Силы Воли (сложность 8), но подвергшийся воздействию индивидуум должен продолжать тратить Силу Воли до тех пор, пока больше не будет видеть вампира (или, в случае Призыва, пока эффект не рассеется). Вампирам, чьё поколение на три или более ступени ниже поколения того, кто применяет «Присутствие», достаточно потратить один пункт Силы Воли, чтобы игнорировать воздействие в течение всей оставшейся ночи, и они не должны для этого делать бросок Силы Воли.</p>
<p>Основной недостаток «Присутствия» в том, что оно контролирует лишь эмоции. Оно заставляет испытывать к вампиру определённые чувства, но не даёт ему полного контроля. Хотя люди и высоко ставят отданные вампиром приказы, разум у них остаётся собственным. Самоубийственные или странные приказания не начинают звучать более здраво лишь потому, что отдавший их выглядит необычайно привлекательным. Однако сопутствующее красноречие или немалое богатство в сочетании с этой Дисциплиной помогают вампиру подтолкнуть других на желаемый курс.</p>
<p>В Дисциплине Присутствия сведущи кланы <strong>Бруха</strong>, <strong>Последователи Сета</strong>, <strong>Тореадор</strong> и <strong>Вентру</strong>. Вентру, возможно, наиболее искусны в её применении, благодаря возможности использовать эффективную комбинацию Присутствия и Доминирования.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Awe', ru: 'Благоговение' },
      illustrationAlt: {
        en: 'Guests lean toward a Toreador in crimson, so captivated that one spills his champagne.',
        ru: 'Гости тянутся к Тореадор в алом платье. Один из них так заворожён, что проливает шампанское.'
      },
      description: {
        en: `<p>Those near the vampire suddenly desire to be closer to her and become receptive to her point of view. Awe is extremely useful for mass communication. It matters little what is said — the hearts of those affected lean toward the vampire's opinion. The weak want to agree with her; even if the strong-willed resist, they soon find themselves outnumbered. Awe can turn a chancy deliberation into a certain resolution in the vampire's favor almost before her opponents know that the tide has turned.</p>
<p>Despite the intensity of this attraction, those so smitten do not lose their sense of self-preservation. Danger breaks the spell of fascination, as does leaving the area. Those subject to Awe will remember how they felt in the vampire's presence, however. This will influence their reactions should they ever encounter her again.</p>`,
        ru: `<p>Находящиеся рядом с вампиром внезапно испытывают желание подойти к нему ближе и становятся крайне восприимчивы к его точке зрения. Благоговение крайне полезно для общения с большим числом слушателей. Не имеет особого значения, что именно говорится — сердца слушающих склоняются к точке зрения вампира. Слабые хотят согласиться с ним; и даже если сильные сопротивляются, они скоро обнаруживают, что остались в меньшинстве. Благоговение способно повернуть непредсказуемое обсуждение к определённому исходу в пользу вампира, ещё до того, как противник поймёт, что поезд ушёл.</p>
<p>Вне зависимости от силы привлекательности, попавшие под её воздействие не теряют чувства самосохранения. Чарующее заклятие спадает в случае опасности, а также — если покинуть область. Впрочем, побывавшие во власти «Благоговения» будут помнить, как себя чувствовали в присутствии вампира. Это повлияет на их реакцию, если они встретятся с ним вновь.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Charisma + Performance</strong> (difficulty 7). The number of successes rolled determines how many people are affected. If there are more people present than the character can influence, Awe affects those with lower Willpower ratings first. The power stays in effect for the remainder of the scene or until the character chooses to drop it.</p>
<p>Those affected can use Willpower points to overcome the effect, but must continue spending Willpower every scene for as long as they remain in the same area as the vampire. As soon as an individual spends a number of Willpower points equal to the successes rolled, he shakes off the Awe completely and remains unaffected for the rest of the night.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Харизма + Исполнение</strong> (сложность 7). Количество полученных успехов определяет, сколько людей попало под влияние. Если присутствующих больше, чем персонаж способен охватить, Благоговение в первую очередь влияет на тех, чья Сила Воли ниже. Эффект действует до конца сцены или до тех пор, пока персонаж не решит снять его сам.</p>
<p>Попавшие под воздействие могут тратить пункты Силы Воли, чтобы бороться с эффектом, но должны тратить Силу Воли каждый ход, пока находятся в одной области с вампиром. Когда индивидуум потратит количество пунктов Силы Воли, равное количеству успехов в броске активации «Благоговения», он уходит из-под власти эффекта окончательно и не попадает больше под его воздействие до конца ночи.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One person'],
            ['2 successes', 'Two people'],
            ['3 successes', 'Six people'],
            ['4 successes', '20 people'],
            ['5+ successes', "Everyone in the vampire's immediate vicinity (an entire auditorium, a mob)"]
          ],
          ru: [
            ['1 успех', 'Один индивидуум'],
            ['2 успеха', 'Двое'],
            ['3 успеха', 'Шестеро'],
            ['4 успеха', 'Двадцать'],
            ['5+ успехов', 'Все, находящиеся в непосредственной близости вампира (вся аудитория, толпа)']
          ]
        }
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Dread Gaze', ru: 'Взгляд Ужаса' },
      description: {
        en: `<p>While all Kindred can frighten others by physically revealing their true vampiric natures — baring claws and fangs, glaring with malevolence, hissing loudly with malice — this power focuses these elements to insanely terrifying levels. Dread Gaze engenders unbearable terror in its victim, stupefying him into madness, immobility, or reckless flight. Even the most stalwart individual will fall back from the vampire's horrific visage.</p>`,
        ru: `<p>Пусть любой из Сородичей способен пугать окружающих, демонстрируя свою вампирскую сущность — обнажая когти и клыки, буравя злобным взглядом, громко и агрессивно шипя — данная способность концентрирует эти детали до безумно пугающей степени. «Взгляд Ужаса» внушает невыносимый страх жертвам, одуряя их до безумия, неподвижности или безоглядного бегства. Даже самые храбрые отшатнутся при виде кошмарного облика вампира.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Charisma + Intimidation</strong> (difficulty equal to the victim's <strong>Wits + Courage</strong>). Success indicates the victim is cowed, while failure means the target is startled but not terrified by the sight. Three or more successes means he runs away in abject fear; victims who have nowhere to run claw at the walls, hoping to dig a way out rather than face the vampire. Moreover, each success subtracts one from the target's action dice pools next turn.</p>
<p>The character may attempt Dread Gaze once per turn against a single target, though she may also perform it as an extended action, adding her successes in order to subjugate the target completely. Once the target loses enough dice that he cannot perform any action, he's so shaken and terrified that he curls up on the ground and weeps. Failure during the extended action means the attempt falters. The character loses all her collected successes and can start over next turn, while the victim may act normally again.</p>
<p>A botch at any time indicates the target is not at all impressed — perhaps even finding the vampire's antics comical — and remains immune to any further uses of Presence by the character for the rest of the story.</p>`,
        ru: `<p>Игрок делает бросок <strong>Харизма + Запугивание</strong> (сложность: <strong>Сообразительность + Смелость</strong> жертвы). Успех означает, что жертва испугана, а неудача — что цель вздрогнула, но не устрашилась увиденного. Три или больше успехов означают, что жертва убегает в ужасе; те, кому некуда бежать, царапают стены, в надежде проложить себе путь наружу, лишь бы не встречаться с вампиром. Кроме того, каждый успех отнимает один кубик от запаса кубиков на действия жертвы в следующий ход.</p>
<p>Допускается попытка активировать Взгляд Ужаса один раз за ход, хотя персонаж может делать это и как продолжительное действие, складывая свои успехи с целью полностью сломить жертву. Когда жертва теряет такое количество кубиков, что больше не способна предпринимать никаких действий, она уже настолько сломлена и запугана, что просто сворачивается на земле и хнычет. Неудача в ходе продолжительного броска означает, что попытка сорвалась. Персонаж теряет все набранные успехи и может начать заново в следующий ход, а жертва вновь может вести себя нормально.</p>
<p>Провал — когда бы он ни был получен — означает, что жертва совершенно не была впечатлена — а возможно, даже посчитала выходки вампира комичными — и до конца истории будет невосприимчива к любым последующим применениям Присутствия персонажем.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Entrancement', ru: 'Очарование' },
      description: {
        en: `<p>This power bends others' emotions, making them the vampire's willing servants. Due to what these individuals see as true and enduring devotion, they heed the vampire's every desire. Since this is done willingly, instead of having their wills sapped, these servants retain their creativity and individuality.</p>
<p>While these obedient minions are more personable and spirited than the mind-slaves created by Dominate, they're also somewhat unpredictable. Further, since Entrancement is of a temporary duration, dealing with a lapsed servant can be troublesome. A wise Kindred either disposes of those she Entrances after they serve their usefulness, or binds them more securely by a blood bond (made much easier by the minion's willingness to serve).</p>`,
        ru: `<p>Эта способность подчиняет эмоции окружающих, превращая их в добровольных слуг вампира. Благодаря тому, что слуги считают искренней и прочной привязанностью, они следят за каждым желанием вампира. Поскольку это делается добровольно, а не посредством подтачивания воли объекта, слуги сохраняют свою изобретательность и индивидуальность.</p>
<p>Хотя подобные верные прислужники и более приятны и предприимчивы, чем бездумные рабы, создаваемые при помощи Доминирования, они также в некоторой степени непредсказуемы. Кроме того, поскольку длительность действия Восторга ограничена, бывшие слуги могут превратиться в проблему. Мудрые Сородичи или избавляются от очарованных, после того как те выполняют необходимое, или привязывают их более надёжно узами крови (которые наложить куда проще, поскольку помощник желает служить).</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Appearance + Empathy</strong> (difficulty equal to the target's current Willpower points); the number of successes determines how long the subject is Entranced. (Subjects can still spend Willpower to temporarily resist, like any other Presence power.) The Storyteller may wish to make the roll instead, since the character is never certain of the strength of her hold on the victim. The vampire may try to keep the subject under her thrall, but can do so only after the initial Entrancement wears off. Attempting this power while Entrancement is already in operation has no effect.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Внешность + Эмпатия</strong> (сложность равна количеству временных пунктов Силы Воли жертвы); количество успехов определяет, на какой срок объект очарован (см. таблицу ниже). Жертва всё ещё может тратить пункты Силы Воли, чтобы сопротивляться эффекту, как и при применении любой другой способности Присутствия. Бросок может быть сделан и Рассказчиком, поскольку персонаж точно не уверен, насколько сильно он привязал к себе жертву. Вампир может попытаться и дальше удерживать индивидуума у себя в подчинении, но может делать это лишь после того, как изначальный эффект Восторга развеется. Попытка повторного применения этой способности, пока «Восторг» ещё действует, эффекта не даст.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['Botch', 'Subject cannot be entranced for the rest of the story.'],
            ['Failure', 'Subject cannot be entranced for the rest of the night.'],
            ['1 success', 'One hour'],
            ['2 successes', 'One day'],
            ['3 successes', 'One week'],
            ['4 successes', 'One month'],
            ['5+ successes', 'One year']
          ],
          ru: [
            ['Провал', 'Жертва невосприимчива к эффектам Присутствия до конца истории.'],
            ['Неудача', 'Жертва невосприимчива к эффектам Присутствия до конца ночи.'],
            ['1 успех', 'Один час'],
            ['2 успеха', 'Один день'],
            ['3 успеха', 'Одна неделя'],
            ['4 успеха', 'Один месяц'],
            ['5+ успехов', 'Один год']
          ]
        }
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Summon', ru: 'Призыв' },
      description: {
        en: `<p>This impressive power enables the vampire to call to herself any person whom she has ever met. This call can go to anyone, mortal or supernatural, across any distance within the physical world. The subject of the Summons comes as fast as he is able, possibly without even knowing why. He knows intuitively how to find his Summoner — even if the vampire moves to a new location, the subject redirects his own course as soon as he can.</p>
<p>Although this power allows the vampire to call someone across a staggering distance, it is most useful when used locally. Even if the desired person books the next available flight, getting to Kyoto from Milwaukee can still take far longer than the vampire needs. The individual retains his survival instincts; while he won't shirk physical violence to reach the vampire's side, he won't subject himself to suicidal situations.</p>
<p>The Summoning dissipates at dawn. Unless the subject is trained to continue toward the vampire after the first call, the immortal must Summon each night until the target arrives.</p>`,
        ru: `<p>Эта впечатляющая способность позволяет вампиру призвать к себе любого индивидуума, которого ему доводилось встречать. Этот призыв можно послать любому, человеку или сверхъестественному существу, на любое расстояние в пределах материального мира. Призванный является с той скоростью, на которую способен, иногда даже сам не зная, почему. Он интуитивно чувствует, как найти призвавшего — даже если вампир перебирается на другое место, призванный меняет направление движения соответствующим образом.</p>
<p>Хотя эта способность и позволяет призвать кого-то через огромное расстояние, она куда более полезна, если применяется локально. Даже если требуемый индивидуум купит билеты на ближайший рейс, путь в Киото из Милуоки может оказаться куда более долгим, чем требуется вампиру. Индивидуум не утрачивает инстинкта самосохранения; хотя он и не будет уклоняться от физического насилия, чтобы добраться к вампиру, он не будет ставить себя в самоубийственное положение.</p>
<p>Эффект призыва рассеивается с рассветом. Если только объект не обучен продолжать двигаться к вампиру после первого зова, бессмертный должен повторять призыв каждую ночь, пока цель не прибудет.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Charisma + Subterfuge</strong>. The base difficulty is 5; this increases to difficulty 7 if the subject was met only briefly. If the character used Presence successfully on the target in the past, this difficulty drops to 4, but if the attempt was unsuccessful, the difficulty rises to 8.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Харизма + Хитрость</strong>. Базовая сложность — 5; она увеличивается до 7, если призываемый по сути является незнакомцем. Если персонаж в прошлом успешно применял на призываемом «Присутствие», сложность падает до 4, однако, если попытка применения была неудачной, сложность возрастает до 8.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['Botch', 'Subject cannot be Summoned by that vampire for the rest of the story.'],
            ['Failure', 'Subject cannot be Summoned by that vampire for the rest of the night.'],
            ['1 success', 'Subject approaches slowly and hesitantly.'],
            ['2 successes', 'Subject approaches reluctantly and is easily thwarted by obstacles.'],
            ['3 successes', 'Subject approaches with reasonable speed.'],
            ['4 successes', 'Subject comes with haste, overcoming any obstacles in his way.'],
            ['5+ successes', 'Subject rushes to the vampire, doing anything to get to her.']
          ],
          ru: [
            ['Провал', 'Жертва не может быть призвана этим вампиром до конца истории.'],
            ['Неудача', 'Жертва не может быть призвана этим вампиром до конца ночи.'],
            ['1 успех', 'Призванный движется медленно и нерешительно.'],
            ['2 успеха', 'Призванный движется неохотно и его легко сбить препятствиями.'],
            ['3 успеха', 'Призванный движется с умеренной скоростью.'],
            ['4 успеха', 'Призванный спешит, преодолевая препятствия на своём пути.'],
            ['5+ успехов', 'Призванный несётся к вампиру, прилагая все усилия, чтобы добраться к нему.']
          ]
        }
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Majesty', ru: 'Величие' },
      description: {
        en: `<p>At this stage, the vampire can augment her supernatural mien a thousandfold. The attractive become paralyzingly beautiful; the homely become hideously twisted. Majesty inspires universal respect, devotion, fear — or all those emotions at once — in those around the vampire. The weak scramble to obey her every whim, and even the most dauntless find it almost impossible to deny her.</p>
<p>People affected find the vampire so formidable that they dare not risk her displeasure. Raising their voices to her is difficult; raising a hand against her is unthinkable. Those few who shake off the vampire's potent mystique enough to oppose her are shouted down by the many under her thrall, before the immortal need even respond.</p>
<p>Under Majesty's influence, hearts break, power trembles, and the bold shake. Wise Kindred use this power with caution against mortal and immortal alike. While Majesty can cow influential politicians and venerable Primogen, the vampire must be careful that doing so doesn't come back to haunt her. After all, a dignitary brought low before others loses his usefulness quickly, while a humiliated Kindred has centuries to plan revenge.</p>`,
        ru: `<p>На этом уровне вампир может усилить власть своего сверхъестественного присутствия тысячекратно. Привлекательные становятся парализующе прекрасными; некрасивые становятся дьявольски ужасными. Величие внушает всемерное уважение, преданность, страх — все эти эмоции одновременно — тем, кто находится рядом с вампиром. Слабые дерутся за право выполнять любую его прихоть, и даже самые бесстрашные почти не способны противиться ему.</p>
<p>Попавшие под влияние этой способности считают вампира настолько грозным, что не рискуют вызывать его неудовольствие. Поднять на него голос становится сложно; поднять на него руку — немыслимо. Те немногие, кто вырывается из-под загадочной власти вампира в достаточной мере, чтобы противиться ему, будут сломлены по-прежнему порабощёнными им, даже прежде чем бессмертному потребуется реагировать самому.</p>
<p>Под влиянием Величия сердца разбиваются, могущество шатается, отвага трещит по швам. Мудрые Сородичи применяют эту способность с осторожностью, равно как против смертных, так и бессмертных. Хотя Величие и может внушить страх влиятельным политикам и уважаемым примогенам, вампир должен осторожно пользоваться им, чтобы затем по нему не ударили последствия.</p>`
      },
      system: {
        en: `<p>No roll is required on the part of the vampire, but she must spend a <strong>Willpower point</strong>. A subject must make a <strong>Courage</strong> roll (difficulty equal to the vampire's <strong>Charisma + Intimidation</strong>, to a maximum of 10) if he wishes to be rude or simply contrary to the vampire. Success allows the individual to act normally for the moment, although he feels the weight of the vampire's displeasure crushing down on him. A subject who fails the roll aborts his intended action and even goes to absurd lengths to humble himself before the vampire, no matter who else is watching. The effects of Majesty last for one scene.</p>`,
        ru: `<p>Со стороны вампира не требуется никакого броска, но он должен потратить <strong>пункт Силы Воли</strong>. Подвергшийся воздействию должен сделать бросок <strong>Смелости</strong> (сложность: <strong>Харизма + Запугивание</strong> вампира, максимум 10), если хочет быть грубым или просто возразить вампиру. Успех позволяет ему какое-то время действовать обычным образом, хотя и чувствует, как на него давит тяжесть неудовольствия вампира. Если бросок неудачен, то подвергшийся воздействию прерывает планируемое действие и даже доходит до абсурда, унижаясь перед вампиром, вне зависимости от того, кто за этим наблюдает. Эффекты Величия действуют одну сцену.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Love', ru: 'Любовь' },
      description: {
        en: `<p>The blood bond is one of the most powerful tools in an elder's inventory. However, more and more childer are aware of how to avoid being bound, so alternatives are needed. The Presence power called Love is one such alternative, as it simulates the effects of the bond without any of the messy side effects. While not as sure a method of control as a true blood bond, nor as long-lasting, Love is still an extremely potent means of command.</p>`,
        ru: `<p>Узы крови — один из наиболее могущественных инструментов в арсенале старейшины. Однако всё больше и больше детей знают, как избежать уз, поэтому необходимы альтернативы. Способность Присутствия под названием Любовь — одна из таких альтернатив, она воспроизводит эффекты уз без каких-либо неприятных побочных эффектов. Пусть и не столь надёжное средство контроля, как узы крови, и не столь долго держащееся, Любовь, тем не менее, является крайне мощным средством управления.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Charisma + Subterfuge</strong> (difficulty equal to the target's current Willpower points). Success on the roll indicates that the victim feels as attached to the character as if he were blood bound to her. Each success also reduces the victim's dice pool by one die for any Social rolls to be made against the character. A botch makes the target immune to all of the character's Presence powers for the rest of the night. This power lasts for one scene and can be applied to the same victim over multiple scenes in the same night.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Харизма + Хитрость</strong> (сложность равна текущим пунктам Силы Воли цели). Успех означает, что жертва начинает испытывать привязанность к персонажу, так, как если бы была связана с ним узами крови. Каждый успех также уменьшает запас кубиков жертвы на один кубик на любые Социальные броски, предпринимаемые против персонажа. Провал делает цель невосприимчивой к любому применению персонажем способностей «Присутствия» на всю оставшуюся ночь. Эта способность действует одну сцену и может быть применена против одной и той же жертвы в ходе нескольких сцен в одну и ту же ночь.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Paralyzing Glance', ru: 'Парализующий Взгляд' },
      description: {
        en: `<p>Some elders have honed their mastery of Dread Gaze to such a degree that they are said to be able to paralyze with a look. The power's name is something of a misnomer, as victims of this power are not precisely paralyzed in a physical sense, but rather frozen with sheer terror.</p>`,
        ru: `<p>Некоторые старейшины отточили своё мастерство Взгляда Ужаса до таких вершин, что якобы способны парализовать одним лишь взглядом. Название способности является слегка некорректным, поскольку её жертвы, строго говоря, не парализуются в физическом смысле, а застывают в абсолютном ужасе.</p>`
      },
      system: {
        en: `<p>The character must make eye contact with her intended victim. The player then rolls <strong>Manipulation + Intimidation</strong> (difficulty equal to the target's current Willpower points). Success renders the victim so terrified that he falls into a whimpering, catatonic state, unable to take any actions except curling into a fetal position and gibbering incoherently.</p>
<p>The condition lasts for a length of time determined by the number of successes rolled. If the victim's life is directly threatened (by assault, impending sunrise, etc.), the poor wretch may attempt to break out of his paralysis with a <strong>Courage</strong> roll (difficulty equal to the character's <strong>Intimidation + 3</strong>). One success ends the paralysis. A botch sends the victim into a continuous state of Rötschreck for the rest of the night.</p>`,
        ru: `<p>Персонаж должен посмотреть в глаза выбранной жертве. Затем игрок делает бросок <strong>Манипулирование + Запугивание</strong> (сложность равна временным пунктам Силы Воли жертвы). Успех погружает жертву в такой ужас, что она впадает в состояние кататонии, не в силах предпринимать какие-либо действия, кроме как с хныканьем свернуться в положении зародыша и бессвязно бормотать.</p>
<p>Это состояние сохраняется в течение времени, определяемого количеством полученных успехов. Если жизнь жертвы подвергается прямой угрозе (из-за нападения, приближающегося рассвета и т.д.), несчастная может попытаться выйти из беспомощного состояния, сделав бросок <strong>Смелости</strong> (сложность равна <strong>Запугиванию + 3</strong> вампира). Один успех выводит из паралича. Провал погружает жертву в состояние длительного Алого ужаса на всю оставшуюся ночь.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Three turns'],
            ['2 successes', 'Five minutes'],
            ['3 successes', 'Remainder of the scene'],
            ['4 successes', 'One hour'],
            ['5 successes', 'Rest of the night'],
            ['6+ successes', 'A week (or more, at Storyteller discretion)']
          ],
          ru: [
            ['1 успех', 'Три хода'],
            ['2 успеха', 'Пять минут'],
            ['3 успеха', 'Остаток сцены'],
            ['4 успеха', 'Один час'],
            ['5 успехов', 'Остаток ночи'],
            ['6+ успехов', 'Неделя (или больше, по усмотрению Рассказчика)']
          ]
        }
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Spark of Rage', ru: 'Искра Ярости' },
      description: {
        en: `<p>A vampire possessing this power can shorten tempers and bring old grudges and irritations to the boiling point with a minimum of effort. Spark of Rage causes disagreements and fights, and can even send other vampires into frenzy.</p>`,
        ru: `<p>Вампир, владеющий этой способностью, может делать характеры более вспыльчивыми и доводить старые обиды и гнев до точки кипения минимальным усилием. Искра Ярости вызывает ссоры и драки, и может даже погружать других вампиров в состояние Безумия.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Manipulation + Subterfuge</strong> (difficulty 8). The number of individuals affected is determined by how many successes are rolled. If this power is used in a crowd, those affected are the people in closest proximity to the character. A vampire affected by this power must spend a Willpower point or roll <strong>Self-Control/Instinct</strong> (difficulty equal to the character's <strong>Manipulation + Subterfuge</strong>); failure sends the target into a frenzy. A botch by the vampire using Spark of Rage sends the invoking character into immediate frenzy.</p>`,
        ru: `<p>Игрок тратит пункт крови и делает бросок <strong>Манипулирование + Хитрость</strong> (сложность 8). Количество успехов определяет число индивидуумов, попавших под действие данной способности. Если способность применяется в толпе, под её воздействие попадают те, кто находятся ближе всего к персонажу. Вампир, попавший под действие данной способности, должен потратить пункт Силы Воли или сделать бросок <strong>Самоконтроля/Инстинкта</strong> (сложность равна <strong>Манипулированию + Хитрости</strong> персонажа); неудача погружает жертву в Безумие. В случае провала вампир, использующий способность, сам немедленно впадает в безумие.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Two people'],
            ['2 successes', 'Four people'],
            ['3 successes', 'Eight people'],
            ['4 successes', '20 people'],
            ['5+ successes', "Everyone in the character's immediate vicinity"]
          ],
          ru: [
            ['1 успех', 'Двое'],
            ['2 успеха', 'Четверо'],
            ['3 успеха', 'Восемь'],
            ['4 успеха', 'Двадцать'],
            ['5+ успехов', 'Все, находящиеся в непосредственной близости от персонажа']
          ]
        }
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Cooperation', ru: 'Сотрудничество' },
      description: {
        en: `<p>Any elder knows that Kindred are the most difficult beings in existence to force to work together. Peaceful coexistence is not a common tenet of vampiric society. With that in mind, this power can be used to nudge those affected by it into a fragile spirit of camaraderie. Some cynical (or realistic) Ventrue claim that their Clan's mastery of this Presence effect is the sole reason that anything is ever accomplished in Camarilla conclaves.</p>`,
        ru: `<p>Любой Старейшина знает, что из всех когда-либо существовавших на земле созданий, сложнее всего заставить работать вместе именно Сородичей. Мирное сосуществование — не самый распространённый принцип в обществе вампиров. Таким образом данную способность можно применять, чтобы подтолкнуть окружающих в объятия хрупкого духа товарищества. Некоторые Вентру-циники (или реалисты) утверждают, что эта способность — единственная причина, по которой на собраниях Камарильи вообще принимались какие-либо решения.</p>`
      },
      system: {
        en: `<p>To invoke Cooperation, the player spends a blood point and rolls <strong>Charisma + Leadership</strong> (difficulty 8). The number of individuals affected is determined by how many successes the player rolls. Cooperation lasts for the remainder of the scene in which it is invoked, though particularly strong users of Presence may create longer-lasting feelings of non-aggression (at Storyteller discretion) by spending Willpower.</p>
<p>While this power is in effect, all those under its influence are more favorably disposed toward one another and are more willing to extend trust or make cooperative plans. Self-Control/Instinct difficulties to resist frenzy in response to insults from within the target group are decreased by three.</p>`,
        ru: `<p>Чтобы активировать Сотрудничество, игрок тратит пункт крови и делает бросок <strong>Харизма + Лидерство</strong> (сложность 8). Количество лиц, на которых удастся повлиять, определяется количеством успехов. Сотрудничество действует до конца сцены, в течение которой было активировано, хотя особенно могущественные мастера Присутствия могут породить долговременные чувства миролюбия (по усмотрению Рассказчика), потратив Силу Воли.</p>
<p>Пока эта способность действует, попавшие под её влияние куда более благожелательно настроены друг к другу и более склонны выказывать доверие и строить совместные планы. Внутри группы воздействия сложность бросков Самоконтроля/Инстинктов на сопротивление Безумию в ответ на оскорбления уменьшается на три.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Two people'],
            ['2 successes', 'Four people'],
            ['3 successes', 'Eight people'],
            ['4 successes', '20 people'],
            ['5+ successes', "Everyone in the character's immediate vicinity"]
          ],
          ru: [
            ['1 успех', 'Двое'],
            ['2 успеха', 'Четверо'],
            ['3 успеха', 'Восемь'],
            ['4 успеха', 'Двадцать'],
            ['5+ успехов', 'Все, находящиеся в непосредственной близости от персонажа']
          ]
        }
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Ironclad Command', ru: 'Нерушимая Воля' },
      description: {
        en: `<p>Any individual can normally resist the powers of Presence for a brief time through an effort of will. Some elder Toreador and Ventrue have developed such force of personality that their powers of Presence cannot be resisted without truly heroic efforts.</p>`,
        ru: `<p>Как правило, любой может сопротивляться Присутствию на короткое время посредством Силы Воли. Некоторые древние Тореадор и Вентру развили такую силу личности, что простые смертные не могут противиться их Присутствию.</p>`
      },
      system: {
        en: `<p>This power is always in effect once it has been learned. A mortal may not spend Willpower to resist the character's Presence (for purposes of this power, the definition of "mortal" does not include supernaturally active humans such as ghouls or those who possess True Faith). A supernatural being must roll Willpower (difficulty of the character's Willpower + 2; difficulties over 10 mean that the roll cannot even be attempted) the first time he attempts to spend a Willpower point to overcome the character's Presence. For the rest of the night, the maximum number of Willpower points he can spend to resist the vampire's Presence powers is equal to the number of successes he rolled. A botch doubles the character's Presence dice pools against the hapless victim for the remainder of the night.</p>`,
        ru: `<p>Однажды изученная, эта способность всегда активна. Смертные не могут тратить пункты Силы Воли на сопротивление эффектам Присутствия вампира (относительно этой способности, гули и люди с Истинной Верой не считаются смертными). Сверхъестественные создания должны сделать бросок Силы Воли (сложность равна Силе Воли вампира + 2; если сложность превышает 10, то жертва не может совершить бросок) когда тратит пункт Силы Воли на сопротивление эффектам Присутствия. До конца ночи, количество пунктов Силы Воли, которые жертва может потратить на противостояние Присутствию вампира, не может превышать количество успехов, выпавших в первом броске Силы Воли. Провал броска удваивает количество бросков вампира на Присутствие против этой жертвы.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Pulse of the City', ru: 'Сердце Города' },
      description: {
        en: `<p>A vampire who has developed her Presence to this terrifying degree can control the emotional climate of the entire region around her, up to the size of a large city. This power is always in effect on a low level, attuning those who dwell in the area to the Kindred's mood, but it can also be used to project a specific emotion into the minds of every being in the area. Pulse of the City affects residents much more strongly than tourists, and also has a significant impact on those individuals who might be elsewhere at the time but who still have strong ties to the affected city.</p>`,
        ru: `<p>Вампир, развивший своё Присутствие до такой ужасающей степени, может контролировать эмоциональный климат всего региона вокруг себя — до размеров большого города. Эта сила всегда действует на низком уровне, подталкивая тех, кто живёт в этом районе, к настроению Сородича. Эта способность также может быть использована для того, чтобы проецировать определённую эмоцию в сознание каждого существа в этом районе. Сердце Города влияет на жителей гораздо сильнее, чем на туристов, и также оказывает значительное влияние на жителей города, которые в данный момент выехали за его пределы.</p>`
      },
      system: {
        en: `<p>The character must be present in the city in question, and have at least a casual, personal knowledge of its streets and makeup (maps won't help). The player spends a Willpower point and rolls <strong>Charisma + Streetwise</strong> (difficulty 9, though specializations or Storyteller fiat may decrease this difficulty if the character is intimately familiar with a particular city). The number of successes indicates how long mortal residents are affected by the particular emotion that the character broadcasts; visitors with no ties to the area and supernatural beings are affected for a duration one success step lower. The character can choose to terminate this effect at any time before it expires.</p>`,
        ru: `<p>Персонаж должен присутствовать в городе и иметь общее представление о его улицах и веяниях (карта здесь не поможет — Сородич должен чувствовать город). Игрок тратит пункт Силы Воли и делает бросок <strong>Харизма + Знание Улиц</strong> (сложность 9, но Рассказчик может понизить сложность, если персонаж хорошо знаком с городом). Количество успехов определяет длительность воздействия на смертных города эмоции, которую транслирует вампир; приезжие смертные и все сверхъестественные создания испытывают эффект, как если бы успехов было на один меньше. Вампир может прекратить воздействие в любой момент.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'One minute'],
            ['2 successes', '10 minutes'],
            ['3 successes', 'One hour'],
            ['4 successes', 'One day'],
            ['5 successes', 'One week']
          ],
          ru: [
            ['1 успех', 'Одна минута'],
            ['2 успеха', 'Десять минут'],
            ['3 успеха', 'Один час'],
            ['4 успеха', 'Один день'],
            ['5+ успехов', 'Одна неделя']
          ]
        }
      }
    }
  ]
});
