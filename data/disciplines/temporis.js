// temporis: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('temporis', {
  name: { en: 'Temporis', ru: 'Темпорис' },
  clans: { en: 'True Brujah', ru: 'Истинные Бруха' },
  description: {
    en: `<p>The True Brujah bloodline claims a peculiar Discipline that allows them some control over the flow of time. Masters of Temporis often grow ever more detached from the passage of ages. This, combined with the natural tendency for Sages to grow emotionally and spiritually distant, makes True Brujah elders exceptionally dangerous. They know that all life is finite, and so they feel no compunction about ending it.</p>`,
    ru: `<p>Линия крови Истинных Бруха владеет особой Дисциплиной, которая даёт им некоторую власть над течением времени. Мастера Темпориса часто всё больше отстраняются от смены эпох. Вместе с естественной склонностью Мудрецов к эмоциональной и духовной отчуждённости это делает старейшин Истинных Бруха исключительно опасными. Они знают, что любая жизнь конечна, и потому без всяких угрызений совести обрывают её.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Hourglass of the Mind', ru: 'Песочные Часы Разума' },
      description: {
        en: `<p>Masters of Temporis value patience and clarity. Time is too complex and dangerous to manipulate incautiously or on a whim. Thus, the first power of Temporis focuses entirely on perception and serves as a permanent alteration of a vampire’s senses.</p>`,
        ru: `<p>Мастера Темпориса ценят терпение и ясность. Время слишком сложно и опасно, чтобы управлять им неосторожно или по прихоти. Поэтому первая сила Темпориса целиком посвящена восприятию и навсегда изменяет чувства вампира.</p>`
      },
      system: {
        en: `<p>Once purchased, this Discipline gives a vampire a perfect sense of time. The vampire knows events to the nearest second or better. Moreover, the Cainite knows whenever the flow of time is mystically disturbed by use of Celerity, greater levels of Temporis, mortal wizardry, or stranger things. Sensing disturbances is instinctive and reflexive, though it requires a successful <strong>Perception + Awareness</strong> roll (difficulty 6 for most phenomena, as modified by the Storyteller for distance and intensity).</p>`,
        ru: `<p>Освоив эту Дисциплину, вампир обретает совершенное чувство времени. Он знает время событий с точностью до секунды или ещё точнее. Более того, Каинит знает всякий раз, когда течение времени мистически нарушено Стремительностью, высшими уровнями Темпориса, смертным чародейством или чем-то более странным. Нарушения ощущаются инстинктивно и рефлекторно, хотя для этого нужен успешный бросок <strong>Восприятие + Восприимчивость</strong> (сложность 6 для большинства явлений, Рассказчик меняет её в зависимости от расстояния и силы явления).</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Recurring Contemplation', ru: 'Повторяющееся Созерцание' },
      description: {
        en: `<p>A vampire with this power may trap a target’s mind into reviewing a set of events over and over until interrupted. This power is extremely subtle and ill-suited to combat or other situations rich in sensory stimuli. However, a cunning vampire can trick a sentry into reliving the tedium of his uneventful watch even as the Cainite draws close enough to strike or slip past. Other uses include the maddening infliction of déjà vu to induce paranoia or make a victim question her senses and her sanity.</p>`,
        ru: `<p>Вампир с этой силой может заставить разум цели раз за разом переживать одни и те же события, пока что-нибудь их не прервёт. Эта сила крайне тонкая и плохо подходит для боя или других ситуаций, полных чувственных раздражителей. Однако хитрый вампир может заставить часового снова и снова переживать скуку спокойного дежурства, пока Каинит подбирается достаточно близко, чтобы ударить или проскользнуть мимо. Её также применяют, чтобы мучить жертву ощущением дежавю, вызывая паранойю или заставляя её сомневаться в своих чувствах и рассудке.</p>`
      },
      system: {
        en: `<p>The vampire concentrates on a single victim in his line of sight. The player rolls <strong>Manipulation + Occult</strong> (difficulty equal to the victim’s current Willpower). With any successes, the victim falls into a light trance and relives the most recent experiences that preceded her fugue. Alternately, the vampire may evoke another set of specific memories and circumstances from the victim’s past, provided that he has some means of telepathically drawing them forth. The recurring events must be relatively benign, insofar as nothing noteworthy happens or nothing happens that would demand the victim’s immediate action. Thus, in the example of the sentry, the vampire could entrance him and walk past unobserved, but not if the sentry spotted him before invoking the power. Ordinarily, the fugue lasts one minute per success. If the vampire’s player spends a blood point to fuel this power, determine the trance’s duration according to the following chart:</p>`,
        ru: `<p>Вампир сосредотачивается на одной жертве в пределах прямой видимости. Игрок бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность равна текущей Силе Воли жертвы). При любом числе успехов жертва впадает в лёгкий транс и заново переживает события, которые непосредственно предшествовали её забытью. Или же вампир может вызвать другой набор конкретных воспоминаний и обстоятельств из прошлого жертвы, если у него есть способ телепатически их извлечь. Повторяющиеся события должны быть относительно безобидными: в них не должно происходить ничего примечательного или требующего немедленных действий жертвы. Так, в примере с часовым вампир может ввести его в транс и пройти незамеченным, но не если часовой заметил его до применения силы. Обычно забытьё длится одну минуту за каждый успех. Если игрок тратит на эту силу пункт крови, длительность транса определяется по следующей таблице:</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration'],
            ru: ['Успехи', 'Длительность']
          },
          rows: {
            en: [
              ['1 success', 'one minute'],
              ['2 successes', '10 minutes'],
              ['3 successes', 'one hour'],
              ['4 successes', 'six hours'],
              ['5+ successes', 'one day']
            ],
            ru: [
              ['1 успех', 'одна минута'],
              ['2 успеха', '10 минут'],
              ['3 успеха', 'один час'],
              ['4 успеха', 'шесть часов'],
              ['5+ успехов', 'одни сутки']
            ]
          },
          post: {
            en: `<p>Entranced victims are oblivious to their surroundings and the actual flow of time around them. However, the fugue ends immediately if the victim suffers any damage or experiences a sudden jolt to her senses, such as a thunderclap or even a gentle nudge. Normal conversation does not break the trance, although shouting does.</p>`,
            ru: `<p>Жертвы в трансе не замечают окружающего и настоящего течения времени вокруг. Однако забытьё сразу прекращается, если жертва получает любой урон или её чувства резко встряхивает что-то вроде раската грома или даже лёгкого толчка. Обычный разговор транс не прерывает, а крик прерывает.</p>`
          }
        }
      ]
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Leaden Moment', ru: 'Свинцовое Мгновение' },
      description: {
        en: `<p>With this power, a vampire may begin to alter the flow of time itself rather than mere perception of events. The vampire gestures and slows the desired object almost to a dead stop. This power can slow incoming bullets to the pace of drifting clouds, or cause an enemy warrior to see the battlefield quicken to a blur of dizzying carnage even as his every motion slows to a crawl.</p>`,
        ru: `<p>С этой силой вампир начинает изменять само течение времени, а не только восприятие событий. Вампир делает жест и замедляет выбранный предмет почти до полной остановки. Эта сила может замедлить летящие пули до скорости плывущих облаков или заставить вражеского воина видеть, как поле боя ускоряется в головокружительное кровавое марево, а каждое его собственное движение замедляется до ползучего.</p>`
      },
      system: {
        en: `<p>The player spends one blood point and rolls <strong>Intelligence + Occult</strong>. The difficulty depends on the size and nature of the target: a single thrown brick is only difficulty 4, while a crazed ghoul has a difficulty of 9. Targets larger than an adult human cannot be affected with Leaden Moment. It is possible to affect small, closely grouped inanimate objects of the same nature as a single object, though this increases the difficulty by two or more at the Storyteller’s discretion (a hail of bullets might be difficulty 9). This power may be activated reflexively as a defensive action against projectiles, but otherwise requires a full action on the vampire’s initiative. Though failure carries no special penalty apart from wasting blood, a botch means the vampire mistakenly slows himself rather than the target, counting every 1 as a success for that purpose.</p>
<p>If the vampire succeeds, the object slows to one-half its true speed. Every two successes beyond the first reduce this speed by one additional factor, so three successes slows the target to one third its speed, five successes yields quarter speed, etc. The actual mechanics of such slowing depend on the situation. For projectiles, multiply any successes to hit and final damage by the speed factor, rounded down. Similarly apply the speed modifier to the successes of other actions involving Dexterity, Wits, or Strength for slowed characters. Characters with Celerity may spend one blood point to negate one factor of speed reduction at the expense of the usual extra action provided – for example, one blood point cancels a reduction to one half speed, two blood points cancel one third, etc. Leaden Moment lasts one turn for every two successes rolled, rounded up.</p>`,
        ru: `<p>Игрок тратит один пункт крови и бросает <strong>Интеллект + Оккультные Знания</strong>. Сложность зависит от размера и природы цели: у одного брошенного кирпича сложность всего 4, а у обезумевшего гуля — 9. На цели крупнее взрослого человека Свинцовое Мгновение не действует. Небольшие, тесно сгруппированные неодушевлённые предметы одной природы можно замедлить как один предмет, но это повышает сложность на два или больше на усмотрение Рассказчика (у града пуль может быть сложность 9). Эту силу можно применить рефлекторно как защитное действие против снарядов, а в остальных случаях она требует полного действия в инициативу вампира. Неудача не несёт особого штрафа, кроме потраченной крови, но при провале вампир по ошибке замедляет себя, а не цель, и каждая 1 для этого считается успехом.</p>
<p>При успехе предмет замедляется до половины своей настоящей скорости. Каждые два успеха сверх первого снижают скорость ещё на один множитель: три успеха замедляют цель до трети скорости, пять успехов — до четверти и так далее. Как именно действует замедление, зависит от ситуации. Для снарядов умножьте число успехов попадания и итоговый урон на множитель скорости с округлением вниз. Так же применяйте множитель скорости к успехам других действий замедленных персонажей, связанных с Ловкостью, Сообразительностью или Силой. Персонажи со Стремительностью могут потратить один пункт крови, чтобы отменить один множитель замедления, ценой обычного дополнительного действия: например, один пункт крови отменяет замедление до половины скорости, два пункта — до трети и так далее. Свинцовое Мгновение длится один ход за каждые два выпавших успеха с округлением вверх.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Patience of the Norns', ru: 'Терпение Норн' },
      description: {
        en: `<p>The vampire can now suspend an inanimate object in time, keeping it frozen in perfect stasis as time passes at normal speed around it. As with lesser Temporis powers, this stasis has both combat and non-combat applications. True Brujah warriors may halt bullets outright rather than merely slowing their approach or casually sidestep a collapsing building. Higher-level variations on this power preserve precious scrolls and artifacts without risk of mold or decay. If any solid object or nontrivial volume of liquid touches a frozen object that did not touch it at the moment of suspension, the item re-enters time with the same properties and velocity as when it stopped. Thus, touching a suspended object with anything more substantial than a raindrop releases it exactly as it was before it stopped.</p>`,
        ru: `<p>Теперь вампир может подвесить неодушевлённый предмет во времени, удерживая его в полном стазисе, пока время вокруг течёт как обычно. Как и у младших сил Темпориса, у этого стазиса есть применения и в бою, и вне его. Воины Истинных Бруха могут не просто замедлять пули, а останавливать их совсем, или небрежно отойти в сторону от рушащегося здания. Более мощные варианты этой силы сохраняют драгоценные свитки и артефакты без риска плесени или гниения. Если твёрдый предмет или заметный объём жидкости, которые не касались замороженного предмета в момент остановки, коснутся его, предмет возвращается во время с теми же свойствами и скоростью, что и в момент остановки. Поэтому прикосновение к подвешенному предмету чем-то весомее дождевой капли освобождает его точно таким, каким он был перед остановкой.</p>`
      },
      system: {
        en: `<p>The player spends two blood points and rolls <strong>Intelligence + Occult</strong> (difficulty 6). The vampire must be able to perceive the object that he’s suspending, so the player may need to make a <strong>Perception + Alertness</strong> roll at a difficulty determined by the Storyteller in order to freeze fast-moving objects. If an object exceeds the speed of mortal perception, superhuman perception such as Auspex is required in order to see and stop it (as such, bullets can be stopped with this power, but only if the vampire has at least a dot of Auspex). Objects frozen by this power remain halted according to the number of successes rolled:</p>`,
        ru: `<p>Игрок тратит два пункта крови и бросает <strong>Интеллект + Оккультные Знания</strong> (сложность 6). Вампир должен воспринимать предмет, который останавливает, поэтому для заморозки быстро летящих предметов игроку может понадобиться бросок <strong>Восприятие + Внимательность</strong> со сложностью, которую назначает Рассказчик. Если предмет движется быстрее, чем способно уловить смертное восприятие, чтобы увидеть и остановить его, нужно сверхчеловеческое восприятие вроде Прорицания (так, пули можно остановить этой силой, только если у вампира есть хотя бы одна точка Прорицания). Предметы, остановленные этой силой, остаются неподвижными в зависимости от числа выпавших успехов:</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Duration'],
            ru: ['Успехи', 'Длительность']
          },
          rows: {
            en: [
              ['1 success', 'one turn'],
              ['2 successes', 'one minute'],
              ['3 successes', '10 minutes'],
              ['4 successes', 'one hour'],
              ['5 successes', 'one day'],
              ['6+ successes', 'one week per success over 5']
            ],
            ru: [
              ['1 успех', 'один ход'],
              ['2 успеха', 'одна минута'],
              ['3 успеха', '10 минут'],
              ['4 успеха', 'один час'],
              ['5 успехов', 'одни сутки'],
              ['6+ успехов', 'одна неделя за каждый успех сверх 5']
            ]
          },
          post: {
            en: `<p>Suspended objects retain all energy in their suspension, releasing none to the outside universe. A suspended knife has no kinetic energy as far as the rest of the world is concerned and hangs suspended in mid-air until the power is interrupted or the duration expires. Suspended alchemical or chemical processes also halt, including fire. However, any physical contact more substantial than a falling raindrop breaks the suspension.</p>`,
            ru: `<p>Подвешенные предметы сохраняют всю энергию внутри стазиса, не отдавая её внешнему миру. Подвешенный нож не имеет кинетической энергии с точки зрения остального мира и висит в воздухе, пока сила не прервана или не истёк её срок. Подвешенные алхимические или химические процессы тоже останавливаются, включая огонь. Однако любой физический контакт весомее падающей дождевой капли разрушает стазис.</p>`
          }
        }
      ]
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Clotho’s Gift', ru: 'Дар Клото' },
      description: {
        en: `<p>With this power, a vampire momentarily accelerates time through himself. In this brief instant, he moves with the preternatural speed of Celerity. Unlike that Discipline, however, the time dilation of Clotho’s Gift permits any type of action. A vampire may still move or strike faster than the eye can see, but also think, plan, and even invoke other Disciplines that require full concentration. Only the last presents a danger, as it overtaxes the vampire’s unliving stasis.</p>`,
        ru: `<p>С этой силой вампир на миг ускоряет время в себе самом. В это краткое мгновение он движется со сверхъестественной скоростью Стремительности. Но в отличие от этой Дисциплины, замедление времени Дара Клото позволяет любые действия. Вампир всё так же может двигаться или бить быстрее, чем видит глаз, но также думать, строить планы и даже применять другие Дисциплины, требующие полного сосредоточения. Опасно лишь последнее, поскольку оно перегружает немёртвый стазис вампира.</p>`
      },
      system: {
        en: `<p>The player spends three blood points and rolls <strong>Intelligence + Occult</strong> (difficulty 7). For a number of turns equal to half the vampire’s Temporis rating, rounded up, the character may take a number of extra actions at her full dice pool equal to the number of successes rolled. These actions follow the timing rules associated with Celerity, but may be used to take any action. A vampire may use the actions granted by Clotho’s Gift to activate Disciplines multiple times, even Disciplines that cannot be used more than once in a turn (such as Dominate or Thaumaturgy). However, for every action spent activating a Discipline, the vampire suffers one level of unsoakable lethal damage. Only one important exception exists: Any attempt to stack extra actions through Celerity, subsequent applications of Clotho’s Gift or other powers results in immediate Final Death, as the vampire collapses into ash as though burned by the sun.</p>`,
        ru: `<p>Игрок тратит три пункта крови и бросает <strong>Интеллект + Оккультные Знания</strong> (сложность 7). На число ходов, равное половине Темпориса вампира с округлением вверх, персонаж получает дополнительные действия с полным пулом кубиков, число которых равно числу выпавших успехов. Эти действия следуют правилам очерёдности Стремительности, но их можно потратить на любые действия. Вампир может использовать действия Дара Клото, чтобы применять Дисциплины несколько раз, даже те, которые нельзя применять больше одного раза за ход (например, Доминирование или Тауматургию). Однако за каждое действие, потраченное на применение Дисциплины, вампир получает один уровень летального урона, который нельзя поглотить. Есть одно важное исключение: любая попытка добавить к этому дополнительные действия Стремительности, повторных применений Дара Клото или других сил приводит к немедленной Окончательной Смерти: вампир рассыпается пеплом, словно сожжённый солнцем.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Kiss of Lachesis', ru: 'Поцелуй Лахесис' },
      illustrationAlt: {
        en: 'A True Brujah touches a red rose. Its petals wither and fall while the surrounding roses stay in bloom.',
        ru: 'Вампирша из Истинных Бруха касается красной розы. Лепестки увядают и осыпаются, а соседние розы по-прежнему цветут.'
      },
      description: {
        en: `<p>True Brujah with this power gain limited mastery over the physical age of objects and individuals. It is a trivial matter to accelerate time in a compressed rush, aging a target decades or even centuries in the blink of an eye. It is far more difficult to absorb and unweave entropy, lessening time’s hold. This power does not reverse history in any way; it merely reverses or accelerates the effects of time in terms of wear and tear. Moreover, a target cannot regress to an earlier or incomplete state of being. For inanimate objects, this is the point at which they were assembled. For living beings, it is either adult maturity or the time of birth (or its equivalent). For the undead and other corpses, it is the moment of death.</p>`,
        ru: `<p>Истинные Бруха с этой силой обретают ограниченную власть над физическим возрастом предметов и существ. Ускорить время в сжатом порыве, состарив цель на десятилетия и даже века в мгновение ока, для них пустяк. Гораздо труднее поглотить и распустить энтропию, ослабив хватку времени. Эта сила никак не обращает вспять историю, а лишь отменяет или ускоряет действие времени в смысле износа. Кроме того, цель нельзя вернуть в более раннее или незавершённое состояние. Для неодушевлённых предметов это момент, когда их собрали. Для живых существ это взрослая зрелость или момент рождения (или его подобие). Для немёртвых и других трупов это момент смерти.</p>`
      },
      system: {
        en: `<p>In order for the vampire to age a target, the player spends two blood points and rolls <strong>Manipulation + Occult</strong>. The difficulty equals the target’s true physical age in decades or effective physical age in the case of targets that have aged unnaturally, such as by means of this power. This difficulty cannot rise higher than 10 or drop below 4. The vampire touches the target and concentrates for a turn. The Cainite may age the target a maximum number of years as determined by the following table, although his player may choose to apply a lesser effect. The Storyteller remains the final arbiter of time’s effect on an object, but living beings aged past their natural lifespan quickly perish.</p>`,
        ru: `<p>Чтобы состарить цель, игрок тратит два пункта крови и бросает <strong>Манипулирование + Оккультные Знания</strong>. Сложность равна настоящему физическому возрасту цели в десятилетиях или фактическому физическому возрасту, если цель постарела неестественно, например с помощью этой силы. Сложность не может быть выше 10 или ниже 4. Вампир касается цели и сосредотачивается один ход. Каинит может состарить цель не более чем на число лет по следующей таблице, хотя игрок может выбрать и меньший эффект. Рассказчик остаётся окончательным судьёй того, как время действует на предмет, но живые существа, состаренные сверх естественного срока жизни, быстро погибают.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Elapsed Time'],
            ru: ['Успехи', 'Прошедшее время']
          },
          rows: {
            en: [
              ['1 success', 'up to one year'],
              ['2 successes', 'up to five years'],
              ['3 successes', 'up to 10 years'],
              ['4 successes', 'up to 50 years'],
              ['5 successes', 'up to 100 years'],
              ['6+ successes', 'up to one century per success over 5']
            ],
            ru: [
              ['1 успех', 'до одного года'],
              ['2 успеха', 'до пяти лет'],
              ['3 успеха', 'до 10 лет'],
              ['4 успеха', 'до 50 лет'],
              ['5 успехов', 'до 100 лет'],
              ['6+ успехов', 'до одного века за каждый успех сверх 5']
            ]
          },
          post: {
            en: `<p>Removing the effects of time requires greater effort, increasing the difficulty of the activation roll by one. In addition, the vampire suffers one level of unsoakable lethal damage for every success her player chooses to apply. As noted, objects cannot return to an earlier or incomplete state. A silver coin may lose its tarnish and seem newly minted, but it will not revert to an unformed block of metal. Likewise, while an adult may revert to the cusp of his adulthood or a child to a newborn, neither could regress to a prenatal state. Also, this power only accounts for damage and wear due to time. A child amputee reverted to a baby will not regenerate her missing arm, nor will a broken sword become anything but finely crafted shards.</p>
<p>In either application, this power does not change a subject’s mental or mystical properties. Sentient beings retain all memories and any derangements. A vampire regressed to the point of death remains a vampire, not an inanimate corpse — and the regressed Cainite still remembers all Disciplines and keeps any changes in Generation due to diablerie. However, a vampire aged far enough pales considerably or loses any signs of diablerie from his aura.</p>`,
            ru: `<p>Чтобы снять действие времени, нужно больше усилий: сложность броска активации повышается на один. Кроме того, вампир получает один уровень летального урона, который нельзя поглотить, за каждый успех, который игрок решает применить. Как сказано выше, предметы нельзя вернуть в более раннее или незавершённое состояние. Серебряная монета может потерять патину и выглядеть только что отчеканенной, но не превратится в бесформенный слиток металла. Так же и взрослый может вернуться на порог взрослости, а ребёнок — к новорождённому, но никто из них не вернётся в состояние до рождения. Кроме того, эта сила учитывает только повреждения и износ от времени. Ребёнок с ампутированной рукой, возвращённый в младенчество, не отрастит руку заново, а сломанный меч не станет ничем, кроме искусно выкованных обломков.</p>
<p>В обоих применениях эта сила не меняет умственных или мистических свойств субъекта. Разумные существа сохраняют все воспоминания и все психозы. Вампир, возвращённый к моменту смерти, остаётся вампиром, а не неодушевлённым трупом, и такой Каинит по-прежнему помнит все Дисциплины и сохраняет все изменения Поколения от диаблери. Однако вампир, достаточно сильно состаренный, заметно бледнеет или теряет следы диаблери в ауре.</p>`
          }
        }
      ]
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Cheat the Fates', ru: 'Обмануть Судьбу' },
      description: {
        en: `<p>Where a vampire with Clotho’s Gift may accelerate with respect to the world, a vampire with this power may step outside of time entirely. During this brief sojourn, the Cainite perceives the world frozen at a standstill. He can walk about at a leisurely pace to sidestep blows or retreat without being observed. He may even exert force, such as by striking a blow, though no damage is resolved until he re-enters time. However, this power wreaks terrible destruction on a vampire’s unliving body. Used incautiously, a vampire may saunter out of time, only to fall to ash when he returns.</p>`,
        ru: `<p>Если вампир с Даром Клото может ускориться относительно мира, то вампир с этой силой может полностью выйти за пределы времени. Во время этого краткого пребывания Каинит видит мир застывшим. Он может неспешно прогуливаться, уклоняясь от ударов или незаметно отступая. Он может даже прикладывать силу, например нанести удар, хотя урон не определяется, пока он не вернётся во время. Однако эта сила страшно разрушает немёртвое тело вампира. Неосторожный вампир может беспечно выйти из времени, а вернувшись, рассыпаться пеплом.</p>`
      },
      system: {
        en: `<p>The player spends one Willpower point and three blood points, and then rolls <strong>Wits + Occult</strong> (difficulty 7). This power may be activated reflexively as a defensive action; however, such hasty use reduces the maximum duration to a single turn. Failure does nothing apart from wasting effort and blood, while a botch inflicts one level of aggravated damage for every 1 rolled.</p>
<p>If successful, the vampire steps out of time for a number of turns equal to the successes rolled (outside of combat, a turn still only lasts three to five seconds for the purposes of this power). These turns occur for the vampire only while the rest of the world stands still. He may take any action or actions during this time, as many as desired, but he has no access to Disciplines — even innate or perpetual Disciplines such as Potence. The vampire must direct every aspect of Caine’s Curse toward holding back time. If the vampire attacks someone in this state, the target cannot dodge or parry. Resolve the attack normally but do not apply damage. However, if the vampire suffers injury, such as by exposure to sunlight or walking through a frozen flame, apply this damage immediately.</p>
<p>The vampire may end his sojourn at any point or wait until the full duration of the power passes, at which point time resumes. Before anything else happens, including resolution of damage inflicted by the vampire, roll one die for every turn the vampire moved out of time. The difficulty is equal to the vampire’s Temporis rating. For every success, the Cainite suffers one level of unsoakable aggravated damage. Apply this damage concurrently with damage suffered by halted victims and continue play on the same turn and initiative the vampire stepped out of time.</p>`,
        ru: `<p>Игрок тратит один пункт Силы Воли и три пункта крови, затем бросает <strong>Сообразительность + Оккультные Знания</strong> (сложность 7). Эту силу можно применить рефлекторно как защитное действие, но такое поспешное применение снижает предельную длительность до одного хода. Неудача ничего не даёт, кроме потраченных сил и крови, а провал наносит один уровень аггравированного урона за каждую выпавшую 1.</p>
<p>При успехе вампир выходит из времени на число ходов, равное числу выпавших успехов (вне боя ход для этой силы всё равно длится лишь три–пять секунд). Эти ходы проходят только для вампира, пока остальной мир стоит. За это время он может совершать любые действия, сколько пожелает, но не имеет доступа к Дисциплинам — даже врождённым или постоянно действующим, таким как Могущество. Вампир должен направить все стороны Проклятия Каина на то, чтобы сдерживать время. Если вампир в этом состоянии нападает на кого-то, цель не может уклониться или парировать. Определите атаку как обычно, но не применяйте урон. Однако если вампир получает повреждения, например от солнечного света или пройдя сквозь застывшее пламя, этот урон применяется сразу.</p>
<p>Вампир может завершить своё пребывание вне времени в любой момент или дождаться, пока истечёт вся длительность силы, после чего время возобновляется. Прежде чем случится что-то ещё, включая определение урона, нанесённого вампиром, бросьте по одному кубику за каждый ход, проведённый вампиром вне времени. Сложность равна Темпорису вампира. За каждый успех Каинит получает один уровень аггравированного урона, который нельзя поглотить. Примените этот урон одновременно с уроном, полученным остановленными жертвами, и продолжайте игру в тот же ход и с той же инициативой, в которые вампир вышел из времени.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Clio’s Kiss', ru: 'Поцелуй Клио' },
      description: {
        en: `<p>One of the most subtle manifestations of Temporis’ higher levels, this power allows a vampire to reach into the past and summon events, objects, or even individuals. Clio’s Kiss, named for the muse of history, is the power to bypass the flow of time and bring something — or someone — forward to the present. Some True Brujah scholars use this to observe history as it truly occurred, while others look to the past for aid or to retrieve lost possessions. At least two coordinated attempts by the True Brujah to summon their Antediluvian progenitor have met with catastrophic failure.</p>
<p>No one knows if a Sage capable of this power remains. The hope is that Clio’s Kiss faded from knowledge — the bloodline cannot afford a third attempt.</p>`,
        ru: `<p>Одно из самых тонких проявлений высших уровней Темпориса, эта сила позволяет вампиру дотянуться до прошлого и призвать события, предметы или даже людей. Поцелуй Клио, названный в честь музы истории, — это способность обойти течение времени и перенести что-то — или кого-то — в настоящее. Одни учёные Истинных Бруха используют её, чтобы наблюдать историю такой, какой она была на самом деле, другие ищут в прошлом помощи или возвращают утраченное имущество. По меньшей мере две согласованные попытки Истинных Бруха призвать своего Допотопного прародителя закончились катастрофой.</p>
<p>Никто не знает, остался ли Мудрец, способный на эту силу. Все надеются, что Поцелуй Клио забыт: линия крови не может позволить себе третью попытку.</p>`
      },
      system: {
        en: `<p>The player spends half of the character’s current blood pool, rounded up, and rolls <strong>Stamina + Occult</strong> (difficulty 8). This power automatically fails if the player spends fewer than five blood points. The number of successes determines the maximum amount of time through which the character may reach:</p>`,
        ru: `<p>Игрок тратит половину текущего запаса крови персонажа с округлением вверх и бросает <strong>Выносливость + Оккультные Знания</strong> (сложность 8). Сила автоматически не срабатывает, если игрок тратит меньше пяти пунктов крови. Число успехов определяет, на какой наибольший срок в прошлое может дотянуться персонаж:</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Time'],
            ru: ['Успехи', 'Время']
          },
          rows: {
            en: [
              ['1 success', '24 hours'],
              ['2 successes', 'one month'],
              ['3 successes', 'one year'],
              ['4 successes', '10 years'],
              ['5+ successes', 'one century per success over 4']
            ],
            ru: [
              ['1 успех', '24 часа'],
              ['2 успеха', 'один месяц'],
              ['3 успеха', 'один год'],
              ['4 успеха', '10 лет'],
              ['5+ успехов', 'один век за каждый успех сверх 4']
            ]
          },
          post: {
            en: `<p>When a vampire uses this power successfully, the scene she seeks to retrieve materializes around her, briefly supplanting the current environment. This change extends to a maximum volume of a ballroom or similarly proportioned outdoor space (at Storyteller’s discretion). The power affects everyone inside this area by granting them awareness of the summoned events, but the vampire is the only person who may choose to interact with the scene (though he may remain invisible and disembodied). All others must remain incorporeal observers until time reasserts itself and the scene fades. They may move about to change their vantage point, but can take no other action.</p>
<p>If the vampire wants to remove an object or individual from the scene, bringing them forward to the present, the player must spend a dot of Willpower. Once this is done, the conjured scene fades away and present reality returns. Only the summoned object or person remains.</p>
<p>This power can never alter the course of history in any significant manner. Should an object or person have a meaningful role yet to play at the time it is removed, the weight of time crashes upon the vampire and he vanishes in its current. Whether such folly results in destruction or propels the vampire far into the future remains unknown and likely unknowable. Likewise, any changes the vampire makes to a summoned scene unravel as soon as he departs. Like a play, time may be altered by the removal of extras, but the script stays the same — however cruel a fate, Carthage must be destroyed.</p>
<p>As always, the Storyteller remains the final judge of what this power can achieve and need not reveal all limitations until a vampire attempts a change. It is possible to summon a person from a point close to his death, assuming he perished without observers. Likewise, a manuscript destroyed when the Library of Alexandria burned can be called after it is last read. Calling the very library from Alexandria would be impossible, not only for its size but also the necessity and significance of its ruins. Finally, the previous form of a currently existing object cannot be summoned, if only because its continued existence validates a role in history. Storytellers need not consider every ramification of paradox, but this power has tremendous potential for abuse and should be adjudicated accordingly.</p>`,
            ru: `<p>Когда вампир успешно применяет эту силу, сцена, которую он хочет вернуть, возникает вокруг него, ненадолго вытесняя нынешнее окружение. Это изменение охватывает не больше бального зала или открытого пространства похожих размеров (на усмотрение Рассказчика). Сила действует на всех в этой области, позволяя им видеть призванные события, но только вампир может взаимодействовать со сценой (хотя может оставаться невидимым и бесплотным). Все остальные остаются бесплотными наблюдателями, пока время не возьмёт своё и сцена не растает. Они могут перемещаться, чтобы сменить точку обзора, но больше ничего делать не могут.</p>
<p>Если вампир хочет забрать из сцены предмет или человека, перенеся его в настоящее, игрок должен потратить точку Силы Воли. После этого призванная сцена тает, и возвращается настоящее. Остаётся только призванный предмет или человек.</p>
<p>Эта сила никогда не может заметно изменить ход истории. Если у предмета или человека в момент изъятия ещё есть значимая роль, тяжесть времени обрушивается на вампира, и он исчезает в её потоке. Уничтожает ли такое безрассудство вампира или забрасывает его далеко в будущее, неизвестно и, вероятно, непознаваемо. Точно так же любые изменения, которые вампир вносит в призванную сцену, распадаются, как только он её покидает. Как в пьесе, время можно изменить, убрав статистов, но сценарий остаётся прежним — каким бы жестоким ни был рок, Карфаген должен быть разрушен.</p>
<p>Как всегда, Рассказчик остаётся окончательным судьёй того, чего может достичь эта сила, и не обязан раскрывать все ограничения, пока вампир не попытается что-то изменить. Можно призвать человека из момента незадолго до его смерти, если он погиб без свидетелей. Так же рукопись, уничтоженную при пожаре Александрийской библиотеки, можно призвать после того, как её прочли в последний раз. Призвать саму библиотеку из Александрии было бы невозможно, и не только из-за её размера, но и из-за необходимости и значимости её руин. Наконец, нельзя призвать прежнюю форму существующего сейчас предмета, хотя бы потому, что само его существование подтверждает его роль в истории. Рассказчику не обязательно учитывать все следствия парадоксов, но эта сила даёт огромный простор для злоупотреблений, и решать, что она может, следует соответственно.</p>`
          }
        }
      ]
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Tangle Atropos’ Hand', ru: 'Спутать Руку Атропос' },
      description: {
        en: `<p>This manifestation of Temporis is at once the most flagrant and subtle twist of time — the power of second chances. The existence of such power is only a theory and a fearfully whispered rumor, for who can ever know when or how time itself unraveled and changed?</p>`,
        ru: `<p>Это проявление Темпориса — одновременно самое вопиющее и самое тонкое искажение времени: сила второго шанса. Существование такой силы — лишь теория и боязливо передаваемый шёпотом слух, ведь кто может знать, когда и как само время распустилось и изменилось?</p>`
      },
      system: {
        en: `<p>The player spends a dot of Willpower and three blood points and rolls <strong>Wits + Occult</strong> (difficulty 8). Every additional point of permanent Willpower spent beyond the first adds one automatic success to the roll. Use of this power is reflexive and may be done at any moment, even on a turn in which the vampire has used other Disciplines. If successful, the Cainite’s mind flashes back to his earlier self with full memory of the events that transpired and now only might transpire. This rewind encompasses one turn for every success rolled, and inflicts an equal number of levels of unsoakable aggravated damage. Assuming the vampire does nothing, every event plays out exactly as before. Once the vampire takes a new action of any sort, time shifts to encompass a new future and fate is no longer fixed.</p>`,
        ru: `<p>Игрок тратит точку Силы Воли и три пункта крови и бросает <strong>Сообразительность + Оккультные Знания</strong> (сложность 8). Каждый дополнительный постоянный пункт Силы Воли, потраченный сверх первого, добавляет к броску один автоматический успех. Эту силу применяют рефлекторно, и это можно сделать в любой момент, даже в ход, когда вампир применял другие Дисциплины. При успехе разум Каинита возвращается в его прежнее «я» с полной памятью о событиях, которые произошли, а теперь лишь могут произойти. Этот откат охватывает один ход за каждый выпавший успех и наносит столько же уровней аггравированного урона, который нельзя поглотить. Если вампир ничего не делает, все события разыгрываются точно так же, как прежде. Как только вампир совершает новое действие любого рода, время смещается к новому будущему, и судьба больше не предопределена.</p>`
      }
    }
  ]
});
