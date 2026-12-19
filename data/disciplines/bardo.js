// bardo: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('bardo', {
  name: { en: 'Bardo', ru: 'Бардо' },
  clans: { en: 'Children of Osiris', ru: 'Дети Осириса' },
  description: {
    en: `<p>This Discipline has been handed down since Osiris himself first discovered this path. It involves attainment of a constant state of mystical consciousness, only achieved by the rigid, ascetic unlife of the Children. This Discipline is not the same state as Golconda. Golconda is a realization and acceptance of the way things are, while the Children’s Disciplines are based on denial. They deny the Beast within them by intensely concentrating on their Humanity and their state of death. If a Child was to give up his meditations and discipline, he would be assailed by his Beast.</p>
<p>The Child must maintain Humanity equal to their highest level of ability, or else lose that ability. For example, a Child must have a Humanity of 9 to gain the ninth level of attainment. If the Child’s Humanity ever drops below the required level, then the ability of that level is lost and must be bought all over again with experience points. The Child can counteract this with Restore Humanitas (below).</p>
<p>A Child of Osiris cannot follow any type of moral code other than Humanity.</p>`,
    ru: `<p>Эту Дисциплину передают со времён, когда сам Осирис впервые открыл этот путь. Она требует постоянного состояния мистического сознания, достижимого лишь строгим аскетичным не-существованием Детей. Это не то же состояние, что Голконда. Голконда — это осознание и принятие порядка вещей, а Дисциплины Детей основаны на отрицании. Они отрицают Зверя внутри себя, напряжённо сосредотачиваясь на своей Человечности и своём состоянии смерти. Если Дитя оставит свои медитации и дисциплину, его захлестнёт Зверь.</p>
<p>Человечность Дитяти должна быть не ниже его наивысшего уровня способностей, иначе он теряет эту способность. Например, чтобы получить девятый уровень постижения, Дитяти нужна Человечность 9. Если Человечность Дитяти когда-либо опускается ниже нужного уровня, способность этого уровня теряется, и её придётся покупать за опыт заново. Дитя может противодействовать этому Восстановлением Человечности (см. ниже).</p>
<p>Дитя Осириса не может следовать никакому моральному кодексу, кроме Человечности.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Restore Humanitas', ru: 'Восстановление Человечности' },
      description: {
        en: `<p>The first thing that the Children of Osiris are taught is that Humanity does not have to be an inexorable slide into depravity. Instead, it is more akin to a climb up an extremely steep hill. The vampire is going to lose some ground, but with perseverance and strength, he can regain it.</p>`,
        ru: `<p>Первое, чему учат Детей Осириса: Человечность не обязательно неумолимо скатывается к порочности. Скорее она похожа на подъём на очень крутой холм. Вампир будет терять позиции, но упорством и силой может их вернуть.</p>`
      },
      system: {
        en: `<p>When the vampire loses a dot of Humanity, he can attempt to regain it without spending experience points by using this power. The Child must use this power within a week of losing the Humanity, and must not have lost any more Humanity since the initial loss (that is, if the character falls from Humanity 8 to Humanity 7, and then falls to Humanity 6 before using this power, Restore Humanitas can only be used to recover Humanity 7). The character meditates for several hours, and spends all of the blood points currently in his body. The player then rolls Conscience (difficulty equal to the level of Humanity being regained). If the roll succeeds, the character regains the dot of Humanity and (if applicable) the dot of Conscience lost to a botched degeneration roll. If the character gained a derangement, it fades within a week of using Restore Humanitas.</p>`,
        ru: `<p>Когда вампир теряет точку Человечности, он может попытаться вернуть её с помощью этой силы, не тратя опыт. Дитя должно применить силу в течение недели после потери Человечности и не должно было терять Человечность с момента той первой потери (то есть если персонаж опустился с Человечности 8 до 7, а затем до 6 до применения силы, Восстановлением Человечности можно вернуть только Человечность 7). Персонаж медитирует несколько часов и тратит все пункты крови, что сейчас есть в его теле. Затем игрок бросает Совесть (сложность равна возвращаемому уровню Человечности). При успехе персонаж возвращает точку Человечности и (если нужно) точку Совести, потерянную из-за провала броска деградации. Если персонаж получил психоз, тот угасает в течение недели после применения Восстановления Человечности.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Banishing Sign of Thoth', ru: 'Изгоняющий Знак Тота' },
      description: {
        en: `<p>The character gestures, turning aside any supernatural effect aimed at her. The source of the effect does not matter. She can thwart, or at least blunt, the strength of any mystical attack. This sign was supposedly taught to Osiris by Thoth, the Egyptian god of wisdom and magic. What Thoth actually was — vampire, mortal, or spellcaster — is lost to time.</p>`,
        ru: `<p>Персонаж делает жест, отводя направленный на него сверхъестественный эффект. Источник эффекта не важен. Он может сорвать или хотя бы ослабить любую мистическую атаку. Говорят, этому знаку Осириса научил Тот, египетский бог мудрости и магии. Кем Тот был на самом деле — вампиром, смертным или заклинателем, — затерялось во времени.</p>`
      },
      system: {
        en: `<p>The player spends a blood point and rolls <strong>Dexterity + Occult</strong> (difficulty 7). This power can be used to “dodge” any incoming attack of a mystical nature, including any Disciplines that target the character (whether or not they actually inflict damage). Any successes the player rolls are subtracted from the successes on the attacker’s roll. The sign does not serve to turn aside magically enhanced physical attacks; a punch from a vampire with the Potence Discipline still has the full effect.</p>`,
        ru: `<p>Игрок тратит пункт крови и бросает <strong>Ловкость + Оккультные Знания</strong> (сложность 7). Этой силой можно «увернуться» от любой мистической атаки, включая любые Дисциплины, нацеленные на персонажа (наносят ли они урон или нет). Все успехи игрока вычитаются из успехов атакующего. Знак не отводит магически усиленные физические атаки: удар вампира с Могуществом всё равно действует в полную силу.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Gift of Apis', ru: 'Дар Аписа' },
      description: {
        en: `<p>All vampires must consume blood, no matter how good their intentions. While this basic fact of undeath cannot be circumvented, the Children of Osiris can at least avoid drinking human blood.</p>`,
        ru: `<p>Все вампиры должны пить кровь, какими бы добрыми ни были их намерения. Хотя обойти этот основной факт не-жизни нельзя, Дети Осириса могут хотя бы не пить человеческую кровь.</p>`
      },
      system: {
        en: `<p>Animal blood is just as nourishing to the character as human blood. An animal is considered to have a blood pool equal to the number of health levels it has, rather than the lesser value usually assigned to represent the creature’s less-than-filling fluids. This ability is always active.</p>`,
        ru: `<p>Кровь животных питает персонажа так же, как человеческая. Запас крови животного считается равным числу его уровней здоровья, а не меньшему значению, которое обычно отражает менее сытную жидкость существа. Эта способность действует всегда.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Pillar of Osiris', ru: 'Столп Осириса' },
      description: {
        en: `<p>In the center of every temple is a Pillar of Osiris, a place of meditation and power in which the Children’s magic is greatly increased. At this level of Bardo, the character learns to create such a Pillar, meaning that he can create his own temple.</p>`,
        ru: `<p>В центре каждого храма стоит Столп Осириса — место медитации и силы, где магия Детей многократно возрастает. На этом уровне Бардо персонаж учится создавать такой Столп, то есть может создать собственный храм.</p>`
      },
      system: {
        en: `<p>Creating the Pillar of Osiris requires a night-long ritual, with the difficulty determined by the location. The more remote and free from violence the location is, the lower the difficulty. A cave far from human populations that has never seen violence might be difficulty 5, while the site of a grisly murder-suicide in a downtown area would be difficulty 9. The player spends a Willpower point and rolls Willpower. Success creates the Pillar, which does not require a physical pillar — the Pillar of Osiris is conceptual, not literal.</p>
<p>Once the Pillar is created, any vampire with at least one dot of Bardo receives a -3 to the difficulties of any Discipline or other mystical activity (including blood magic) performed at the Pillar. However, this requires regular trips to the Pillar. Once the vampire has created a Pillar, he must visit it at least once a month, or it ceases to function. In addition, for every week he is away from a Pillar (not necessarily the one he created), the difficulties of all rolls to avoid frenzy increase by one. The Beast, long denied by the Child’s ascetic practices, grows in strength while away from the Pillar, and eventually pushes the vampire to frenzy and (likely) Humanity loss. The Children of Osiris, for this and other reasons, do not leave their temples for long.</p>`,
        ru: `<p>Создание Столпа Осириса требует ритуала длиной в ночь, сложность которого зависит от места. Чем отдалённее место и чем меньше оно знало насилия, тем ниже сложность. Пещера вдали от людей, никогда не видевшая насилия, может иметь сложность 5, а место жуткого убийства-самоубийства в центре города — сложность 9. Игрок тратит пункт Силы Воли и бросает Силу Воли. Успех создаёт Столп, для которого не нужна физическая колонна: Столп Осириса — понятие, а не буквальный предмет.</p>
<p>Когда Столп создан, любой вампир хотя бы с одной точкой Бардо получает −3 к сложности любых Дисциплин и другой мистической деятельности (включая магию крови) у Столпа. Однако это требует регулярно посещать Столп. Создав Столп, вампир должен посещать его хотя бы раз в месяц, иначе он перестаёт действовать. Кроме того, за каждую неделю вдали от Столпа (не обязательно созданного им самим) сложность всех бросков, чтобы избежать Безумия, повышается на один. Зверь, долго подавляемый аскетическими практиками Дитяти, набирает силу вдали от Столпа и в конце концов толкает вампира к Безумию и (вероятно) потере Человечности. Поэтому, а также по другим причинам, Дети Осириса не покидают своих храмов надолго.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Paradox', ru: 'Парадокс' },
      description: {
        en: `<p>The Child utters a phrase or a riddle that lays bare the truth of the universe to a listener. That truth — the perspective of that one listener’s importance weighed against the whole of creation — is enough to immobilize the target for a short while. Although this experience would seem to be disheartening, after the fact the targets are loath to harm the Child. Whether that’s because of a newfound appreciation for one’s place in the world, or out of fear that the vampire will reveal the paradox again, no one really knows.</p>`,
        ru: `<p>Дитя произносит фразу или загадку, открывающую слушателю истину вселенной. Этой истины — того, как ничтожна важность одного слушателя по сравнению со всем мирозданием, — достаточно, чтобы ненадолго обездвижить цель. Хотя такой опыт, казалось бы, должен угнетать, потом цели очень не хотят причинять Дитяти вред. Из-за того ли, что они по-новому ценят своё место в мире, или из страха, что вампир снова откроет им парадокс, никто толком не знает.</p>`
      },
      system: {
        en: `<p>The vampire speaks the phrase, and the player spends a point of Willpower and rolls <strong>Manipulation + Occult</strong> (difficulty equal to the listener’s current Willpower). If multiple listeners are present, the player rolls against the highest difficulty. If the roll is successful, the listener(s) is immobilized for the scene as he contemplates what he has heard. Striking the victim snaps him out of it. At the end of the scene, the paradox is gone, and the target can’t ever quite explain it. He does, however, suffer a permanent +1 difficulty to harm or act against the Child of Osiris.</p>`,
        ru: `<p>Вампир произносит фразу, а игрок тратит пункт Силы Воли и бросает <strong>Манипулирование + Оккультные Знания</strong> (сложность равна текущей Силе Воли слушателя). Если слушателей несколько, игрок бросает против наивысшей сложности. При успехе слушатель (или слушатели) обездвижен на сцену, размышляя об услышанном. Удар выводит жертву из этого состояния. В конце сцены парадокс исчезает, и цель так и не может толком его объяснить. Однако она навсегда получает +1 к сложности, чтобы навредить Дитяти Осириса или действовать против него.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Boon of Anubis', ru: 'Милость Анубиса' },
      description: {
        en: `<p>The vampire can protect a mortal from Embrace, leaving instructions for Anubis, the judge of the dead, not to take this particular mortal to his scales. If the mortal is Embraced while under the power of this Discipline, she simply sleeps for a full night and day, and awakens aching and sick, but unharmed.</p>
<p>In order to enact this power, the Child of Osiris must kiss the mortal, usually on the forehead.</p>`,
        ru: `<p>Вампир может защитить смертного от Становления, оставив Анубису, судье мёртвых, указание не класть этого смертного на свои весы. Если смертного обращают, пока на нём действует эта Дисциплина, он просто спит целые сутки и просыпается разбитым и больным, но невредимым.</p>
<p>Чтобы применить эту силу, Дитя Осириса должно поцеловать смертного, обычно в лоб.</p>`
      },
      system: {
        en: `<p>The vampire spends a point of Willpower and rolls Humanity. If the roll succeeds, the target is immune to the Embrace for a number of months equal to the successes rolled. The player can spend a dot of Willpower to make the effect permanent. Note that this Discipline does not protect against any other form of death than the Embrace. If a vampire drains the unfortunate victim dry and then shoots her in the head, she dies just the same. However, the difficulty to avoid degeneration when killing or harming someone under protection of this power is increased by three.</p>`,
        ru: `<p>Вампир тратит пункт Силы Воли и бросает Человечность. При успехе цель невосприимчива к Становлению на число месяцев, равное числу успехов. Игрок может потратить точку Силы Воли, чтобы сделать эффект постоянным. Учтите, что эта Дисциплина не защищает ни от какой смерти, кроме Становления. Если вампир досуха выпьет несчастную жертву, а потом выстрелит ей в голову, она всё равно умрёт. Однако сложность избежать деградации при убийстве или ранении того, кто под защитой этой силы, повышается на три.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Bring Forth the Dawn', ru: 'Призыв Рассвета' },
      description: {
        en: `<p>This power does not actually cause the sun to rise, but rather triggers the daysleep in Kindred. The Child simply gestures, and the target’s Beast responds as though the sun had just risen outside. The Child can then beat a hasty retreat — or stake and behead the vampire now lying helpless before him.</p>`,
        ru: `<p>Эта сила не заставляет солнце взойти на самом деле, но запускает у Сородичей дневной сон. Дитя просто делает жест, и Зверь цели реагирует так, будто снаружи только что взошло солнце. После этого Дитя может поспешно отступить — или пронзить колом и обезглавить вампира, беспомощно лежащего перед ним.</p>`
      },
      system: {
        en: `<p>The player spends a blood point for each vampire to be affected and rolls <strong>Manipulation + Occult</strong> in a contested roll against each target’s Humanity or Path (both rolls at difficulty 7). If the target wins, the power fails. If the Child wins, however, all affected vampires fall asleep for a number of hours equal to the Child’s net successes. Followers of Set and other bloodlines that share their weakness suffer a -2 to their dice pool for this roll. Any Disciplines or Thaumaturgy rituals which protect the Kindred during their sleep also work in defending against this level of Bardo.</p>`,
        ru: `<p>Игрок тратит пункт крови за каждого вампира, на которого хочет подействовать, и бросает <strong>Манипулирование + Оккультные Знания</strong> в состязательном броске против Человечности или Пути каждой цели (оба броска со сложностью 7). Если побеждает цель, сила не срабатывает. Если же побеждает Дитя, все затронутые вампиры засыпают на число часов, равное чистым успехам Дитяти. Последователи Сета и другие линии крови с той же слабостью получают −2 к своему пулу кубиков в этом броске. Любые Дисциплины или тауматургические ритуалы, защищающие Сородичей во время сна, защищают и от этого уровня Бардо.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Mummification', ru: 'Мумификация' },
      description: {
        en: `<p>The Children of Osiris have an uneasy relationship with destroying other vampires. They would prefer not to do so, but some Kindred are too evil to be allowed to exist. For the vampires that straddle the line — that are wicked, but retain a spark of Humanity — the Children sometimes use Mummification.</p>
<p>This long ritual allows a vampire to be put into torpor for as long as the Child wishes. The target can attempt to struggle free, but only once per century. Once the vampire is mummified, the Children usually seal her up in a deep tomb, where (hopefully) she will remain undisturbed.</p>`,
        ru: `<p>У Детей Осириса непростое отношение к уничтожению других вампиров. Они бы предпочли этого не делать, но некоторые Сородичи слишком злы, чтобы им позволили существовать. Для вампиров на грани — порочных, но сохранивших искру Человечности — Дети иногда применяют Мумификацию.</p>
<p>Этот долгий ритуал позволяет погрузить вампира в торпор на столько, сколько пожелает Дитя. Цель может попытаться вырваться, но лишь раз в столетие. Мумифицировав вампира, Дети обычно замуровывают его в глубокой гробнице, где он (как они надеются) останется в покое.</p>`
      },
      system: {
        en: `<p>The target must be immobilized, ritually bound in strips of fabric, and prepared with incense and special herbs. The player then rolls Willpower in a contested action against the target’s Willpower (both difficulty 8). If the Child wins, the target enters torpor. If the victim wins, he remains awake and the ritual cannot be completed for another night (meaning that resistance is usually temporary). The target can also attempt to shake the spell free once per century, with a Willpower roll (difficulty 9).</p>
<p>Ghouls can also be mummified, but they get no chance to escape.</p>`,
        ru: `<p>Цель должна быть обездвижена, ритуально обмотана полосами ткани и подготовлена благовониями и особыми травами. Затем игрок бросает Силу Воли в состязательном действии против Силы Воли цели (обе со сложностью 8). Если побеждает Дитя, цель впадает в торпор. Если побеждает жертва, она остаётся в сознании, и ритуал нельзя завершить до следующей ночи (так что сопротивление обычно временное). Цель может также пытаться сбросить заклятие раз в столетие броском Силы Воли (сложность 9).</p>
<p>Мумифицировать можно и гулей, но у них нет шанса вырваться.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Ra’s Blessing', ru: 'Благословение Ра' },
      illustrationAlt: {
        en: 'A Child of Osiris holds her bare hand up to the rising sun. Tears run down her face as the light leaves her unharmed.',
        ru: 'Служительница Осириса поднимает ладонь навстречу восходящему солнцу. По её лицу текут слёзы, но солнечные лучи не обжигают кожу.'
      },
      description: {
        en: `<p>This ritual is difficult, but allows the vampire to accomplish the impossible — walking in sunlight, fully experiencing the day once more. Gaining Ra’s Blessing requires a month-long period of fasting and meditation, at the end of which the character might be granted the chance to spend a few precious hours in sunlight. Even this brief period, however, can bolster the character’s Humanity.</p>`,
        ru: `<p>Этот ритуал труден, но позволяет вампиру совершить невозможное — ходить под солнцем, снова в полной мере переживая день. Чтобы получить Благословение Ра, нужен месяц поста и медитации, в конце которого персонажу может быть дарована возможность провести несколько драгоценных часов под солнцем. Даже этот краткий срок может укрепить Человечность персонажа.</p>`
      },
      system: {
        en: `<p>After completing the month of contemplation, the character ritually washes herself and prepares to greet the dawn. The player spends 10 blood points and rolls Humanity (difficulty 9). Every success allows the character to withstand the sunlight as if she were mortal for a single hour. If the roll fails or botches, the character cannot attempt Ra’s Blessing for a decade.</p>
<p>If the roll succeeds, though, the character can use the reaffirmation of seeing sunlight as a way to boost her Humanity and Virtues. For every hour spent under the sun, the Child can roll his Humanity, or one of his Virtues, against a difficulty of 9. Success means that trait is raised by one, while failure or botching this roll means no gain.</p>`,
        ru: `<p>Завершив месяц созерцания, персонаж ритуально омывается и готовится встретить рассвет. Игрок тратит 10 пунктов крови и бросает Человечность (сложность 9). Каждый успех позволяет персонажу выдерживать солнечный свет, как смертный, в течение одного часа. При неудаче или провале персонаж не может пытаться получить Благословение Ра десять лет.</p>
<p>Если же бросок успешен, персонаж может использовать новое утверждение, которое даёт ему вид солнечного света, чтобы укрепить свою Человечность и Добродетели. За каждый час под солнцем Дитя может бросить Человечность или одну из своих Добродетелей против сложности 9. Успех повышает эту характеристику на один, а неудача или провал этого броска ничего не даёт.</p>`
      }
    }
  ]
});
