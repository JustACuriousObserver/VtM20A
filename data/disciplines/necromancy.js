// necromancy: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('necromancy', {
  name: { en: 'Necromancy', ru: 'Некромантия' },
  clans: { en: 'Giovanni', ru: 'Джованни' },
  bloodlines: { en: 'Cappadocians, Harbingers of Skulls, Lamia, Nagaraja', ru: 'Каппадокийцы, Ламии, Нагараджа, Предвестники Черепов' },
  description: {
    en: `<p>Necromancy is both a Discipline and a school of blood magic devoted to the command of the souls of the dead. It’s similar to Thaumaturgy in that it has several “paths” and accompanying “rituals” rather than a strict linear progression of powers. The study of Necromancy is not widespread among the Kindred, and its practitioners — primarily the Giovanni — are shunned and despised for their foul practices (until those practices become useful, of course).</p>
<p>Over the centuries, the various schools of vampiric Necromancy have evolved and diversified from an earlier form of death magic, leaving several distinct paths of necromantic magic available to Cainites. Nearly all modern necromancers learn the Sepulchre Path first before extending their studies to other paths. The primary Necromancy path increases automatically as the character increases her overall Necromancy rating. Other paths must be bought separately, using the experience costs for secondary paths.</p>
<p>Like Thaumaturgy, Necromancy has also spawned a series of rituals. While not nearly so immediate in effect as the basic powers of Necromancy, Necromantic rituals can have impressive long-term effects. Unsurprisingly, the elements of Necromantic ritual are things like long-buried corpses and hands from the cadavers of hanged men, so obtaining suitable materials can be quite difficult.</p>
<p><strong>System:</strong> A Cainite necromancer must learn at least three levels in his primary path before learning his first level in a secondary Necromancy path. He must then master the primary path (all five levels) before acquiring any knowledge of a third path.</p>
<p>As with Thaumaturgy, advancement in the primary path costs the normal experience amount, while study of additional Necromantic paths incurs an additional experience-point cost. Because Necromancy is not quite so rigid a study as Thaumaturgy is, the rolls required to use Necromantic powers can vary from path to path and even within individual paths. The commonly-learned Sepulchre Path is presented first, with the remaining paths presented in alphabetical order.</p>`,
    ru: `<p>Некромантия — одновременно Дисциплина и школа магии крови, посвящённая власти над душами мёртвых. Она похожа на Тауматургию тем, что состоит из нескольких «путей» и сопутствующих «ритуалов», а не из строгой последовательности сил. Изучение Некромантии не распространено среди Сородичей, а её практиков — в первую очередь Джованни — сторонятся и презирают за их мерзкие обычаи (пока эти обычаи, разумеется, не оказываются полезны).</p>
<p>За века различные школы вампирской Некромантии развились и разошлись из более ранней формы магии смерти, и теперь Каинитам доступно несколько отдельных путей некромантической магии. Почти все современные некроманты сначала изучают Путь Гробницы и лишь потом обращаются к другим путям. Основной путь Некромантии растёт автоматически вместе с общим рейтингом Некромантии персонажа. Другие пути нужно покупать отдельно, по стоимости вторичных путей.</p>
<p>Как и Тауматургия, Некромантия породила ряд ритуалов. Их действие далеко не так быстро, как у основных сил Некромантии, но некромантические ритуалы могут давать впечатляющие долговременные эффекты. Неудивительно, что компонентами некромантических ритуалов служат такие вещи, как давно погребённые трупы и кисти рук повешенных, поэтому раздобыть подходящие материалы бывает весьма непросто.</p>
<p><strong>Система:</strong> некромант-Каинит должен изучить не меньше трёх уровней основного пути, прежде чем освоить первый уровень вторичного пути Некромантии. Затем он должен полностью овладеть основным путём (всеми пятью уровнями), прежде чем приобрести какие-либо знания третьего пути.</p>
<p>Как и в Тауматургии, повышение основного пути стоит обычное количество опыта, а изучение дополнительных путей Некромантии требует дополнительных затрат опыта. Поскольку Некромантия не столь строгая наука, как Тауматургия, броски для применения некромантических сил могут различаться от пути к пути и даже внутри одного пути. Самый распространённый Путь Гробницы приведён первым, остальные пути — в алфавитном порядке (английских названий).</p>`
  },
  paths: [
    {
      name: { en: 'The Sepulchre Path', ru: 'Путь Гробницы' },
      description: {
        en: `<p>Through the Sepulchre path, the vampire can witness, summon, and command the spirits of the dead. At higher levels, the necromancer can force the ghost to remain in a particular place or object, or even damage wraiths directly. Since many other areas of Necromancy involve dealing with ghosts, this is the most common path for necromancers to start with.</p>
<p><strong>Note:</strong> If a Kindred uses a Sepulchre Path power in the presence of something of great importance to the ghost the power affects, the chances for success in the summoning increase dramatically (reduce the difficulty by 2). This might be the bathtub in which the ghost’s mortal body was drowned, the rusted-out wreck of the car where the ghost’s physical body was trapped alive, or something unrelated to the ghost’s demise, such as a favorite book or a child-ghost’s beloved nursery.</p>`,
        ru: `<p>Путь Гробницы позволяет вампиру видеть, призывать духов мёртвых и повелевать ими. На высших уровнях некромант может заставить призрака оставаться в определённом месте или предмете или даже напрямую ранить призраков. Поскольку многие другие области Некромантии связаны с призраками, некроманты чаще всего начинают именно с этого пути.</p>
<p><strong>Примечание:</strong> если Сородич применяет силу Пути Гробницы в присутствии чего-то очень важного для призрака, на которого направлена сила, шансы на успех призыва резко возрастают (сложность снижается на 2). Это может быть ванна, в которой утонуло тело призрака при жизни, проржавевший остов машины, в которой оно оказалось заживо заперто, или нечто не связанное со смертью призрака, например любимая книга или милая сердцу детская призрака-ребёнка.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Witness of Death', ru: 'Свидетель Смерти' },
          description: {
            en: `<p>Before it is possible to control the dead, one must perceive them. This power allows just that, attuning a vampire’s unliving senses to the presence of the incorporeal.</p>
<p>Under its effects, a necromancer sees ghosts as translucent phantoms gliding among the living and hears their whispers and moans. She feels the spectral cold of their touch and smells their musty hint of decay. Yet one cannot mistake the dead for the living, as they lack true substance, and appear dimmer and less real than creatures of flesh and blood. When a vampire uses this power, her eyes flicker with pale blue fire that only the dead can see.</p>
<p>Ghosts resent being spied upon, and more powerful shades may use their own powers to inflict their displeasure on the incautious.</p>`,
            ru: `<p>Прежде чем повелевать мёртвыми, их нужно увидеть. Эта сила позволяет именно это, настраивая немёртвые чувства вампира на присутствие бесплотных.</p>
<p>Под её действием некромант видит призраков как полупрозрачные фантомы, скользящие среди живых, и слышит их шёпот и стоны. Он чувствует призрачный холод их прикосновения и ощущает их затхлый запах тления. И всё же мёртвых невозможно спутать с живыми: у них нет подлинной плоти, и они выглядят тусклее и менее реально, чем существа из плоти и крови. Когда вампир применяет эту силу, в его глазах мерцает бледно-голубой огонь, видимый лишь мёртвым.</p>
<p>Призраки не любят, когда за ними подглядывают, и могущественные тени могут выразить своё недовольство неосторожным с помощью собственных сил.</p>`
          },
          system: {
            en: `<p>The player rolls <strong>Perception + Awareness</strong> (difficulty 5). Success allows the vampire to perceive ghosts as described for the rest of the scene (in the mortal world — seeing ghosts in the land of the dead requires <a href="disciplines.html#necromancy/shroudsight">Shroudsight</a>). Failure has no special effect, but a botch means the vampire can see only the dead for the scene; everything else appears as shapeless, dim shadows. While the vampire’s other senses remain attuned to the living, he is all but blind in this state and suffers a +3 difficulty to most vision-based Perception rolls and attacks. Ghosts notice the glowing eyes of a vampire using this power only with a successful <strong>Perception + Alertness</strong> roll (difficulty 7).</p>`,
            ru: `<p>Игрок бросает <strong>Восприятие + Восприимчивость</strong> (сложность 5). Успех позволяет вампиру до конца сцены видеть призраков, как описано выше (в мире смертных — чтобы видеть призраков в землях мёртвых, нужен <a href="disciplines.html#necromancy/shroudsight">Взгляд сквозь Покров</a>). Неудача ни к чему особому не приводит, но провал означает, что до конца сцены вампир видит только мёртвых, а всё остальное кажется бесформенными тусклыми тенями. Хотя прочие чувства вампира по-прежнему настроены на живых, в этом состоянии он почти слеп и получает +3 к сложности большинства бросков Восприятия, связанных со зрением, и атак. Призраки замечают светящиеся глаза вампира, применяющего эту силу, только при успешном броске <strong>Восприятие + Внимательность</strong> (сложность 7).</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Summon Soul', ru: 'Призыв Души' },
          illustrationAlt: {
            en: 'A Giovanni holds up a silver locket as the ghost of an elderly woman rises from a tomb to reach for it.',
            ru: 'Джованни поднимает серебряный медальон. Из гробницы восстаёт призрак пожилой женщины и тянется к нему.'
          },
          description: {
            en: `<p>The power of Summon Soul allows a necromancer to call a ghost back from the Underworld, for conversational purposes only. In order to perform this feat (and indeed, most of the feats in this path), the vampire must meet certain conditions:</p>
<ul><li>The necromancer must know the name of the wraith in question, though an image of the wraith obtained via Witness of Death (see above), <a href="disciplines.html#necromancy/shroudsight">Shroudsight</a>, Auspex, or other supernatural perception will suffice.</li><li>An object with which the wraith had some contact in life must be in the vicinity, though it need not be something of significant importance to the ghost’s living consciousness. A piece of the ghost’s corpse works well for this purpose (and even provides a -1 difficulty modifier).</li></ul>
<p>Certain types of ghosts cannot be summoned with this power. Vampires who achieved Golconda before their Final Deaths, or who were diablerized, are beyond the reach of this summons. Likewise, many ghosts of the dead cannot be called — they are destroyed, unable to return to the mortal plane, or lost in the eternal storm of the Underworld.</p>`,
            ru: `<p>Сила Призыва Души позволяет некроманту вызвать призрака из Подземного мира — исключительно для беседы. Чтобы совершить это (как и большинство деяний этого пути), вампир должен выполнить определённые условия:</p>
<ul><li>Некромант должен знать имя призрака, хотя достаточно и образа призрака, полученного с помощью Свидетеля Смерти (см. выше), <a href="disciplines.html#necromancy/shroudsight">Взгляда сквозь Покров</a>, Прорицания или иного сверхъестественного восприятия.</li><li>Поблизости должен находиться предмет, с которым призрак соприкасался при жизни, хотя он не обязательно должен быть очень важен для живого сознания призрака. Для этого хорошо подходит часть трупа призрака (и даже снижает сложность на 1).</li></ul>
<p>Некоторых призраков этой силой призвать нельзя. Вампиры, достигшие Голконды до Окончательной Смерти или ставшие жертвами диаблери, недосягаемы для этого призыва. Точно так же многих призраков мёртвых призвать невозможно: они уничтожены, не способны вернуться на план смертных или потерялись в вечной буре Подземного мира.</p>`
          },
          system: {
            en: `<p>The player spends one blood point and rolls <strong>Manipulation + Occult</strong> (difficulty equal to 7 or the ghost’s Willpower, whichever is higher). The vampire must know the name of the ghost and have on hand an object the ghost had contact with in life. Provided that the target has died and become a ghost, success means the shade appears before the necromancer as described above. Not everyone becomes a ghost — it requires a strong will to persevere in the face of death, and souls that have found peace pass on to their eternal rewards. Moreover, it is possible for the dead to suffer spiritual dissolution and destruction after they become ghosts. The Storyteller should consider all these factors when deciding whether a particular ghost exists for a vampire to summon.</p>
<p>Vampires know if their summons should have succeeded by a feeling of sudden, terrifying descent as they reach too far into the great Beyond, so this power can be used to determine whether a soul has endured beyond death. While a failure means the vampire wastes blood, a botch calls a spirit other than the one sought — usually a malevolent ghost known as a Spectre. Such a fiend torments the one who summoned it with every wicked power at its disposal.</p>
<p>Once a ghost is summoned, it may not deliberately move out of sight of the vampire, though it can take any other actions, including direct attack. The vampire’s player may spend a Willpower point to dismiss the ghost at any time (unless he rolled a botch). Otherwise, at the end of the scene, shadows engulf the spirit once more and return it to its original location.</p>`,
            ru: `<p>Игрок тратит один пункт крови и бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность 7 или Сила Воли призрака, смотря что выше). Вампир должен знать имя призрака и иметь под рукой предмет, с которым тот соприкасался при жизни. Если цель умерла и стала призраком, успех означает, что тень появляется перед некромантом, как описано выше. Не каждый становится призраком: чтобы выстоять перед лицом смерти, нужна сильная воля, а обретшие покой души уходят к своему вечному воздаянию. Более того, став призраками, мёртвые могут подвергнуться духовному распаду и уничтожению. Решая, существует ли конкретный призрак, которого мог бы призвать вампир, Рассказчик должен учитывать все эти факторы.</p>
<p>Вампиры узнают, должен ли был их призыв увенчаться успехом, по внезапному жуткому ощущению падения, когда тянутся слишком далеко в великое Запределье, поэтому этой силой можно выяснить, продолжила ли душа существовать после смерти. Неудача означает лишь зря потраченную кровь, а провал призывает не того духа, которого искали, — обычно злобного призрака, известного как Спектр. Такой изверг мучает призвавшего его всеми доступными ему злыми силами.</p>
<p>Призванный призрак не может намеренно уйти из поля зрения вампира, хотя может совершать любые другие действия, включая прямое нападение. Игрок вампира может в любой момент потратить пункт Силы Воли, чтобы отпустить призрака (если только не выпал провал). В противном случае в конце сцены тени вновь поглощают духа и возвращают его туда, где он был.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Compel Soul', ru: 'Принуждение Души' },
          description: {
            en: `<p>With this power, a vampire can command a ghost to do his bidding for a while. Compulsion of the soul is a perilous undertaking and, when used improperly, can endanger vampire and wraith alike.</p>`,
            ru: `<p>С помощью этой силы вампир может на время заставить призрака исполнять свою волю. Принуждение души — опасное занятие, и при неправильном применении оно угрожает и вампиру, и призраку.</p>`
          },
          system: {
            en: `<p>The vampire locates and approaches the intended ghost or calls it to his presence with Summon Soul. As with the previous power, he must have the ghost’s name and an object it handled in life. His player then spends one blood point and rolls <strong>Manipulation + Occult</strong> in a resisted roll against the ghost’s Willpower (difficulty 6 for both rolls).</p>
<p>If the vampire wins, the number of net successes determines the degree of control he has over the ghost (as described below). Moreover, the vampire’s control keeps ghosts that have been called with Summon Soul from returning to their original locations at the end of the scene. If the ghost wins, the vampire loses a number of Willpower points equal to the ghost’s net successes. On a tie, the roll becomes an extended contest that continues each turn until one side wins. If the vampire botches at any point, the ghost is immune to any use of the vampire’s Necromancy for the rest of the scene. If the ghost botches, it must obey as if the vampire’s player had rolled five net successes.</p>`,
            ru: `<p>Вампир находит нужного призрака и приближается к нему или вызывает его к себе Призывом Души. Как и для предыдущей силы, ему нужны имя призрака и предмет, которого тот касался при жизни. Затем игрок тратит один пункт крови и бросает <strong>Манипулирование + Оккультные Знания</strong> в состязании против Силы Воли призрака (сложность 6 для обоих бросков).</p>
<p>Если вампир побеждает, число чистых успехов определяет степень его власти над призраком (см. ниже). Кроме того, власть вампира не даёт призракам, вызванным Призывом Души, вернуться на прежнее место в конце сцены. Если побеждает призрак, вампир теряет число пунктов Силы Воли, равное чистым успехам призрака. При ничьей бросок становится продлённым состязанием, которое продолжается каждый ход, пока одна сторона не победит. Если вампир в какой-то момент выбрасывает провал, призрак до конца сцены невосприимчив к любой Некромантии этого вампира. Если провал выбрасывает призрак, он должен подчиняться так, как если бы игрок вампира получил пять чистых успехов.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'The ghost must perform one simple task for the vampire that does not place it in certain danger. It must attend to this task immediately, although it can delay the compulsion and pursue its own business at a cost of one Willpower point per scene. The ghost may not attack the vampire until this task is complete. It is possible to issue the task of answering one question, in which case the ghost must answer truthfully and to the best of its knowledge.'],
                  ['2 successes', 'The vampire may issue two orders or ask two questions as outlined for one success. Alternatively, the vampire may demand a simple task with a real possibility of danger, as long as the danger is not certain. The ghost may delay this compulsion with Willpower.'],
                  ['3 successes', 'The vampire may issue three orders as outlined for one success. Alternatively, he may demand the ghost fulfill one difficult and dangerous task or a simple assignment that has an extended duration of up to one month. The ghost may delay such orders with Willpower.'],
                  ['4 successes', 'The vampire may issue four orders, as outlined for one success, or assign two tasks, as for two successes. Alternatively, the vampire may command the ghost to perform one complex assignment that puts the ghost at extreme risk, or perform any number of non-threatening tasks as the vampire’s slave for up to one month (or, if the necromancer spends a permanent point of Willpower, for a year and a day). It is possible for ghosts to delay individual tasks, but not put off enslavement.'],
                  ['5+ successes', 'The vampire may issue multiple orders that have a sum complexity or danger of five successes’ worth. Instead, the vampire may order the ghost to perform any one action that it is capable of executing within one month. Such a task can place the ghost in immediate peril of destruction, or even force it to betray and assault loved ones. It is not possible for ghosts to delay a task of this magnitude with Willpower — they must obey.']
                ],
                ru: [
                  ['1 успех', 'Призрак должен выполнить для вампира одно простое поручение, не подвергающее его верной опасности. Он должен заняться им немедленно, хотя может отсрочить принуждение и заняться своими делами ценой одного пункта Силы Воли за сцену. Пока поручение не выполнено, призрак не может нападать на вампира. Поручением может быть ответ на один вопрос — тогда призрак должен ответить правдиво и в меру своих знаний.'],
                  ['2 успеха', 'Вампир может отдать два приказа или задать два вопроса, как при одном успехе. Либо вампир может потребовать выполнить простое поручение, связанное с реальной, но не неизбежной опасностью. Призрак может отсрочить это принуждение Силой Воли.'],
                  ['3 успеха', 'Вампир может отдать три приказа, как при одном успехе. Либо он может потребовать от призрака одно трудное и опасное поручение или простое задание продолжительностью до месяца. Призрак может отсрочивать такие приказы Силой Воли.'],
                  ['4 успеха', 'Вампир может отдать четыре приказа, как при одном успехе, или поручить два задания, как при двух успехах. Либо вампир может приказать призраку выполнить одно сложное задание, подвергающее его крайнему риску, или выполнять любое количество неопасных поручений как раб вампира в течение месяца (или, если некромант потратит постоянный пункт Силы Воли, в течение года и одного дня). Призрак может откладывать отдельные поручения, но не рабство.'],
                  ['5+ успехов', 'Вампир может отдать несколько приказов, суммарная сложность или опасность которых соответствует пяти успехам. Либо вампир может приказать призраку совершить любое одно действие, которое тот способен выполнить в течение месяца. Такое задание может подвергнуть призрака непосредственной угрозе уничтожения или даже заставить его предать близких и напасть на них. Отсрочить поручение такого масштаба Силой Воли невозможно: призраки обязаны подчиниться.']
                ]
              }
            }
          ]
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Haunting', ru: 'Обитель Призрака' },
          description: {
            en: `<p>Haunting binds a summoned ghost to a particular location or, in extreme cases, an object. The wraith cannot leave the area to which the necromancer binds it without risking destruction.</p>`,
            ru: `<p>Обитель Призрака привязывает призванного призрака к определённому месту или, в крайних случаях, к предмету. Призрак не может покинуть место, к которому привязал его некромант, не рискуя уничтожением.</p>`
          },
          system: {
            en: `<p>The player spends one blood point while standing at the location for the haunting or touching the intended prison. She then has the ghost brought to her by whatever means she desires, though Summon Soul is quickest and most reliable. Her player then rolls <strong>Manipulation + Occult</strong> (difficulty is equal to the target’s current Willpower points if resisted, to a minimum of 4; otherwise it is 4). The difficulty rises by one if the vampire wishes to place the ghost in an object. As usual, the difficulty decreases by one if the necromancer has a part of the spirit’s corpse in addition to knowing its name (minimum difficulty 3).</p>
<p>Each success binds the ghost within the location or object for one night. This duration extends to one week if the player spends a Willpower point or a year and a day for a dot of permanent Willpower. A wraith attempting to leave the area of a haunting must make an extended Willpower roll (difficulty 9, four cumulative successes necessary in a single scene) or take a level of aggravated damage for each roll. If the wraith runs out of health levels, it is hurled deep into the Underworld to face destruction.</p>`,
            ru: `<p>Игрок тратит один пункт крови; персонаж при этом стоит в месте, которое станет обителью, или касается предмета, который станет темницей. Затем призрака доставляют к нему любым удобным способом, хотя Призыв Души — самый быстрый и надёжный. Потом игрок бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность равна текущей Силе Воли цели, если она сопротивляется, но не меньше 4; иначе — 4). Если вампир хочет заключить призрака в предмет, сложность повышается на 1. Как обычно, сложность снижается на 1, если у некроманта помимо имени есть часть трупа духа (минимальная сложность 3).</p>
<p>Каждый успех привязывает призрака к месту или предмету на одну ночь. Если игрок потратит пункт Силы Воли, срок увеличивается до недели, а если постоянную точку Силы Воли — до года и одного дня. Призрак, пытающийся покинуть место привязки, должен совершить продлённый бросок Силы Воли (сложность 9, нужно накопить четыре успеха за одну сцену), иначе за каждый бросок получает уровень аггравированного урона. Если у призрака заканчиваются уровни здоровья, его швыряет в глубины Подземного мира навстречу уничтожению.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Torment', ru: 'Мучение' },
          description: {
            en: `<p>It is through the use of this power that powerful necromancers convince bound ghosts to behave — or else. Torment allows the vampire to strike a wraith as if he himself were in the lands of the dead, inflicting damage on the wraith’s ectoplasmic form. The vampire remains in the real world, however, so he cannot be struck in return.</p>`,
            ru: `<p>С помощью этой силы могущественные некроманты убеждают привязанных призраков вести себя как следует — или пенять на себя. Мучение позволяет вампиру ударить призрака так, словно он сам находится в землях мёртвых, нанося урон эктоплазменному телу призрака. При этом вампир остаётся в реальном мире, так что ответный удар ему не грозит.</p>`
          },
          system: {
            en: `<p>The player rolls <strong>Stamina + Empathy</strong> (difficulty equal to the wraith’s current Willpower points), and the vampire reaches out to strike the wraith. Each success inflicts a level of lethal damage on the wraith. Should the wraith lose all health levels, it immediately vanishes into what appears to be a doorway to some hideous nightmare realm. Ghosts “destroyed” thus cannot reappear in or near the real world for a month.</p>`,
            ru: `<p>Игрок бросает <strong>Выносливость + Эмпатия</strong> (сложность равна текущей Силе Воли призрака), и вампир наносит удар. Каждый успех наносит призраку уровень летального урона. Если призрак теряет все уровни здоровья, он немедленно исчезает в том, что выглядит как дверь в какое-то жуткое кошмарное царство. «Уничтоженные» так призраки не могут появиться в реальном мире или поблизости от него в течение месяца.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Ash Path', ru: 'Путь Пепла' },
      description: {
        en: `<p>The Ash Path allows necromancers to peer into the lands of the dead, and even affect things there. Of the paths of Necromancy, the Ash Path is the most perilous to learn, because many of the path’s uses increase a necromancer’s vulnerability to wraiths.</p>`,
        ru: `<p>Путь Пепла позволяет некромантам заглядывать в земли мёртвых и даже воздействовать на то, что там находится. Из всех путей Некромантии Путь Пепла опаснее всего изучать, потому что многие его применения делают некроманта уязвимее для призраков.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Shroudsight', ru: 'Взгляд сквозь Покров' },
          description: {
            en: `<p>Shroudsight allows a necromancer to see through the Shroud, the mystical barrier that separates the living world from the Underworld. By using this power, the vampire can spot ghostly buildings and items, the landscape of the so-called Shadowlands, and even wraiths themselves. However, an observant wraith may notice when a vampire suddenly starts staring at him, which can lead to unpleasant consequences.</p>`,
            ru: `<p>Взгляд сквозь Покров позволяет некроманту видеть сквозь Покров — мистическую преграду, отделяющую мир живых от Подземного мира. С помощью этой силы вампир может различать призрачные здания и предметы, ландшафт так называемых Земель Теней и даже самих призраков. Однако наблюдательный призрак может заметить, что вампир вдруг уставился на него, а это может привести к неприятным последствиям.</p>`
          },
          system: {
            en: `<p>A simple roll of <strong>Perception + Awareness</strong> (difficulty 7) allows a necromancer to utilize Shroudsight. The effects last for a scene.</p>`,
            ru: `<p>Чтобы воспользоваться Взглядом сквозь Покров, достаточно простого броска <strong>Восприятие + Восприимчивость</strong> (сложность 7). Эффект длится сцену.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Lifeless Tongues', ru: 'Языки Мёртвых' },
          description: {
            en: `<p>Where Shroudsight allows a necromancer to see ghosts, Lifeless Tongues allows her to converse with them effortlessly. Once Lifeless Tongues is employed, the vampire can carry on a conversation with the denizens of the ghostly Underworld without spending blood or causing the wraiths to expend any effort.</p>`,
            ru: `<p>Если Взгляд сквозь Покров позволяет некроманту видеть призраков, то Языки Мёртвых позволяют без усилий с ними беседовать. Применив Языки Мёртвых, вампир может вести разговор с обитателями призрачного Подземного мира, не тратя крови и не заставляя призраков прилагать каких-либо усилий.</p>`
          },
          system: {
            en: `<p>To use Lifeless Tongues requires a roll of <strong>Perception + Occult</strong> (difficulty 6) and the expenditure of a Willpower point.</p>`,
            ru: `<p>Для Языков Мёртвых нужен бросок <strong>Восприятие + Оккультные Знания</strong> (сложность 6) и трата пункта Силы Воли.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Dead Hand', ru: 'Мёртвая Рука' },
          description: {
            en: `<p>Similar to the Sepulchre Path power Torment, Dead Hand allows a necromancer to reach across the Shroud and affect a ghostly object as if it were in the real world. Ghosts are solid to necromancers using this power, and can be attacked. Furthermore, the necromancer can pick up ghostly items, scale ghostly architecture (giving real-world bystanders the impression that he’s climbing on air!), and generally exist in two worlds. On the other hand, a necromancer using Dead Hand is quite solid to the residents of the Underworld — and to whatever hostilities they might have.</p>`,
            ru: `<p>Подобно силе Пути Гробницы «Мучение», Мёртвая Рука позволяет некроманту дотянуться сквозь Покров и воздействовать на призрачный предмет так, будто он находится в реальном мире. Для некроманта, применяющего эту силу, призраки становятся плотными, и их можно атаковать. Кроме того, некромант может поднимать призрачные предметы, взбираться на призрачные строения (создавая у случайных свидетелей в реальном мире впечатление, что он лезет по воздуху!) и вообще существовать в двух мирах. С другой стороны, некромант, применяющий Мёртвую Руку, вполне плотен и для обитателей Подземного мира — и для любой их враждебности.</p>`
          },
          system: {
            en: `<p>The player spends a point of Willpower and makes a successful <strong>Wits + Occult</strong> roll (difficulty 7) to activate Dead Hand for one scene. For each additional scene the vampire wishes to remain in contact with the Underworld, he must spend a point of blood.</p>`,
            ru: `<p>Игрок тратит пункт Силы Воли и совершает успешный бросок <strong>Сообразительность + Оккультные Знания</strong> (сложность 7), чтобы активировать Мёртвую Руку на одну сцену. За каждую дополнительную сцену, которую вампир хочет оставаться в контакте с Подземным миром, он должен тратить пункт крови.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Ex Nihilo', ru: 'Ex Nihilo' },
          description: {
            en: `<p>Ex Nihilo allows a necromancer to enter the Underworld physically. While in the lands of the dead, the vampire is essentially a particularly solid ghost. He maintains his normal number of health levels, but can be hurt only by things that inflict aggravated damage on ghosts (weapons forged from souls, certain ghostly powers, etc.). A vampire physically in the Underworld can pass through solid objects in the real world (at the cost of one health level) and remain “incorporeal” for a number of turns equal to her Stamina rating. On the other hand, vampires present in the Underworld are subject to all of the Underworld’s perils, including ultimate destruction. A vampire killed in the realm of the dead is gone forever, beyond even the reach of other necromancers.</p>`,
            ru: `<p>Ex Nihilo («из ничего») позволяет некроманту физически войти в Подземный мир. В землях мёртвых вампир, по сути, становится особенно плотным призраком. Его число уровней здоровья не меняется, но ранить его может только то, что наносит призракам аггравированный урон (оружие, выкованное из душ, некоторые призрачные силы и т. п.). Вампир, физически находящийся в Подземном мире, может проходить сквозь твёрдые предметы реального мира (ценой одного уровня здоровья) и оставаться «бесплотным» число ходов, равное его Выносливости. С другой стороны, вампиры в Подземном мире подвержены всем его опасностям, вплоть до окончательного уничтожения. Вампир, убитый в царстве мёртвых, исчезает навсегда — его не достанут даже другие некроманты.</p>`
          },
          system: {
            en: `<p>Using Ex Nihilo takes a tremendous toll on the necromancer. To activate this power, the vampire must first draw a doorway with chalk or blood on any available surface. (The vampire may draw doors ahead of time for exactly this purpose.) The player must then expend two points of Willpower and two points of blood before making a <strong>Stamina + Occult</strong> roll (difficulty 8) as the vampire attempts to open the chalk door physically. If the roll succeeds, the door opens and the vampire steps through into the Underworld.</p>
<p>When the vampire wishes to return to the real world, he merely needs to concentrate (and the player spends another Willpower point and rolls <strong>Stamina + Occult</strong>, difficulty 6). At Storyteller discretion, a vampire who is too deeply immersed in the Underworld may need to journey to a place close to the lands of the living in order to cross over. Vampires who wander too far into the lands of the dead may be trapped there forever.</p>
<p>Vampires in the Underworld cannot feed upon ghosts without the use of another power; their only sustenance is the blood they bring with them.</p>`,
            ru: `<p>Ex Nihilo отнимает у некроманта огромные силы. Чтобы активировать её, вампир должен сначала нарисовать мелом или кровью дверной проём на любой доступной поверхности. (Вампир может нарисовать двери заранее именно для этого.) Затем игрок должен потратить два пункта Силы Воли и два пункта крови и совершить бросок <strong>Выносливость + Оккультные Знания</strong> (сложность 8): вампир пытается физически открыть нарисованную дверь. При успехе дверь открывается, и вампир шагает в Подземный мир.</p>
<p>Чтобы вернуться в реальный мир, вампиру достаточно сосредоточиться (игрок тратит ещё один пункт Силы Воли и бросает <strong>Выносливость + Оккультные Знания</strong>, сложность 6). На усмотрение Рассказчика вампиру, зашедшему слишком глубоко в Подземный мир, может понадобиться добраться до места, близкого к землям живых, чтобы перейти обратно. Вампиры, забредающие слишком далеко в земли мёртвых, могут застрять там навсегда.</p>
<p>Без применения другой силы вампиры в Подземном мире не могут питаться призраками; их единственная пища — кровь, которую они принесли с собой.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Shroud Mastery', ru: 'Власть над Покровом' },
          description: {
            en: `<p>Shroud Mastery offers the Kindred the ability to manipulate the veil between the worlds of the living and the dead. By doing so, a necromancer can make it easier for bound wraiths in his service to function, or make it nearly impossible for ghosts to contact the material world.</p>`,
            ru: `<p>Власть над Покровом даёт Сородичу способность управлять завесой между мирами живых и мёртвых. С её помощью некромант может облегчить действия привязанным призракам у себя на службе или сделать для призраков почти невозможным контакт с материальным миром.</p>`
          },
          system: {
            en: `<p>To exercise Shroud Mastery, the necromancer expends two points of Willpower, then states whether he is attempting to raise or lower the Shroud. The player then makes a Willpower roll (difficulty 9). Each success on the roll raises or lowers the difficulties of all nearby wraiths’ attempts to cross the Shroud in any way by one, to a maximum of 10 or a minimum of 3. The Shroud reverts to its normal strength at a rate of one point per hour thereafter.</p>`,
            ru: `<p>Чтобы воспользоваться Властью над Покровом, некромант тратит два пункта Силы Воли и объявляет, хочет ли он укрепить или ослабить Покров. Затем игрок бросает Силу Воли (сложность 9). Каждый успех повышает или понижает на 1 сложность любых попыток призраков поблизости пересечь Покров (но не выше 10 и не ниже 3). Затем Покров возвращается к обычной силе со скоростью один пункт в час.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Bone Path', ru: 'Путь Кости' },
      description: {
        en: `<p>The Bone Path is concerned primarily with corpses and the methods by which dead souls can be restored to the living world — temporarily or otherwise.</p>`,
        ru: `<p>Путь Кости посвящён в первую очередь трупам и способам вернуть мёртвые души в мир живых — на время или иначе.</p>`
      },
      sections: [
        {
          title: { en: 'Zombie Statistics', ru: 'Характеристики зомби' },
          content: {
            en: `<p>Corpses animated by a necromancer of the Bone Path have Strength 3, Dexterity 2, Stamina 4, Brawl 2, and always act last in a turn (unless there are mitigating circumstances). They have zero Willpower points to spend, but resist attacks as if they have Willpower ratings of 10. All Mental and Social ratings are zero for a reanimated corpse, and zombies never attempt to dodge. Zombies’ dice pools are not affected by damage, except that caused by fire or the claws and teeth of supernatural creatures. Most zombies have 10 health levels, but they are incapable of healing any damage they suffer. They have no minds or personalities to affect, so they are immune to uses of powers such as Dominate and Presence. Unless otherwise noted, they likewise cannot be usurped from the control of the necromancer invoking them.</p>`,
            ru: `<p>У трупов, оживлённых некромантом Пути Кости, Сила 3, Ловкость 2, Выносливость 4, Борьба 2, и они всегда действуют последними в ходу (если нет смягчающих обстоятельств). У них ноль пунктов Силы Воли для траты, но атакам они сопротивляются так, будто их Сила Воли равна 10. Все Ментальные и Социальные характеристики оживлённого трупа равны нулю, и зомби никогда не пытаются уклоняться. Урон не влияет на пулы кубиков зомби, кроме урона от огня или от когтей и зубов сверхъестественных существ. У большинства зомби 10 уровней здоровья, но они не способны залечить никакие повреждения. У них нет разума или личности, на которые можно было бы воздействовать, поэтому они невосприимчивы к силам вроде Доминирования и Присутствия. Если не указано иное, их также нельзя отнять у вызвавшего их некроманта.</p>`
          }
        }
      ],
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Tremens', ru: 'Тременс' },
          description: {
            en: `<p>Tremens allows a necromancer to make the flesh of a corpse shift once. An arm might suddenly flop forward, a cadaver might sit up, or dead eyes might abruptly open. This sort of thing tends to have an impressive impact on people who aren’t expecting a departed relative to roll over in his coffin.</p>`,
            ru: `<p>Тременс («дрожь») позволяет некроманту заставить плоть трупа один раз пошевелиться. Рука может внезапно упасть вперёд, мертвец — сесть, мёртвые глаза — вдруг открыться. Подобное обычно производит сильное впечатление на тех, кто не ожидает, что покойный родственник перевернётся в гробу.</p>`
          },
          system: {
            en: `<p>To use Tremens, the necromancer spends a single blood point, and the player must succeed on a <strong>Dexterity + Occult</strong> roll (difficulty 6). The more successes that are achieved, the more complicated an action can be effected in the corpse. One success allows for an instantaneous movement, such as a twitch, while five allow the vampire to set up specific conditions under which the body animates (“The next time someone enters the room, I want the corpse to sit up and open its eyes.”). Under no circumstances can Tremens cause a dead body to attack or cause damage.</p>`,
            ru: `<p>Чтобы применить Тременс, некромант тратит один пункт крови, а игрок должен преуспеть в броске <strong>Ловкость + Оккультные Знания</strong> (сложность 6). Чем больше успехов, тем более сложное действие можно вызвать у трупа. Один успех позволяет мгновенное движение, например подёргивание, а пять позволяют вампиру задать определённые условия, при которых тело оживёт («Когда кто-нибудь в следующий раз войдёт в комнату, пусть труп сядет и откроет глаза»). Ни при каких обстоятельствах Тременс не может заставить мёртвое тело атаковать или причинить вред.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Apprentice’s Brooms', ru: 'Мётлы Ученика' },
          description: {
            en: `<p>With Apprentice’s Brooms, the necromancer can make a dead body rise and perform a simple function. For example, the corpse could be set to carrying heavy objects, digging, or just shambling from place to place. The cadavers thus animated do not attack or defend themselves if interfered with, but instead attempt to carry out their given instructions until such time as they’ve been rendered inanimate. Generally it takes dismemberment, flame, or something similar to destroy a corpse animated in this way.</p>`,
            ru: `<p>С помощью Мётел Ученика некромант может заставить мёртвое тело подняться и выполнять простую работу. Например, труп можно заставить носить тяжести, копать или просто бродить с места на место. Оживлённые так мертвецы не нападают и не защищаются, если им мешают, а пытаются выполнить данные им указания до тех пор, пока их не обездвижат. Как правило, чтобы уничтожить оживлённый так труп, требуется расчленение, огонь или нечто подобное.</p>`
          },
          system: {
            en: `<p>A roll of <strong>Wits + Occult</strong> (difficulty 7) and the expenditure of a point of both blood and Willpower are all that is necessary to animate corpses with Apprentice’s Brooms. The number of corpses animated is equal to the number of successes achieved. The necromancer must then state the task to which he is setting his zombies. The cadavers turn themselves to their work until they finish the job (at which point they collapse) or something (including time) destroys them.</p>
<p>Corpses animated in this way have no initiative of their own, and are unable to make value judgments. They respond to very literal instruction. Thus, a zombie could be told “sweep this room every day until all the dust and cobwebs are gone” or “transcribe this manuscript” with an expectation of reasonable results, while a more open-ended command such as “fix this motorcycle” or “research this Necromantic ritual and write down the results” would be doomed to failure.</p>
<p>Bodies energized by this power continue to decay, albeit at a much slower rate than normal.</p>`,
            ru: `<p>Чтобы оживить трупы Мётлами Ученика, достаточно броска <strong>Сообразительность + Оккультные Знания</strong> (сложность 7) и траты пункта крови и пункта Силы Воли. Число оживлённых трупов равно числу успехов. Затем некромант должен объявить, какое задание он даёт своим зомби. Мертвецы принимаются за работу и трудятся, пока не закончат её (после чего падают) или пока что-нибудь (в том числе время) их не уничтожит.</p>
<p>У оживлённых так трупов нет собственной инициативы, и они не способны выносить суждения. Они понимают указания очень буквально. Так, зомби можно приказать «подметай эту комнату каждый день, пока не исчезнут вся пыль и паутина» или «перепиши эту рукопись» и ожидать приемлемого результата, а более расплывчатый приказ вроде «почини этот мотоцикл» или «исследуй этот некромантический ритуал и запиши результаты» обречён на провал.</p>
<p>Тела, оживлённые этой силой, продолжают разлагаться, хотя и гораздо медленнее обычного.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Shambling Hordes', ru: 'Ковыляющие Орды' },
          description: {
            en: `<p>Shambling Hordes creates obvious results: reanimated corpses with the ability to attack, albeit neither very well nor very quickly. Once primed by this power, the corpses wait — for years, if necessary — to fulfill the command given them. The orders might be to protect a certain site or simply to attack immediately, but they will be carried out until every last one of the decomposing monsters is destroyed.</p>`,
            ru: `<p>Результат Ковыляющих Орд очевиден: оживлённые трупы, способные нападать, пусть не слишком умело и не слишком быстро. Получив заряд этой силы, трупы ждут — если надо, годами, — чтобы выполнить данный им приказ. Приказом может быть охрана определённого места или немедленное нападение, но он будет исполняться, пока не будет уничтожено последнее из разлагающихся чудовищ.</p>`
          },
          system: {
            en: `<p>The player spends a point of Willpower. The player then must succeed on a <strong>Wits + Occult</strong> roll (difficulty 8). Each success allows the vampire to raise another corpse from the grave, and costs one blood point. If the player cannot or chooses not to pay the blood point cost of additional zombies past a certain number, the extra successes are simply lost. Each zombie can follow one simple instruction, such as “Stay here and guard this graveyard against any intruders,” or “Kill them!”</p>
<p><strong>Note:</strong> Zombies created by Shambling Hordes will wait forever if need be to fulfill their functions. Long after the flesh has rotted off their mystically animated bones, the zombies will wait and wait and wait, still able to perform their duties.</p>`,
            ru: `<p>Игрок тратит пункт Силы Воли, а затем должен преуспеть в броске <strong>Сообразительность + Оккультные Знания</strong> (сложность 8). Каждый успех позволяет вампиру поднять из могилы ещё один труп и стоит один пункт крови. Если игрок не может или не хочет платить кровью за зомби сверх какого-то числа, лишние успехи просто пропадают. Каждый зомби может выполнять одно простое указание, например «Оставайся здесь и охраняй это кладбище от любых чужаков» или «Убей их!»</p>
<p><strong>Примечание:</strong> зомби, созданные Ковыляющими Ордами, будут ждать вечно, если потребуется, чтобы исполнить своё предназначение. Даже когда плоть давно сгниёт с их мистически оживлённых костей, зомби будут ждать, и ждать, и ждать, оставаясь способными выполнить свои обязанности.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Soul Stealing', ru: 'Похищение Души' },
          description: {
            en: `<p>This power affects the living, not the dead. It does, however, temporarily turn a living soul into a sort of wraith, as it allows a necromancer to strip a soul from a living body. A mortal exiled from his body by this power becomes a wraith with a single tie to the real world: his now-empty body.</p>`,
            ru: `<p>Эта сила действует на живых, а не на мёртвых. Однако она на время превращает живую душу в своего рода призрака, позволяя некроманту вырвать душу из живого тела. Смертный, изгнанный этой силой из тела, становится призраком с единственной привязкой к реальному миру — своим опустевшим телом.</p>`
          },
          system: {
            en: `<p>The player spends a point of Willpower and then makes a contested Willpower roll against the intended victim (difficulty 6). Successes indicate the number of hours during which the original soul is forced out of its housing. The body itself remains autonomically alive but catatonic.</p>
<p>This power can be used to create suitable hosts for Daemonic Possession. It has no effect on Kindred or other supernatural creatures (except ghouls) until such creatures are dead – in the case of vampires, this means Final Death.</p>`,
            ru: `<p>Игрок тратит пункт Силы Воли, а затем совершает состязательный бросок Силы Воли против намеченной жертвы (сложность 6). Число успехов — это число часов, на которые исходная душа изгоняется из своего вместилища. Само тело остаётся жить на автономных функциях, но пребывает в кататонии.</p>
<p>С помощью этой силы можно создавать подходящие вместилища для Демонической Одержимости. На Сородичей и других сверхъестественных существ (кроме гулей) она не действует, пока они не мертвы, а в случае вампиров это означает Окончательную Смерть.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Daemonic Possession', ru: 'Демоническая Одержимость' },
          description: {
            en: `<p>Daemonic Possession lets a vampire insert a soul into a freshly dead body. This does not turn the reanimated corpse into anything other than a reanimated corpse, one that will irrevocably decay after a week, but it does give either a wraith or a free-floating soul (say, that of a vampire using Psychic Projection) a temporary home in the physical world.</p>`,
            ru: `<p>Демоническая Одержимость позволяет вампиру вселить душу в недавно умершее тело. Оживлённый труп не становится чем-то большим, чем оживлённый труп, который через неделю безвозвратно сгниёт, но призрак или свободно парящая душа (скажем, вампира, применяющего Духовную Проекцию) получают временное пристанище в физическом мире.</p>`
          },
          system: {
            en: `<p>The body in question must be no more than 30 minutes dead, and the new tenant must agree to inhabit it — a ghost or astral form cannot be forced into a new shell. However, most ghosts would gladly seize the opportunity. Should the vampire, for whatever reason, wish to insert a soul into another vampire’s corpse (before it crumbles to ash), the necromancer must achieve five successes on a resisted Willpower roll against the original owner of the body. Otherwise, the interloper is denied entrance.</p>
<p><strong>Note:</strong> The soul can use whatever physical abilities (Athletics, Brawl, Potence) his new fleshy home possesses, and whatever mental abilities (Computer, Law, Presence) he already possessed. He cannot use the physical abilities of his old form, or the mental abilities of his new one.</p>`,
            ru: `<p>Тело должно быть мёртвым не больше 30 минут, и новый жилец должен согласиться в нём поселиться: призрака или астральное тело нельзя насильно загнать в новую оболочку. Впрочем, большинство призраков с радостью ухватятся за такую возможность. Если вампир почему-либо захочет вселить душу в тело другого вампира (до того, как оно рассыплется в прах), некромант должен получить пять успехов в состязательном броске Силы Воли против исходного владельца тела. Иначе пришельцу будет отказано во входе.</p>
<p><strong>Примечание:</strong> душа может пользоваться всеми физическими способностями (Атлетика, Борьба, Могущество) своего нового плотского дома и всеми ментальными способностями (Компьютеры, Законы, Присутствие), которыми уже обладала. Она не может пользоваться физическими способностями прежнего тела или ментальными способностями нового.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Cenotaph Path', ru: 'Путь Кенотафа' },
      description: {
        en: `<p>Practitioners of the Cenotaph Path are primarily concerned with discovering or forging links between the living world and the Shadowlands. It functions on the principle that a Kindred, already a corpse, is an unnatural bridge between the living and the dead, and the necromancer can use this to find other, similar linkages. The basic rudiments of the Cenotaph Path function easily enough once the Kindred learns to attune himself to these connections. Advanced mastery of the path usually entails some brief ritual to forge artificial connections, either through focusing unsavory passions or commanding this world and the Shadowlands together.</p>`,
        ru: `<p>Практикующих Путь Кенотафа в первую очередь занимает поиск или создание связей между миром живых и Землями Теней. Путь основан на том, что Сородич, уже будучи трупом, является противоестественным мостом между живыми и мёртвыми, и некромант может использовать это, чтобы находить другие подобные связи. Основы Пути Кенотафа даются довольно легко, когда Сородич научится настраиваться на эти связи. Углублённое владение путём обычно требует краткого ритуала, чтобы создавать искусственные связи — либо сосредотачивая низменные страсти, либо сводя этот мир и Земли Теней воедино силой приказа.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'A Touch of Death', ru: 'Касание Смерти' },
          description: {
            en: `<p>Just as a necromancer may exert mastery over the Shadowlands, so too can some ghosts exert themselves in the mortal world. Whereas obvious displays of ghostly power such as bleeding walls or disembodied moans certainly won’t be mistaken, some ghostly abilities exert subtle effects that aren’t easily recognized. A necromancer sensitized to the residue of the dead, though, can feel whether an object has been touched by a ghost or sense the recent passage of a wraith.</p>`,
            ru: `<p>Как некромант может властвовать над Землями Теней, так и некоторые призраки могут проявлять себя в мире смертных. Явные проявления призрачной силы, вроде кровоточащих стен или бесплотных стонов, ни с чем не спутаешь, но некоторые способности призраков действуют тонко и распознаются с трудом. Однако некромант, чувствительный к следам мёртвых, может ощутить, касался ли предмета призрак, или почувствовать, что недавно здесь прошёл призрак.</p>`
          },
          system: {
            en: `<p>The necromancer simply touches a person or object that he suspects is a victim of ghostly influence. The player rolls <strong>Perception + Awareness</strong> (difficulty 6). If successful, the necromancer can determine whether a ghost has exerted any sort of power on the subject, or even crossed nearby, to the duration detailed below.</p>`,
            ru: `<p>Некромант просто касается человека или предмета, который, как он подозревает, подвергся призрачному влиянию. Игрок бросает <strong>Восприятие + Восприимчивость</strong> (сложность 6). При успехе некромант может определить, применял ли призрак к субъекту какую-либо силу или хотя бы проходил рядом, в пределах срока, указанного ниже.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Successes', 'Result'],
                ru: ['Успехи', 'Результат']
              },
              rows: {
                en: [
                  ['1 success', 'Last turn; detect use of ghostly powers'],
                  ['2 successes', 'Last three turns; detect use of ghostly powers'],
                  ['3 successes', 'Last hour; detect ghost’s touch and use of ghostly powers'],
                  ['4 successes', 'Last day; detect ghost’s touch and use of ghostly powers'],
                  ['5 successes', 'Last week; detect nearby passage of ghost, ghost’s touch, and use of ghostly powers']
                ],
                ru: [
                  ['1 успех', 'Последний ход; обнаружение применения призрачных сил'],
                  ['2 успеха', 'Последние три хода; обнаружение применения призрачных сил'],
                  ['3 успеха', 'Последний час; обнаружение прикосновения призрака и применения призрачных сил'],
                  ['4 успеха', 'Последний день; обнаружение прикосновения призрака и применения призрачных сил'],
                  ['5 успехов', 'Последняя неделя; обнаружение того, что призрак проходил рядом, его прикосновения и применения призрачных сил']
                ]
              },
              post: {
                en: `<p>On a failure, the necromancer receives no impressions. A botch reveals a misleading answer (an object may seem tinged with ghostly power when it’s not, or vice versa). Should the necromancer succeed in detection while touching an object or person that a ghost is possessing, he immediately becomes aware that the ghost is still inside. The impression gained in such a case is sufficient to count as an image of the spirit for purposes of the Sepulchre Path’s powers, so the Kindred may be able to (for example) immediately command a ghost to exit a person whom it possesses.</p>`,
                ru: `<p>При неудаче некромант не получает никаких впечатлений. Провал даёт ложный ответ (предмет может казаться затронутым призрачной силой, хотя это не так, или наоборот). Если некромант успешно применяет силу, касаясь предмета или человека, в котором находится призрак, он сразу понимает, что призрак всё ещё внутри. Полученного при этом впечатления достаточно, чтобы считаться образом духа для сил Пути Гробницы, поэтому Сородич может (например) немедленно приказать призраку покинуть человека, в которого тот вселился.</p>`
              }
            }
          ]
        },
        {
          level: 2, dots: '••',
          name: { en: 'Reveal the Catene', ru: 'Раскрытие Катен' },
          description: {
            en: `<p>Necromantic compulsions function much more effectively when the caster uses an object of significance to the ghost in question. Such fetters tie the dead to the living lands through their remembered importance — a favored recliner for relaxing, a reviled piece of art foisted off by hated relatives, or some object of similarly intense emotion. Many necromancers can detect such catene through the use of rituals (see <a href="disciplines.html#necromancy/ritual-of-the-unearthed-fetter">Ritual of the Unearthed Fetter</a>). With this power, though, the necromancer can determine a fetter with just a few moments of handling. The Kindred simply runs his hands over the object and concentrates on it. He quickly receives an impression of the item’s (or person’s) importance to wraiths, if any; should the wraith be one known to the necromancer, he immediately recognizes the object as a fetter to that (or those) ghost(s). Successful identification of a connected ghost is not exclusive; that is, if the vampire determines that the object is important to a given wraith, he can also determine if there are other ghosts tied to the item, though he must use the power again to gain their identities.</p>
<p>Many necromancers use this power on objects already identified with A Touch of Death, in order to determine whether the ghost is trying to attune a given fetter or simply toying with the world of the living.</p>`,
            ru: `<p>Некромантические принуждения действуют гораздо эффективнее, когда заклинатель использует предмет, значимый для призрака. Такие оковы привязывают мёртвых к землям живых через память об их важности: любимое кресло для отдыха, ненавистная картина, навязанная нелюбимыми родственниками, или другой предмет, вызывающий столь же сильные чувства. Многие некроманты умеют обнаруживать такие катены с помощью ритуалов (см. <a href="disciplines.html#necromancy/ritual-of-the-unearthed-fetter">Ритуал Обнаружения Оков</a>). Эта же сила позволяет некроманту определить оковы, лишь несколько мгновений подержав предмет в руках. Сородич просто проводит по предмету руками и сосредотачивается на нём. Вскоре он получает впечатление о значимости предмета (или человека) для призраков, если таковая есть; если призрак знаком некроманту, тот сразу узнаёт в предмете оковы этого призрака (или этих призраков). Опознание одного связанного призрака не исключает других: если вампир определил, что предмет важен для определённого призрака, он может также понять, привязаны ли к предмету и другие призраки, хотя чтобы узнать, кто они, ему придётся применить силу снова.</p>
<p>Многие некроманты применяют эту силу к предметам, уже выявленным Касанием Смерти, чтобы понять, пытается ли призрак настроиться на эти оковы или просто забавляется с миром живых.</p>`
          },
          system: {
            en: `<p>The necromancer holds and examines the object for at least three turns — if it’s an item, this means turning it over in his hands, running his fingers along it, or otherwise giving it a critical eye; with a person, this may require a more… invasive… examination. The player then spends a blood point and rolls <strong>Perception + Occult</strong> (difficulty 7). If successful, the Kindred determines whether the object holds any significance to any ghost and, with three or more successes, the identity of at least one such ghost (which allows the Kindred to use the Sepulchre Path on that wraith, if desired). If the necromancer already knows any of the ghosts involved, their ties are revealed with their identity — so, if the necromancer already knows a wraith well enough to summon and compel it with other powers, successful identification of a fetter tells whether the object is tied to that ghost, in addition to any other impressions gained.</p>
<p>If a botch is scored, the necromancer can never successfully use this power on the item being examined.</p>`,
            ru: `<p>Некромант держит и изучает предмет не меньше трёх ходов: если это вещь, он вертит её в руках, проводит по ней пальцами или иначе придирчиво осматривает; если это человек, может потребоваться более… вторгающийся… осмотр. Затем игрок тратит пункт крови и бросает <strong>Восприятие + Оккультные Знания</strong> (сложность 7). При успехе Сородич определяет, значим ли предмет для какого-либо призрака, а при трёх успехах или больше — личность хотя бы одного такого призрака (что позволяет при желании применить к нему Путь Гробницы). Если некромант уже знает кого-то из причастных призраков, их связи раскрываются вместе с личностью: если некромант уже знает призрака достаточно хорошо, чтобы призывать его и принуждать другими силами, успешное опознание оков покажет, связан ли предмет с этим призраком, помимо прочих впечатлений.</p>
<p>При провале некромант уже никогда не сможет успешно применить эту силу к изучаемому предмету.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Tread Upon the Grave', ru: 'Поступь по Могиле' },
          description: {
            en: `<p>The extended awareness granted with the Cenotaph Path allows the necromancer to find locations where the Shadowlands and the living world come close. Often, the necromancer experiences a chill or shiver when stepping into an area where the Underworld lies near the living one. With practice, the vampire can tell exactly where such locations are.</p>
<p>Experienced necromancers learn that certain locations are susceptible to ghostly influence; these haunted areas often become homes of a sort for ghosts. A knowledgeable vampire can thus discover places where the dead are likely to congregate, the better to snare them with other Necromancy powers.</p>`,
            ru: `<p>Расширенное восприятие, которое даёт Путь Кенотафа, позволяет некроманту находить места, где Земли Теней и мир живых подходят близко друг к другу. Часто некромант чувствует холод или дрожь, ступая туда, где Подземный мир лежит рядом с миром живых. С опытом вампир может точно определять, где находятся такие места.</p>
<p>Опытные некроманты узнают, что некоторые места восприимчивы к призрачному влиянию; такие населённые призраками места часто становятся для призраков своего рода домом. Так знающий вампир может находить места, где мёртвые, скорее всего, собираются, чтобы ловить их другими силами Некромантии.</p>`
          },
          system: {
            en: `<p>The player simply declares intent to sense the Shroud in an area and makes a Willpower roll (difficulty 8). Success reveals whether the location is highly attuned to the Shadowlands, about average (not particularly close to the world of the dead), or far removed from the realm of death. A failing attempt at using the power has no adverse effect, though it may be attempted only once per scene (so the necromancer must either wait for a time or move to a different area before attempting Tread Upon the Grave once more). A botch stuns the necromancer into inaction for a full turn and costs him a temporary Willpower point, as he is overcome by shivers and a sense of overwhelming despair.</p>
<p>With three or more successes, the necromancer can determine whether the Shroud’s strength has been artificially altered in the area.</p>`,
            ru: `<p>Игрок просто объявляет о намерении ощутить Покров в месте и бросает Силу Воли (сложность 8). Успех показывает, сильно ли место настроено на Земли Теней, обычное ли оно (не особенно близко к миру мёртвых) или далеко от царства смерти. Неудачная попытка не имеет последствий, но пытаться можно лишь раз в сцену (так что некроманту придётся подождать или перейти в другое место, прежде чем снова применить Поступь по Могиле). Провал на целый ход оглушает некроманта, лишая его действия, и стоит ему временного пункта Силы Воли: его охватывает дрожь и чувство всепоглощающего отчаяния.</p>
<p>При трёх успехах или больше некромант может определить, не была ли сила Покрова в этом месте изменена искусственно.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Death Knell', ru: 'Похоронный Звон' },
          description: {
            en: `<p>Not all who die go on to become ghosts — many lack the drive to hang on after death or simply have no overwhelming needs that compel them to stick around. Normally, even necromancers have no way to sort those who might become ghosts from the masses who go on to whatever rewards await. Over time, though, a necromancer can become sensitized to the pull that occurs when a soul escapes from a body only to hover in wait, enslaved by its desires. The weight of desperation becomes like a tangible tug, and some necromancers savor this emotion even as they follow the sensation to find the new ghost.</p>
<p>Of course, actually discovering the new ghost can be problematic. The Kindred may need some means to see through the Shroud or may have to send other wraiths to look for the new unfortunate, especially if a large accident or massacre leaves too many corpses for the necromancer to easily discern and test names.</p>`,
            ru: `<p>Не все умершие становятся призраками: многим не хватает стремления цепляться за существование после смерти или у них просто нет непреодолимых нужд, которые заставили бы их задержаться. Обычно даже некроманты не могут отличить тех, кто может стать призраком, от массы ушедших к тому воздаянию, что их ждёт. Однако со временем некромант может стать чувствительным к тяге, возникающей, когда душа покидает тело лишь для того, чтобы зависнуть в ожидании, порабощённая своими желаниями. Тяжесть отчаяния становится почти осязаемым рывком, и некоторые некроманты смакуют это чувство, следуя за ним, чтобы найти нового призрака.</p>
<p>Разумеется, найти нового призрака может быть непросто. Сородичу может понадобиться способ видеть сквозь Покров или придётся посылать других призраков на поиски новоявленного несчастного, особенно если крупная авария или бойня оставила слишком много трупов, чтобы некромант мог легко разобраться и проверить имена.</p>`
          },
          system: {
            en: `<p>Whenever someone dies and becomes a ghost within a half-mile or kilometer of the necromancer, she automatically senses the demise (though many choose to ignore this “always-on” power unless actively seeking someone). This power does not automatically pinpoint the location of the new ghost or identify it, but the player may spend one Willpower point and roll <strong>Perception + Occult</strong> (difficulty 7) for the necromancer to gain a vague sense of the distance and direction to the new wraith. With one success, the Kindred may sense a vague pull in a general direction; with three successes, the necromancer can sense the direction and guess distance to within a quarter-mile or half a kilometer. With five successes, the necromancer immediately senses the location of the new ghost to within one foot or 30 cm. A failure carries no penalty but a botched attempt sends the necromancer scurrying off in the wrong direction.</p>
<p>The Storyteller may rule that disturbances in the Underworld, intervening magic, or other similar phenomena cloud this sensation, simply to prevent overburdening a chronicle with constant ghost-hunting and dice rolling.</p>`,
            ru: `<p>Когда кто-нибудь умирает и становится призраком в пределах километра от некроманта, тот автоматически ощущает эту смерть (хотя многие предпочитают не обращать внимания на эту «постоянно включённую» силу, если не ищут кого-то намеренно). Сила не определяет автоматически местоположение или личность нового призрака, но игрок может потратить пункт Силы Воли и бросить <strong>Восприятие + Оккультные Знания</strong> (сложность 7), чтобы некромант получил смутное представление о расстоянии и направлении до нового призрака. При одном успехе Сородич может ощутить смутную тягу в общем направлении; при трёх успехах некромант чувствует направление и может определить расстояние с точностью до полукилометра. При пяти успехах некромант немедленно ощущает местоположение нового призрака с точностью до 30 см. Неудача ничем не грозит, а провал отправляет некроманта бегом в неверном направлении.</p>
<p>Рассказчик может решить, что возмущения в Подземном мире, мешающая магия или другие подобные явления затуманивают это ощущение, — просто чтобы не перегружать хронику постоянной охотой на призраков и бросками кубиков.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Ephemeral Binding', ru: 'Эфемерная Связь' },
          description: {
            en: `<p>The most puissant necromancers learn not only to sense the ties between living and dead, but to forge such ties themselves. The master of Ephemeral Binding turns an otherwise mundane object or person into a depository for his own necromantic energy. The undying Curse transforms the subject into a sort of linkage between the living and dead. The necromancer smears his blood on the item in question, which mystically absorbs the vitae and, in doing so, becomes a vessel to anchor a spirit.</p>`,
            ru: `<p>Самые могущественные некроманты учатся не только ощущать связи между живыми и мёртвыми, но и создавать их. Мастер Эфемерной Связи превращает обычный предмет или человека во вместилище собственной некромантической энергии. Неумирающее Проклятие превращает субъекта в своего рода связующее звено между живыми и мёртвыми. Некромант мажет предмет своей кровью; тот мистическим образом впитывает витэ и тем самым становится сосудом, способным удерживать духа.</p>`
          },
          system: {
            en: `<p>The necromancer must coat an object with his blood (a full blood point’s worth); if the subject is a person, then that individual must ingest the vitae. The player marks off the blood point, spends a point of Willpower, and rolls <strong>Manipulation + Occult</strong> (difficulty 8). If successful, the item temporarily becomes a fetter to one wraith. If the Kindred already knows the name of the wraith or has a strong psychic impression, then the object can become a fetter at any range, even to a ghost who normally does not come near the living world (so long as the ghost still exists). Otherwise, the necromancer must be able to see or sense the ghost (with Witness of Death, Shroudsight, or other such means).</p>
<p>A fetter artificially created in this fashion functions for all necromantic and ghostly purposes as a normal fetter: It can be detected with other Necromancy powers, the vampire gains a bonus to Necromancy against the wraith attuned to it, and the ghost similarly finds exertion of its powers easier upon the subject (so the vampire might turn an unwitting ghoul into a consort for a wraith familiar with possession…). The ghost can sink into the fetter to heal; conversely, if the fetter is destroyed, the wraith is banished to some inaccessible region of the Underworld, perhaps never to return.</p>
<p>A fetter created with Ephemeral Binding lasts for one night per success scored. The expenditure of an additional point of Willpower increases this duration to a week per success, whereas spending a permanent dot of Willpower extends the duration to a year and a day.</p>
<p>Botching with this power not only causes failure but also makes the ghost immediately aware of what the necromancer was trying to do. Most ghosts do not take kindly to meddling Kindred trying to make artificial chains for them.</p>`,
            ru: `<p>Некромант должен покрыть предмет своей кровью (целым пунктом крови); если субъект — человек, тот должен выпить витэ. Игрок вычёркивает пункт крови, тратит пункт Силы Воли и бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность 8). При успехе предмет временно становится оковами одного призрака. Если Сородич уже знает имя призрака или имеет о нём сильное психическое впечатление, предмет может стать оковами на любом расстоянии, даже для призрака, который обычно не приближается к миру живых (если призрак ещё существует). В противном случае некромант должен видеть или ощущать призрака (с помощью Свидетеля Смерти, Взгляда сквозь Покров или иных подобных средств).</p>
<p>Созданные таким искусственным образом оковы во всех некромантических и призрачных смыслах действуют как обычные: их можно обнаружить другими силами Некромантии, вампир получает бонус к Некромантии против привязанного к ним призрака, а призраку точно так же легче применять свои силы к субъекту (так вампир может превратить ничего не подозревающего гуля в спутника для призрака, умеющего вселяться в тела…). Призрак может погрузиться в оковы, чтобы исцелиться; и наоборот, если оковы уничтожены, призрака изгоняет в какую-нибудь недоступную область Подземного мира, возможно, навсегда.</p>
<p>Оковы, созданные Эфемерной Связью, существуют одну ночь за каждый успех. Трата дополнительного пункта Силы Воли увеличивает срок до недели за успех, а трата постоянной точки Силы Воли — до года и одного дня.</p>
<p>Провал не только означает неудачу, но и немедленно даёт призраку понять, что пытался сделать некромант. Большинство призраков не жалуют Сородичей, которые лезут не в своё дело и пытаются выковать для них искусственные цепи.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Corpse in the Monster', ru: 'Труп в Чудовище' },
      description: {
        en: `<p>This path enhances the necromantic understanding of the unliving form and allows the user to fully experience the corpse as a gateway between life and death. The path lets the vampire apply some of a corpse’s traits to a vampire, and she can enhance or reduce these traits at various levels of the power.</p>`,
        ru: `<p>Этот путь углубляет некромантическое понимание немёртвого тела и позволяет полностью ощутить труп как врата между жизнью и смертью. Путь позволяет вампиру наделять вампира некоторыми свойствами трупа, а на разных уровнях силы — усиливать или ослаблять эти свойства.</p>`
      },
      sections: [
        {
          title: { en: 'Whither Mortis?', ru: 'Куда делась Мортис?' },
          content: {
            en: `<p>Lost Clans and bloodlines, such as the Cappadocians and the Lamia, had access to an ancient Discipline known as Mortis. Some Kindred scholars claim that Mortis and Necromancy are distinct Disciplines, but for ease the three Mortis paths presented in this book are listed as Necromancy paths. The <a href="clans.html#cappadocians">Cappadocians</a> specialized in either the Corpse in the Monster or the Grave’s Decay, while the <a href="clans.html#lamiae">Lamia</a> generally took the Path of the Four Humors as their primary path. Rumors are that the <a href="clans.html#harbingers-of-skulls">Harbingers of Skulls</a> in the Sabbat have relearned the Corpse in the Monster and the Grave’s Decay, claiming them collectively as the “Mortuus Path,” but they still tend to follow most modern necromancers and choose Sepulchre Path as their primary path before learning Grave’s Decay or the Corpse in the Monster.</p>`,
            ru: `<p>У утраченных кланов и линий крови, таких как Каппадокийцы и Ламии, была древняя Дисциплина, известная как Мортис. Некоторые учёные Сородичи утверждают, что Мортис и Некромантия — разные Дисциплины, но для удобства три пути Мортис, приведённые в этой книге, перечислены как пути Некромантии. <a href="clans.html#cappadocians">Каппадокийцы</a> специализировались либо на Трупе в Чудовище, либо на Тлене Могилы, а <a href="clans.html#lamiae">Ламии</a> обычно избирали основным Путь Четырёх Гуморов. Ходят слухи, что <a href="clans.html#harbingers-of-skulls">Предвестники Черепов</a> в Шабаше заново изучили Труп в Чудовище и Тлен Могилы, называя их вместе «Путём Мортуус», но они всё же, как большинство современных некромантов, выбирают основным Путь Гробницы, прежде чем изучать Тлен Могилы или Труп в Чудовище.</p>`
          }
        }
      ],
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Masque of Death', ru: 'Маска Смерти' },
          description: {
            en: `<p>The character with this ability can assume a visage of death or inflict that shape on another vampire. The victim’s flesh becomes pallid and thin (if it is not already), and skin pulls tight against bone. This ability can be very useful, as it allows one to hide in plain sight in a tomb or crypt at any time (though the character remains as vulnerable to sunlight and fire as ever). When a necromancer uses this power on another Kindred, the victim gains the same corpselike demeanor. In this sense, the ability works as something of a minor curse.</p>`,
            ru: `<p>Персонаж с этой способностью может принять облик смерти или наложить его на другого вампира. Плоть жертвы становится бледной и истончается (если ещё не такова), а кожа туго обтягивает кости. Эта способность бывает очень полезна, ведь она позволяет в любой момент спрятаться на виду в гробнице или склепе (хотя персонаж по-прежнему уязвим для солнечного света и огня). Когда некромант применяет эту силу к другому Сородичу, жертва приобретает тот же трупный вид. В этом смысле способность действует как своего рода малое проклятие.</p>`
          },
          system: {
            en: `<p>The player spends one blood point for the character to gain the form described. Those afflicted with the Masque of Death lose two points of Dexterity and Appearance (minimum of 1 in Dexterity and 0 in Appearance) for the duration of the power. The player also gets two extra dice to his Intimidation dice pool, should he wish to terrify any onlookers. Further, if the character remains perfectly still, observers must roll five successes on a <strong>Perception + Medicine</strong> roll (difficulty 7) to distinguish the character from a normal corpse. The player doesn’t need to roll anything to have the character stop moving — vampires have no autonomic functions.</p>
<p>If the user inflicts Masque of Death on another vampire, he must spend a blood point, touch the target, and then make a <strong>Stamina + Medicine</strong> roll (difficulty equal to the target’s Stamina + 3). The Masque of Death lasts until the next sunset, unless the character who created the masque wishes to extinguish its effects earlier.</p>`,
            ru: `<p>Игрок тратит один пункт крови, и персонаж принимает описанный облик. Те, на ком Маска Смерти, на время действия силы теряют по две точки Ловкости и Внешности (но не ниже 1 Ловкости и 0 Внешности). Игрок также получает два дополнительных кубика к пулу Запугивания, если хочет напугать свидетелей. Кроме того, если персонаж остаётся совершенно неподвижным, наблюдатели должны получить пять успехов в броске <strong>Восприятие + Медицина</strong> (сложность 7), чтобы отличить его от обычного трупа. Чтобы персонаж замер, игроку ничего бросать не нужно: у вампиров нет автономных функций.</p>
<p>Если персонаж накладывает Маску Смерти на другого вампира, он должен потратить пункт крови, коснуться цели и совершить бросок <strong>Выносливость + Медицина</strong> (сложность равна Выносливости цели + 3). Маска Смерти держится до следующего заката, если создавший её персонаж не пожелает снять её раньше.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Cold of the Grave', ru: 'Холод Могилы' },
          description: {
            en: `<p>The dead feel no pain, though most undead do. With this ability, the character can temporarily take on the unfeeling semblance of the dead, in order to protect herself from physical and emotional harm. When assuming the Cold of the Grave, the vampire’s skin becomes unusually cold. When she speaks, her breath mists even in warm air — those with exceptional senses might even see a slight red tinge to the breath.</p>
<p>The power brings a sense of lethargy over the character, as a mortal might feel under the influence of a mildly unpleasant disease. It becomes difficult to rouse oneself to action, and very little seems important enough to really worry about. A corpse has no worries, after all.</p>`,
            ru: `<p>Мёртвые не чувствуют боли, хотя большинство немёртвых чувствуют. С этой способностью персонаж может на время принять бесчувственное подобие мёртвых, чтобы защитить себя от физического и эмоционального вреда. Когда вампир принимает Холод Могилы, его кожа становится необычно холодной. Когда он говорит, его дыхание клубится паром даже в тёплом воздухе — обладатели исключительных чувств могут даже заметить в нём лёгкий красноватый оттенок.</p>
<p>Сила наводит на персонажа вялость, как у смертного под действием лёгкой неприятной болезни. Становится трудно заставить себя действовать, и мало что кажется достаточно важным, чтобы по-настоящему волноваться. В конце концов, у трупа нет забот.</p>`
          },
          system: {
            en: `<p>The player spends one Willpower point. For the remainder of the scene, the character takes no wound penalties, and the player gains an additional die to all dice pools that involve resisting emotional manipulation, such as Intimidation or Empathy. However, the player also loses a die from dice pools to emotionally manipulate others. The character is a cold fish to those she interacts with, and they do not respond readily to her. The Cold of the Grave does not protect the character against the depredations of the Beast. She may be emotionally cold on the surface, but if others taunt and anger her sufficiently, she is still subject to frenzy as normal.</p>`,
            ru: `<p>Игрок тратит один пункт Силы Воли. До конца сцены персонаж не получает штрафов за ранения, а игрок получает дополнительный кубик ко всем пулам сопротивления эмоциональному воздействию, например Запугиванию или Эмпатии. Однако игрок также теряет кубик из пулов, направленных на эмоциональное воздействие на других. Персонаж кажется окружающим холодной рыбой, и они неохотно на него откликаются. Холод Могилы не защищает персонажа от бесчинств Зверя. Он может быть эмоционально холоден внешне, но если другие достаточно его подразнят и разозлят, он по-прежнему подвержен Безумию как обычно.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Curse of Life', ru: 'Проклятие Жизни' },
          description: {
            en: `<p>The Curse of Life inflicts some of the undesirable traits of the living upon the undead, removing their corpselike nature and creating a false life to remind them of the worst things about being alive. Targets of this power regain only the unpleasant aspects of life, as culled from the memory of the Discipline’s user. This may include mundane hunger and thirst, sweat and other excretions, the need to urinate and defecate, a decrease in sensory acuity, and a particular vulnerability to attacks that the character might normally shrug off.</p>`,
            ru: `<p>Проклятие Жизни насылает на немёртвых некоторые нежелательные свойства живых, лишая их трупной природы и создавая ложную жизнь, которая напоминает им о худшем в том, чтобы быть живым. Цели этой силы обретают лишь неприятные стороны жизни, почерпнутые из памяти владеющего Дисциплиной. Это могут быть обычные голод и жажда, пот и другие выделения, потребность мочиться и испражняться, ослабление чувств и особая уязвимость к атакам, которые персонаж обычно не заметил бы.</p>`
          },
          system: {
            en: `<p>The player spends one Willpower and rolls <strong>Intelligence + Medicine</strong> (difficulty 8) to affect a target within line of sight and no farther than 20 yards or meters from the character. If the roll succeeds, the target suffers the weaknesses of the living without gaining any benefit from that state. He does not become immune to sunlight or holy artifacts, for instance. However, he does become badly distracted by mundane needs, with the net result that his player suffers a +2 difficulty penalty to all rolls. He can ignore these distractions at the cost of one Willpower point per scene. Additionally, the victim cannot use blood to raise his Physical Attributes while this power is in effect, and Willpower cannot eliminate this penalty. The power remains in effect until the next sunset.</p>`,
            ru: `<p>Игрок тратит один пункт Силы Воли и бросает <strong>Интеллект + Медицина</strong> (сложность 8), чтобы воздействовать на цель в пределах видимости и не дальше 20 метров от персонажа. При успехе цель страдает от слабостей живых, не получая никаких выгод этого состояния. Например, она не становится невосприимчивой к солнечному свету или святым реликвиям. Однако её сильно отвлекают бытовые нужды, и в итоге игрок получает штраф +2 к сложности всех бросков. Она может не обращать внимания на эти помехи ценой одного пункта Силы Воли за сцену. Кроме того, пока действует сила, жертва не может повышать Физические Атрибуты кровью, и Сила Воли не может устранить этот штраф. Сила действует до следующего заката.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Gift of the Corpse', ru: 'Дар Трупа' },
          description: {
            en: `<p>This power, one of the most potent on the Corpse in the Monster path, enables a necromancer to ignore most of her race’s inherent weaknesses for a short time. A dead body is not particularly vulnerable to sunlight, holy artifacts, frenzy, or being staked through the heart, after all, and so it is with a vampire using the Gift of the Corpse. As with the Cold of the Grave, above, the character using this power takes on an even more deathlike mien. It lasts for less than a minute, typically, but that time may be enough to enable a character to charge through a burning building without fearing frenzy or instant death.</p>`,
            ru: `<p>Эта сила, одна из самых мощных на пути Трупа в Чудовище, позволяет некроманту на короткое время не обращать внимания на большинство врождённых слабостей своего рода. В конце концов, мёртвое тело не особенно уязвимо для солнечного света, святых реликвий, Безумия или кола в сердце — так же и вампир, применяющий Дар Трупа. Как и при Холоде Могилы (см. выше), применяющий эту силу персонаж приобретает ещё более мертвенный вид. Обычно она длится меньше минуты, но этого времени может хватить, чтобы персонаж пробежал сквозь горящее здание, не боясь Безумия или мгновенной гибели.</p>`
          },
          system: {
            en: `<p>The player spends one Willpower and rolls <strong>Stamina + Occult</strong> (difficulty 8). For every success, the character can spend one turn in a state in which he is more akin to an animated corpse than a vampire. Holy artifacts and sanctified ground have no effect, and the character is immune to frenzy and Rötschreck. Sunlight does only bashing damage, and then only if bare skin is exposed on a clear day. Being staked through the heart is only as much of a danger as getting stabbed through his dead spleen would be. Fire harms him only as it would a mortal — causing lethal damage instead of aggravated.</p>
<p>Should the character end the power’s duration while exposed to any of the aforementioned harmful things, he immediately takes their full effect. If he is staked, he become immobilized; if he is on or near fire, he begins to take the damage a Cainite should take, and he must immediately roll against Rötschreck.</p>`,
            ru: `<p>Игрок тратит один пункт Силы Воли и бросает <strong>Выносливость + Оккультные Знания</strong> (сложность 8). За каждый успех персонаж может провести один ход в состоянии, в котором он ближе к оживлённому трупу, чем к вампиру. Святые реликвии и освящённая земля не действуют на него, и он невосприимчив к Безумию и Рётшреку. Солнечный свет наносит только ударный урон, да и то лишь если обнажённая кожа открыта в ясный день. Кол в сердце опасен для него не больше, чем удар в мёртвую селезёнку. Огонь вредит ему лишь как смертному — наносит летальный урон вместо аггравированного.</p>
<p>Если действие силы закончится, пока персонаж подвергается любой из перечисленных опасностей, он немедленно получает их полный эффект. Если он пронзён колом, он обездвиживается; если он в огне или рядом с ним, он начинает получать урон, как положено Каиниту, и должен немедленно бросить проверку против Рётшрека.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Gift of Life', ru: 'Дар Жизни' },
          description: {
            en: `<p>With the Gift of Life, the character can experience the best and most positive things about being alive. The overwhelming hunger for blood temporarily abates, allowing the character to consume and enjoy food and drink. She can also enjoy sex as she wishes, and the sun does not burn her. The Gift of Life comes with a dark, terrible cost, however. Its use is almost sure to result in the death of a mortal, as the vampire must expend an enormous quantity of vitae in order to initiate it. The Discipline’s effects last until the midnight after the character uses the power, so it is in her best interests to use it just after midnight.</p>`,
            ru: `<p>С Даром Жизни персонаж может испытать всё лучшее и самое светлое в том, чтобы быть живым. Всепоглощающий голод по крови на время отступает, позволяя персонажу есть и пить и наслаждаться едой и напитками. Он также может по желанию наслаждаться плотской любовью, и солнце его не обжигает. Однако у Дара Жизни тёмная, страшная цена. Его применение почти наверняка приведёт к смерти смертного, ведь чтобы его запустить, вампир должен потратить огромное количество витэ. Эффекты Дисциплины длятся до полуночи после применения силы, поэтому выгоднее всего применять её сразу после полуночи.</p>`
          },
          system: {
            en: `<p>The player spends 12 blood points, burning as much blood as possible each turn until she meets that level. She then rolls <strong>Stamina + Occult</strong> (difficulty 6) and needs only one success for the power to work. A botch has catastrophic effects. The character might be instantly killed or might inadvertently Embrace her victim, for example. If it takes longer than one turn to spend the necessary blood to enact this ability, it does not take effect until all 12 points have been spent. However, the blood must be spent continuously — the vampire cannot burn five, run off and feed, then burn seven more an hour later. On the other hand, she may feed as she activates the power — in one turn she might burn one blood point while drinking three. Since few Kindred above the Seventh Generation can easily expend such an amount of blood, the most efficient way to activate this power is to have a human nearby who can be sacrificed to power the transformation.</p>
<p>After her transformation, the character gains many traits of an ordinary human. She is largely immune to the scorching effects of the sun (Fortitude difficulties to soak damage from direct sunlight are halved, and she takes no damage if she is sufficiently covered), and she can experience and enjoy many of the fine things about human life. She retains a few of her vampiric benefits, however. Fortitude and Auspex abilities remain in place if she has either of those Disciplines, and the Storyteller may allow her to retain other Disciplines as well if he deems them dramatically appropriate. She also retains a vampire’s benefits when it comes to handling bashing damage. However, she is still vulnerable to holy artifacts, human faith, and being staked. Her blood remains vitae, not human blood. Use of this ability — which creates a mockery of human life — may interfere with a character’s Path advancement, at the Storyteller’s discretion.</p>
<p>The vampire is no more vulnerable to fire than any other mortal while in this half-alive state, but she still suffers somewhat from the Beast. Frenzy and Rötschreck difficulties are halved (round up). She can remain active during the day without Humanity or Path-based dice pool caps, although she is certainly tired during the day, since that is not her usual time of activity.</p>
<p>Her Beast exacts a dangerous retribution when her day of “life” is done. Although its influence is greatly suppressed during this power’s duration, the Beast has its way with the vampire for the next six nights, as all difficulties to resist frenzy increase by three. The wise necromancer hides herself away somewhere during that period, but, depending on morality and temperament, enforced isolation might drive her to frenzy on its own.</p>`,
            ru: `<p>Игрок тратит 12 пунктов крови, сжигая каждый ход столько крови, сколько возможно, пока не наберёт это количество. Затем он бросает <strong>Выносливость + Оккультные Знания</strong> (сложность 6); для действия силы нужен лишь один успех. Провал имеет катастрофические последствия: например, персонаж может мгновенно погибнуть или случайно Обратить свою жертву. Если на трату нужной крови уходит больше одного хода, сила не действует, пока не будут потрачены все 12 пунктов. Однако кровь нужно тратить непрерывно: вампир не может сжечь пять пунктов, сбегать покормиться и через час сжечь ещё семь. С другой стороны, он может питаться, активируя силу: за один ход он может сжечь один пункт крови, выпив при этом три. Поскольку немногие Сородичи выше Седьмого Поколения могут легко потратить столько крови, самый эффективный способ активировать эту силу — держать рядом человека, которого можно принести в жертву, чтобы питать превращение.</p>
<p>После превращения персонаж приобретает многие свойства обычного человека. Он в основном невосприимчив к обжигающему действию солнца (сложность поглощения Стойкостью урона от прямого солнечного света уменьшается вдвое, а если он достаточно укрыт, урона нет вовсе), и может испытывать многие прекрасные стороны человеческой жизни и наслаждаться ими. Однако он сохраняет некоторые преимущества вампира. Если у него есть Стойкость или Прорицание, эти способности сохраняются, а Рассказчик может позволить сохранить и другие Дисциплины, если сочтёт это драматически уместным. Он также сохраняет преимущества вампира в отношении ударного урона. Однако он по-прежнему уязвим для святых реликвий, человеческой веры и кола. Его кровь остаётся витэ, а не человеческой кровью. Применение этой способности, создающей пародию на человеческую жизнь, на усмотрение Рассказчика может помешать продвижению персонажа по Пути.</p>
<p>В этом полуживом состоянии вампир уязвим для огня не больше любого смертного, но всё же отчасти страдает от Зверя. Сложность бросков против Безумия и Рётшрека уменьшается вдвое (с округлением вверх). Он может бодрствовать днём без ограничений пулов от Человечности или Пути, хотя днём, конечно, устаёт, ведь это не его обычное время.</p>
<p>Когда его день «жизни» заканчивается, Зверь жестоко мстит. Хотя на время действия силы его влияние сильно подавлено, следующие шесть ночей Зверь властвует над вампиром: сложность всех бросков на сопротивление Безумию повышается на 3. Мудрый некромант прячется на это время где-нибудь, но, в зависимости от нравственности и темперамента, вынужденное одиночество само по себе может довести его до Безумия.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'The Grave’s Decay', ru: 'Тлен Могилы' },
      description: {
        en: `<p>This path is derived from the observation of the working of time on all things mortal. Stone crumbles and the corpse rots away to nothing, a process of endless fascination to the lost Cainites known as Cappadocians. Indeed, for the undying, the process of decay is a fascinating disease that afflicts everyone and everything save them. Under this path, a practitioner of Necromancy channels that force.</p>`,
        ru: `<p>Этот путь вырос из наблюдения за тем, как время действует на всё смертное. Камень крошится, а труп истлевает в ничто — процесс, бесконечно завораживавший утраченных Каинитов, известных как Каппадокийцы. Для неумирающих распад действительно — завораживающая болезнь, поражающая всех и всё, кроме них самих. Этот путь позволяет практикующему Некромантию направлять эту силу.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Destroy the Husk', ru: 'Уничтожение Оболочки' },
          description: {
            en: `<p>Cainites who kill their victims, rather than just feeding upon them, frequently find themselves in need of a quick way to dispose of a corpse. While there are many ways to make sure that a corpse is not found — feed it to a pack of hounds or weigh it down and throw it in a river — many of these methods do involve risk to the vampire and are not guaranteed to succeed. Destroy the Husk, by contrast, is foolproof. Use of this power simply turns one human corpse to a pile of about 30 pounds (13 kilograms) of unremarkable dust, roughly the size and shape of that body.</p>`,
            ru: `<p>Каиниты, которые убивают жертв, а не просто питаются ими, часто нуждаются в быстром способе избавиться от трупа. Существует много способов позаботиться, чтобы труп не нашли — скормить его своре собак или привязать груз и бросить в реку, — но многие из них сопряжены для вампира с риском и не гарантируют успеха. Уничтожение Оболочки, напротив, надёжно. Применение этой силы просто превращает один человеческий труп в кучку ничем не примечательной пыли весом около 13 килограммов, примерно повторяющую размер и очертания тела.</p>`
          },
          system: {
            en: `<p>The player spends one blood point as the vampire drips her vitae onto the corpse. The player then rolls <strong>Intelligence + Medicine</strong> (difficulty 6). One success is all that is needed to render the corpse into dust, although the process takes a number of turns equal to five minus the successes.</p>`,
            ru: `<p>Игрок тратит один пункт крови: вампир капает своей витэ на труп. Затем игрок бросает <strong>Интеллект + Медицина</strong> (сложность 6). Чтобы обратить труп в пыль, достаточно одного успеха, хотя процесс занимает число ходов, равное пяти минус число успехов.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Rigor Mortis', ru: 'Трупное Окоченение' },
          description: {
            en: `<p>One of the first changes that comes over a dead body is rigidity; the corpse becomes stiff as a board, frozen in a single pose. The Cainite who wields Rigor Mortis is able to push a living or undead body to that frozen point using only his will and understanding of the forces of decay. She forces her target to become rigid and unable to move without enormous effort of will, as his very muscles betray him.</p>`,
            ru: `<p>Одна из первых перемен, происходящих с мёртвым телом, — окоченение: труп становится твёрдым как доска и застывает в одной позе. Каинит, владеющий Трупным Окоченением, способен довести живое или немёртвое тело до этого застывшего состояния одной лишь волей и пониманием сил распада. Он заставляет цель окоченеть, так что та не может двигаться без огромного усилия воли: её предают собственные мышцы.</p>`
          },
          system: {
            en: `<p>The player spends a point of Willpower and rolls <strong>Intelligence + Medicine</strong> (difficulty 7). Each success freezes the target in place for one turn. A failure simply indicates the loss of the Willpower point, while a botch renders the target immune to powers in the Grave’s Decay path for the next 24 hours. The target must be visible and within about 25 yards or meters for this ability to take effect. A frozen target is treated as though he has been staked. With a Willpower roll (difficulty 7) and two successes, the target can break out of the rigor on her turn. Failure causes her a level of bashing damage and means another turn wasted and frozen.</p>`,
            ru: `<p>Игрок тратит пункт Силы Воли и бросает <strong>Интеллект + Медицина</strong> (сложность 7). Каждый успех обездвиживает цель на один ход. Неудача означает лишь потерю пункта Силы Воли, а провал делает цель невосприимчивой к силам Тлена Могилы на следующие 24 часа. Чтобы способность подействовала, цель должна быть видна и находиться не далее примерно 25 метров. Обездвиженная цель считается пронзённой колом. Броском Силы Воли (сложность 7) с двумя успехами цель может в свой ход вырваться из окоченения. Неудача наносит ей уровень ударного урона и означает ещё один потерянный ход в оцепенении.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Wither', ru: 'Иссушение' },
          description: {
            en: `<p>Reminiscent of some of the powers of Vicissitude, Wither allows a vampire to cripple an opponent’s limb. Whether the foe is living or undead, muscle shrivels away, skin peels, and bone becomes brittle. The target is unable to exert any noteworthy strength in the crippled limb. This injury lasts for far longer than most injuries trouble vampires, and in mortals it simply does not heal.</p>
<p>Wither doesn’t have to be used on a limb, although that is its usual purpose. It can also be used simply to affect the target’s face and hair, making him appear far older than his years. It could also be applied to a target’s eye or ear, killing the sense in that organ (and thus requiring two uses to permanently blind or deafen). Wither cannot be used as an “instant-kill” power — necromancers cannot wither internal organs — but it can inflict a wide variety of injuries on a foe.</p>`,
            ru: `<p>Напоминая некоторые силы Вицисситуда, Иссушение позволяет вампиру искалечить конечность противника. Будь враг жив или немёртв, мышцы его сморщиваются, кожа слезает, а кость становится хрупкой. Цель не может приложить сколько-нибудь заметную силу покалеченной конечностью. Эта травма длится гораздо дольше большинства ран, беспокоящих вампиров, а у смертных просто не заживает.</p>
<p>Иссушение не обязательно применять к конечности, хотя обычно его используют именно так. Его можно применить к лицу и волосам цели, чтобы она выглядела гораздо старше своих лет. Его также можно применить к глазу или уху цели, убив чувство в этом органе (поэтому, чтобы навсегда ослепить или оглушить, понадобятся два применения). Иссушение нельзя использовать как силу «мгновенного убийства» — некроманты не могут иссушать внутренние органы, — но с его помощью можно нанести врагу самые разные увечья.</p>`
          },
          system: {
            en: `<p>The player spends a Willpower point. The character chooses a limb on the target and then touches that limb. If the target is trying to avoid contact, the invoker’s player rolls <strong>Dexterity + Brawl</strong> to hit as normal. If the character succeeds in touching the intended limb, the target suffers two aggravated wounds. Unless the target soaks both wounds (such as with Fortitude), the struck limb is crippled and unusable until both of those wounds have healed. Kindred heal the wounds as they would any other aggravated wound. Mortals are incapable of healing aggravated wounds, so they suffer throughout their lives unless they are healed through supernatural means. A withered limb does not degenerate further, even on a mortal. The character may be crippled for life, but the limb won’t become infected or gangrenous.</p>
<p>The effects of the withering depend on the affected limb. A crippled arm has a Strength of 0, cannot benefit from Potence, and cannot carry anything heavier than about half a pound (200 grams). A crippled leg prevents the character from moving faster than a stuttering hop or dragging limp. The character suffers the effects of the Lame Flaw. A single withered eye or ear imposes a +1 difficulty to relevant Perception rolls. Losing both eyes or both ears imposes the effects of the Blind or Deaf Flaws. A withered tongue imposes the effects of the Mute Flaw, while a withered face reduces the target’s Appearance by one for each aggravated wound suffered.</p>`,
            ru: `<p>Игрок тратит пункт Силы Воли. Персонаж выбирает конечность цели и касается её. Если цель пытается избежать касания, игрок применяющего бросает <strong>Ловкость + Борьба</strong>, чтобы попасть, как обычно. Если персонажу удаётся коснуться нужной конечности, цель получает две аггравированные раны. Если цель не поглотит обе раны (например, Стойкостью), поражённая конечность покалечена и бесполезна, пока обе раны не заживут. Сородичи залечивают эти раны так же, как любые другие аггравированные. Смертные не способны залечивать аггравированные раны, поэтому страдают всю жизнь, если их не исцелят сверхъестественными средствами. Иссохшая конечность дальше не разрушается, даже у смертного. Персонаж может остаться калекой на всю жизнь, но конечность не загноится и не поразится гангреной.</p>
<p>Последствия иссушения зависят от поражённой конечности. Сила покалеченной руки равна 0, на неё не действует Могущество, и ею нельзя нести ничего тяжелее примерно 200 граммов. Покалеченная нога не позволяет персонажу двигаться быстрее чем неуклюжими прыжками или волоча хромую ногу. Персонаж страдает от эффектов Недостатка «Хромота». Один иссохший глаз или ухо даёт +1 к сложности соответствующих бросков Восприятия. Потеря обоих глаз или обоих ушей даёт эффекты Недостатков «Слепота» или «Глухота». Иссохший язык даёт эффекты Недостатка «Немота», а иссохшее лицо снижает Внешность цели на 1 за каждую полученную аггравированную рану.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Corrupt the Undead Flesh', ru: 'Порча Немёртвой Плоти' },
          description: {
            en: `<p>Corrupt the Undead Flesh blurs the line between life and undeath, turning an undead creature into something just living enough to carry and suffer from disease. The disease inflicts the target, causing lethargy, dizziness, loss of strength, clumsiness, and the inability to keep blood in his system. This pernicious influence is extremely virulent among mortals. They pick the disease up simply by spending a few hours near the victim. Other vampires have a harder time acquiring the disease. They must consume the victim’s blood to do so, but afterward, they suffer just as much as the original target — including passing the affliction on to others.</p>
<p>The disease fades after roughly a week.</p>`,
            ru: `<p>Порча Немёртвой Плоти размывает грань между жизнью и не-жизнью, превращая немёртвое существо в нечто достаточно живое, чтобы переносить болезнь и страдать от неё. Болезнь поражает цель, вызывая вялость, головокружение, упадок сил, неуклюжесть и неспособность удерживать кровь в организме. Это пагубное влияние чрезвычайно заразно для смертных: они подхватывают болезнь, просто проведя несколько часов рядом с жертвой. Другим вампирам заразиться труднее: для этого им нужно выпить кровь жертвы, но после этого они страдают не меньше исходной цели — и тоже передают недуг другим.</p>
<p>Болезнь проходит примерно через неделю.</p>`
          },
          system: {
            en: `<p>The player chooses a target within her character’s line of sight and no more than 20 yards or meters away. She rolls <strong>Intelligence + Medicine</strong> (difficulty 6) and spends a point of Willpower. The victim’s player must roll Stamina (+ Fortitude, if appropriate) against a difficulty equal to the attacker’s Willpower. If the player scores more successes than the victim, he acquires a virulent disease immediately. The disease has the following effects:</p>
<ul><li>The victim’s Strength and Wits are halved (round down).</li><li>The victim loses one point of Dexterity.</li><li>The victim’s player must spend one additional blood point every evening for the vampire to rouse himself to consciousness. Mortals lose one health level per day instead.</li><li>The victim’s player must roll Self-Control or Instinct each time the character feeds (difficulty 8). On a failure, the vampire cannot keep the blood he just ingested inside his body, and he vomits it up in great horrifying gouts of gore, losing any benefit the blood might have provided. Humans vomit up food.</li></ul>
<p>Every evening at sunset, the victim has a chance to throw off the plague. The victim’s player rolls Stamina, with a difficulty equal to 10 minus the number of sunsets since acquiring the plague. On a successful roll, the character fights the disease to a standstill and begins to recover. He instantly regains his ability to manage blood, and he heals back one lost Attribute point per hour until all have returned.</p>`,
            ru: `<p>Игрок выбирает цель в пределах видимости персонажа и не дальше 20 метров. Он бросает <strong>Интеллект + Медицина</strong> (сложность 6) и тратит пункт Силы Воли. Игрок жертвы должен бросить Выносливость (+ Стойкость, если уместно) со сложностью, равной Силе Воли атакующего. Если у игрока больше успехов, чем у жертвы, та немедленно заражается опасной болезнью. У болезни следующие эффекты:</p>
<ul><li>Сила и Сообразительность жертвы уменьшаются вдвое (с округлением вниз).</li><li>Жертва теряет одну точку Ловкости.</li><li>Каждый вечер игрок жертвы должен тратить один дополнительный пункт крови, чтобы вампир пришёл в сознание. Смертные вместо этого теряют один уровень здоровья в день.</li><li>Каждый раз, когда персонаж питается, игрок жертвы должен бросать Самоконтроль или Инстинкт (сложность 8). При неудаче вампир не может удержать только что выпитую кровь и изрыгает её жуткими кровавыми потоками, лишаясь всякой пользы от неё. Люди изрыгают пищу.</li></ul>
<p>Каждый вечер на закате у жертвы есть шанс избавиться от мора. Игрок жертвы бросает Выносливость со сложностью, равной 10 минус число закатов с момента заражения. При успехе персонаж одолевает болезнь и начинает выздоравливать. Он сразу вновь обретает способность удерживать кровь и восстанавливает по одной утраченной точке Атрибута в час, пока не вернутся все.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Dissolve the Flesh', ru: 'Растворение Плоти' },
          description: {
            en: `<p>This ability brings the Grave’s Decay path full circle, as it causes Destroy the Husk to apply to vampires. Dissolve the Flesh allows a necromancer to attempt to turn vampiric flesh to dust or ash, as though the target had been burned or left out in the sun.</p>`,
            ru: `<p>Эта способность замыкает круг пути Тлена Могилы, ведь она распространяет Уничтожение Оболочки на вампиров. Растворение Плоти позволяет некроманту попытаться обратить вампирскую плоть в пыль или пепел, будто цель сожгли или оставили на солнце.</p>`
          },
          system: {
            en: `<p>The player spends two blood points and a Willpower point as the vampire extracts a quantity of her vitae charged with the power of the grave. If she drips it onto a single Kindred victim anytime within the next few turns (most of the blood must reach the victim, so flinging a few drops is ineffective), it causes whole chunks of the victim’s body to crumble to ash. The player rolls Willpower against a difficulty of the victim’s Stamina + 3. For every success, the target takes one aggravated wound.</p>
<p>The undead flesh damaged by this power turns to dust (gone for the time being), and it must be regenerated painstakingly by the victim, should he survive. That dust doubtlessly has mystical properties that various sorcerers might be able to take advantage of. Every wound inflicted by this ability represents the loss of about one-eighth of the target’s weight; the Storyteller chooses where the loss comes from. (It might also be shed from all over, leaving the victim a bit gaunter or missing chunks of flesh.)</p>
<p>Regenerating body parts occurs naturally while healing aggravated wounds at the normal rate.</p>`,
            ru: `<p>Игрок тратит два пункта крови и пункт Силы Воли: вампир извлекает некоторое количество своей витэ, заряженной силой могилы. Если в течение следующих нескольких ходов он прольёт её на одного Сородича (большая часть крови должна попасть на жертву, поэтому несколько брызг бесполезны), целые куски тела жертвы осыпаются пеплом. Игрок бросает Силу Воли со сложностью, равной Выносливости жертвы + 3. За каждый успех цель получает одну аггравированную рану.</p>
<p>Немёртвая плоть, повреждённая этой силой, обращается в пыль (на время исчезает), и если жертва выживет, ей придётся мучительно её отращивать. У этой пыли, несомненно, есть мистические свойства, которыми могут воспользоваться разные чародеи. Каждая рана, нанесённая этой способностью, означает потерю примерно одной восьмой веса цели; Рассказчик выбирает, откуда берётся потеря. (Она может распределиться и по всему телу, сделав жертву чуть измождённее или оставив её без кусков плоти.)</p>
<p>Части тела отрастают естественным образом при заживлении аггравированных ран с обычной скоростью.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'Path of the Four Humors', ru: 'Путь Четырёх Гуморов' },
      description: {
        en: `<p>Philosophically, the four humors represent different qualities, split along two axes: hot and cold, and wet and dry. Blood is hot and wet; phlegm is cold and wet; yellow bile is hot and dry; and black bile is cold and dry. Historically, when a mortal was out of sorts or ill, it was said that his humors were out of balance, and a philosopher or physician would try to heal him by bringing his humors back into balance. Ancient necromancers believed that in their undead forms, all four humors were held in a mystical stasis, and that they could tap into all four of them instead of merely tapping into blood in the form of vitae as other vampires did.</p>
<p>This antiquated path was primarily considered the knowledge of the Lamia bloodline, and certainly very few necromancers have learned this path without tutoring from a Lamia. Since the loss of the Lamia, elder necromancers have searched everywhere (both in this world and the next) for clues to its existence.</p>`,
        ru: `<p>С философской точки зрения четыре гумора (телесные жидкости) представляют разные качества, распределённые по двум осям: горячее и холодное, влажное и сухое. Кровь горяча и влажна; флегма холодна и влажна; жёлтая желчь горяча и суха; чёрная желчь холодна и суха. Исторически, когда смертному нездоровилось или он болел, говорили, что его гуморы вышли из равновесия, и философ или лекарь пытался исцелить его, восстановив их баланс. Древние некроманты верили, что в их немёртвых телах все четыре гумора пребывают в мистическом покое и что они могут черпать силу из всех четырёх, а не только из крови в виде витэ, как другие вампиры.</p>
<p>Этот архаичный путь считался в первую очередь знанием линии крови Ламий, и уж точно очень немногие некроманты освоили его без наставлений Ламии. С тех пор как Ламии исчезли, старейшие некроманты повсюду (и в этом мире, и в ином) ищут следы этого пути.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Whispers to the Soul', ru: 'Шёпот Душе' },
          description: {
            en: `<p>The necromancer with this ability can let slip a little of her own undead bilious humor as she speaks to another being (whether mortal or Kindred). The wicked vapor slips into the target’s ear and whispers nightmares to the target throughout the day and night. The target has a harder time sleeping, and becomes irritable and distracted during his waking hours.</p>`,
            ru: `<p>Некромант с этой способностью может, говоря с другим существом (смертным или Сородичем), выпустить немного своего немёртвого желчного гумора. Злые испарения проникают цели в ухо и днём и ночью нашёптывают ей кошмары. Цели становится труднее спать, а в часы бодрствования она становится раздражительной и рассеянной.</p>`
          },
          system: {
            en: `<p>The character must whisper the target’s name (as she knows it) into his ear. The victim rolls Willpower (difficulty 8). If the roll fails, the victim suffers from nightmares and hears mad, wicked mutterings while awake, for a number of full days equal to the necromancer’s Manipulation. The victim loses one die from all dice pools while thus afflicted, and at the Storyteller’s discretion, the difficulty to resist Rötschreck may be increased by one at the same time.</p>`,
            ru: `<p>Персонаж должен прошептать цели на ухо её имя (каким он его знает). Жертва бросает Силу Воли (сложность 8). При неудаче жертва страдает от кошмаров, а наяву слышит безумное злобное бормотание в течение числа полных суток, равного Манипулированию некроманта. Пока длится напасть, жертва теряет один кубик из всех пулов, а на усмотрение Рассказчика сложность сопротивления Рётшреку на это время может повыситься на 1.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Kiss of the Dark Mother', ru: 'Поцелуй Тёмной Матери' },
          description: {
            en: `<p>Kiss of the Dark Mother allows the necromancer who uses it to mix her vitae with black bile, turning it into a noxious poison. The necromancer forces it into her mouth as saliva might once have come; the vitae tastes acrid and bitter, as though it had been scorched. Once the necromancer coats her teeth and lips with it, she can inflict terrible damage with her bite.</p>`,
            ru: `<p>Поцелуй Тёмной Матери позволяет применяющему его некроманту смешать свою витэ с чёрной желчью, превращая её в ядовитую отраву. Некромант выталкивает её в рот, как когда-то слюну; витэ на вкус едкая и горькая, словно опалённая. Покрыв ею зубы и губы, некромант может наносить укусом страшный урон.</p>`
          },
          system: {
            en: `<p>The player spends one blood point; activating this power is a reflexive action, but it must be done before making a bite attack. If the bite hits, the aggravated damage inflicted by a single bite is doubled before soak is calculated. This power does not affect the character’s ability to drain blood from the target, nor does it increase the amount of damage done by blood loss. The necromancer’s bite remains potent until this ability is discharged by a successful hit or she spends one turn cleansing the dark blood from her mouth.</p>`,
            ru: `<p>Игрок тратит один пункт крови; активация силы — рефлекторное действие, но её нужно совершить до атаки укусом. Если укус попадает, аггравированный урон от одного укуса удваивается до расчёта поглощения. Сила не влияет на способность персонажа выпивать кровь цели и не увеличивает урон от потери крови. Укус некроманта остаётся смертоносным, пока способность не будет израсходована успешным попаданием или пока некромант не потратит один ход, очищая рот от тёмной крови.</p>`
          }
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Dark Humors', ru: 'Тёмные Гуморы' },
          description: {
            en: `<p>The vampire can exude a coat of a particular humor onto her skin, causing all that touch it to experience the most intense form of that humor. After a necromancer has used this power, she generally feels the opposite of the sensation the humor usually conveys: Using blood leaves her depressed and pessimistic; using yellow bile renders her calm and placid; using black bile leaves her optimistic; and using phlegm makes her aroused and angry.</p>`,
            ru: `<p>Вампир может выделить на кожу слой определённого гумора, заставляя всех, кто его коснётся, испытать самое сильное проявление этого гумора. После применения этой силы некромант обычно чувствует противоположное тому, что обычно несёт гумор: использование крови оставляет его подавленным и мрачным, жёлтой желчи — спокойным и безмятежным, чёрной желчи — полным оптимизма, а флегмы — возбуждённым и злым.</p>`
          },
          system: {
            en: `<p>The player spends two blood points. The necromancer chooses which humor she wishes to excrete. The humor can simply coat the skin — in which case touching the victim’s skin lets the humor take effect — or it can act as a poison if placed in a beverage (or in vitae). The victim must make a Stamina roll (difficulty 8) to resist the effects of the humor:</p>
<ul><li>Phlegm: Target becomes lethargic; all dice pools are reduced by two for the remainder of the scene.</li><li>Blood (vitae): Target becomes prone to excessive bleeding, and any lethal or aggravated wounds he suffers deal an additional health level of damage on the turn after they originally occur. Vitae altered by Dark Humors will not turn a human into a ghoul if ingested, nor will it initiate a blood bond.</li><li>Black Bile: Target suffers a number of health levels of damage equal to the necromancer’s Stamina. This damage is considered lethal and can be soaked (if the victim is normally capable of soaking such damage), though armor does not protect against it.</li><li>Yellow Bile: Target becomes melancholic and is plagued with visions of death. He cannot spend Willpower for the remainder of the scene, and all Willpower rolls receive a +2 difficulty.</li></ul>`,
            ru: `<p>Игрок тратит два пункта крови. Некромант выбирает, какой гумор выделить. Гумор может просто покрывать кожу — тогда он действует при прикосновении к коже жертвы — или служить ядом, если добавлен в напиток (или в витэ). Чтобы противостоять действию гумора, жертва должна совершить бросок Выносливости (сложность 8):</p>
<ul><li><strong>Флегма:</strong> цель становится вялой; до конца сцены все пулы кубиков уменьшаются на 2.</li><li><strong>Кровь (витэ):</strong> цель становится склонна к обильным кровотечениям, и любые летальные или аггравированные раны наносят ей дополнительный уровень урона на следующий ход после получения. Витэ, изменённая Тёмными Гуморами, выпитая человеком, не превращает его в гуля и не создаёт Уз Крови.</li><li><strong>Чёрная желчь:</strong> цель получает число уровней урона, равное Выносливости некроманта. Этот урон считается летальным и может быть поглощён (если жертва обычно способна поглощать такой урон), но доспехи от него не защищают.</li><li><strong>Жёлтая желчь:</strong> цель впадает в меланхолию, её преследуют видения смерти. До конца сцены она не может тратить Силу Воли, а все броски Силы Воли получают +2 к сложности.</li></ul>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Clutching the Shroud', ru: 'Хватка Покрова' },
          description: {
            en: `<p>Blood, the sanguine humor, was regarded by philosophers as being both hot and wet. Blood from a cold corpse has been transubstantiated into a dead form — a cold incarnation of a hot, wet element. This transformation of the living into death holds great power; the necromancer knows how to infuse her own being with the blood of a cold corpse and transform herself into something not wholly vampiric. Instead, the necromancer edges closer to being an animated corpse in fact as well as name. She grows distant and chill, as though possessed by the spirit of Death itself; she has to work to push her attention into the physical world.</p>`,
            ru: `<p>Кровь, сангвинический гумор, философы считали горячей и влажной. Кровь из холодного трупа пресуществилась в мёртвую форму — холодное воплощение горячей и влажной стихии. Это превращение живого в смерть таит огромную силу: некромант знает, как напитать своё существо кровью холодного трупа и превратить себя в нечто не вполне вампирское. Некромант становится ближе к тому, чтобы быть оживлённым трупом не только по названию, но и на деле. Он становится отстранённым и холодным, словно одержимым духом самой Смерти, и ему приходится прилагать усилия, чтобы направлять внимание на физический мир.</p>`
          },
          system: {
            en: `<p>The character must drink, and then spend, five blood points from a cold corpse (one dead for 24 hours or more, but generally less than three days). It will generally take at least two turns to consume that blood, and the power is not activated until the character can spend all of it. For example, if the character is Twelfth Generation, Clutching the Shroud takes at least seven turns total to activate (two to consume the blood and five to spend it).</p>
<p>After the power is active and for the rest of the scene, the necromancer gains several benefits. First, she receives two additional soak dice, which may be used to soak any sort of damage, even if the character does not possess Fortitude. Second, she gains a mystic sense of how far those in the area are from death — whether they are healthy or infirm, suffer from diseases, or are undead, ghouls, or mortals. Finally, a <strong>Manipulation + Occult</strong> roll lets her speak with ghosts freely. The difficulty for this roll depends on how attuned to death a locale is; a cemetery would be difficulty 5, while a cozy apartment might be difficulty 7. However, this ability makes the necromancer much more susceptible to the effects of powers used by ghosts, which means that she must act carefully.</p>`,
            ru: `<p>Персонаж должен выпить, а затем потратить пять пунктов крови из холодного трупа (мёртвого не меньше 24 часов, но, как правило, не больше трёх суток). Обычно на то, чтобы выпить эту кровь, уходит не меньше двух ходов, а сила не активируется, пока персонаж не сможет потратить её всю. Например, если персонаж Двенадцатого Поколения, на активацию Хватки Покрова уйдёт не меньше семи ходов (два, чтобы выпить кровь, и пять, чтобы её потратить).</p>
<p>После активации силы и до конца сцены некромант получает несколько преимуществ. Во-первых, он получает два дополнительных кубика поглощения, которыми можно поглощать любой урон, даже если у персонажа нет Стойкости. Во-вторых, он получает мистическое ощущение того, насколько окружающие близки к смерти: здоровы они или немощны, больны ли, немёртвые ли они, гули или смертные. Наконец, броском <strong>Манипулирование + Оккультные Знания</strong> он может свободно говорить с призраками. Сложность броска зависит от того, насколько место настроено на смерть: на кладбище сложность 5, а в уютной квартире может быть 7. Однако эта способность делает некроманта гораздо восприимчивее к силам призраков, поэтому ему нужно действовать осторожно.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Black Breath', ru: 'Чёрное Дыхание' },
          description: {
            en: `<p>A necromancer who has mastered this path can harness the undead black bile that festers at the core of her being; she pulls that melancholy to her lungs and lets it mingle with her outgoing breath. She then exhales the dark mist, letting it engulf those nearby. The necromancer feels curiously lightheaded and optimistic after using this power, as she has forced some of her most depressed nature out into the world; those caught in the black vapors grow despairing and hopeless.</p>`,
            ru: `<p>Некромант, овладевший этим путём, может подчинить себе немёртвую чёрную желчь, гноящуюся в самом средоточии его существа: он поднимает эту меланхолию к лёгким и смешивает её с выдыхаемым воздухом. Затем он выдыхает тёмный туман, окутывающий тех, кто рядом. После применения этой силы некромант чувствует странную лёгкость в голове и оптимизм, ведь он вытолкнул в мир часть самой подавленной своей натуры; а попавшие в чёрные испарения впадают в отчаяние и безнадёжность.</p>`
          },
          system: {
            en: `<p>The player spends one Willpower and one blood point, and rolls <strong>Stamina + Athletics</strong> (difficulty 7). Black Breath allows the character to exhale a dark cloud of vapor that is five yards or meters in diameter per success rolled. Those caught in the mists may attempt a <strong>Dexterity + Athletics</strong> roll to escape it if they have an available action; otherwise, they may be overwhelmed by depression to the point of suicide. Those who cannot escape the mists must immediately roll Willpower (difficulty 8 for mortals, 7 for supernatural beings) and achieve more successes than the invoker did. Mortals who fail in this actively attempt to kill themselves on their next turn. They do not attempt such ludicrous suicides as praying for a lightning bolt or holding their breath; they use the most effective means at hand to end their own lives. If prevented from suicide, they attempt it again as soon as an opportunity presents itself. This impulse lasts for the rest of the scene, and the Storyteller may impose flare-ups over the next day or so at his discretion. Those who succeed on the Willpower roll still become enchanted with the prospect of death, whether mortal or Kindred, and lose two dice from all dice pools for the rest of the scene.</p>
<p>Kindred who fail the Willpower roll do not attempt suicide; as they are already dead, the malign influences of undead humors do not have as strong an effect on them. Instead, the affected vampire sinks into torpor. The duration of this torpor is based on the vampire’s Humanity or Path rating, just as if lethal wounds had forced him into it.</p>`,
            ru: `<p>Игрок тратит один пункт Силы Воли и один пункт крови и бросает <strong>Выносливость + Атлетика</strong> (сложность 7). Чёрное Дыхание позволяет персонажу выдохнуть тёмное облако пара диаметром 5 метров за каждый успех. Попавшие в туман, если у них есть доступное действие, могут попытаться выбраться броском <strong>Ловкость + Атлетика</strong>; иначе их может захлестнуть подавленность вплоть до самоубийства. Не сумевшие выбраться должны немедленно бросить Силу Воли (сложность 8 для смертных, 7 для сверхъестественных существ) и получить больше успехов, чем применивший силу. Смертные, провалившие это, на следующий ход активно пытаются убить себя. Они не прибегают к нелепым способам вроде молитвы о молнии или задержки дыхания, а используют самое действенное средство под рукой. Если самоубийству помешали, они пытаются снова при первой же возможности. Этот порыв длится до конца сцены, а на усмотрение Рассказчика может вспыхивать снова в течение следующих суток или около того. Прошедшие бросок Силы Воли всё равно очаровываются мыслью о смерти, будь они смертными или Сородичами, и до конца сцены теряют два кубика из всех пулов.</p>
<p>Сородичи, провалившие бросок Силы Воли, не пытаются покончить с собой: они уже мертвы, и зловредное влияние немёртвых гуморов действует на них не так сильно. Вместо этого поражённый вампир впадает в торпор. Длительность торпора зависит от Человечности или рейтинга Пути вампира, как если бы его довели до торпора летальные раны.</p>`
          }
        }
      ]
    },
    {
      name: { en: 'Vitreous Path', ru: 'Стекловидный Путь' },
      description: {
        en: `<p>The Vitreous Path allows a necromancer to control and influence the energies pertaining to death. This extremely rare path manipulates entropy, a force that even most necromancers are uncomfortable harnessing. A development of the <a href="clans.html#nagaraja">Nagaraja</a> bloodline (although they sometimes call the path “Nihilistics”), the Vitreous Path makes a formidable complement to the necromantic craft, and those obsessed with mastery over death and souls — such as the Harbingers of Skulls — would certainly risk much to uncover this path’s secrets.</p>
<p>Like most necromancers, Nagaraja generally learn the Sepulchre Path before any others. The Vitreous Path is usually their second focus of study.</p>`,
        ru: `<p>Стекловидный Путь позволяет некроманту управлять энергиями, связанными со смертью, и влиять на них. Этот крайне редкий путь управляет энтропией — силой, обуздывать которую неуютно даже большинству некромантов. Детище линии крови <a href="clans.html#nagaraja">Нагараджа</a> (хотя они иногда называют этот путь «Нигилистикой»), Стекловидный Путь — грозное дополнение к некромантическому искусству, и одержимые властью над смертью и душами — например, Предвестники Черепов — наверняка многим рискнули бы, чтобы раскрыть его тайны.</p>
<p>Как и большинство некромантов, Нагараджа обычно сначала изучают Путь Гробницы. Стекловидный Путь обычно становится вторым предметом их изучения.</p>`
      },
      powers: [
        {
          level: 1, dots: '•',
          name: { en: 'Eyes of the Dead', ru: 'Глаза Мёртвых' },
          description: {
            en: `<p>The necromancer employing the Eyes of the Dead can see with the perceptions of the Restless Dead (called Deathsight). To such a manipulator of ghostly energies, the auras of surrounding beings give off telltale hints as to their health and even their ultimate fate; the necromancer can see the energies of death flowing through everyone, just as ghosts can. By looking at the entropic markings on a person’s body, the necromancer can gain rough knowledge of how far that person is from death, how soon that person is likely to die, and even what the cause of her death is likely to be. The information thus gained is not exact by any means, but it gives the necromancer an edge over those she scrutinizes.</p>`,
            ru: `<p>Некромант, применяющий Глаза Мёртвых, видит восприятием Беспокойных Мёртвых (это называют Смертным Зрением). Для того, кто управляет призрачными энергиями, ауры окружающих существ выдают признаки их здоровья и даже конечной судьбы; некромант видит, как через каждого течёт энергия смерти, — так же, как видят призраки. Глядя на энтропийные метки на теле человека, некромант может примерно понять, насколько тот далёк от смерти, как скоро он, вероятно, умрёт и даже какова будет вероятная причина смерти. Сведения эти далеко не точны, но дают некроманту преимущество над теми, кого он изучает.</p>`
          },
          system: {
            en: `<p>The player rolls <strong>Perception + Occult</strong>, difficulty 6. One success lets a necromancer determine whether someone is injured, diseased, or dying, as well as whether the individual labors under any sort of curse or baleful magic.</p>
<p>Further, the vampire can divine the target’s eventual demise, depending on the successes scored. One success means the character can guess how long the target has to live to within a few weeks. Three successes means the character can estimate how long the target has to live and what the probable source of death will be, as the entropic markings show the wounds that will someday exist on that person. Five successes means the character can actually see where and when the event will occur by interpreting the black marks on the target’s soul.</p>
<p>This ability lasts for one scene, though the necromancer may choose to end the power early. It can be used to read the fate of only one target at a time. Storytellers should exercise judgment with this power, since the markings of death are typically unavoidable. He may decide to roll the dice himself, so that the player has no way of knowing whether her insight is correct.</p>`,
            ru: `<p>Игрок бросает <strong>Восприятие + Оккультные Знания</strong>, сложность 6. Один успех позволяет некроманту определить, ранен ли кто-то, болен или умирает, а также не лежит ли на нём какое-либо проклятие или зловредная магия.</p>
<p>Кроме того, в зависимости от числа успехов вампир может прозреть грядущую кончину цели. Один успех означает, что персонаж может с точностью до нескольких недель угадать, сколько цели осталось жить. Три успеха — что персонаж может оценить, сколько цели осталось жить и какова вероятная причина смерти: энтропийные метки показывают раны, которые однажды появятся у этого человека. Пять успехов — что персонаж может, истолковав чёрные метки на душе цели, увидеть, где и когда это случится.</p>
<p>Способность длится сцену, хотя некромант может прекратить её раньше. Ею можно читать судьбу только одной цели за раз. Рассказчикам следует проявлять благоразумие с этой силой, ведь метки смерти обычно неотвратимы. Рассказчик может бросать кубики сам, чтобы игрок не знал, верно ли его прозрение.</p>`
          }
        },
        {
          level: 2, dots: '••',
          name: { en: 'Aura of Decay', ru: 'Аура Тлена' },
          description: {
            en: `<p>The necromancer can strengthen the feeling of entropy around her to the point where it breaks down nonliving objects and machines. It can gnarl wood, rust metal, crack silicon chips, and erode plastic, glass, and dead organic material. This power has a range of one yard or meter from the necromancer’s body, but all those in the presence of the vampire can feel her corruption as an icy wind.</p>`,
            ru: `<p>Некромант может усилить ощущение энтропии вокруг себя до такой степени, что оно разрушает неживые предметы и машины. Оно может покоробить дерево, покрыть ржавчиной металл, растрескать кремниевые микросхемы и разъесть пластик, стекло и мёртвую органику. Радиус действия силы — один метр от тела некроманта, но все, кто находится рядом с вампиром, ощущают его порчу как ледяной ветер.</p>`
          },
          system: {
            en: `<p>No roll is required, but this power does cost at least one blood point. Objects subjected to this Aura of Decay break down and become useless after being targeted. How the object gives out, as well as the exact mechanism of failure, is up to the Storyteller. Corrosion, metal fatigue, or sheer brittleness are all suitably likely for any given item’s demise, but the in-game effect of using a doomed item is as if the owning character rolled a botch. The speed at which an item breaks down depends on how many blood points are spent.</p>`,
            ru: `<p>Бросок не нужен, но сила стоит не меньше одного пункта крови. Предметы под действием Ауры Тлена разрушаются и становятся бесполезными. Как именно предмет выходит из строя и в чём именно состоит поломка, решает Рассказчик. Коррозия, усталость металла или просто хрупкость — всё это вполне вероятные причины гибели любого предмета, но в игре использование обречённого предмета приравнивается к провалу броска владельца. Скорость разрушения предмета зависит от числа потраченных пунктов крови.</p>`
          },
          tables: [
            {
              headers: {
                en: ['Blood Spent', 'Time to Breakdown'],
                ru: ['Потрачено крови', 'Время до разрушения']
              },
              rows: {
                en: [
                  ['One', 'One week'],
                  ['Two', 'One day'],
                  ['Three', 'End of scene'],
                  ['Four', 'Five turns'],
                  ['Five', 'One turn']
                ],
                ru: [
                  ['Один', 'Одна неделя'],
                  ['Два', 'Один день'],
                  ['Три', 'Конец сцены'],
                  ['Четыре', 'Пять ходов'],
                  ['Пять', 'Один ход']
                ]
              },
              post: {
                en: `<p>Note that since this power requires the expenditure of blood points, a character cannot cause an Aura of Decay while staked.</p>`,
                ru: `<p>Поскольку сила требует траты пунктов крови, персонаж, пронзённый колом, не может создать Ауру Тлена.</p>`
              }
            }
          ]
        },
        {
          level: 3, dots: '•••',
          name: { en: 'Soul Feast', ru: 'Пир Душ' },
          description: {
            en: `<p>Just as the necromancer can release entropic energies from within, she may also pull them into herself as a source of power. Soul Feasting allows the caster to either draw on the ambient death energies around her or to actively feed on a ghost, stealing the wraith’s substance and mystically transforming that energy into sustenance.</p>`,
            ru: `<p>Подобно тому как некромант может выпускать энтропийные энергии изнутри, он может и втягивать их в себя как источник силы. Пир Душ позволяет заклинателю либо черпать окружающие энергии смерти, либо активно питаться призраком, похищая сущность призрака и мистически превращая эту энергию в пищу.</p>`
          },
          system: {
            en: `<p>The player spends one Willpower point to allow the vampire to feed on the negative energies of the dead. If the character is drawing the energies from the atmosphere, she must be in a place where death has occurred within the hour or in a place where death is common, such as a cemetery, a morgue, or the scene of a recent murder. Generally, the necromancer can draw anywhere from one to four points of entropy from such a location, although the difficulty in using all Necromancy and similar deathly powers within the area increases by an equal amount for a number of nights equal to the points taken. The energies of such an area may only be drained once until the area’s entropy replenishes.</p>
<p>In cases when the necromancer feeds on a ghost, the vampire must actually attack the wraith as if feeding normally. Wraiths have up to 10 “blood points” that may be taken from them, and they become less and less substantial as their spirit essence drains away. The character is vulnerable to any attack the ghost might make, even those that do not normally affect the physical world; while feeding, the vampire is essentially in a half-state, existing in both the living lands and the Underworld simultaneously. The wraith so attacked is considered immobilized and cannot run or escape unless it can defeat the vampire in a resisted Willpower roll (difficulty 6 for both sides). This power may also be used in conjunction with Ash Path Necromancy, allowing the vampire to drain power (though not sustenance) from ghosts while traveling in the lands of the dead.</p>
<p>This soul energy may be used just like blood in every respect except for when the vampire rises for the night. It can activate Disciplines, heal wounds, boost Attributes, etc. Botching this power renders the vampire unable to feed through the Shroud for the rest of the night. However, she remains susceptible to the assaults of ghosts and spirits for several turns (generally, a number of turns equal to the amount of energy that could have been drawn from the area, or one turn if attacking a ghost) as she hovers between worlds, unable to function effectively in either.</p>`,
            ru: `<p>Игрок тратит один пункт Силы Воли, чтобы вампир мог питаться негативными энергиями мёртвых. Если персонаж черпает энергии из окружающей среды, он должен находиться там, где в течение последнего часа произошла смерть, или там, где смерть обычна, — на кладбище, в морге или на месте недавнего убийства. Обычно некромант может извлечь из такого места от одного до четырёх пунктов энтропии, но сложность применения в этом месте любой Некромантии и подобных сил смерти повышается на столько же на число ночей, равное числу взятых пунктов. Энергии такого места можно истощить лишь один раз, пока энтропия места не восполнится.</p>
<p>Если некромант питается призраком, вампир должен атаковать призрака, как при обычном кормлении. У призраков до 10 «пунктов крови», которые можно у них забрать, и по мере истощения духовной сущности они становятся всё менее плотными. Персонаж уязвим для любой атаки призрака, даже такой, которая обычно не действует на физический мир: во время кормления вампир, по сути, пребывает в промежуточном состоянии, существуя одновременно в землях живых и в Подземном мире. Атакованный так призрак считается обездвиженным и не может убежать или скрыться, если не одолеет вампира в состязательном броске Силы Воли (сложность 6 для обеих сторон). Эту силу можно сочетать с Некромантией Пути Пепла, что позволяет вампиру выкачивать силу (но не пищу) из призраков, путешествуя по землям мёртвых.</p>
<p>Эту энергию душ можно использовать в точности как кровь, кроме пробуждения вампира с наступлением ночи. Она может активировать Дисциплины, исцелять раны, повышать Атрибуты и т. д. Провал лишает вампира возможности питаться сквозь Покров до конца ночи. Однако ещё несколько ходов он остаётся уязвим для нападений призраков и духов (обычно число ходов равно количеству энергии, которое можно было извлечь из места, или один ход при атаке на призрака), зависнув между мирами и не в силах нормально действовать ни в одном из них.</p>`
          }
        },
        {
          level: 4, dots: '••••',
          name: { en: 'Breath of Thanatos', ru: 'Дыхание Танатоса' },
          description: {
            en: `<p>The Breath of Thanatos allows the necromancer to draw out entropic energy and focus it upon an area or person by taking a deep breath and then forcefully exhaling a fog of necromantic energy. This cloud of virulence is completely invisible to anyone without the ability to see the passing of entropy. The energy of this cloud is like a beacon for Spectres, and they are drawn to the entropic force like moths to a flame.</p>
<p>Once the energy is pulled from the necromancer’s body, she can either disperse it over a large area as a lure for Spectres, or use the mist for more sinister purposes. Channeled into an object or person, the deathmist inflicts the subject with a debilitating, wasting illness. Furthermore, the focused energies are tainted and eerie, and though generally invisible (except to powers such as Aura Perception), they tend to cause people and animals to feel uncomfortable around the victim.</p>`,
            ru: `<p>Дыхание Танатоса позволяет некроманту извлечь энтропийную энергию и направить её на область или человека: он делает глубокий вдох, а затем с силой выдыхает туман некромантической энергии. Это ядовитое облако совершенно невидимо для всех, кто не способен видеть течение энтропии. Энергия облака — словно маяк для Спектров, и они слетаются на энтропийную силу, как мотыльки на пламя.</p>
<p>Извлечённую из тела некроманта энергию можно либо рассеять над большой площадью как приманку для Спектров, либо использовать туман для более зловещих целей. Направленный в предмет или человека, туман смерти поражает субъекта изнурительной, иссушающей болезнью. Кроме того, сосредоточенные энергии осквернены и жутки, и хотя обычно они невидимы (кроме как для сил вроде Восприятия Ауры), люди и животные рядом с жертвой обычно чувствуют себя неуютно.</p>`
          },
          system: {
            en: `<p>The player spends one blood point and rolls Willpower (difficulty 8). Only one success is needed to draw out the Breath of Thanatos. If dispersed to summon Spectres, the energies cover roughly one-quarter of a mile (400 meters) in radius, centered around the necromancer. The range increases by an additional one-quarter mile or 400 meters for every additional blood point expended.</p>
<p>Spectres summoned with this power will ignore the summoning necromancer for the duration of the power unless provoked, but may well go out of their way to wreak havoc on anyone else in the vicinity. The necromancer can then use other Necromancy powers (such as those in the Sepulchre Path) to manipulate and affect these Spectres.  Ghosts so targeted may then interact with the necromancer as normal, although the other Spectres in the area will continue to ignore both the vampire and the targeted ghost. This energy disperses after a scene, after which the Spectres leave to find new prey.</p>
<p>If the cloud is directed toward a particular target, the necromancer must either touch the target or direct the stream of entropy using <strong>Dexterity + Occult</strong> (difficulty 7). A target laden with entropy suffers one (and only one) level of aggravated damage; this generally manifests as sudden illness or decay. The target’s social difficulties while interacting with those unfamiliar with the touch of death — most normal humans, as well as some supernatural creatures — increase by 2. Furthermore, supernatural perceptions indicate the target is tainted with decay, which can be dangerous. This form of taint lasts until sunrise; a victim already plagued by this power cannot be affected again until the previous fog of entropy has dispersed.</p>
<p>A botch on the roll to control this power indicates that the vampire has turned the energy upon himself, and suffers all the effects of the vitriolic breath. This inflicts the usual injury and may subject the necromancer to the possibly dangerous attention of provoked Spectres and other creatures from beyond the grave.</p>`,
            ru: `<p>Игрок тратит один пункт крови и бросает Силу Воли (сложность 8). Чтобы извлечь Дыхание Танатоса, нужен лишь один успех. Если энергии рассеиваются для призыва Спектров, они покрывают радиус примерно 400 метров с центром на некроманте. Радиус увеличивается ещё на 400 метров за каждый дополнительно потраченный пункт крови.</p>
<p>Призванные этой силой Спектры, пока она действует, не трогают призвавшего их некроманта, если их не спровоцировать, но вполне могут из кожи вон лезть, чтобы сеять хаос среди всех остальных поблизости. Затем некромант может применять другие силы Некромантии (например, Пути Гробницы), чтобы управлять этими Спектрами и воздействовать на них. Призраки, на которых он так нацелился, могут затем взаимодействовать с некромантом как обычно, а остальные Спектры поблизости продолжат не обращать внимания ни на вампира, ни на выбранного призрака. Энергия рассеивается через сцену, после чего Спектры уходят искать новую добычу.</p>
<p>Если облако направлено на определённую цель, некромант должен либо коснуться цели, либо направить поток энтропии броском <strong>Ловкость + Оккультные Знания</strong> (сложность 7). Цель, отягощённая энтропией, получает один (и только один) уровень аггравированного урона; обычно он проявляется как внезапная болезнь или разложение. Сложность социальных бросков цели при общении с теми, кто не знаком с прикосновением смерти (большинство обычных людей и некоторые сверхъестественные существа), повышается на 2. Кроме того, сверхъестественное восприятие показывает, что цель запятнана тленом, что может быть опасно. Это пятно держится до рассвета; жертву, уже поражённую этой силой, нельзя поразить снова, пока не рассеется прежний туман энтропии.</p>
<p>Провал броска на управление силой означает, что вампир обратил энергию на себя и испытывает все эффекты ядовитого дыхания. Он получает обычную рану и может привлечь, возможно, опасное внимание растревоженных Спектров и других созданий из-за гробовой черты.</p>`
          }
        },
        {
          level: 5, dots: '•••••',
          name: { en: 'Night Cry', ru: 'Ночной Крик' },
          description: {
            en: `<p>The breath of entropic energy becomes a scream of pure chaos. The necromancer can issue an unearthly cry (heard both in the living world and in the Shadowlands). The howl pours icy oblivion into a target or group of targets — either sweeping away the inherent entropy or collecting that destruction and unleashing it.</p>`,
            ru: `<p>Дыхание энтропийной энергии становится воплем чистого хаоса. Некромант может издать нездешний крик (слышимый и в мире живых, и в Землях Теней). Вой вливает в цель или группу целей ледяное забвение — то ли сметая присущую им энтропию, то ли собирая это разрушение и обрушивая его на них.</p>`
          },
          system: {
            en: `<p>The vampire chooses a number of targets within one yard or meter per dot of Necromancy and invokes Night Cry with a terrible scream. The player spends a Willpower point and a blood point for each target beyond the first. (In other words, she spends no blood if only going after one target, or one blood for two targets. Generational blood limits apply, and the vampire may not “pre-spend” blood prior to using Night Cry.)</p>
<p>The player then chooses whether the vampire will aid or harm the targets, and rolls <strong>Manipulation + Occult</strong> (difficulty 6). If she chooses to aid the target or targets, each success gives each affected target a -2 difficulty modifier to all of his actions for one turn per success. If she instead chooses harm, each success causes an aggravated wound to each target. Targets may be any kind of living creature, including supernatural ones.</p>
<p>No matter the result, the Night Cry is heard on both sides of the Shroud, attracting the attention of anyone nearby. On a botch, the necromancy may summon unruly ghosts or Spectres, similar to Breath of Thanatos (although the ghosts are under no compulsion to ignore the necromancer…).</p>`,
            ru: `<p>Вампир выбирает число целей в пределах одного метра за каждую точку Некромантии и вызывает Ночной Крик жутким воплем. Игрок тратит пункт Силы Воли и по пункту крови за каждую цель сверх первой. (Иными словами, для одной цели кровь не тратится, для двух — один пункт. Ограничения Поколения на трату крови действуют, и вампир не может «заранее потратить» кровь перед применением Ночного Крика.)</p>
<p>Затем игрок выбирает, поможет вампир целям или навредит, и бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность 6). Если он решает помочь цели или целям, каждый успех даёт каждой затронутой цели модификатор −2 к сложности всех её действий на один ход за каждый успех. Если же он выбирает вред, каждый успех наносит каждой цели аггравированную рану. Целями могут быть любые живые существа, включая сверхъестественных.</p>
<p>Каким бы ни был результат, Ночной Крик слышен по обе стороны Покрова и привлекает внимание всех поблизости. При провале некромант может призвать непокорных призраков или Спектров, как при Дыхании Танатоса (только эти призраки вовсе не обязаны не трогать некроманта…).</p>`
          }
        }
      ]
    }
  ],
  rituals: {
    title: { en: 'Necromantic Rituals', ru: 'Некромантические Ритуалы' },
    description: {
      en: `<p>The rituals connected with Necromancy are a hodgepodge lot. Some have direct relations to the paths, while others seem to have been taught by ghosts themselves, for whatever twisted reason. All beginning necromancers gain one Level One ritual automatically, but any others learned must be gained through in-game play. Necromantic rituals are otherwise identical to <a href="disciplines.html#thaumaturgy/rituals">Thaumaturgy rituals</a> and are learned in similar fashion, though the two are not at all compatible.</p>
<p><strong>System:</strong> Casting times for necromantic rituals vary widely; see the description for particulars. The player rolls <strong>Intelligence + Occult</strong> (difficulty 3 + the level of the ritual, maximum 9). Success indicates the ritual proceeds smoothly, failure produces no effect, and a botch indicates something has gone horribly wrong.</p>`,
      ru: `<p>Ритуалы Некромантии — пёстрая смесь. Одни прямо связаны с путями, другие, похоже, преподали сами призраки по каким-то своим извращённым причинам. Каждый начинающий некромант автоматически получает один ритуал первого уровня, а все остальные нужно добывать в ходе игры. В остальном некромантические ритуалы идентичны <a href="disciplines.html#thaumaturgy/rituals">ритуалам Тауматургии</a> и изучаются так же, хотя одни с другими совершенно несовместимы.</p>
<p><strong>Система:</strong> время проведения некромантических ритуалов сильно различается; подробности см. в описаниях. Игрок бросает <strong>Интеллект + Оккультные Знания</strong> (сложность 3 + уровень ритуала, максимум 9). Успех означает, что ритуал проходит гладко, неудача не даёт эффекта, а провал означает, что что-то пошло ужасно не так.</p>`
    },
    levels: [
      {
        level: 1,
        title: { en: 'Level One Rituals', ru: 'Ритуалы первого уровня' },
        rituals: [
          {
            name: { en: 'Call of the Hungry Dead', ru: 'Зов Голодных Мертвецов' },
            description: {
              en: `<p>Call of the Hungry Dead takes only 10 minutes to cast and requires a hair from the target’s head. The ritual climaxes with the burning of that hair in the flame of a black candle, after which the victim becomes able to hear snatches of conversation from across the Shroud. If the target is not prepared, the voices come as a confusing welter of howls and unearthly demands; he is unable to make out anything intelligible, and may go briefly mad.</p>`,
              ru: `<p>Зов Голодных Мертвецов проводится всего 10 минут и требует волоса с головы цели. Кульминация ритуала — сожжение этого волоса в пламени чёрной свечи, после чего жертва начинает слышать обрывки разговоров по ту сторону Покрова. Если цель не готова, голоса обрушиваются на неё мешаниной воя и нездешних требований; она не может разобрать ничего внятного и может ненадолго сойти с ума.</p>`
            }
          },
          {
            name: { en: 'Eldritch Beacon', ru: 'Потусторонний Маяк' },
            description: {
              en: `<p>Eldritch Beacon takes 15 minutes to cast. The material component is a green candle, the melted wax from which must be collected and molded into a half-inch (1.5 cm) sphere. Whoever carries this sphere, whether in his hand or in a pocket, is highlighted in the Shadowlands with a sickly-glowing green-white aura. All ghostly powers affect this individual with greater ease and severity. The sphere retains its power for one hour per success on the casting roll.</p>`,
              ru: `<p>Потусторонний Маяк проводится 15 минут. Материальный компонент — зелёная свеча, растопленный воск которой нужно собрать и слепить в шарик диаметром 1,5 см. Тот, кто носит этот шарик, в руке или в кармане, выделяется в Землях Теней болезненно светящейся зелёно-белой аурой. Все призрачные силы действуют на него легче и сильнее. Шарик сохраняет силу один час за каждый успех в броске проведения.</p>`
            }
          },
          {
            name: { en: 'Insight', ru: 'Прозрение' },
            description: {
              en: `<p>This ritual allows a necromancer to stare into the eyes of a corpse and see reflected there the last thing the dead man witnessed. The vision appears only in the eyes of the cadaver and is visible to no one except the necromancer using Insight. The player rolls as normal as the vampire stares into the target’s eyes for five minutes. The number of successes on the roll determines the clarity of the vision. A botch shows the necromancer his own Final Death, which can provoke a Rötschreck roll.</p>
<p>This power cannot be used on the corpses of vampires who have reached Golconda, or on bodies in which both eyes are missing or advanced decomposition has already occurred.</p>`,
              ru: `<p>Этот ритуал позволяет некроманту заглянуть в глаза трупа и увидеть в них отражение последнего, что видел мертвец. Видение появляется только в глазах мертвеца и видно лишь некроманту, применяющему Прозрение. Игрок бросает как обычно, пока вампир пять минут смотрит в глаза цели. Число успехов определяет ясность видения. Провал показывает некроманту его собственную Окончательную Смерть, что может потребовать броска на Рётшрек.</p>
<p>Эту силу нельзя применить к трупам вампиров, достигших Голконды, или к телам, у которых нет обоих глаз или которые уже сильно разложились.</p>`
            },
            tables: [
              {
                headers: {
                  en: ['Successes', 'Result'],
                  ru: ['Успехи', 'Результат']
                },
                rows: {
                  en: [
                    ['1 success', 'A basic sense of the subject’s death'],
                    ['2 successes', 'A clear image of the subject’s death and the seconds preceding it'],
                    ['3 successes', 'A clear image, with sound, of the minutes preceding death'],
                    ['4 successes', 'A clear image, with sound, of the half-hour before the subject’s demise'],
                    ['5 successes', 'Full sensory perception of the hour leading up to the target’s death']
                  ],
                  ru: [
                    ['1 успех', 'Смутное ощущение смерти субъекта'],
                    ['2 успеха', 'Ясный образ смерти субъекта и предшествовавших ей секунд'],
                    ['3 успеха', 'Ясный образ со звуком минут, предшествовавших смерти'],
                    ['4 успеха', 'Ясный образ со звуком получаса перед кончиной субъекта'],
                    ['5 успехов', 'Полное чувственное восприятие часа, предшествовавшего смерти цели']
                  ]
                }
              }
            ]
          },
          {
            name: { en: 'Knowing Stone', ru: 'Ведающий Камень' },
            description: {
              en: `<p>By use of her own blood and the proper rituals, a necromancer can mark a person’s spirit, allowing the vampire to see where her subject is at any time, even after he has died. In this fashion many of the spirit-haunted vampires keep tabs on their close kin and their enemies.</p>
<p>The necromancer cuts her skin or otherwise bleeds herself, and then uses the vitae to paint the name of the target on a consecrated stone. If the ritual is successful, she can afterward learn the target’s current whereabouts by dancing around the stone in a trance state until one of the spirits whispers the desired information into her ear. The stone loses its powers on the night of All Saints Day unless the vampire spends a blood point.</p>`,
              ru: `<p>С помощью собственной крови и надлежащих обрядов некромант может пометить дух человека, после чего сможет в любой момент видеть, где находится субъект, даже после его смерти. Так многие окружённые духами вампиры присматривают за близкими родичами и врагами.</p>
<p>Некромант режет себе кожу или иначе пускает себе кровь, а затем пишет этой витэ имя цели на освящённом камне. Если ритуал успешен, позже он может узнать, где сейчас находится цель, танцуя вокруг камня в трансе, пока один из духов не прошепчет ему на ухо нужные сведения. В ночь Дня Всех Святых камень теряет силу, если вампир не потратит пункт крови.</p>`
            }
          },
          {
            name: { en: 'Minestra di Morte', ru: 'Minestra di Morte (Похлёбка Смерти)' },
            description: {
              en: `<p>The necromancer obtains a piece of a dead body and simmers it in a pot with half a quart (or half a liter) of vampiric vitae. To this stew, the necromancer adds rosemary (for remembrance), basil (the funerary herb), and salt (the alchemic principle of clarification). After bringing the concoction to a full boil, the necromancer eats it.</p>
<p>If the roll to activate this ritual is successful, the character discovers whether the subject of the grisly rite became a wraith or Spectre after death, or if indeed she became either. Unfortunately, this information can be learned only about the person from whose body the “stew meat” was taken.</p>
<p>The blood component is spent progressively through the ritual: If the Necromancer takes the blood from another Kindred, she doesn’t become partially bound from drinking it, nor does she add a point to her blood pool. Similarly, if she uses her own blood, her pool decreases by a point but does not increase when she consumes the soup.</p>
<p>Necromantic vampires without the Eat Food Merit can’t keep the soup down, but can still use the ritual and gain the information.</p>`,
              ru: `<p>Некромант добывает кусок мёртвого тела и тушит его в котелке с половиной литра вампирской витэ. В это варево он добавляет розмарин (для памяти), базилик (погребальную траву) и соль (алхимический принцип очищения). Доведя смесь до кипения, некромант её съедает.</p>
<p>Если бросок на активацию ритуала успешен, персонаж узнаёт, стал ли субъект этого жуткого обряда после смерти призраком или Спектром и стал ли вообще кем-то из них. К сожалению, это можно узнать лишь о том человеке, из чьего тела взято «мясо для похлёбки».</p>
<p>Кровь расходуется постепенно в ходе ритуала: если некромант берёт кровь у другого Сородича, он не становится частично связанным Узами, выпив её, и не прибавляет пункт к своему запасу крови. Точно так же, если он использует собственную кровь, его запас уменьшается на пункт, но не увеличивается, когда он ест похлёбку.</p>
<p>Вампиры-некроманты без Достоинства «Употребление пищи» не могут удержать похлёбку в себе, но всё равно могут провести ритуал и получить сведения.</p>`
            }
          },
          {
            name: { en: 'Ritual of the Smoking Mirror', ru: 'Ритуал Дымящегося Зеркала' },
            description: {
              en: `<p>This ritual allows the necromancer to use an obsidian mirror to see as ghosts do. By gazing into the mirror’s ebony depths, the vampire may discover an object’s flaws, assess the general health of mortals, or even read a being’s aura.</p>
<p>At the start of the ritual, the Kindred decides which of the ritual’s two aspects she will use — she may not use both at the same time. With Lifesight, the necromancer may read auras as if she had the level two Auspex power Aura Perception. Deathsight, on the other hand, grants the necromancer the ability to see ghosts and the Shadowlands. It also shows the stain of oblivion on the living, as per <a href="disciplines.html#necromancy/eyes-of-the-dead">Eyes of the Dead</a>. At the Storyteller’s discretion, the Kindred may make a similar study of an inanimate object’s flaws and how to repair them, if that object has a strong link to either life- or death-energies (such as a murderer’s knife or a window box used to grow healing herbs).</p>
<p>To perform the ritual, the necromancer grasps an obsidian mirror that has had its edge sharpened so that it cuts the flesh of whoever takes hold of it. As the vitae flows onto the mirror’s surface, it allows the mirror’s reflective power to bridge the worlds of the living and the dead, much as it allows the necromancer herself to do. The player then rolls to activate the ritual as normal. If successful, the Necromancer may view the world as a ghost does via the reflective surface of the mirror, for one scene. On a botch, the vampire may well invoke the ire of the spirits upon whom she calls.</p>`,
              ru: `<p>Этот ритуал позволяет некроманту видеть так, как видят призраки, с помощью обсидианового зеркала. Вглядываясь в его чёрные глубины, вампир может обнаружить изъяны предмета, оценить общее здоровье смертных или даже прочесть ауру существа.</p>
<p>В начале ритуала Сородич решает, каким из двух аспектов ритуала воспользуется: использовать оба одновременно нельзя. Жизненное Зрение позволяет некроманту читать ауры, как с силой Прорицания второго уровня «Восприятие Ауры». Смертное Зрение, напротив, даёт некроманту способность видеть призраков и Земли Теней. Оно также показывает на живых пятно забвения, как <a href="disciplines.html#necromancy/eyes-of-the-dead">Глаза Мёртвых</a>. На усмотрение Рассказчика Сородич может так же изучить изъяны неодушевлённого предмета и способы их исправить, если предмет сильно связан с энергиями жизни или смерти (например, нож убийцы или ящик на окне, в котором растят целебные травы).</p>
<p>Чтобы провести ритуал, некромант берёт обсидиановое зеркало, край которого заточен так, что режет плоть любого, кто за него возьмётся. Витэ, стекая на поверхность зеркала, позволяет его отражающей силе соединить миры живых и мёртвых — так же, как это позволяет самому некроманту. Затем игрок бросает на активацию ритуала как обычно. При успехе некромант может одну сцену видеть мир так, как его видит призрак, через отражающую поверхность зеркала. При провале вампир вполне может навлечь на себя гнев духов, к которым взывает.</p>`
            }
          }
        ]
      },
      {
        level: 2,
        title: { en: 'Level Two Rituals', ru: 'Ритуалы второго уровня' },
        rituals: [
          {
            name: { en: 'Eyes of the Grave', ru: 'Глаза Могилы' },
            description: {
              en: `<p>This ritual, which takes two hours to cast, causes the target to experience intermittent visions of her death over the period of a week. The visions come without warning and can last up to a minute. The caster of the ritual has no idea what the visions contain, as only the victim sees them. Each time a vision manifests, the target must roll Courage (difficulty 7) or be reduced to quivering panic. The visions, which come randomly, can also interfere with activities such as driving, studying, shooting, and so on.</p>
<p>Eyes of the Grave requires a pinch of soil from a fresh grave.</p>`,
              ru: `<p>Этот ритуал, проведение которого занимает два часа, заставляет цель в течение недели время от времени видеть свою смерть. Видения приходят без предупреждения и могут длиться до минуты. Проводящий ритуал не знает, что в них, — видит их только жертва. Каждый раз, когда приходит видение, цель должна бросить Смелость (сложность 7), иначе впадает в трясущуюся панику. Видения, приходящие в случайный момент, могут также помешать вождению, учёбе, стрельбе и т. п.</p>
<p>Для Глаз Могилы нужна щепотка земли со свежей могилы.</p>`
            }
          },
          {
            name: { en: 'The Hand of Glory', ru: 'Рука Славы' },
            description: {
              en: `<p>The Hand of Glory is a mummified hand used by the necromancer to anesthetize a home’s residents and, thereby, allow him free rein to do what he will in the residence. To create one, the necromancer wraps the severed hand of a condemned murderer in a shroud, draws it tight to squeeze out any remaining blood, and preserves the hand in an earthenware jar with salt, saltpeter, and long peppers. After a fortnight, the vampire removes the hand and dries it in an oven with vervain and fern. At the end of this process, if the roll to activate the ritual garners any successes, the creation is viable.</p>
<p>To use the Hand of Glory, the vampire first coats the fingertips of the mummified hand with a flammable substance derived from the fat of a hanged man and sets the fingers alight. The necromancer then recites the phrase, “Let all those who are asleep be asleep, and let those who are awake be awake.” All mortals within a household who are affected fall into a deep sleep and cannot be roused (the hand has no effect on supernatural creatures). For each unaffected occupant of a home, one finger of the hand will refuse to light. Botches may result in all of the fingers being lit but no one in the home being asleep. The hand may be extinguished at any time by the necromancer who created it. Anyone else wishing to douse the hand must use milk to do so — nothing else works. Once made, the Hand of Glory may be reused indefinitely. Effects last for one scene.</p>`,
              ru: `<p>Рука Славы — мумифицированная кисть руки, с помощью которой некромант усыпляет обитателей дома и получает свободу делать в нём всё, что пожелает. Чтобы её создать, некромант заворачивает отрубленную руку приговорённого убийцы в саван, туго затягивает его, чтобы выжать остатки крови, и хранит руку в глиняном кувшине с солью, селитрой и длинным перцем. Через две недели вампир достаёт руку и сушит её в печи с вербеной и папоротником. Если по окончании процесса бросок на активацию ритуала даёт хоть один успех, изделие годно.</p>
<p>Чтобы воспользоваться Рукой Славы, вампир сначала смазывает кончики пальцев мумифицированной руки горючим веществом, добытым из жира повешенного, и поджигает пальцы. Затем некромант произносит: «Пусть спящие спят, а бодрствующие бодрствуют». Все затронутые смертные в доме погружаются в глубокий сон, и разбудить их невозможно (на сверхъестественных существ рука не действует). За каждого незатронутого обитателя дома один палец руки отказывается загораться. При провале все пальцы могут загореться, но никто в доме не уснёт. Создавший руку некромант может погасить её в любой момент. Любой другой, кто хочет её погасить, должен использовать молоко — больше ничего не помогает. Созданную Руку Славы можно использовать сколько угодно раз. Эффект длится одну сцену.</p>`
            }
          },
          {
            name: { en: 'Occhio d’Uomo Morto', ru: 'Occhio d’Uomo Morto (Глаз Мертвеца)' },
            description: {
              en: `<p>To cast this ritual, the necromancer needs an eye from a corpse whose absent soul became a ghost or Spectre. The eye is ritually prepared in a process involving incense, the new moon, and a period of midnight chanting. The chanting climaxes when the necromancer removes one of her own eyes and replaces it with the one from the corpse (fresher is better). Kindred healing takes over at that point, sealing the eye within the socket.</p>
<p>If the ritual succeeds, the Necromancer permanently gains the <a href="disciplines.html#necromancy/shroudsight">Shroudsight</a> ability. This ability is always active and does not require a roll.</p>
<p>Furthermore, if it was a Spectre’s corpse, the vampire can hear the vague murmuring of any Spectres in the area. This ability isn’t very precise; rather than mind reading, it’s more like trying to overhear a low-voiced conversation in the next room. With a <strong>Perception + Occult</strong> roll, the Necromancer can glean a very vague impression of what nearby Spectres are up to. Botching this roll may well earn the necromancer a new derangement (at the Storyteller’s discretion), as the whispers creep into the caster’s subconscious.</p>
<p>This ritual has some major drawbacks, the first being that its proper result is hideously ugly. Unless the vampire wears sunglasses or finds some other way to conceal her eye, her Appearance is reduced by one dot.</p>
<p>Also, dead or rotted tissue is not the best for normal perception. Any mundane visual Perception rolls are at +1 difficulty (possibly more if the corpse had bad eyesight in life). On the other hand, since the eye offers a window into a different soul than the necromancer, it offers some protection against powers requiring eye contact. These Disciplines are used against the dead-eyed necromancer at +1 difficulty.</p>
<p>Most importantly, however, the ghost whose body was desecrated knows it, and very likely hates it. The ghost can find the necromancer possessing his eye anywhere, and all ghostly powers used against the necromancer by that particular ghost are at –1 difficulty.</p>`,
              ru: `<p>Для этого ритуала некроманту нужен глаз трупа, чья ушедшая душа стала призраком или Спектром. Глаз ритуально готовят с помощью благовоний, новолуния и полуночных песнопений. Кульминация песнопений — некромант вынимает один из своих глаз и вставляет на его место глаз трупа (чем свежее, тем лучше). Тут вступает в дело исцеление Сородича, и глаз прирастает в глазнице.</p>
<p>Если ритуал успешен, некромант навсегда обретает способность <a href="disciplines.html#necromancy/shroudsight">Взгляда сквозь Покров</a>. Она всегда действует и не требует броска.</p>
<p>Кроме того, если это был труп Спектра, вампир слышит невнятное бормотание всех Спектров поблизости. Эта способность не слишком точна: это не чтение мыслей, а скорее попытка подслушать тихий разговор в соседней комнате. Броском <strong>Восприятие + Оккультные Знания</strong> некромант может получить очень смутное представление о том, что затевают Спектры поблизости. При провале этого броска некромант вполне может получить новый психоз (на усмотрение Рассказчика): шёпот проникает в подсознание заклинателя.</p>
<p>У ритуала есть серьёзные недостатки, и первый из них — его правильный результат отвратительно уродлив. Если вампир не носит солнечные очки или не скрывает глаз иным образом, его Внешность снижается на одну точку.</p>
<p>Кроме того, мёртвая или сгнившая ткань — не лучшее средство для обычного зрения. Все обычные зрительные броски Восприятия получают +1 к сложности (возможно, и больше, если у мертвеца при жизни было плохое зрение). С другой стороны, поскольку глаз открывает окно в другую душу, а не в душу некроманта, он даёт некоторую защиту от сил, требующих зрительного контакта. Такие Дисциплины применяются против некроманта с мёртвым глазом со сложностью +1.</p>
<p>Но важнее всего то, что призрак, чьё тело осквернили, знает об этом и, скорее всего, ненавидит это. Призрак может найти некроманта, владеющего его глазом, где угодно, и все призрачные силы, которые этот призрак применяет против некроманта, получают −1 к сложности.</p>`
            }
          },
          {
            name: { en: 'Puppet', ru: 'Марионетка' },
            description: {
              en: `<p>Used primarily to facilitate conversations with the recently departed, though also applied as a method of psychological torture, Puppet prepares a subject (willing or unwilling) as a suitable receptacle for ghostly possession. Over the course of one hour, the necromancer smears grave soil across the subject’s eyes, lips, and forehead. For the remainder of the night, any wraith attempting to take control of the subject gains two automatic successes. The ritual’s effects remain even if the soil is washed off.</p>`,
              ru: `<p>Марионетку используют в первую очередь для бесед с недавно усопшими, хотя применяют её и как способ психологической пытки: она готовит субъекта (по его воле или против неё) как подходящее вместилище для призрачной одержимости. В течение часа некромант размазывает могильную землю по глазам, губам и лбу субъекта. До конца ночи любой призрак, пытающийся завладеть субъектом, получает два автоматических успеха. Эффект ритуала сохраняется, даже если землю смыть.</p>`
            }
          },
          {
            name: { en: 'The Ritual of Pochtli', ru: 'Ритуал Почтли' },
            description: {
              en: `<p>This ritual cannot be cast by itself, but only in conjunction with another Necromantic ritual, or with the heavily ritualized use of a Necromantic path. The action of the ritual is this: Two or more Kindred necromancers restrain a mortal vessel and inflict incisions in the shape of blasphemous symbols (typically subverted Egyptian hieroglyphs or Aztec symbols). They then drink from these injuries. Each participating Necromancer must make his own cut and drink from no other cut. Thereafter, the Necromantic power the Kindred seek to employ gains the benefit of all the participants’ knowledge. This ritual makes it possible for Necromancers to create truly fearsome feats of death magic.</p>
<p>The player rolls to activate this ritual as normal. If the roll succeeds, the Kindred who have participated in the ritual may work together on the path or ritual the Ritual of Pochtli is intended to assist, and players share successes. Note that the primary application of Necromancy requires its own roll, and that successes (and failures) garnered by the group are pooled. All Kindred participating in the ritual must know the Ritual of Pochtli as well as the ritual or path power the group seeks to enact.</p>
<p>The downside of this power is that a single player’s botch negates the successes of the entire group, resulting in a horrific failure for all the ritual workers.</p>`,
              ru: `<p>Этот ритуал нельзя провести самостоятельно — только вместе с другим некромантическим ритуалом или с сильно ритуализированным применением некромантического пути. Суть ритуала такова: двое или больше Сородичей-некромантов удерживают смертный сосуд и наносят ему надрезы в форме кощунственных символов (обычно искажённых египетских иероглифов или знаков ацтеков). Затем они пьют из этих ран. Каждый участвующий некромант должен сделать свой надрез и пить только из него. После этого некромантическая сила, которую хотят применить Сородичи, получает преимущество знаний всех участников. Этот ритуал позволяет некромантам творить поистине устрашающие деяния магии смерти.</p>
<p>Игрок бросает на активацию ритуала как обычно. При успехе участвовавшие в ритуале Сородичи могут вместе работать над путём или ритуалом, которому призван помочь Ритуал Почтли, и игроки объединяют успехи. Учтите, что основное применение Некромантии требует собственного броска, а успехи (и неудачи) группы суммируются. Все участвующие Сородичи должны знать Ритуал Почтли, а также ритуал или силу пути, которую хочет применить группа.</p>
<p>Обратная сторона этой силы в том, что провал любого одного игрока отменяет успехи всей группы, оборачиваясь ужасной неудачей для всех участников ритуала.</p>`
            }
          },
          {
            name: { en: 'Two Centimes', ru: 'Два Сантима' },
            description: {
              en: `<p>The necromancer ceremonially “kills” a mortal, laying him out on a pallet and putting pennies on his eyes. The mortal’s soul journeys to the Underworld, which he perceives, initially at least, as a way-station. The mortal can interact with the souls of the dead and travel elsewhere in the Underworld, while also retaining the power to speak to the vampire and describe what he’s experiencing. While in the Underworld, however, the subject’s soul cannot affect the environment. Although he may talk to other spirits, he may not physically interact with them or their surroundings — he is a “ghost among ghosts,” as it were. Minions may voluntarily undergo the ritual to assist necromancers, or the vampire may use Two Centimes to terrify unwilling victims.</p>`,
              ru: `<p>Некромант ритуально «убивает» смертного, укладывая его на ложе и кладя ему на глаза монеты. Душа смертного отправляется в Подземный мир, который он поначалу воспринимает как перевалочную станцию. Смертный может общаться с душами мёртвых и путешествовать в другие места Подземного мира, сохраняя при этом способность говорить с вампиром и описывать, что он переживает. Однако в Подземном мире душа субъекта не может воздействовать на окружение. Он может говорить с другими духами, но не может физически взаимодействовать с ними или с тем, что их окружает: он, так сказать, «призрак среди призраков». Приспешники могут добровольно проходить ритуал, чтобы помогать некромантам, а вампир может использовать Два Сантима, чтобы запугивать жертв против их воли.</p>`
            }
          }
        ]
      },
      {
        level: 3,
        title: { en: 'Level Three Rituals', ru: 'Ритуалы третьего уровня' },
        rituals: [
          {
            name: { en: 'Blood Dance', ru: 'Танец Крови' },
            description: {
              en: `<p>The Blood Dance allows a ghost to communicate with a living relative. Necromancers sometimes perform this ritual for people in exchange for money or favors.</p>
<p>The vampire must dance and chant for two hours, calling forth the right spirit and entreating all other ghosts to leave the area. While dancing, the vampire pours colored sands and ocean salt on the ground in a precise pattern and then makes the link between the living person and the deceased. If successful, the ghost “appears” within the necromancer’s sand-sigil and the living person can communicate with her for one hour. Failure means the spirit could not be contacted.</p>`,
              ru: `<p>Танец Крови позволяет призраку пообщаться с живым родственником. Некроманты иногда проводят этот ритуал для людей за деньги или услуги.</p>
<p>Вампир должен два часа танцевать и петь, призывая нужного духа и умоляя всех остальных призраков покинуть это место. Танцуя, вампир сыплет на землю цветной песок и морскую соль, образуя точный узор, а затем связывает живого человека и умершего. При успехе призрак «появляется» внутри песочного знака некроманта, и живой может общаться с ним в течение часа. Неудача означает, что связаться с духом не удалось.</p>`
            }
          },
          {
            name: { en: 'Divine Sign', ru: 'Божественный Знак' },
            description: {
              en: `<p>Upon learning a person’s birth date, the necromancer’s player may roll to activate this ritual. If successful, the Kindred may use this to predict the target’s next course of action, allowing him to deal with it accordingly. The effect on ghosts is quite different: Instead, the ritual imparts upon the necromancer so intimate an understanding of the wraith in question that it acts as a connection to the ghost, making it easier to invoke other Necromancy effects on that spirit. For story purposes, it’s the equivalent to holding one of that wraith’s fetters (see Ritual of the Unearthed Fetter, below).</p>`,
              ru: `<p>Узнав дату рождения человека, игрок некроманта может бросить на активацию этого ритуала. При успехе Сородич может предсказать следующий шаг цели и подготовиться к нему. На призраков ритуал действует совсем иначе: он даёт некроманту столь глубокое понимание призрака, что служит связью с ним и облегчает применение к этому духу других эффектов Некромантии. С точки зрения сюжета это равносильно обладанию одними из оков этого призрака (см. Ритуал Обнаружения Оков ниже).</p>`
            }
          },
          {
            name: { en: 'Din of the Damned', ru: 'Гам Проклятых' },
            description: {
              en: `<p>This ritual is similar to the Level One Ritual <a href="disciplines.html#necromancy/call-of-the-hungry-dead">Call of the Hungry Dead</a> in that it makes the sounds of the Underworld audible in the physical realm. However, Din of the Damned is an area-effecting ritual used to ward a room against eavesdropping. Over the course of half an hour, the necromancer draws an unbroken line of ash from a crematorium along the room’s walls (this line may pass over doorframes to allow entrance and egress). For the rest of the night, any attempt to listen in on events inside the room, whether simple (such as a glass to the wall), electronic (like a laser microphone), or mystic (including powers such as Heightened Senses), requires the eavesdropper to score more successes in a <strong>Perception + Occult</strong> roll (difficulty 7) than the caster of the ritual scored. Failure to beat this mark gives the listener an earful of ghostly wailing and moaning and the sound of howling winds; a botch deafens him for the rest of the night.</p>`,
              ru: `<p>Этот ритуал похож на ритуал первого уровня <a href="disciplines.html#necromancy/call-of-the-hungry-dead">«Зов Голодных Мертвецов»</a> тем, что делает звуки Подземного мира слышимыми в физическом мире. Однако Гам Проклятых действует на область и служит для защиты помещения от подслушивания. В течение получаса некромант проводит вдоль стен комнаты непрерывную линию пепла из крематория (линия может проходить над дверными проёмами, чтобы можно было входить и выходить). До конца ночи любая попытка подслушать происходящее в комнате, будь она простой (стакан у стены), электронной (лазерный микрофон) или мистической (включая силы вроде Обостренных Чувств), требует от подслушивающего получить в броске <strong>Восприятие + Оккультные Знания</strong> (сложность 7) больше успехов, чем получил проводивший ритуал. Если превзойти эту отметку не удаётся, слушатель получает полные уши призрачного воя, стонов и завывания ветра; провал оглушает его до конца ночи.</p>`
            }
          },
          {
            name: { en: 'Nightmare Drums', ru: 'Барабаны Кошмаров' },
            description: {
              en: `<p>The necromancer using this ritual sends the dead to haunt the dreams of an enemy, using the ghosts to drive an opponent slowly insane. Once the ritual is cast, the vampire has no control over this power, except to stop it from continuing. The shape of the nightmares and the images that assault the target are not under the control of the necromancer; they are under the control of the ghosts who actually do the haunting.</p>
<p>The necromancer uses his own blood and a personal possession of the target’s in this ritual. Once the item has been coated with blood, the vampire must burn the item, sending a ghostly icon of it to the Shadowlands both as an identifying badge and as a reward to the ghosts who agree to haunt the target. While the item burns, the necromancer (and assistants, if available) pound out a relentless beat on gigantic drums of human skin. The drums are inaudible in this realm but thunderous in the home of the dead. To silence the deafening drums, the ghosts resignedly agree to negotiate with the necromancer. They promise to send nightmares to the victim for as long as the vampire demands, in return for a favor. Their request normally runs along the lines of passing a message to a living relative or exacting revenge against someone who slighted them.</p>`,
              ru: `<p>Некромант, применяющий этот ритуал, посылает мёртвых преследовать врага во снах, с помощью призраков медленно сводя противника с ума. Проведя ритуал, вампир больше не управляет этой силой — может лишь прекратить её. Форма кошмаров и образы, осаждающие цель, неподвластны некроманту: ими распоряжаются призраки, которые и являются цели.</p>
<p>В ритуале некромант использует собственную кровь и личную вещь цели. Покрыв вещь кровью, вампир должен сжечь её, посылая её призрачный образ в Земли Теней — и как опознавательный знак, и как награду призракам, согласившимся преследовать цель. Пока вещь горит, некромант (и помощники, если есть) отбивает неумолимый ритм на огромных барабанах из человеческой кожи. В этом мире барабаны не слышны, но в обители мёртвых они громоподобны. Чтобы заставить смолкнуть оглушительные барабаны, призраки скрепя сердце соглашаются договориться с некромантом. Они обещают насылать на жертву кошмары столько, сколько потребует вампир, в обмен на услугу. Обычно они просят передать послание живому родственнику или отомстить кому-то, кто их оскорбил.</p>`
            }
          },
          {
            name: { en: 'Ritual of The Unearthed Fetter', ru: 'Ритуал Обнаружения Оков' },
            description: {
              en: `<p>This ritual requires that a necromancer have a finger bone from the skeleton of the particular ghost he’s interested in. When the ritual is cast, the finger bone becomes attuned to something vitally important to the wraith, the possession of which by the necromancer makes the casting of Necromantic powers against that ghost much easier (see the <a href="disciplines.html#necromancy/sepulchre-path">Sepulchre Path</a> for an example). Most necromancers take the attuned finger bone and suspend it from a thread, allowing it to act as a sort of supernatural compass and following it to the special item in question.</p>
<p>Ritual of the Unearthed Fetter takes three hours to cast properly. It requires both the name of the ghost targeted and the finger bone already mentioned, as well as a chip knocked off a gravestone or other marker (not necessarily the marker of the bone’s former owner). During the course of the ritual the stone crumbles to dust, which is then sprinkled over the finger bone.</p>`,
              ru: `<p>Для этого ритуала некроманту нужна фаланга пальца из скелета того призрака, который его интересует. При проведении ритуала кость настраивается на что-то жизненно важное для призрака; обладание этим предметом сильно облегчает некроманту применение некромантических сил против этого призрака (пример см. в <a href="disciplines.html#necromancy/sepulchre-path">Пути Гробницы</a>). Большинство некромантов подвешивают настроенную кость на нить, и она служит своего рода сверхъестественным компасом, указывающим путь к нужному предмету.</p>
<p>Чтобы провести Ритуал Обнаружения Оков как следует, нужно три часа. Для него требуются имя призрака и уже упомянутая кость, а также осколок, отбитый от надгробия или другого памятного знака (не обязательно знака прежнего владельца кости). В ходе ритуала камень рассыпается в пыль, которой затем посыпают кость.</p>`
            }
          },
          {
            name: { en: 'Tempesta Scudo', ru: 'Tempesta Scudo (Щит Бури)' },
            description: {
              en: `<p>Unlike most rituals, Tempesta Scudo can be cast speedily. The necromancer performs a short and awkward dance that ends with her biting through her own lip and spitting the blood in a circle around her. All ghosts’ actions within the circle of blood are made at +2 difficulty.</p>
<p>To cast this ritual successfully, the necromancer must spend one combat turn performing the dance. At the end of the turn, she makes a <strong>Dexterity + Performance</strong> roll against difficulty 7 (if done outside of combat, the difficulty is only 6). During the next combat turn, she bites through her own lips (taking a level of bashing damage) and spits (spending one blood point). Then the normal ritual roll is made to see whether the power takes effect.</p>`,
              ru: `<p>В отличие от большинства ритуалов, Tempesta Scudo можно провести быстро. Некромант исполняет короткий неуклюжий танец, в конце которого прокусывает себе губу и сплёвывает кровь кругом вокруг себя. Все действия призраков внутри кровавого круга совершаются со сложностью +2.</p>
<p>Чтобы успешно провести ритуал, некромант должен потратить один боевой ход на танец. В конце хода он совершает бросок <strong>Ловкость + Исполнение</strong> со сложностью 7 (вне боя сложность всего 6). В следующий боевой ход он прокусывает губы (получая уровень ударного урона) и сплёвывает (тратя один пункт крови). Затем совершается обычный бросок ритуала, чтобы узнать, подействовала ли сила.</p>`
            }
          }
        ]
      },
      {
        level: 4,
        title: { en: 'Level Four Rituals', ru: 'Ритуалы четвёртого уровня' },
        rituals: [
          {
            name: { en: 'Baleful Doll', ru: 'Зловещая Кукла' },
            description: {
              en: `<p>A baleful doll is a powerful figure that is linked directly to the spirit of the target. This doll must be handcrafted, and is only finished when it has been painted with the blood of the necromancer and dressed in some article of clothing from the victim (which should be unwashed for a better connection). Once the doll has been cursed, the vampire can use it to cause physical damage to the target. If the doll is injured (often with pins or other items), the victim takes six dice of bashing damage. If the doll is destroyed, the target suffers six dice of lethal damage.</p>
<p>The necromancer must craft the doll, using ritual chants throughout the process. This normally takes four to five hours. The player rolls <strong>Stamina + Crafts</strong> (difficulty 8) to succeed in this part of the ritual — a doll that does not resemble its victim is useless for the purposes of this ritual, though some necromancers sell failures as “authentic voodoo dolls” to tourists.</p>`,
              ru: `<p>Зловещая кукла — могущественная фигурка, напрямую связанная с духом цели. Куклу нужно сделать вручную, и она считается законченной, лишь когда её раскрасят кровью некроманта и оденут в какую-нибудь одежду жертвы (лучше нестиранную — для более крепкой связи). Когда кукла проклята, вампир может с её помощью причинять цели физический вред. Если кукле наносят повреждения (часто булавками или иными предметами), жертва получает шесть кубиков ударного урона. Если куклу уничтожить, цель получает шесть кубиков летального урона.</p>
<p>Некромант должен изготовить куклу, сопровождая весь процесс ритуальными песнопениями. Обычно это занимает четыре-пять часов. Чтобы преуспеть в этой части ритуала, игрок бросает <strong>Выносливость + Ремесло</strong> (сложность 8): кукла, не похожая на жертву, для ритуала бесполезна, хотя некоторые некроманты продают неудачные экземпляры туристам как «подлинные куклы вуду».</p>`
            }
          },
          {
            name: { en: 'Bastone Diabolico', ru: 'Bastone Diabolico (Дьявольская Палка)' },
            description: {
              en: `<p>Casting this ritual is tricky because it requires the removal of a leg bone from a living person. The donor must survive the removal, at least for a little while. The bone is then submerged in molten lead. Once it cools, the thin lead coating is inscribed with various runes. The necromancer then uses this metal-shod bone to beat its donor to death while repeating a droning Greek chant.</p>
<p>With a successful roll, this ritual produces a bastone diabolico or “devil stick.” The stick can be activated by anyone who holds it and expends a point of Willpower. Activation lasts for a scene, and during that time any ghost hit with the devil stick loses a point from its Passion pool. In addition to its normal effects, this club does an additional die of damage when used against the walking dead (not vampires), and such damage is aggravated.</p>
<p>Unfortunately for the necromancer, ghosts can sense that the bastone diabolico is bad news, even if they don’t know exactly what the thing does. They tend to stay away from anybody carrying one, which means that all rolls for such a character to use powers that summon or attract ghosts occur at +1 difficulty.</p>`,
              ru: `<p>Провести этот ритуал непросто, ведь для него нужно извлечь берцовую кость у живого человека. Донор должен пережить извлечение — хотя бы ненадолго. Затем кость погружают в расплавленный свинец. Когда он остынет, на тонком свинцовом покрытии вырезают различные руны. После этого некромант забивает донора до смерти этой окованной металлом костью, повторяя монотонное греческое песнопение.</p>
<p>При успешном броске ритуал создаёт bastone diabolico, «дьявольскую палку». Её может активировать любой, кто держит её и тратит пункт Силы Воли. Активация длится сцену, и всё это время любой призрак, по которому ударили дьявольской палкой, теряет пункт из своего запаса Страстей. Помимо обычного действия, эта дубинка наносит ходячим мертвецам (не вампирам) дополнительный кубик урона, и этот урон аггравированный.</p>
<p>К несчастью для некроманта, призраки чувствуют, что bastone diabolico не сулит ничего хорошего, даже если не знают, что именно она делает. Они стараются держаться подальше от того, кто её носит, поэтому все броски такого персонажа на силы, призывающие или привлекающие призраков, совершаются со сложностью +1.</p>`
            }
          },
          {
            name: { en: 'Cadaver’s Touch', ru: 'Касание Трупа' },
            description: {
              en: `<p>By chanting for three hours and melting a wax doll in the shape of the target, the necromancer turns a mortal target into a corpselike ruin. As the doll loses the last of its form, the target becomes cold and clammy. His pulse becomes weak and thready, and his flesh pale and chalky. For all intents and purposes, he becomes a reasonable facsimile of the walking dead. This can have some adverse effects in social situations (+2 difficulty on all Social rolls). The effects of the ritual wear off only when the wax of the doll is permitted to solidify. If the wax is allowed to boil off, the spell is broken.</p>`,
              ru: `<p>Три часа распевая заклинания и растапливая восковую куклу в виде цели, некромант превращает смертную цель в подобие трупа. По мере того как кукла теряет последние очертания, цель становится холодной и липкой. Её пульс становится слабым и нитевидным, а кожа — бледной и меловой. Во всех смыслах она становится довольно точным подобием ходячего мертвеца. Это может неблагоприятно сказаться в социальных ситуациях (+2 к сложности всех Социальных бросков). Эффекты ритуала проходят, только когда воску куклы дают застыть. Если воск выкипает, заклятие разрушено.</p>`
            }
          },
          {
            name: { en: 'Peek Past the Shroud', ru: 'Взгляд за Покров' },
            description: {
              en: `<p>This hour-long ritual enchants a handful of ergot fungi mold to act as a catalyst for second sight. By eating a pinch of the mold, a subject gains the benefits of <a href="disciplines.html#necromancy/shroudsight">Shroudsight</a> for a number of hours equal to the necromancer’s Stamina score. Three doses of the enchanted ergot are created for every success on the roll. Ergot is normally poisonous to some degree; this ritual removes its toxic properties. However, a botch renders the ergot highly and instantaneously toxic, inflicting eight dice of lethal damage on any subject who ingests it — including vampires.</p>`,
              ru: `<p>Этот часовой ритуал зачаровывает горсть спорыньи так, что она становится катализатором второго зрения. Съев щепотку этой плесени, субъект получает <a href="disciplines.html#necromancy/shroudsight">Взгляд сквозь Покров</a> на число часов, равное Выносливости некроманта. За каждый успех в броске создаются три дозы зачарованной спорыньи. Обычно спорынья в той или иной мере ядовита; ритуал лишает её токсичных свойств. Однако провал делает спорынью чрезвычайно и мгновенно ядовитой: она наносит восемь кубиков летального урона любому, кто её проглотит, — включая вампиров.</p>`
            }
          },
          {
            name: { en: 'Ritual of Xipe Totec', ru: 'Ритуал Шипе-Тотека' },
            description: {
              en: `<p>To perform the ritual, the Kindred removes his victim’s top layer of skin with an obsidian dagger, taking care to damage the skin as little as possible in the process. The victim must survive this process (though she may well die of blood loss shortly after the ritual if not seen to properly). He then drains the victim’s blood into a large ceremonial golden bowl. There the blood is mixed with octli, amaranth flower, and other ingredients. When imbibed by the necromancer, this mixture causes him to sweat a glistening sheen of blood (equal to one blood point). The Kindred then dons the skin of his victim, which on a successful roll absorbs the Kindred vitae and begins to heal, forming a second skin over the vampire’s own. The victim needs to be of similar stature — otherwise, the features become distorted and the disguise is rendered useless. This power also has no effect on supernatural creatures (although it can affect ghouls).</p>
<p>Under normal visual scrutiny, the ruse is flawless. Of course, it imparts none of the victim’s knowledge or mannerisms (and does nothing to mask the Kindred’s own undead nature). Therefore, it works best for situations in which contact with friends and family may be minimized. To preserve the skin’s condition, the Kindred must bathe it in a blood point’s worth of vitae nightly. When the necromancer removes the skin (which causes one level of unsoakable lethal damage to the user and must be done with the same knife used to flay the victim in the first place), it is ruined in the process.</p>`,
              ru: `<p>Чтобы провести ритуал, Сородич обсидиановым кинжалом снимает с жертвы верхний слой кожи, стараясь повредить её как можно меньше. Жертва должна пережить этот процесс (хотя вскоре после ритуала вполне может умереть от потери крови, если ей не помочь). Затем он сцеживает кровь жертвы в большую церемониальную золотую чашу. Там кровь смешивают с октли, цветами амаранта и другими ингредиентами. Когда некромант выпивает эту смесь, он начинает потеть блестящей плёнкой крови (объёмом в один пункт крови). Затем Сородич надевает кожу жертвы, которая при успешном броске впитывает витэ Сородича и начинает заживать, образуя вторую кожу поверх собственной кожи вампира. Жертва должна быть схожего сложения, иначе черты искажаются и маскировка становится бесполезной. Кроме того, эта сила не действует на сверхъестественных существ (хотя может действовать на гулей).</p>
<p>При обычном взгляде обман безупречен. Разумеется, он не даёт ни знаний, ни привычек жертвы (и никак не скрывает немёртвую природу Сородича). Поэтому лучше всего он работает там, где общение с друзьями и родными можно свести к минимуму. Чтобы кожа сохранялась, Сородич должен каждую ночь омывать её одним пунктом крови. Когда некромант снимает кожу (что наносит ему один уровень непоглощаемого летального урона и должно делаться тем же ножом, которым свежевали жертву), она при этом погибает.</p>`
            }
          }
        ]
      },
      {
        level: 5,
        title: { en: 'Level Five Rituals', ru: 'Ритуалы пятого уровня' },
        rituals: [
          {
            name: { en: 'Chill of Oblivion', ru: 'Холод Забвения' },
            description: {
              en: `<p>Performed over the course of 12 hours (reduced by one hour per success on the casting roll), this ritual infuses the necromancer or a willing subject with the chill of the grave. The ritual’s material component is a one-foot (half-meter) cube of ice, which is slowly melted on the subject’s chest (inflicting three health levels of bashing damage on mortal subjects). The subject must lie naked on bare earth for the entire duration of the ritual. Once the ritual is completed, its effects remain for a number of nights equal to the caster’s Occult rating.</p>
<p>An individual affected by Chill of Oblivion treats aggravated damage from fire and high temperatures as if it were lethal damage. Furthermore, he may attempt to extinguish any fire by rolling Willpower (difficulty 9); each success reduces the fire’s soak difficulty by 1, and a fire with a soak difficulty of 2 dwindles to glowing embers.</p>
<p>However, this ritual has several drawbacks. First and foremost, the subject’s aura is laced with writhing black veins that resemble those left by diablerie, and may well be mistaken for such by any observer who is not familiar with this ritual. The subject also radiates a palpable aura of cold that extends to about arm’s length from him; this can be extremely disconcerting to mortals, though it causes no damage, and its game effects mirror those of the Flaws Touch of Frost and Eerie Presence. Finally, the mystical nimbus of the ritual draws hostile ghosts to the subject, who may plague him with unwholesome acts.</p>`,
              ru: `<p>Этот ритуал, проводимый в течение 12 часов (минус один час за каждый успех в броске проведения), наполняет некроманта или добровольного субъекта холодом могилы. Материальный компонент ритуала — ледяной куб с ребром около полуметра, который медленно растапливают на груди субъекта (смертным субъектам это наносит три уровня ударного урона). Всё время ритуала субъект должен лежать обнажённым на голой земле. После завершения ритуала его эффекты сохраняются число ночей, равное рейтингу Оккультных Знаний заклинателя.</p>
<p>Существо под действием Холода Забвения считает аггравированный урон от огня и высоких температур летальным. Кроме того, оно может попытаться погасить любой огонь броском Силы Воли (сложность 9); каждый успех снижает сложность поглощения урона от этого огня на 1, а огонь со сложностью поглощения 2 угасает до тлеющих углей.</p>
<p>Однако у ритуала есть ряд недостатков. Прежде всего, ауру субъекта пронизывают извивающиеся чёрные прожилки, похожие на следы диаблери, и любой наблюдатель, не знакомый с этим ритуалом, вполне может принять их за таковые. Субъект также излучает ощутимую ауру холода на расстояние вытянутой руки; это может сильно смущать смертных, хотя урона не наносит, а по игровым эффектам повторяет Недостатки «Морозное Касание» и «Жуткое Присутствие». Наконец, мистический ореол ритуала притягивает к субъекту враждебных призраков, которые могут досаждать ему мерзкими выходками.</p>`
            }
          },
          {
            name: { en: 'Dead Man’s Hand', ru: 'Рука Мертвеца' },
            description: {
              en: `<p>The necromancer takes a rag stained in the blood, sweat, or tears of the intended victim. She takes a freshly severed human hand (which can come either from a corpse or a living “donor”) and closes it around the rag. As the hand decomposes, so does the victim. His flesh bloats, turns gray and then green, then starts to slough off. The victim’s brain remains fresh until the very end, so he can see the maggots writhe in the putrescent rack of meat that once was his healthy body.</p>
<p>The necromancer makes the standard roll and spends two blood points for each point of Stamina (and Fortitude) possessed by the victim. The victim loses health levels according to the timetable below. Only the removal of the rag from the hand can stop the process. If this happens, health levels return, also according to the chart below.</p>`,
              ru: `<p>Некромант берёт тряпицу, пропитанную кровью, потом или слезами намеченной жертвы. Он берёт свежеотрубленную человеческую кисть (от трупа или от живого «донора») и сжимает её пальцы вокруг тряпицы. По мере разложения руки разлагается и жертва. Её плоть раздувается, сереет, затем зеленеет и начинает слезать. Мозг жертвы остаётся свежим до самого конца, так что она видит, как копошатся черви в гниющей груде мяса, которая когда-то была её здоровым телом.</p>
<p>Некромант совершает обычный бросок и тратит по два пункта крови за каждую точку Выносливости (и Стойкости) жертвы. Жертва теряет уровни здоровья по графику ниже. Остановить процесс может только извлечение тряпицы из руки. Если это произойдёт, уровни здоровья возвращаются — тоже по графику ниже.</p>`
            },
            tables: [
              {
                headers: {
                  en: ['Health Level', 'Time Until Next Loss'],
                  ru: ['Уровень здоровья', 'Время до следующей потери']
                },
                rows: {
                  en: [
                    ['Bruised', '12 hours'],
                    ['Hurt', '12 hours'],
                    ['Injured', 'Six hours'],
                    ['Wounded', 'Three hours'],
                    ['Mauled', 'One hour'],
                    ['Crippled', '30 minutes'],
                    ['Incapacitated', '12 hours']
                  ],
                  ru: [
                    ['Задет', '12 часов'],
                    ['Ранен', '12 часов'],
                    ['Травмирован', 'Шесть часов'],
                    ['Изранен', 'Три часа'],
                    ['Искалечен', 'Один час'],
                    ['Обездвижен', '30 минут'],
                    ['Недееспособен', '12 часов']
                  ]
                },
                post: {
                  en: `<p>Mortal characters who suffer more than 12 hours of incapacitation die, while Kindred who remain Incapacitated for more than 12 hours succumb to torpor.</p>`,
                  ru: `<p>Смертные персонажи, пробывшие недееспособными дольше 12 часов, умирают, а Сородичи, пробывшие в состоянии «Недееспособен» дольше 12 часов, впадают в торпор.</p>`
                }
              }
            ]
          },
          {
            name: { en: 'Esilio', ru: 'Esilio (Изгнание)' },
            description: {
              en: `<p>Like Tempesta Scudo, Esilio is a quick and dirty ritual. The necromancer simply speaks five syllables. No one can identify the casting language, but according to the ritual’s oblique history, the language is what God gave humankind before the confusion of Babel. The legend further states that while the particular meaning of the words is lost, they are what Caine’s father said to him while exiling him to Nod.</p>
<p>Regardless of the truth of the matter, the Words of Exile are not spoken lightly. When the ritual is cast successfully, it opens a hole within reality itself — a rip between the lands of the living and the darkest depths of the Underworld. This tear is invisible to normal vision, but to Witness of Death or Shroudsight it looks like a black vortex opening within the vampire’s own body (the very few unfortunate enough to look into the gap with high levels of Auspex are generally unwilling or unable to discuss it). Any ghost clutched to the Kindred’s chest is instantly torn to shreds. Grabbing a ghost in this fashion requires a Clinch or Tackle maneuver. Destroyed spirits don’t come back for at least a month, if ever. A wraith destroyed in this fashion tends to return as a Spectre, if it returns at all.</p>
<p>The necromancer may clutch and destroy a number of spirits equal to the number of successes she rolled. After that, the vortex closes. It closes at the end of the scene if it hasn’t already.</p>
<p>Of course, using one’s body as a portal between our world and what some people might call Hell is neither simple nor healthy. For starters, it costs a blood point and a point of Willpower (which does not give an automatic success on the ritual roll). More importantly, each success rolled inflicts a level of unsoakable lethal damage on the necromancer. Most significantly, every use of Esilio permanently reduces the necromancer’s Humanity by one point if he follows that morality, and may impact other Paths at the Storyteller’s discretion.</p>`,
              ru: `<p>Как и Tempesta Scudo, Esilio — быстрый и грубый ритуал. Некромант просто произносит пять слогов. Никто не может определить язык заклинания, но, согласно туманной истории ритуала, это язык, который Бог дал человечеству до смешения языков в Вавилоне. Легенда также гласит, что хотя точный смысл слов утерян, это то, что сказал Каину его отец, изгоняя его в Нод.</p>
<p>Как бы то ни было на самом деле, Слова Изгнания не произносят легкомысленно. При успешном проведении ритуал открывает дыру в самой реальности — разрыв между землями живых и тёмными глубинами Подземного мира. Обычным зрением этот разрыв не виден, но для Свидетеля Смерти или Взгляда сквозь Покров он выглядит как чёрный водоворот, открывающийся внутри тела самого вампира (те очень немногие несчастные, кто заглянул в эту брешь с высокими уровнями Прорицания, обычно не желают или не могут об этом говорить). Любой призрак, прижатый к груди Сородича, мгновенно разрывается в клочья. Чтобы так схватить призрака, нужен приём «Захват» или «Сбивание с ног». Уничтоженные духи не возвращаются по меньшей мере месяц, а то и вовсе. Уничтоженный так призрак, если и возвращается, то обычно Спектром.</p>
<p>Некромант может схватить и уничтожить число духов, равное числу полученных успехов. После этого водоворот закрывается. Если он не закрылся раньше, то закроется в конце сцены.</p>
<p>Разумеется, использовать своё тело как врата между нашим миром и тем, что некоторые назвали бы Адом, — дело непростое и нездоровое. Во-первых, это стоит пункт крови и пункт Силы Воли (который не даёт автоматического успеха в броске ритуала). Важнее то, что каждый полученный успех наносит некроманту уровень непоглощаемого летального урона. И главное: каждое применение Esilio навсегда снижает Человечность некроманта на 1, если он следует этой морали, а на другие Пути может повлиять на усмотрение Рассказчика.</p>`
            }
          },
          {
            name: { en: 'Grasp the Ghostly', ru: 'Захват Призрачного' },
            description: {
              en: `<p>Requiring a full six hours of chanting, this ritual allows a necromancer to bring an object from the Underworld into the real world. It’s not simple, however — a wraith may object to having his possessions stolen and fight back. Furthermore, the object taken must be replaced by a material item of roughly equal mass, otherwise the target of the ritual snaps back to its previous, ghostly existence.</p>
<p>Objects taken from the Underworld tend to fade away after about a year. Only items recently destroyed in the real world (called “relics” by ghosts) may be recaptured in this manner. Artifacts created by wraiths themselves were never meant to exist outside the Underworld, and vanish on contact with the living world.</p>`,
              ru: `<p>Этот ритуал, требующий целых шести часов песнопений, позволяет некроманту перенести предмет из Подземного мира в реальный мир. Однако это непросто: призрак может воспротивиться краже своего имущества и дать отпор. Кроме того, взятый предмет нужно заменить материальным предметом примерно равной массы, иначе цель ритуала возвращается к прежнему призрачному существованию.</p>
<p>Предметы, взятые из Подземного мира, обычно исчезают примерно через год. Так можно вернуть только предметы, недавно уничтоженные в реальном мире (призраки называют их «реликвиями»). Артефакты, созданные самими призраками, никогда не предназначались для существования вне Подземного мира и исчезают при соприкосновении с миром живых.</p>`
            }
          }
        ]
      }
    ]
  }
});
