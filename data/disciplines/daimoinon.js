// daimoinon: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('daimoinon', {
  name: { en: 'Daimoinon', ru: 'Даймонион' },
  clans: { en: 'Baali, Angellis Ater', ru: 'Баали, Ангеллис Атер' },
  description: {
    en: `<p>These are the mysteries of the Baali, black arts torn whole and beating from the sorcerer-kings of ancient cultures and prehistoric civilizations, incoherent memories passed from tome to tongue, hearkening to times of oblivion. They are sibilant secrets in which all begins to end and begin again. With every new night and novice brought into the circle, the telling grows shorter.</p>`,
    ru: `<p>Это таинства Баали — чёрные искусства, вырванные целиком и ещё бьющимися у царей-колдунов древних культур и доисторических цивилизаций, бессвязные воспоминания, переходящие из фолианта в уста и восходящие ко временам забвения. Это шипящие тайны, в которых всё начинает кончаться и начинается вновь. С каждой новой ночью и каждым новым посвящённым, приведённым в круг, рассказ становится короче.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Sense the Sin', ru: 'Чутьё Греха' },
      description: {
        en: `<p>A real mark always convinces himself. The most dangerous Baali aren’t the ones that use extortion, threats, or overt displays of power; the most dangerous Demons simply know how to talk their victims into cutting their own throats. This power allows the Baali to find a target’s particular vice.</p>`,
        ru: `<p>Настоящая жертва всегда убеждает себя сама. Самые опасные Баали — не те, кто прибегает к вымогательству, угрозам или открытой демонстрации силы; самые опасные Демоны просто умеют уговорить жертв перерезать себе горло. Эта сила позволяет Баали найти особый порок цели.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Perception + Empathy</strong> against living or undead beings; the difficulty is equal to the subject’s Self-Control or Instincts +4. If successful, the Baali can sense the subject’s greatest weakness. The significance of this information is dictated by the degree of success: One success might determine a low Virtue, weak Willpower, or a poorly defended avenue of approach, while two might yield a closely guarded secret or conversational misstep. Three or more yields a central derangement or formative trauma from the subject’s past.</p>`,
        ru: `<p>Игрок бросает <strong>Восприятие + Эмпатия</strong> против живых или немёртвых существ; сложность равна Самоконтролю или Инстинкту субъекта +4. При успехе Баали чувствует величайшую слабость субъекта. Значимость этих сведений зависит от степени успеха: один успех может открыть низкую Добродетель, слабую Силу Воли или плохо защищённый подход, два — тщательно оберегаемую тайну или неверный шаг в разговоре. Три или больше открывают главный психоз или определяющую травму из прошлого субъекта.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Fear of the Void Below', ru: 'Страх Бездны Внизу' },
      description: {
        en: `<p>Once the Baali has mastered reading a subject’s darkest secrets, he can reach into the victim’s mind and twist what he finds there. The shock of feeling one’s most deeply held beliefs and darkest fears manipulated can send the victim into catatonia or fits of panic.</p>`,
        ru: `<p>Овладев чтением самых тёмных тайн субъекта, Баали может проникнуть в разум жертвы и исказить то, что там находит. Потрясение от того, что кто-то манипулирует твоими самыми глубокими убеждениями и тёмными страхами, может ввергнуть жертву в кататонию или приступы паники.</p>`
      },
      system: {
        en: `<p>The Baali must first employ Sense the Sin (above) or use some other method to discern the tragic flaw of the target. She must then speak to the target, playing upon his inadequacies and the inescapable consequences of his shortcomings. A successful <strong>Wits + Intimidation</strong> roll (difficulty of the subject’s Courage +4) drives the victim into fits of terror (one success), mindless panic-borne flight similar to Rötschreck (two successes), or even unconsciousness (three or more successes). All effects last for the remainder of the scene. Kindred targets may resist with a Courage roll (difficulty equal to the Baali’s Willpower) — they are accustomed to dealing with their Beasts. If the Kindred target garners more successes than the Baali did on her original roll, he resists the power completely.</p>`,
        ru: `<p>Сначала Баали должен применить Чутьё Греха (выше) или иначе выяснить роковой изъян цели. Затем он должен заговорить с целью, играя на её несостоятельности и неизбежных последствиях её недостатков. Успешный бросок <strong>Сообразительность + Запугивание</strong> (сложность равна Смелости субъекта +4) ввергает жертву в приступы ужаса (один успех), бездумное паническое бегство, похожее на Рётшрек (два успеха), или даже в беспамятство (три или больше успехов). Все эффекты длятся до конца сцены. Цели-Сородичи могут сопротивляться броском Смелости (сложность равна Силе Воли Баали): они привыкли иметь дело со своими Зверями. Если цель-Сородич наберёт больше успехов, чем Баали в своём броске, он полностью сопротивляется силе.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Conflagration', ru: 'Пожар' },
      description: {
        en: `<p>Not all of the Baali’s powers are designed for manipulation and subtlety. The Demons can also call up the fire from the realms of their infernal patrons, hurling it at their enemies in exultation of the Outer Dark. This fire spreads and burns normally, but at the moment of creation it is black and cold, as though drawn from a place where terrestrial physics do not apply.</p>`,
        ru: `<p>Не все силы Баали созданы для манипуляции и тонкости. Демоны могут также вызывать огонь из владений своих инфернальных покровителей и метать его во врагов, восславляя Внешнюю Тьму. Этот огонь распространяется и горит как обычно, но в момент создания он чёрный и холодный, будто взят оттуда, где земная физика не действует.</p>`
      },
      system: {
        en: `<p>The player spends a blood point. This creates a bolt of black flame that inflicts one die of aggravated damage; more blood points may be spent to increase the size and damage of the flame. Such fires are fleeting and dissipate at the end of the turn, unless the Baali continues to spend blood points on Conflagration over several turns, gradually creating a larger flame. The player also rolls <strong>Dexterity + Occult</strong> (difficulty 6) to hit his target, who may dodge as normal. Vampires confronted with this black fire make Rötschreck tests as if confronted with a similar quantity of normal flame.</p>`,
        ru: `<p>Игрок тратит пункт крови. Это создаёт сгусток чёрного пламени, наносящий один кубик аггравированного урона; можно тратить больше пунктов крови, чтобы увеличить размер и урон пламени. Такой огонь мимолётен и рассеивается в конце хода, если Баали не продолжает тратить пункты крови на Пожар несколько ходов, постепенно создавая пламя побольше. Чтобы попасть в цель, игрок также бросает <strong>Ловкость + Оккультные Знания</strong> (сложность 6); цель может уклониться как обычно. Вампиры, столкнувшиеся с этим чёрным огнём, проходят проверки Рётшрека так же, как при таком же количестве обычного пламени.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Psychomachia', ru: 'Психомахия' },
      illustrationAlt: {
        en: 'A Baali whispers to a young vampire who recoils from a snarling vision of his own Beast.',
        ru: 'Баали шепчет что-то на ухо молодому вампиру. Тот в ужасе отшатывается от оскалившегося двойника — своего Зверя.'
      },
      description: {
        en: `<p>With this power, the Baali combines his ability to read the psyche of a victim with the ability to summon up matter from the Outer Dark. Psychomachia pits a victim against the most dangerous, shameful parts of her own subconscious.</p>`,
        ru: `<p>С этой силой Баали соединяет умение читать душу жертвы со способностью вызывать материю из Внешней Тьмы. Психомахия сталкивает жертву с самыми опасными и постыдными частями её собственного подсознания.</p>`
      },
      system: {
        en: `<p>The vampire, after learning the target’s tragic flaw (such as after using Sense the Sin, above), forces the subject’s player to roll her lowest Virtue (difficulty 6). Failing this roll pits the target against an apparition summoned from her darker self, perceptible to the subject only. The target may see or feel his abusive father, a long-dead lover, a childhood bogeyman, or (for Kindred victims) even the Beast itself. A botch indicates the target has been overwhelmed and frenzies — or, worse, becomes possessed by his inner demons.</p>
<p>This imaginary antagonist may be wholly narrated, or assigned Traits equivalent or slightly inferior to the victim’s, at the Storyteller’s option. All injuries sustained by the target in such an encounter are illusory (substitute catatonia or torpor for death as appropriate) and vanish upon the phantasm’s defeat or the Baali’s loss of concentration.</p>`,
        ru: `<p>Узнав роковой изъян цели (например, с помощью Чутья Греха выше), вампир заставляет игрока субъекта бросить его самую низкую Добродетель (сложность 6). Неудача в этом броске сталкивает цель с видением, вызванным из её тёмной стороны и видимым только ей. Цель может увидеть или почувствовать своего отца-тирана, давно умершую возлюбленную, детское пугало или (для жертв-Сородичей) даже самого Зверя. Провал означает, что цель сломлена и впадает в Безумие — или, хуже того, оказывается одержима своими внутренними демонами.</p>
<p>На усмотрение Рассказчика этого воображаемого противника можно полностью описывать словами или дать ему характеристики, равные характеристикам жертвы или чуть слабее. Все раны, полученные целью в такой схватке, иллюзорны (вместо смерти, где уместно, — кататония или торпор) и исчезают, когда призрак побеждён или Баали теряет сосредоточенность.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Condemnation', ru: 'Осуждение' },
      description: {
        en: `<p>The Baali levies a curse upon the victim. The more skillful in her dark studies the Baali has become, the more dire the curse is likely to be. Legend states that some Baali can wield curses so foul that the victims attempt suicide after a single night — only to find that they can no longer die.</p>`,
        ru: `<p>Баали насылает на жертву проклятие. Чем искуснее Баали в своих тёмных науках, тем страшнее, скорее всего, проклятие. Легенда гласит, что некоторые Баали способны насылать проклятия столь мерзкие, что жертвы после одной ночи пытаются покончить с собой — лишь чтобы обнаружить, что больше не могут умереть.</p>`
      },
      system: {
        en: `<p>An <strong>Intelligence + Occult</strong> roll (difficulty equal to the subject’s Willpower) dictates the length and severity of the curse. Successes must be split between both these effects, as per the table below.</p>
<p>The player must split successes between effect and duration – curses with zero successes allotted to duration last for one night. For example, if the Baali’s player rolls four successes, she can inflict a two-success curse for one month, a three-success curse for up to a week, or a four-success curse for one night. At any time, the Baali may choose to end the curse. Storytellers should feel free to invent creative or story-appropriate curses.</p>`,
        ru: `<p>Бросок <strong>Интеллект + Оккультные Знания</strong> (сложность равна Силе Воли субъекта) определяет длительность и тяжесть проклятия. Успехи нужно разделить между этими двумя эффектами, как показано в таблице ниже.</p>
<p>Игрок должен разделить успехи между эффектом и длительностью; проклятия, на длительность которых не выделено ни одного успеха, длятся одну ночь. Например, если игрок Баали получил четыре успеха, он может наслать проклятие силы два успеха на один месяц, силы три успеха — до недели или силы четыре успеха — на одну ночь. Баали может в любой момент прекратить проклятие. Рассказчик вправе придумывать изобретательные или подходящие к сюжету проклятия.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration', 'Example'],
            ru: ['Успехи', 'Длительность', 'Пример']
          },
          rows: {
            en: [
              ['1 success', 'Up to one week', '“No voice shall be lent your lying tongue.” — All Subterfuge rolls suffer a +3 difficulty.'],
              ['2 successes', 'One month', '“Sicken and wither, infidel… a babe’s weakness upon you.” — All Strength rolls suffer a +2 difficulty, or vampire cannot use blood to boost Strength.'],
              ['3 successes', 'One year', '“Reap this bitter harvest — may your closest friends turn foe.” — The character’s friends do not trust him. This can have any number of mechanical effects (higher difficulty on Social rolls, friends might be more prone to frenzy around the character) at the Storyteller’s discretion.'],
              ['4 successes', 'Ten years', '“Barren be thy seed and the loins of all your line.” — The character becomes sterile or barren, or (if Kindred) cannot Embrace childer or create ghouls.'],
              ['5 successes', 'Permanent', '“The mark of doom — all you touch must fail.” — Simple failures are considered botches while the curse is in effect.']
            ],
            ru: [
              ['1 успех', 'До одной недели', '«Да не будет веры твоему лживому языку». — Все броски Хитрости получают +3 к сложности.'],
              ['2 успеха', 'Один месяц', '«Чахни и увядай, неверный… да будет на тебе младенческая слабость». — Все броски Силы получают +2 к сложности, или вампир не может тратить кровь на повышение Силы.'],
              ['3 успеха', 'Один год', '«Пожни эту горькую жатву — да обратятся твои ближайшие друзья во врагов». — Друзья персонажа ему не доверяют. На усмотрение Рассказчика это может иметь любые игровые последствия (повышенная сложность Социальных бросков, друзья могут легче впадать в Безумие рядом с персонажем).'],
              ['4 успеха', 'Десять лет', '«Да будет бесплодно семя твоё и чресла всего твоего рода». — Персонаж становится бесплодным или (если это Сородич) не может обращать потомков или создавать гулей.'],
              ['5 успехов', 'Навсегда', '«Печать рока — всё, к чему ты прикоснёшься, обречено». — Пока действует проклятие, простые неудачи считаются провалами.']
            ]
          }
        }
      ]
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Concordance', ru: 'Согласие' },
      description: {
        en: `<p>The Baali makes a Devil’s bargain and takes the unholy nature of his masters into his own being. This warps his body both to his detriment and benefit. A truly dedicated Demon might make numerous such pacts, growing more grotesque and more powerful each time.</p>`,
        ru: `<p>Баали заключает сделку с Дьяволом и принимает нечестивую природу своих хозяев в собственное существо. Это искажает его тело как ему во вред, так и на пользу. По-настоящему преданный Демон может заключить много таких договоров, с каждым разом становясь всё уродливее и сильнее.</p>`
      },
      system: {
        en: `<p>The most typical manifestation of this power incorporates immunity to the damaging effects of fire, though other equivalently-powered assets may be available at the Storyteller’s option. Most of these tributes take the form of left-handed “gifts” with unforeseen consequences (a telltale bronze tint to flame-resistant flesh, a vestigial set of wings, visible talons or horns that cannot be concealed, etc.). This Discipline may be purchased more than once at greater cost to body and soul. (The current shaitan is said to have been so gnarled and twisted by the Masters as to be no longer even remotely mistakable for human.)</p>
<p>Note that three of the banes particular to the Baali — piety, vulnerability to sunlight, and dependency on blood for sustenance — may not be overcome by this Discipline under any circumstances. In the end, it is up to the Storyteller’s discretion what the Baali can or cannot withstand.</p>`,
        ru: `<p>Чаще всего эта сила проявляется как невосприимчивость к разрушительному действию огня, хотя на усмотрение Рассказчика могут быть доступны и другие равноценные преимущества. Большинство этих даров — «подарки с подвохом» с непредвиденными последствиями (выдающий бронзовый отлив огнеупорной плоти, рудиментарная пара крыльев, заметные когти или рога, которые нельзя скрыть, и т. п.). Эту Дисциплину можно приобретать несколько раз — всё большей ценой для тела и души. (Говорят, нынешнего шайтана Хозяева так искривили и изуродовали, что его уже никак нельзя принять за человека.)</p>
<p>Учтите, что три слабости, присущие Баали, — уязвимость к святости, к солнечному свету и зависимость от крови для пропитания — эта Дисциплина ни при каких обстоятельствах преодолеть не может. В конечном счёте, что Баали может выдержать, а что нет, решает Рассказчик.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Summon the Herald of Topheth', ru: 'Призыв Вестника Тофета' },
      description: {
        en: `<p>Using the same skill that allows for calling up demon-fire, the Baali can call a minion of his masters to Earth. Although the names assigned them differ (angel, demon, daeva, djinn, efreet, malakim, shedim, and countless others), the end results are the same. This being is under the Baali’s control, at least for a short time after being summoned. Yet scholars who have studied the blasphemous rite by which this Discipline is enacted note that no provision is made for banishing the Herald.</p>`,
        ru: `<p>С помощью того же умения, что позволяет вызывать демонический огонь, Баали может призвать на Землю прислужника своих хозяев. Хотя имена им дают разные (ангел, демон, дэва, джинн, ифрит, малаким, шедим и бесчисленные другие), итог один. Это существо подчиняется Баали — по крайней мере какое-то время после призыва. Однако учёные, изучавшие кощунственный обряд, которым применяется эта Дисциплина, отмечают, что изгнание Вестника в нём не предусмотрено.</p>`
      },
      system: {
        en: `<p>To summon a Herald of Topheth, the Demon must spend at least three blood points and perform an infernal ceremony. Heralds of Topheth have the following stats: Attributes 10/7/3, Abilities (15 points worth), Willpower 8, Disciplines (10 points worth), Fortitude of at least 3, and the capacity to heal one health level at least every other round. Storytellers should feel free to alter these guidelines based on the power level of the troupe and the form the Herald takes. Though most celestial beings chafe at the notion of wearing a single shape, many adopt those common to myth and legend; preternatural succubi or angels, reptilian horrors, and bat-winged monsters are among the most often seen.</p>`,
        ru: `<p>Чтобы призвать Вестника Тофета, Демон должен потратить хотя бы три пункта крови и провести инфернальную церемонию. Характеристики Вестников Тофета: Атрибуты 10/7/3, Способности (на 15 точек), Сила Воли 8, Дисциплины (на 10 точек), Стойкость не ниже 3 и способность исцелять хотя бы один уровень здоровья каждые два хода. Рассказчик вправе изменять эти ориентиры в зависимости от силы группы и облика, который принимает Вестник. Хотя большинство небесных существ тяготятся необходимостью носить одну форму, многие принимают облики, привычные по мифам и легендам: сверхъестественные суккубы или ангелы, рептилоидные чудовища и монстры с крыльями летучей мыши встречаются чаще всего.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Contagion', ru: 'Зараза' },
      description: {
        en: `<p>The most damaging disease is human sin. Pandora learned it to her detriment, as did the ungrateful and impolite denizens of Sodom. The Baali, of course, revel in the slow decay of human settlements, and Methuselahs of the bloodline learn to infect a mortal community with jealousy, slander, hate, and bigotry. Crime and violence soar, petty angers give rise to seething hatreds, and local economies take a downward spiral. Marriages end over trivial quarrels and the world becomes a nastier place in general. In the history of the Baali, entire towns and villages have been temporarily enslaved to an infernal master’s will.</p>`,
        ru: `<p>Самая разрушительная болезнь — человеческий грех. Пандора узнала это на свою беду, как и неблагодарные и неучтивые жители Содома. Баали, конечно, упиваются медленным разложением людских поселений, а Мафусаилы этой линии крови учатся заражать сообщество смертных завистью, клеветой, ненавистью и нетерпимостью. Преступность и насилие стремительно растут, мелкие обиды перерастают в кипящую ненависть, а местная экономика идёт под откос. Браки распадаются из-за пустяковых ссор, и мир в целом становится гаже. В истории Баали целые города и деревни на время порабощались воле инфернального хозяина.</p>`
      },
      system: {
        en: `<p>Successes garnered on an <strong>Intelligence + Occult</strong> roll (difficulty 9) must be divided between the intensity and the area of the desired effect – at least two successes are needed to cover both area and effect. Sufficiently high degrees of Auspex or powers that detect demons may be able to pick up on this vague, malevolent aura; otherwise they will simply assume that times have taken a dire change for the worse.</p>`,
        ru: `<p>Успехи броска <strong>Интеллект + Оккультные Знания</strong> (сложность 9) нужно разделить между силой и площадью желаемого эффекта; чтобы покрыть и площадь, и эффект, нужно хотя бы два успеха. Достаточно высокие уровни Прорицания или силы, распознающие демонов, могут уловить эту смутную злобную ауру; иначе все просто решат, что времена круто изменились к худшему.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Area', 'Effect'],
            ru: ['Успехи', 'Площадь', 'Эффект']
          },
          rows: {
            en: [
              ['1 success', 'Immediate vicinity', 'Ill-tempered/out-of-sorts behavior'],
              ['2 successes', 'An office complex', 'Civil/domestic unrest, prejudice'],
              ['3 successes', 'A city block', 'Angry (even riotous) dissent'],
              ['4 successes', 'A stadium or apartment complex', 'Bar-brawls, hate crimes, blood in the streets'],
              ['5+ successes', 'An entire city', 'A throng of bloodthirsty single-minded Philistines']
            ],
            ru: [
              ['1 успех', 'Непосредственная близость', 'Раздражительность, дурное настроение'],
              ['2 успеха', 'Офисный комплекс', 'Гражданские и семейные раздоры, предрассудки'],
              ['3 успеха', 'Городской квартал', 'Гневное (даже бунтарское) недовольство'],
              ['4 успеха', 'Стадион или жилой комплекс', 'Драки в барах, преступления на почве ненависти, кровь на улицах'],
              ['5+ успехов', 'Целый город', 'Толпа кровожадных одержимых филистимлян']
            ]
          }
        }
      ]
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Call the Great Beast', ru: 'Призыв Великого Зверя' },
      description: {
        en: `<p>This Discipline is largely theoretical. Baali have, in the past, boasted that their most powerful elders know a ritual that can tear a rift to the Outer Dark and allow the creatures that dwell there into our world. Occasionally, a vampire destroys a Baali and sees the beginnings of such a ritual carved on a wall or tattooed onto a minion’s flesh. But even among the Kindred who know of the Baali and what they are capable of, the ability to Call the Great Beast doesn’t meet with much credence. This isn’t because the Kindred don’t think it’s possible, but because they realize that if a Demon ever succeeded in using it, there wouldn’t be much to be done anyway.</p>`,
        ru: `<p>Эта Дисциплина во многом теоретическая. Баали в прошлом хвастались, что их самые могущественные старейшины знают ритуал, способный пробить брешь во Внешнюю Тьму и впустить в наш мир обитающих там существ. Иногда вампир, уничтоживший Баали, видит начало такого ритуала, вырезанное на стене или вытатуированное на плоти прислужника. Но даже среди Сородичей, знающих о Баали и их возможностях, способности Призвать Великого Зверя не очень-то верят. Не потому, что Сородичи считают это невозможным, а потому, что понимают: если Демону когда-нибудь это удастся, сделать всё равно будет мало что можно.</p>`
      },
      system: {
        en: `<p>The preparatory ritual requires a tremendous investment of time and sacrifice; veiled allusions such as “fivescore souls, plucked clean and whole” and “when three times sets the hooded sun” indicate a selective sacrificial rite spanning days, nights, and dozens of victims. (Deviation or imperfection in this litany may well have unforeseen consequences, ranging from simple failure to unwelcome demonic attention)</p>
<p>At this point, the high priest expends all of his permanent Willpower and releases his consciousness in a desperate attempt to breach the gulf Beyond, becoming an empty vessel for whatever will most effectively end the world as your chronicle knows it. You’re the Storyteller — what would the Devil do to your world?</p>
<p>(Call the Great Beast has two main functions in the chronicle. It’s either a plot device that the characters must work to prevent, or a means to change the world of Vampire into a demon-infested apocalypse. Either is useful, but it’s not the sort of power that a vampire just pulls out casually.)</p>`,
        ru: `<p>Подготовительный ритуал требует огромных затрат времени и жертв; туманные намёки вроде «сто душ, сорванных чистыми и целыми» и «когда трижды зайдёт солнце под капюшоном» указывают на избирательный жертвенный обряд, растянутый на дни и ночи и требующий десятков жертв. (Отклонение или неточность в этой литании вполне может иметь непредвиденные последствия — от простой неудачи до нежелательного внимания демонов.)</p>
<p>На этом этапе верховный жрец расходует всю свою постоянную Силу Воли и высвобождает сознание в отчаянной попытке преодолеть пропасть Запредельного, становясь пустым сосудом для того, что вернее всего положит конец миру вашей хроники. Вы Рассказчик — что сделал бы Дьявол с вашим миром?</p>
<p>(У Призыва Великого Зверя две основные функции в хронике. Это либо сюжетный приём, который персонажи должны предотвратить, либо способ превратить мир «Вампира» в апокалипсис, кишащий демонами. И то и другое полезно, но это не та сила, которую вампир достаёт между делом.)</p>`
      }
    }
  ]
});
