// dominate: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('dominate', {
  name: { en: 'Dominate', ru: 'Доминирование' },
  clans: { en: 'Giovanni, Lasombra, Tremere, Ventrue', ru: 'Вентру, Джованни, Ласомбра, Тремер' },
  bloodlines: { en: 'Angellis Ater, Dominate Malkavians, Kiasyd, Kolduns, Lasombra Antitribu, Nagaraja, Old Clan Tzimisce, Tremere Antitribu, Ventrue Antitribu', ru: 'Ангеллис Атер, Вентру-антитрибу, Киасиды, Колдуны, Ласомбра-антитрибу, Малкавианы с Доминированием, Нагараджа, Тремер-антитрибу, Цимисхи Старого Клана' },
  description: {
    en: `<p>Dominate is one of the most dreaded of Disciplines. It is a vampire's ability to influence another person's thoughts and actions through her own force of will. Dominate requires that the vampire capture her victim's gaze; as such, it may be used against only one subject at a time. Further, commands must be issued verbally, although simple orders may be made with signs — for example, a pointed finger and forceful expression to indicate "Go!" However, the subject won't comply if he can't understand the vampire, no matter how powerful the Kindred's will is.</p>
<p>Perhaps unsurprisingly, vampires to which Dominate comes naturally tend to be from willful, domineering Clans. The <strong>Giovanni</strong>, <strong>Lasombra</strong>, <strong>Tremere</strong>, and <strong>Ventrue</strong> all consider an iron will to be a boon, and are eager to impose that iron will on any who would move against them.</p>`,
    ru: `<p>Доминирование — одна из самых страшных Дисциплин. Это способность вампира влиять на мысли и действия другого человека силой своей воли. Доминирование требует, чтобы вампир захватил взгляд своей жертвы; поэтому его можно использовать только против одной цели за раз. Кроме того, приказы должны отдаваться устно, хотя простые распоряжения могут быть сделаны с помощью знаков — например, указательным пальцем и сильным выражением лица, указывающим «Иди!». Однако субъект не подчинится, если не сможет понять вампира, независимо от того, насколько сильна воля Сородича.</p>
<p>Возможно, неудивительно, что вампиры, для которых навык Доминирования является естественным, как правило, принадлежат к своенравным, властным кланам. <strong>Джованни</strong>, <strong>Ласомбра</strong>, <strong>Тремер</strong> и <strong>Вентру</strong> считают железную волю благом и стремятся навязать её любому, кто осмелится им противостоять.</p>`
  },
  specialSection: {
    title: { en: 'Eye Contact', ru: 'Зрительный Контакт' },
    content: {
      en: `<p>Many myths and stories exist about a vampire's mystical ability to put people under her spell by looking deeply into her victim's eyes. A number of Kindred Discipline powers (most notably Dominate) require eye contact in order to work. Other vampires, learning of this requirement, have attempted everything from wearing mirrored sunglasses to gouging out their own eyes in order to prevent an elder from exerting his will upon them. But Kindred are not so easily thwarted.</p>
<p>The need for eye contact stems from the aggressor Kindred's need to see his victim's soul, and the eyes are traditionally known as the windows to the soul. While the vampire needs to capture his target's attention, the target's eyes need not be present for such a power to work — they only need to find the soul of his victim laid bare.</p>
<p>A target trying to avoid eye contact can make a <strong>Willpower</strong> roll against a difficulty equal to the Dominate user's <strong>Manipulation + Intimidation</strong>. The difficulty may be reduced for mitigating factors: −1 if the target obscures his eyes slightly (closing her eyes or wearing dark sunglasses), up to −3 if the eyes are completely unseen (thick blindfold or eyes removed). Ultimately, it is up to the Storyteller to decide whether eye contact is established in a particular case.</p>`,
      ru: `<p>Существует множество мифов и историй о мистической способности вампира околдовывать людей, заглядывая им прямо в глаза. Для действия ряда способностей Сородичей (особенно Доминирования) необходим зрительный контакт. Другие вампиры, узнав об этом требовании, пытались использовать всё — от зеркальных солнцезащитных очков до выкалывания собственных глаз. Но Сородичам не так-то просто помешать.</p>
<p>Необходимость зрительного контакта проистекает из потребности Сородича видеть душу своей жертвы. Хотя вампиру необходимо привлечь внимание своей цели, глаза жертвы не обязательны для того, чтобы такая сила сработала — ему достаточно увидеть обнажённую душу своей жертвы.</p>
<p>Цель, пытающаяся избежать зрительного контакта, может совершить проверку <strong>Силы Воли</strong> со сложностью, равной <strong>Манипуляции + Запугивание</strong> пользователя Доминирования. Сложность может быть снижена за счёт смягчающих факторов: −1, если цель слегка скрывает свои глаза (закрывает глаза или надевает тёмные очки), до −3, если глаза полностью скрыты (толстая повязка или выколотые глаза). В конечном счёте решение принимает Рассказчик.</p>`
    }
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Command', ru: 'Приказ' },
      illustrationAlt: {
        en: 'A silver-haired Ventrue holds a guard’s gaze as he sinks to one knee and drops his keys.',
        ru: 'Седовласая Вентру смотрит охраннику прямо в глаза. Он опускается на одно колено и роняет ключи.'
      },
      description: {
        en: `<p>The vampire locks eyes with the subject and speaks a one-word command, which the subject must obey instantly. The order must be clear and straightforward: run, agree, fall, yawn, jump, laugh, surrender, stop, scream, follow. If the command is at all confusing or ambiguous, the subject may respond slowly or perform the task poorly. The subject cannot be ordered to do something directly harmful to herself, so a command like "die" is ineffective.</p>
<p>The command may be included in a sentence, thereby concealing the power's use from others. This effort at subtlety still requires the Kindred to make eye contact at the proper moment and stress the key word slightly. An alert bystander — or even the victim — may notice the emphasis. Still, unless she's conversant with supernatural powers, the individual is likely to attribute the utterance and the subsequent action to bizarre coincidence.</p>`,
        ru: `<p>Вампир встречается с жертвой взглядом и произносит команду из одного слова, которой та должна подчиниться немедленно. Приказ должен быть чётким и простым — беги, согласись, упади, зевай, прыгай, смейся, сдайся, остановись, следуй. Если команда сбивает с толку или двусмысленна, индивидуум может отзываться медленно и выполнять задачу плохо. Индивидууму нельзя приказать совершить нечто, способное причинить ему прямой вред, так что команда «умри» не сработает.</p>
<p>Команду можно скрыть внутри предложения, маскируя применение способности от окружающих. Для этого Сородич всё так же должен смотреть жертве в глаза и в нужный момент слегка выделить ключевое слово. Бдительный наблюдатель — или даже жертва — может заметить ударение; однако, если только собеседник не обладает сверхъестественными способностями, индивидуум склонен объяснять это странным стечением обстоятельств.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Intimidation</strong> (difficulty equals the target's current Willpower points). More successes force the subject to act with greater vigor or for a longer duration (continue running for a number of turns, go off on a laughing jag, scream uncontrollably).</p>
<p>Remember, too, that being commanded to act against one's Nature confounds the use of this power. Being told to "sleep!" in a dangerous situation or "attack!" in police custody may not have the desired effect, or indeed, any effect at all.</p>`,
        ru: `<p>Игрок делает бросок <strong>Манипулирование + Запугивание</strong> (сложность равна значению постоянной Силы Воли жертвы). Большее число успехов побуждают жертву действовать с большим рвением или более долгий период времени (продолжать бег несколько ходов, разразиться приступом смеха, кричать во всё горло).</p>
<p>Помните также, что приказы, противоречащие Натуре цели, затрудняют использование этой силы. Приказ «спать!» в опасной ситуации или «нападать!» в полицейском участке могут не дать желаемого эффекта, или же вообще никакого эффекта.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Mesmerize', ru: 'Гипноз' },
      description: {
        en: `<p>With this power, a vampire can verbally implant a false thought or hypnotic suggestion in the subject's subconscious mind. Both Kindred and target must be free from distraction, since Mesmerize requires intense concentration and precise wording to be effective. The vampire may activate the imposed thought immediately or establish a stimulus that will trigger it later. The victim must be able to understand the vampire, though the two need to maintain eye contact only as long as it takes to implant the idea.</p>
<p>Mesmerize allows for anything from simple, precise directives (handing over an item) to complex, highly involved ones (taking notes of someone's habits and relaying that information at an appointed time). It is not useful for planting illusions or false memories. A subject can have only one suggestion implanted at any time.</p>`,
        ru: `<p>При помощи этой способности вампир может устно внедрить ложную мысль или гипнотическое внушение в подсознание индивидуума. И Сородич, и его жертва не должны ни на что отвлекаться, поскольку, чтобы Гипноз подействовал, требуется интенсивная концентрация и точное формулирование. Вампир может активировать внушённую мысль немедленно или указать стимул, который пробудит её позднее. Жертва должна быть способна понимать вампира, и требуется смотреть в глаза, пока внедряется внушение.</p>
<p>Гипноз позволяет внедрять что угодно — от простых прямых указаний (передать предмет) до сложных и многоступенчатых (вести записи о чьих-нибудь привычках и предоставить эти сведения в указанный срок). Индивидууму можно внедрить лишь одно внушение единовременно.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Leadership</strong> (difficulty equal to the target's current Willpower points). The number of successes determines how well the suggestion takes hold. At one or two successes, the subject cannot be forced to do anything that seems strange to her. At three or four successes, the command is effective unless following it endangers the subject. At five successes or greater, the vampire can implant nearly any sort of command.</p>
<p>No matter how strong the Kindred's will, his command cannot force the subject to harm herself directly or defy her innate Nature. If a vampire tries to Mesmerize a subject before the target fulfills a previously implanted directive, compare the successes rolled — whichever roll had the greater number of successes governs; the other suggestion is wiped clean. If the successes are equal, the newer command supplants the old one.</p>`,
        ru: `<p>Игрок делает бросок <strong>Манипулирование + Лидерство</strong> (сложность равна временной Силе Воли жертвы). Количество успехов определяет, насколько хорошо внушение укореняется в подсознании. При одном или двух успехах индивидуума невозможно принудить делать что-либо, кажущееся ему странным. При трёх или четырёх успехах приказ сработает, если только не подвергает индивидуума опасности. При пяти успехах или больше вампир может внушить практически любую команду.</p>
<p>Независимо от силы воли Сородича, его приказ не может принудить жертву нанести себе прямой вред или отказаться от своей глубинной Натуры. Если вампир пытается загипнотизировать индивидуума до того, как тот выполнит ранее внушённый приказ, сравнивается количество успехов — в подсознании укореняется тот приказ, при отдаче которого было набрано большее число успехов; другое внушение стирается.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'The Forgetful Mind', ru: 'Забвение' },
      description: {
        en: `<p>After capturing the subject's gaze, the vampire delves into the subject's memories, stealing or re-creating them at his whim. The Forgetful Mind does not allow for telepathic contact; the Kindred operates much like a hypnotist, asking directed questions and drawing out answers from the subject. He may alter the subject's mind only slightly (quite effective for eliminating memories of the victim meeting or even being fed upon by the vampire) or utterly undo the victim's memories of her past.</p>
<p>The degree of detail used has a direct bearing on how strongly the new memories take hold. A simplistic or incomplete false memory crumbles much more quickly than one with more attention to detail. Even in its simplest applications, The Forgetful Mind requires tremendous skill and finesse. Doing so leaves a gap in the victim's mind, however — a hole that can give rise to further problems. Memories may return in pieces as dreams, or through sensory triggers like a familiar odor or spoken phrase.</p>
<p>A vampire can also sense when a subject's memories were altered through use of this power, and even restore them, as a hypnotist draws forth suppressed thoughts.</p>`,
        ru: `<p>Поймав взгляд индивидуума, вампир погружается в его воспоминания, забирая или преобразовывая их по собственной прихоти. Забвение не делает возможным телепатический контакт; Сородич действует скорее как гипнотизёр, задавая направляющие вопросы и извлекая из индивидуума ответы. Он может изменить сознание индивидуума лишь слегка — что неплохо подходит для удаления воспоминаний о встрече жертвы с вампиром или о том, что ею питались — или полностью стереть всю память о прошлом жертвы.</p>
<p>Степень детализации внушаемого серьёзно влияет на то, как хорошо укореняются воспоминания. Упрощённые или неполные ложные воспоминания разрушаются куда быстрее детальных. Даже при самом простом применении, «Забвение» требует огромного умения и точности. Подобные действия оставляют провал в сознании жертвы — дыру, которая может породить дальнейшие проблемы. Серьёзные воспоминания могут возвращаться фрагментарно в виде снов или при помощи сенсорных триггеров.</p>
<p>При помощи этой способности вампир также может почувствовать, что воспоминания индивидуума были изменены, и даже восстанавливать их, подобно тому, как гипнотизёр вытаскивает подавленные разумом мысли.</p>`
      },
      system: {
        en: `<p>The player states what sorts of alteration he wants to perform, then rolls <strong>Wits + Subterfuge</strong> (difficulty equal to the target's current Willpower points). Any success pacifies the victim for the amount of time it takes the vampire to perform the verbal alteration, provided the vampire does not act aggressively toward her. The table below indicates the degree of modification possible. If the successes rolled don't allow for the extent of change desired, the Storyteller reduces the resulting impact.</p>
<p>To restore removed memories or sense false ones, the character's Dominate rating must be equal to or higher than that of the vampire who made the alteration. The player must make a <strong>Wits + Empathy</strong> roll (difficulty equal to the original vampire's permanent Willpower rating) and score more successes than his predecessor did. However, the Kindred cannot use The Forgetful Mind to restore his own memories if they were stolen in such a way.</p>`,
        ru: `<p>Игрок указывает, какой тип изменений он желает осуществить, затем делает бросок <strong>Сообразительность + Хитрость</strong> (сложность равна значению временной Силы Воли цели). Любой успех успокаивает жертву на время, которое требуется вампиру для вербального изменения, при условии что вампир не предпринимает агрессивных действий. Нижеприведённая таблица указывает степень допустимых изменений памяти. Если количество полученных успехов не позволяет провести заявленное изменение, Рассказчик уменьшает степень итогового воздействия.</p>
<p>Чтобы восстановить удалённые воспоминания или почувствовать ложные, значение Доминирования персонажа должно быть равно или выше значения Доминирования вампира, производившего изменения. Игрок должен сделать бросок <strong>Сообразительность + Эмпатия</strong> (сложность равна значению постоянной Силы Воли первого вампира) и набрать больше успехов, чем получил его предшественник.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'May remove a single memory; lasts one day.'],
            ['2 successes', 'May remove, but not alter, memory permanently.'],
            ['3 successes', 'May make slight changes to memory.'],
            ['4 successes', 'May alter or remove entire scene from subject\'s memory.'],
            ['5+ successes', 'May reconstruct entire periods of subject\'s life.']
          ],
          ru: [
            ['1 успех', 'Можно стереть одно воспоминание; действует один день.'],
            ['2 успеха', 'Можно удалять воспоминания навсегда, но не изменять их.'],
            ['3 успеха', 'Можно слегка изменять память.'],
            ['4 успеха', 'Можно изменить или удалить из памяти целую сцену.'],
            ['5+ успехов', 'Можно реконструировать целые периоды жизни индивидуума.']
          ]
        }
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Conditioning', ru: 'Промывка Мозгов' },
      description: {
        en: `<p>Through sustained manipulation, the vampire can make a subject more pliant to the Kindred's will. Over time, the victim becomes increasingly susceptible to the vampire's influence while simultaneously growing more resistant to the corrupting efforts of other Kindred. Gaining complete control over a subject's mind is no small task, taking weeks or even months to accomplish.</p>
<p>Kindred often fill their retainers' heads with subtle whispers and veiled urges, thereby ensuring these mortals' loyalty. Yet vampires must pay a high price for the minds they ensnare. Servants Dominated in this way lose much of their passion and individuality. They follow the vampire's orders quite literally, seldom taking initiative or showing any imagination. In the end, such retainers become like automatons or the walking dead.</p>`,
        ru: `<p>При помощи продолжительных манипуляций вампир может сделать индивидуума более податливым воле Сородича. Со временем жертва становится крайне восприимчивой к влиянию вампира, одновременно становясь более устойчивой к разлагающему воздействию других бессмертных. Получить полный контроль над разумом индивидуума — непростое дело, на которое уходят недели или даже месяцы.</p>
<p>Сородичи часто наполняют сознание своих слуг смутными шепотами и скрытыми побуждениями, обеспечивая верность этих смертных. Но порабощение умов обходится вампирам недёшево. Слуги, задоминированные подобным образом, теряют большую часть своего энтузиазма и индивидуальности. Они выполняют приказы буквально, редко выказывая инициативу или проявляя изобретательность. В конце концов подобные слуги становятся похожими на роботов или зомби.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Charisma + Leadership</strong> (difficulty equal to the target's current Willpower points) once per scene. Conditioning is an extended action for which the Storyteller secretly determines the number of successes required — typically five to 10 times the subject's Self-Control/Instinct rating. Only through roleplaying may a character discern whether his subject is conditioned successfully.</p>
<p>Once the vampire accumulates half the required successes, the Storyteller may apply a lower difficulty to subsequent uses of Dominate. After full conditioning, the target falls so far under the vampire's influence that the Kindred need not make eye contact or even be present to retain absolute control. No command roll is necessary unless the subject is totally isolated from the vampire's presence. Even if a command roll fails, the target will still likely carry out part of the orders given.</p>
<p>After the subject is fully conditioned, other Kindred find her more difficult to Dominate — difficulties are raised by two (maximum 10). To shake Conditioning, the subject must be separated entirely from the vampire for roughly six months, less a number of weeks equal to the subject's permanent Willpower rating. If the vampire encounters the target before that time passes, a single successful <strong>Charisma + Leadership</strong> roll completely reasserts dominance.</p>`,
        ru: `<p>Игрок делает бросок <strong>Харизма + Лидерство</strong> (сложность равна значению временной Силы Воли цели) раз в сцену. «Промывка Мозгов» — продолжительное действие; Рассказчик втайне определяет количество требуемых успехов — обычно от пяти до десяти умноженное на значение Самоконтроля/Инстинкта индивидуума. Успешность промывки персонаж может определить только по ходу отыгрыша.</p>
<p>Как только вампир набирает половину необходимых успехов, Рассказчик может снизить сложность последующих применений Доминирования. После полной промывки жертва настолько глубоко попадает под власть вампира, что Сородичу даже не требуется смотреть ей в глаза и вообще находиться рядом. Не требуется никакого броска на отдачу приказа, разве что индивидуум полностью изолирован от вампира.</p>
<p>После полной промывки другим Сородичам значительно сложнее задоминировать жертву — сложность поднимается на два (максимум 10). Чтобы снять «Промывку Мозгов», индивидуума нужно полностью разлучить с вампиром примерно на шесть месяцев, минус число недель, равное значению постоянной Силы Воли жертвы. Если вампир встречается с жертвой до истечения срока, достаточно одного успешного броска <strong>Харизма + Лидерство</strong>, чтобы полностью восстановить контроль.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Possession', ru: 'Одержимость' },
      description: {
        en: `<p>At this level of Dominate, the force of the Kindred's psyche is such that it can utterly supplant the mind of a mortal subject. Speaking isn't required, but the vampire must capture the victim's gaze. Once the Kindred overwhelms the subject's mind, the vampire moves his consciousness into the victim's body and controls it as easily as he uses his own. The mortal falls into a mental fugue while under possession — aware of events only in a distorted, dreamlike fashion. In turn, the vampire's mind focuses entirely on controlling the mortal; his own body lies in a torpid state, defenseless.</p>
<p>Vampires cannot possess one another in this fashion, as even the weakest Kindred's mind is strong enough to resist such straightforward mental dominance. Only through a blood bond can one vampire control another to this degree. Supernatural creatures also cannot be possessed in this way, although ghouls that have drunk from the vampire using Possession can.</p>`,
        ru: `<p>На этом уровне Доминирования сила духа Сородича настолько велика, что может полностью вытеснять сознание смертного индивидуума. Говорить не обязательно, но вампир должен поймать взгляд жертвы. После того как Сородич захлестнёт разум индивидуума, вампир перемещает своё сознание в тело жертвы и управляет им так же легко, как пользуется и своим собственным. Смертный во время одержимости впадает в ментальное оцепенение — он осознаёт происходящее лишь искажённо, словно во сне. Тело вампира лежит в состоянии, похожем на торпор, не способное препятствовать никаким предпринимаемым против него действиям.</p>
<p>Вампиры не могут таким образом вселяться друг в друга, поскольку разум даже самого слабого Сородича достаточно силён, чтобы сопротивляться настолько откровенному ментальному порабощению. Лишь при помощи уз крови один вампир может настолько полно контролировать другого. Сверхъестественных созданий также нельзя подчинить подобным образом, хотя таким образом возможно подчинить гулей самого вампира.</p>`
      },
      system: {
        en: `<p>The vampire must completely strip away the target's Willpower prior to possessing her. The player spends a Willpower point, then rolls <strong>Charisma + Intimidation</strong>, while the subject rolls his Willpower in a resisted action (difficulty 7 for each). For each success the vampire obtains over the victim's total, the target loses a point of temporary Willpower. Only if the attacker botches can the subject escape her fate — this makes the target immune to any further Dominate attempts by that vampire for the rest of the story.</p>
<p>Once the target loses all her temporary Willpower, the vampire rolls <strong>Manipulation + Intimidation</strong> (difficulty 7) to determine how fully he assumes control. Similar to the Animalism power Subsume the Spirit, multiple successes allow the use of some mental Disciplines, as noted in the table below.</p>
<p>The vampire experiences everything the mortal body feels during possession. Any damage the victim's body sustains is also applied to the character's body (though the Kindred may soak as normal). If the mortal dies before the vampire's soul can flee, the character's body falls into torpor. At each sunrise, the vampire must roll Courage (difficulty 8) or be expelled from the body — if forced out, the vampire tumbles into the astral plane, his soul permanently lost.</p>`,
        ru: `<p>Прежде чем вселиться в жертву, вампир должен полностью лишить её Силы Воли. Игрок тратит пункт Силы Воли, затем делает бросок <strong>Харизма + Запугивание</strong>, а жертва кидает Силу Воли в броске сопротивления (сложность 7 для обоих). За каждый успех вампира сверх суммы успехов жертвы та теряет пункт временной Силы Воли. Только провал агрессора позволяет жертве избежать своей судьбы — при этом жертва становится неуязвимой для любых последующих попыток Доминирования данным вампиром до конца истории.</p>
<p>Когда жертва лишается всей временной Силы Воли, вампир делает бросок <strong>Манипулирование + Запугивание</strong> (сложность 7), чтобы определить, насколько полный контроль над смертной оболочкой он получит. Наподобие «Слияния Духа», многочисленные успехи позволяют персонажу применять некоторые ментальные Дисциплины, указанные в таблице ниже.</p>
<p>Вампир во время захвата тела чувствует всё, что ощущает смертное тело. Любой урон, получаемый телом жертвы, также обрушивается и на тело персонажа (хотя Сородич может поглощать повреждения как обычно). Если смертный умирает прежде чем вампир успевает покинуть тело, собственное тело персонажа впадает в торпор. С каждым рассветом вампир должен делать бросок Смелости (сложность 8), иначе будет исторгнут из тела — изгнанный вампир низвергается на астральный план, его душа оказывается навеки потеряна.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Cannot use Disciplines'],
            ['2 successes', 'Can use Auspex and other sensory powers'],
            ['3 successes', 'Can also use Presence and other powers of emotional manipulation'],
            ['4 successes', 'Can also use Dementation, Dominate, and other powers of mental manipulation'],
            ['5 successes', 'Can also use Chimerstry, Necromancy, Thaumaturgy, and other mystical powers']
          ],
          ru: [
            ['1 успех', 'Нельзя применять Дисциплины'],
            ['2 успеха', 'Можно применять Прорицание и другие сенсорные способности'],
            ['3 успеха', 'Можно также применять Присутствие и другие способности, манипулирующие эмоциями'],
            ['4 успеха', 'Можно также применять Доминирование, Помешательство и другие ментальные способности'],
            ['5 успехов', 'Можно также применять Химерию, Некромантию, Тауматургию и другие мистические способности']
          ]
        }
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Chain the Psyche', ru: 'Оковы Души' },
      description: {
        en: `<p>Not content with merely commanding their subjects, some elders apply this power to ensure obedience from recalcitrant victims. Chain the Psyche is a Dominate technique that inflicts incapacitating pain on a target who attempts to break the vampire's commands.</p>`,
        ru: `<p>Неудовлетворённые простым командованием своими подчинёнными, некоторые старейшины применяют эту способность, чтобы обеспечить повиновение упорствующих жертв. «Оковы Души» — техника Доминирования, причиняющая мучительную боль жертве, которая пытается нарушить приказы вампира.</p>`
      },
      system: {
        en: `<p>The player spends a blood point when her character applies Dominate to a subject. Any attempt the subject makes to act against the vampire's implanted commands or to recover stolen memories causes intense pain. When such an attempt is made, the Storyteller rolls the character's <strong>Manipulation + Intimidation</strong> (difficulty equal to the subject's <strong>Stamina + Empathy</strong>). Each success equals one turn that the victim is unable to act, as she is wracked with agony. Each application of Chain the Psyche crushes a number of resistance attempts equal to the character's Manipulation rating, after which the effect fades.</p>`,
        ru: `<p>Игрок тратит пункт крови, когда его персонаж использует Доминирование на индивидууме. Любая попытка индивидуума действовать вразрез со внушённым приказом вампира или восстановить утраченные воспоминания причиняет сильную боль. Когда предпринимается подобная попытка, Рассказчик делает бросок <strong>Манипулирование + Запугивание</strong> персонажа (сложность равна <strong>Выносливость + Эмпатия</strong> жертвы). Каждый успех означает один ход, в который жертва не способна действовать, охваченная мучительной болью. Каждое применение «Оков Души» сокрушает количество попыток сопротивления, равное значению Манипулирования персонажа, после чего эффект исчезает.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Loyalty', ru: 'Верность' },
      description: {
        en: `<p>With this power in effect, the elder's Dominate is so strong that other vampires find it almost impossible to break with their own commands. Despite the name, Loyalty instills no special feelings in the victim — the vampire's commands are simply implanted far more deeply than normal.</p>`,
        ru: `<p>Когда действует эта способность, Доминирование старейшины настолько сильно, что другие вампиры оказываются почти неспособны проломить его собственными командами. Вопреки названию, «Верность» не внушает никаких особенных чувств жертве — просто команды вампира внедряются куда глубже обычного.</p>`
      },
      system: {
        en: `<p>Any other vampire attempting to employ Dominate on a subject who has been Dominated by a vampire with Loyalty has a +3 difficulty modifier to his rolls and must spend an additional Willpower point.</p>`,
        ru: `<p>Любой другой вампир, пытающийся применить Доминирование на индивидууме, который уже задоминирован вампиром, владеющим «Верностью», должен потратить дополнительный пункт Силы Воли и делать все броски Доминирования с +3 к сложности.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Obedience', ru: 'Подчинение' },
      description: {
        en: `<p>While most Kindred must employ Dominate through eye contact, some powerful elders may command loyalty with the lightest brush of a hand.</p>`,
        ru: `<p>Хотя большинство Сородичей применяют Доминирование при помощи взгляда в глаза, некоторые могущественные старейшины способны вызвать повиновение даже малейшим касанием руки.</p>`
      },
      system: {
        en: `<p>The character can employ all Dominate powers through touch instead of eye contact (although eye contact still works). Skin contact is necessary — simply touching the target's clothing or something she is holding will not suffice. The touch does not have to be maintained for the full time it takes to issue a Dominate command, though repeated attempts to Dominate a single target require the character to touch the subject again.</p>`,
        ru: `<p>Персонаж может применять все способности Доминирования посредством прикосновения, вместо взгляда в глаза (хотя и взгляд по-прежнему подействует). Необходимо соприкосновение кожей — просто прикоснуться к одежде жертвы или чему-то, что она держит, будет недостаточно. Соприкосновение не обязательно удерживать в течение всего времени отдачи команды, но для повторных попыток Доминирования той же жертвы персонажу понадобится вновь прикоснуться к ней.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Mass Manipulation', ru: 'Власть над Массами' },
      description: {
        en: `<p>A truly skilled elder may command small crowds through the use of this power. By manipulating the strongest minds within a given group, a gathering may be directed to the vampire's will.</p>`,
        ru: `<p>По-настоящему искусный старейшина может управлять небольшими группами, используя эту силу. Манипулируя сильнейшими умами в данной группе, он может подчинить собрание воле вампира.</p>`
      },
      system: {
        en: `<p>The player declares that he is using this power before rolling for the use of another Dominate power. The difficulty of the roll is that which would be required to Dominate the most resistant member of the target group — if he cannot be Dominated, no one in his immediate vicinity can. For every success past that needed to inflict the desired result on the first target, the player may choose one additional target to receive the same effect in its entirety. The vampire needs to make eye contact only with the initial target.</p>`,
        ru: `<p>Игрок должен заявить о своём намерении использовать эту способность перед броском для использования другой способности Доминирования. Сложность броска определяется сложностью, необходимой для подчинения наиболее сопротивляющегося члена целевой группы — если его самого подчинить невозможно, то и никого в непосредственной близости от него подчинить тоже нельзя. За каждый успех, превышающий необходимый для первой цели, игрок может выбрать ещё одну цель, которая получит тот же эффект в полном объёме. Вампиру достаточно установить зрительный контакт только с первоначальной целью.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Still the Mortal Flesh', ru: 'Упокоение Смертной Плоти' },
      description: {
        en: `<p>Despite its name, this power may be employed on vampires as well as mortals, and it has left more than one unfortunate victim writhing in agony — or unable to do even that. A vampire who has developed this power is able to override her victim's body as easily as his mind in order to cut off his senses or even stop his heart. It is rumored that this power once came more easily to the Kindred, but modern medicine has made the bodies and spirits of mortals more resistant to such manipulations.</p>`,
        ru: `<p>Несмотря на название, эта сила может быть использована как против вампиров, так и против смертных, и она уже не раз оставляла несчастных жертв корчиться в агонии. Вампир, обретший эту силу, способен с такой же лёгкостью управлять телом жертвы, как и её разумом, — оборвать её чувства или даже остановить сердце. Ходят слухи, что раньше эта сила давалась Сородичам легче, но современная медицина сделала тела и души смертных более устойчивыми к подобным манипуляциям.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Medicine</strong> (difficulty equal to the target's current Willpower points + 2; a difficulty over 10 means this power cannot affect the target at all). The effect lasts for one turn per success. The player must choose what function of the target's body is being cut off before rolling — breathing, circulation, perspiration, sight, and hearing are all viable targets. While the power is in effect, the vampire can either stop any one of those functions entirely or cause them to fluctuate erratically.</p>
<p>Most mortals panic if suddenly struck blind, but only the shutdown of the heart will kill a target on the spot. Vampires are unaffected by loss of heartbeat or breathing, but may be rendered deaf and blind as easily as mortals.</p>`,
        ru: `<p>Игрок совершает бросок <strong>Манипулирование + Медицина</strong> (сложность равна текущему значению Силы Воли цели + 2; сложность выше 10 означает, что эта способность вообще не может повлиять на цель). Эффект длится один ход за каждый успех. Перед броском игрок должен выбрать, какая функция тела цели будет отключена — дыхание, кровообращение, потоотделение, зрение и слух являются подходящими целями. Пока действует способность, вампир может либо полностью остановить любую из этих функций, либо вызвать их неконтролируемые колебания.</p>
<p>Большинство смертных паникует, если внезапно лишается зрения, но только остановка сердца убьёт цель на месте. На вампиров не влияет потеря сердцебиения или дыхания, но они могут быть лишены слуха и зрения так же легко, как смертные.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Far Mastery', ru: 'Удалённое Присутствие' },
      description: {
        en: `<p>This refinement of Obedience (though the character need not have learned Obedience first) allows the use of Dominate on any subject that the vampire is familiar with, at any time, over any distance. If the elder knows where his target is, he may issue commands as if he were standing face-to-face with his intended victim.</p>`,
        ru: `<p>Это более совершенная форма «Подчинения» (персонажу не обязательно изучать «Подчинение», чтобы изучить её) — позволяет использовать Доминирование над любым знакомым вампиру индивидуумом, в любое время и на любом расстоянии. Если старейшина знает, где находится его цель, он может отдавать приказы, как если бы стоял лицом к лицу со своей предполагаемой жертвой.</p>`
      },
      system: {
        en: `<p>The player spends a Willpower point and rolls <strong>Perception + Empathy</strong> (difficulty equal to the subject's <strong>Wits + Stealth</strong>) to establish contact. If this roll succeeds, Dominate may be used as if the character had established eye contact with the target. A second Willpower point must be spent in order for a vampire to use this power on another vampire or other supernatural being.</p>`,
        ru: `<p>Игрок тратит пункт Силы Воли и делает бросок <strong>Восприятие + Эмпатия</strong> (сложность равна <strong>Смекалка + Скрытность</strong> жертвы) чтобы установить контакт. Если бросок успешен, персонаж может использовать Доминирование как если бы смотрел в глаза своей жертве. Для того чтобы воздействовать этой способностью на другого вампира или любое сверхъестественное создание, игрок должен потратить ещё один пункт Силы Воли.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Speak Through the Blood', ru: 'Зов Крови' },
      description: {
        en: `<p>The power structures of Methuselahs extend across continents and centuries. This power allows such ancients to wield control over their descendants, even those far outside their geographic spheres of influence. Entire broods act to further the goals of sleeping ancients whose existences they may be completely unaware of. The vampires affected rarely act directly to pursue the command they were given, but over a decade or so, their priorities slowly shift until the fulfillment of the Methuselah's command is among their long-term goals. Because it takes effect so slowly, Speak Through the Blood is rarely recognized as an outside influence, and its victims rationalize their behavior as "growing and changing."</p>`,
        ru: `<p>Сила Прародителей простирается на континенты и через столетия. Эта власть позволяет таким древним вампирам контролировать своих потомков, даже тех, кто находится далеко за пределами их географической сферы влияния. Целые выводки действуют в интересах спящих древних вампиров, о существовании которых они могут даже не подозревать. Вампиры, затронутые этой силой, редко действуют напрямую, но в течение десятилетия или около того их приоритеты постепенно меняются, пока выполнение приказа Прародителя не становится одной из их долгосрочных целей. Поскольку «Зов Крови» действует так медленно, его редко воспринимают как внешнее влияние.</p>`
      },
      system: {
        en: `<p>The player spends a <strong>permanent Willpower point</strong> and rolls <strong>Manipulation + Leadership</strong>. The difficulty equals four plus the number of Generations to which the command is to be passed. Unless the character is aware of the location and present agenda of every descendant — a highly unlikely event — he may only issue general commands. Speak Through the Blood can be used by a vampire in torpor. Commands last for one decade per success. Difficulties over 10 require one additional success for each point past 10, making it that much more difficult to issue long-lasting commands stretching down to the ends of one's lineage.</p>
<p>A vampire who has reached Golconda is not affected by this power and is completely unaware that it has been used. Her childer, however, are affected normally unless they are also enlightened. Ghouls of the victims are also affected, but to a lesser extent.</p>`,
        ru: `<p>Игрок тратит <strong>точку</strong> постоянной Силы Воли и делает бросок <strong>Манипулирование + Лидерство</strong>. Сложность броска равна 4 + количество поколений, через которые отдаётся команда. Если персонаж не знает о местонахождении и текущих планах своих целей — что само по себе крайне маловероятно — он может отдавать только самые общие команды. «Зов Крови» может быть использован даже из торпора. Команды действуют в течение десяти лет за каждый успешный бросок. Сложность выше 10 требует одного дополнительного успеха за каждое очко сверх 10.</p>
<p>Вампир, достигший Голконды, не подвержен этой силе и совершенно не осознаёт, что она была использована. Его потомки, однако, подвергаются воздействию как обычно, если только они тоже не просветлены. Гули жертв также подвергаются воздействию, но в меньшей степени.</p>`
      }
    }
  ],
  trailingSection: {
    title: { en: 'Resisting Dominate', ru: 'Сопротивление Доминированию' },
    content: {
      en: `<p>Most victims cannot stand against the effects of Dominate. Still, there are situations where this Discipline is powerless to sway the subject.</p>
<p><strong>Mortals:</strong> Few mortals can hope to resist Dominate, as their strength of will is nothing compared to the supernatural magnetism of a vampire. Still, there are extremely rare individuals who, due to strong religious faith, unique psychic talent, or extraordinary mental resolve, can shrug off this Discipline's effects. Only a foolish vampire ignores the potential threat such human beings represent.</p>
<p><strong>Vampires:</strong> It is impossible to Dominate another Kindred who is of stronger Blood. The vampire must be of an equal or higher Generation than the target for the powers to be effective. Scholars of the Kindred condition suspect that this is one of the protections Caine put in place to protect himself from the whims of his willful childer.</p>
<p><strong>Nature:</strong> A character's Nature can have a distinct impact on how easily Dominate influences her. A vampire might easily control subjects with inherently empathic Natures (Caregiver, Child, Conformist), while those whose Natures denote a great degree of inner strength (Bravo, Director, Rebel) can be more of a challenge. The Storyteller may reduce or raise the required difficulty or number of successes by one or two accordingly.</p>
<p><strong>Botches:</strong> If a Dominate roll botches, the target is rendered immune to future attempts by the same vampire for the rest of the story.</p>`,
      ru: `<p>Большинство жертв не может сопротивляться эффектам «Доминирования». Однако бывают ситуации, когда эта Дисциплина бессильна подчинить индивидуума.</p>
<p><strong>Смертные:</strong> Лишь редкие смертные могут надеяться сопротивляться Доминированию — сила их воли ничто по сравнению со сверхъестественным магнетизмом вампира. Однако бывают крайне сильные личности, которые, благодаря сильной религиозной вере, уникальному духовному дару или простой ментальной стойкости, способны вырваться из-под эффектов этой Дисциплины. Лишь глупый вампир игнорирует потенциальную угрозу, которую представляют собой подобные люди.</p>
<p><strong>Вампиры:</strong> Невозможно задоминировать другого Сородича, чья кровь сильнее — поколение вампира должно быть равно или выше поколения цели. Исследователи состояния Сородичей подозревают, что это одна из защитных мер, принятых Кайном, чтобы защитить себя от прихотей своих своенравных потомков.</p>
<p><strong>Натура:</strong> Натура персонажа может явственно повлиять на то, как легко действует на него «Доминирование». Вампир способен с лёгкостью контролировать индивидуумов с восприимчивыми Натурами (Опекун, Дитя, Конформист), а те, чьи Натуры свидетельствуют о большой внутренней силе (Головорез, Директор, Бунтарь), могут стать куда большей проблемой. Рассказчик может снизить или поднять сложность или количество успехов на 1–2 соответственно.</p>
<p><strong>Провалы:</strong> Если бросок «Доминирования» провален, цель становится невосприимчивой к дальнейшим попыткам этого же вампира до конца истории.</p>`
    }
  }
});
