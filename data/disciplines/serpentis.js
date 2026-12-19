// serpentis: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('serpentis', {
  name: { en: 'Serpentis', ru: 'Серпентис' },
  clans: { en: 'Followers of Set', ru: 'Последователи Сета' },
  bloodlines: { en: 'Daitya, Serpents of the Light, Warrior Setites', ru: 'Дайтья, Змеи Света, Сетиты-воины' },
  description: {
    en: `<p>Serpentis is believed to be the legacy of Set himself, a gift to his children. The Followers of Set are very careful to guard this Discipline’s secrets, only teaching the art to those who they deem worthy. Most vampires fear the Setites because of the powers of Serpentis and its connection to snakes and reptiles; this Discipline can evoke a primordial fear in others, particularly those who recall the tale of Eden.</p>`,
    ru: `<p>Считается, что Серпентис — наследие самого Сета, дар его детям. Последователи Сета тщательно охраняют тайны этой Дисциплины и обучают ей лишь тех, кого сочтут достойными. Большинство вампиров боятся Сетитов из-за сил Серпентиса и его связи со змеями и рептилиями: эта Дисциплина способна пробуждать в других первобытный страх, особенно в тех, кто помнит историю Эдема.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'The Eyes of the Serpent', ru: 'Глаза Змея' },
      description: {
        en: `<p>This power grants the vampire the legendary hypnotic gaze of the serpent. The Kindred’s eyes become gold with large black irises, and mortals in the character’s vicinity find themselves strangely attracted to him. A mortal who meets the vampire’s beguiling gaze is immobilized. Until the character takes his eyes off his victim, the person is frozen in place.</p>`,
        ru: `<p>Эта сила даёт вампиру легендарный гипнотический взгляд змеи. Глаза Сородича становятся золотыми с огромными чёрными зрачками, и смертных поблизости странным образом тянет к нему. Смертный, встретивший обольстительный взгляд вампира, цепенеет. Пока персонаж не отведёт взгляда от жертвы, та остаётся неподвижной.</p>`
      },
      system: {
        en: `<p>No roll is required, but this power can be avoided if the mortal takes care not to look into the vampire’s eyes. Vampires and other supernatural creatures can also be affected by this power if the Cainite’s player succeeds on a Willpower roll (difficulty 9). If attacked or otherwise harmed, supernatural creatures can spend a point of Willpower to break the spell.</p>
<p><strong>Note:</strong> This is different than the normal <a href="disciplines.html#dominate/eye-contact">eye contact</a> described under Dominate. The target must be able to see the vampire’s eyes for Eyes of the Serpent to work.</p>`,
        ru: `<p>Бросок не нужен, но смертный может избежать действия силы, если постарается не смотреть вампиру в глаза. Сила может подействовать и на вампиров и других сверхъестественных существ, если игрок Каинита преуспеет в броске Силы Воли (сложность 9). Если сверхъестественное существо атакуют или иначе причиняют ему вред, оно может потратить пункт Силы Воли, чтобы разрушить чары.</p>
<p><strong>Примечание:</strong> это отличается от обычного <a href="disciplines.html#dominate/eye-contact">зрительного контакта</a>, описанного в Доминировании. Чтобы Глаза Змея подействовали, цель должна видеть глаза вампира.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'The Tongue of the Asp', ru: 'Язык Аспида' },
      description: {
        en: `<p>The vampire may lengthen her tongue at will, splitting it into a fork like that of a serpent. The tongue may reach 18 inches or half a meter, and makes a terrifyingly effective weapon in close combat.</p>`,
        ru: `<p>Вампир может по желанию удлинять язык, раздваивая его, как у змеи. Язык достигает полуметра в длину и становится пугающе эффективным оружием в ближнем бою.</p>`
      },
      system: {
        en: `<p>The lash of the tongue’s razor fork causes aggravated wounds (difficulty 6, Strength damage). If the Kindred wounds her enemy, she may drink blood from the target on the next turn as though she had sunk her fangs into the victim’s neck. Horrifying though it is, the tongue’s caress is very like the Kiss, and strikes mortal victims helpless with fear and ecstasy. Additionally, the tongue is highly sensitive to vibrations, enabling the vampire to function effectively in the darkness the Clan prefers. By flicking his tongue in and out of his mouth, the vampire can halve any penalties relating to darkness.</p>`,
        ru: `<p>Удар острого как бритва раздвоенного языка наносит аггравированные раны (сложность 6, урон равен Силе). Если Сородич ранит врага, на следующий ход он может пить его кровь, как если бы вонзил клыки жертве в шею. Как ни ужасна ласка этого языка, она очень похожа на Поцелуй и лишает смертных жертв воли от страха и экстаза. Кроме того, язык очень чувствителен к колебаниям, что позволяет вампиру действовать в темноте, которую так любит клан. Высовывая и втягивая язык, вампир может вдвое уменьшить любые штрафы за темноту.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'The Skin of the Adder', ru: 'Кожа Гадюки' },
      description: {
        en: `<p>By calling upon her Blood, the vampire may transform her skin into a mottled, scaly hide. A vampire in this form becomes more supple and flexible.</p>`,
        ru: `<p>Призвав свою Кровь, вампир может превратить кожу в пятнистую чешуйчатую шкуру. В этом облике вампир становится более гибким и податливым.</p>`
      },
      system: {
        en: `<p>The vampire spends one blood point and one Willpower point. Her skin becomes scaly and mottled; this, combined with the character’s increased flexibility, reduces soak difficulties to 5. The vampire may use her Stamina to soak aggravated damage from claws and fangs, but not from fire, sunlight, or other supernatural energies. The vampire’s mouth widens and fangs lengthen, enabling her bite to inflict an extra die of damage. Finally, the vampire may slip through any opening wide enough to fit her head through.</p>
<p>The vampire’s Appearance drops to 1, and she is obviously inhuman if observed with any degree of care, though casual passersby might not notice, if the vampire is in darkness or wearing heavy clothing.</p>`,
        ru: `<p>Вампир тратит один пункт крови и один пункт Силы Воли. Его кожа становится чешуйчатой и пятнистой; вместе с возросшей гибкостью персонажа это снижает сложность поглощения до 5. Вампир может поглощать Выносливостью аггравированный урон от когтей и клыков, но не от огня, солнечного света или других сверхъестественных энергий. Рот вампира расширяется, а клыки удлиняются, так что его укус наносит дополнительный кубик урона. Наконец, вампир может проскользнуть в любое отверстие, в которое пролезет его голова.</p>
<p>Внешность вампира падает до 1, и при сколько-нибудь внимательном взгляде он явно не человек, хотя случайные прохожие могут ничего не заметить, если вампир в темноте или в плотной одежде.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'The Form of the Cobra', ru: 'Облик Кобры' },
      illustrationAlt: {
        en: 'A red-haired priestess of Set transforms into a huge black cobra, its hood flaring around her face.',
        ru: 'Рыжеволосая жрица Сета превращается в огромную чёрную кобру. Вокруг её лица раскрывается змеиный капюшон.'
      },
      description: {
        en: `<p>The Cainite may change his form into that of a huge black cobra. The serpent weighs as much as the vampire’s human form, stretches over 10 feet or three meters long, and is about 20 inches (50 cm) around. The Form of the Cobra grants several advantages, including a venomous bite, the ability to slither through small spaces, and a greatly enhanced sense of smell. The character may use any Disciplines while in this form save those that require hands (such as Feral Claws).</p>`,
        ru: `<p>Каинит может принять облик огромной чёрной кобры. Змея весит столько же, сколько вампир в человеческом облике, длиной более 3 метров и около 50 см в обхвате. Облик Кобры даёт ряд преимуществ, включая ядовитый укус, способность проползать через узкие места и сильно обострённое обоняние. В этом облике персонаж может использовать любые Дисциплины, кроме требующих рук (например, Звериных Когтей).</p>`
      },
      system: {
        en: `<p>The vampire spends one blood point; the change is automatic, but takes three turns. Clothing and small personal possessions transform with the vampire. The vampire remains in serpent form until the next dawn, unless he desires to change back sooner. The Storyteller may allow the Setite bonus dice on all Perception rolls related to smell, but the difficulties for all hearing rolls are increased by two. The cobra’s bite inflicts damage equal to the vampire’s, but the vampire does not need to grapple his victim; furthermore, the poison delivered is fatal to mortals.</p>`,
        ru: `<p>Вампир тратит один пункт крови; превращение происходит автоматически, но занимает три хода. Одежда и небольшие личные вещи превращаются вместе с вампиром. Вампир остаётся в облике змеи до следующего рассвета, если не пожелает вернуться в свой облик раньше. Рассказчик может дать Сетиту бонусные кубики ко всем броскам Восприятия, связанным с обонянием, но сложность всех бросков на слух повышается на 2. Укус кобры наносит такой же урон, как укус вампира, но вампиру не нужно захватывать жертву; кроме того, яд смертелен для смертных.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'The Heart of Darkness', ru: 'Сердце Тьмы' },
      description: {
        en: `<p>A Kindred with mastery of Serpentis may pull her heart from her body. She can even use this ability on other Cainites, although this requires several hours of gruesome surgery. This power can only be invoked during a new moon. If performed under any other moon, the rite fails. Upon removing her heart, the vampire places it in a small clay urn, and then carefully hides or buries the urn. While her heart is hidden, she cannot be staked by any wood that pierces her breast. Moreover, because the heart is the seat of emotion, the difficulties of all her rolls to resist frenzy are two lower while this power is in effect.</p>
<p>Cainites are careful to keep their hearts safe from danger. If someone seizes her heart, the vampire is completely at that person’s mercy. The heart can be destroyed only by casting it into a fire or exposing it to sunlight. If this happens, the Kindred dies where she stands, boiling away into a blistering heap of ash and blackened bone. Plunging a wooden stake into an exposed heart drives the vampire into instant torpor.</p>
<p>A vampire may carry her heart with her, or have several false hearts buried in different places. A smart Kindred often avoids her heart’s hiding place, to deter discovery. Those wise in Setite lore whisper that the corrupt elders of the Clan often hold their underlings’ hearts as yet another method of control.</p>`,
        ru: `<p>Сородич, овладевший Серпентисом, может извлечь сердце из своего тела. Он может применять эту способность даже к другим Каинитам, хотя на это уходит несколько часов жуткой хирургии. Эту силу можно применить только в новолуние; при любой другой фазе луны обряд не удаётся. Извлекая сердце, вампир кладёт его в маленькую глиняную урну, а затем тщательно прячет или закапывает её. Пока сердце спрятано, вампира нельзя пронзить колом: дерево, пробившее ему грудь, не действует. Более того, поскольку сердце — средоточие чувств, пока действует сила, сложность всех бросков на сопротивление Безумию снижается на 2.</p>
<p>Каиниты тщательно оберегают свои сердца от опасности. Если кто-то завладеет сердцем вампира, тот окажется полностью в его власти. Сердце можно уничтожить, только бросив его в огонь или выставив на солнечный свет. В этом случае Сородич гибнет на месте, выкипая в пузырящуюся груду пепла и почерневших костей. Кол, вонзённый в извлечённое сердце, мгновенно погружает вампира в торпор.</p>
<p>Вампир может носить сердце с собой или закопать в разных местах несколько ложных сердец. Умный Сородич часто избегает тайника со своим сердцем, чтобы его не обнаружили. Знатоки преданий Сетитов шепчутся, что порочные старейшины клана нередко держат у себя сердца подчинённых — ещё один способ контроля.</p>`
      },
      system: {
        en: `<p>This power requires no roll. Those who witness a vampire pull his heart from his breast (or cut the heart from another vampire) must make Courage rolls. Failure indicates anything from strong uneasiness to complete revulsion, possibly even Rötschreck.</p>`,
        ru: `<p>Бросок не нужен. Те, кто видит, как вампир извлекает сердце из своей груди (или вырезает сердце у другого вампира), должны совершить броски Смелости. Неудача означает что угодно — от сильного беспокойства до полного отвращения, вплоть до Рётшрека.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Cobra Fangs', ru: 'Клыки Кобры' },
      description: {
        en: `<p>A character using Form of the Cobra gains a venomous bite along with his serpentine form. Unfortunately, huge black cobras tend to make people run away as fast as they can. This Serpentis power enables a vampire to gain the deadly bite without the full-body transformation, making it more useful for taking victims by surprise. The police do ask questions when someone dies from a cobra bite under unlikely circumstances, so Cobra Fangs still requires some discretion in its use.</p>`,
        ru: `<p>Персонаж, принявший Облик Кобры, вместе со змеиным обликом получает ядовитый укус. К сожалению, при виде огромной чёрной кобры люди обычно бросаются бежать со всех ног. Эта сила Серпентиса позволяет вампиру получить смертоносный укус без полного превращения, что делает её полезнее для внезапного нападения на жертву. Полиция всё же задаёт вопросы, когда кто-то умирает от укуса кобры при маловероятных обстоятельствах, поэтому Клыки Кобры требуют некоторой осторожности.</p>`
      },
      system: {
        en: `<p>The Kindred expends one blood point, and in one turn his fangs become hollow, more slender and venomous. The vampire injects venom when he bites. He must still grapple with the victim to deliver a bite attack, and the bite does the usual amount of damage; the venom, however, kills mortals within one minute. Bitten vampires or other supernaturally resilient creatures suffer (10 – victim’s Stamina and Fortitude) levels of aggravated damage over the course of five minutes.</p>`,
        ru: `<p>Сородич тратит один пункт крови, и за один ход его клыки становятся полыми, тоньше и ядовитыми. Кусая, вампир впрыскивает яд. Для атаки укусом ему по-прежнему нужно захватить жертву, и укус наносит обычный урон; однако яд убивает смертных в течение минуты. Укушенные вампиры и другие сверхъестественно живучие существа получают (10 − Выносливость и Стойкость жертвы) уровней аггравированного урона в течение пяти минут.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Divine Image', ru: 'Божественный Образ' },
      description: {
        en: `<p>Many of the low-Generation Setite elders no longer need the illusions of Obfuscate to appear as a god. Through this Serpentis power, a vampire can physically metamorphose into the form of a god. Male Kindred generally take the form of Set himself: a muscular man with the head of the “Typhonic Beast,” an animal with a long, narrow snout and upstanding, square-topped ears. Less often, they take the form of the crocodile-headed god Sobek, whom the Egyptians often linked to Set, or the wolf-headed war-god Wepwawet, often identified with Set’s son Anubis. Female vampires generally assume the form of the cobra-headed goddess Renenet, wife of Sobek, or the hippopotamus-goddess Taweret, sometimes considered a consort of Set. Both were goddesses of pregnancy and childbirth. Setite doctrine labels all four deities as Set’s eldest childer.</p>
<p>While assuming the Divine Image, the vampire becomes stronger, tougher, and more impressive. More importantly, perhaps, the vampire’s will becomes more powerful as he identifies with a divine forebear.</p>`,
        ru: `<p>Многим старейшинам-Сетитам низкого Поколения уже не нужны иллюзии Затемнения, чтобы являться в облике бога. С помощью этой силы Серпентиса вампир может физически преобразиться в облик бога. Сородичи-мужчины обычно принимают облик самого Сета: мускулистого мужчины с головой «Тифонического зверя» — животного с длинной узкой мордой и торчащими ушами с квадратными кончиками. Реже они принимают облик крокодилоголового бога Себека, которого египтяне часто связывали с Сетом, или волкоголового бога войны Упуаута, которого часто отождествляли с сыном Сета Анубисом. Женщины-вампиры обычно принимают облик змееголовой богини Рененет, жены Себека, или богини-бегемота Таурт, которую иногда считали супругой Сета. Обе были богинями беременности и родов. Учение Сетитов называет всех четырёх божеств старшими Потомками Сета.</p>
<p>Принимая Божественный Образ, вампир становится сильнее, выносливее и внушительнее. Возможно, ещё важнее то, что воля вампира крепнет, когда он отождествляет себя с божественным предком.</p>`
      },
      system: {
        en: `<p>The character expends three blood points and transforms into the Divine Image in one turn. In the Divine Image, the vampire gains two dots each of Strength and Stamina and a dot each of Charisma and Manipulation, but her Appearance drops to 1. These enhancements can push the vampire over his generational limit. The character also gains two full dots of Willpower (to a maximum of 10). The Cainite can stay in the Divine Image for a full scene.</p>
<p>A vampire has only one Divine Image form (unless the player buys this power twice). The character does not know what Divine Image he will manifest until he invokes the power the first time, although the player can freely choose the preferred form.</p>`,
        ru: `<p>Персонаж тратит три пункта крови и за один ход принимает Божественный Образ. В Божественном Образе вампир получает по две точки Силы и Выносливости и по одной точке Харизмы и Манипулирования, но его Внешность падает до 1. Эти прибавки могут превысить предел, установленный Поколением вампира. Персонаж также получает две полные точки Силы Воли (максимум 10). Каинит может оставаться в Божественном Образе целую сцену.</p>
<p>У вампира только один Божественный Образ (если игрок не купит эту силу дважды). Персонаж не знает, какой Божественный Образ у него проявится, пока не применит силу впервые, хотя игрок может свободно выбрать желаемый облик.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Heart Thief', ru: 'Похититель Сердец' },
      description: {
        en: `<p>The Serpentis power Heart of Darkness normally takes hours to perform upon other vampires, and only works at the dark of the moon. Some elders, however, can pull the heart from another vampire’s chest with a quick snatch. This does not destroy the victim, unless the attacker then destroys the stolen heart. Heart Thief is not an easy power to use despite its speed, but few Discipline effects can place one vampire in another’s power so suddenly and completely.</p>`,
        ru: `<p>Обычно применение силы Серпентиса «Сердце Тьмы» к другим вампирам занимает часы и возможно только в новолуние. Однако некоторые старейшины способны выхватить сердце из груди другого вампира одним быстрым движением. Это не уничтожает жертву, если только нападающий затем не уничтожит похищенное сердце. Несмотря на быстроту, Похитителем Сердец непросто пользоваться, но мало какие эффекты Дисциплин могут так внезапно и полностью отдать одного вампира во власть другого.</p>`
      },
      system: {
        en: `<p>The character must expend one Willpower point. Removing the heart of a reluctant vampire is a difficult feat, comparable to staking: the attacker must garner at least three successes on a <strong>Dexterity + Brawl</strong> attack (difficulty 9). The victim may use Fortitude to “soak” the attacker’s successes, but mundane Stamina has no effect against this magical attack.</p>
<p>A vampire who loses his heart this way takes one unsoakable level of aggravated damage, and receives all the benefits and drawbacks of the Heart of Darkness power. Resisting frenzy becomes easier (-2 difficulty) and he cannot be staked by wood that impales his breast. On the other hand, thrusting a stake through the removed heart will instantly force the vampire into torpor and exposing the heart to fire or sunlight will burn the vampire to ash; even biting into the heart will cause aggravated wounds to the vampire in question.</p>`,
        ru: `<p>Персонаж должен потратить один пункт Силы Воли. Извлечь сердце сопротивляющегося вампира так же трудно, как пронзить его колом: нападающий должен получить не меньше трёх успехов в атаке <strong>Ловкость + Борьба</strong> (сложность 9). Жертва может использовать Стойкость, чтобы «поглотить» успехи нападающего, но обычная Выносливость против этой магической атаки бесполезна.</p>
<p>Вампир, лишившийся сердца таким образом, получает один непоглощаемый уровень аггравированного урона, а также все преимущества и недостатки силы «Сердце Тьмы». Сопротивляться Безумию становится легче (сложность −2), и его нельзя пронзить колом, вонзённым в грудь. С другой стороны, кол, вонзённый в извлечённое сердце, мгновенно погружает вампира в торпор, а огонь или солнечный свет обращают вампира в пепел; даже укус сердца наносит этому вампиру аггравированные раны.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Shadow of Apep', ru: 'Тень Апопа' },
      description: {
        en: `<p>Only Set and Set’s own childer can perform this terrifying power. These ancient monsters can take the form of Set’s defeated enemy, Apep. The vampire becomes a giant serpent of fluid, glittering Darkness — not mere shadow, but anti-light, like the black force commanded by Obtenebration. In this form, physical force cannot harm the vampire: not claws or fangs, not bullets, not explosions, nothing but fire, sunlight, or mystical powers. Physical barriers cannot easily stop the vampire, whose shadowy form can seep through even the tiniest crack. The vampire, however, can still exert physical and supernatural force quite freely.</p>`,
        ru: `<p>Эта ужасающая сила доступна только Сету и его собственным Потомкам. Эти древние чудовища могут принимать облик поверженного врага Сета — Апопа. Вампир становится гигантским змеем из текучей, мерцающей Тьмы — не просто тени, а антисвета, подобного чёрной силе, которой повелевает Власть над Тенью. В этом облике вампиру не может навредить физическая сила: ни когти, ни клыки, ни пули, ни взрывы — ничто, кроме огня, солнечного света или мистических сил. Физические преграды с трудом могут остановить вампира: его теневое тело просачивается даже сквозь крохотную щель. Сам же вампир по-прежнему вполне свободно может применять физическую и сверхъестественную силу.</p>`
      },
      system: {
        en: `<p>Taking the form of Apep costs a Willpower point. The transformation takes three turns to complete; once the vampire has transformed, her body remains changed for one scene. In this form, the vampire takes no damage from any physical attack: fists, weapons, or falling buildings pass through the vampire as if she were a shadow. Fire and sunlight inflict the normal aggravated damage, however, and mystical powers (such as Thaumaturgy) still affect the transformed vampire. The vampire’s new body gains three dots in each Physical Attribute. Ignore generational limits for this purpose. The transformed vampire can use her Strength to make normal close combat attacks and can bite for Strength + 2 dice of damage. The vampire can also employ any Discipline that does not require hands.</p>`,
        ru: `<p>Чтобы принять облик Апопа, нужно потратить пункт Силы Воли. Превращение занимает три хода; превратившись, вампир остаётся в этом облике одну сцену. В этом облике вампир не получает урона от физических атак: кулаки, оружие или рушащиеся здания проходят сквозь него, как сквозь тень. Однако огонь и солнечный свет наносят обычный аггравированный урон, а мистические силы (например, Тауматургия) по-прежнему действуют на превратившегося вампира. Новое тело вампира получает по три точки к каждому Физическому Атрибуту; ограничения Поколения при этом не учитываются. Превратившийся вампир может использовать Силу для обычных атак в ближнем бою и может кусать, нанося Сила + 2 кубика урона. Вампир также может использовать любые Дисциплины, не требующие рук.</p>`
      }
    }
  ]
});
