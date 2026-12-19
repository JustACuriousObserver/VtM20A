// vicissitude: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('vicissitude', {
  name: { en: 'Vicissitude', ru: 'Вицисситуд' },
  clans: { en: 'Tzimisce', ru: 'Цимисхи' },
  bloodlines: { en: 'Kolduns', ru: 'Колдуны' },
  description: {
    en: `<p>Vicissitude is the signature power of the Tzimisce, and is rarely shared outside the Clan (though it is known to some other Cainites of the Sabbat). Similar to Protean in some ways, Vicissitude allows vampires to shape and sculpt flesh and bone. When a Kindred uses Vicissitude to alter mortals, ghouls, and vampires of higher Generation, the effects of the power are permanent; vampires of equal or lower Generation can choose to heal the effects of Vicissitude as though they were aggravated wounds. A wielder of Vicissitude can always reshape her own flesh.</p>
<p>The wielder must establish skin-to-skin contact and must often manually sculpt the desired result for these powers to take effect. This also applies to the use of the power on oneself. Tzimisce skilled in Vicissitude are often inhumanly beautiful; those less skilled are simply inhuman.</p>
<p>There are rumors that Vicissitude is a disease rather than a “normal” Discipline, but only the Fiends know for sure, and they aren’t talking.</p>
<p><strong>Note:</strong> Nosferatu always “heal” Vicissitude alterations, at least the ones that make them better-looking. The ancient curse of the Clan may not be circumvented through Vicissitude. The same applies to physical deformities from the Gangrel Clan weakness.</p>`,
    ru: `<p>Вицисситуд — фирменная сила Цимисхов, которой они редко делятся с теми, кто не принадлежит к клану (хотя она известна некоторым другим Каинитам Шабаша). В чём-то похожий на Превращение, Вицисситуд позволяет вампирам лепить и ваять плоть и кость. Когда Сородич применяет Вицисситуд к смертным, гулям и вампирам более высокого Поколения, эффекты силы постоянны; вампиры равного или более низкого Поколения могут залечить последствия Вицисситуда, как аггравированные раны. Владеющий Вицисситудом всегда может изменять собственную плоть.</p>
<p>Для действия этих сил владелец должен установить контакт кожи с кожей и зачастую вручную вылепить желаемый результат. Это относится и к применению силы на себе. Цимисхи, искусные во Вицисситуде, часто нечеловечески красивы; менее искусные — просто нечеловечны.</p>
<p>Ходят слухи, что Вицисситуд — скорее болезнь, чем «обычная» Дисциплина, но наверняка это знают только Изверги, а они молчат.</p>
<p><strong>Примечание:</strong> Носферату всегда «залечивают» изменения Вицисситуда, по крайней мере те, что делают их привлекательнее. Древнее проклятие клана нельзя обойти с помощью Вицисситуда. То же относится к физическим уродствам от слабости клана Гангрел.</p>`
  },
  sections: [
    {
      title: { en: 'Body Crafts', ru: 'Телесные Ремёсла' },
      content: {
        en: `<p>Vampires who wish to use Vicissitude well often specialize their knowledge of Medicine in an art known as Body Crafts. This specialization enables its possessor to make all manner of alterations to living and dead flesh and bone. It also gives insight into more mundane techniques; many Tzimisce are skilled at flaying, bone-carving, embalming, taxidermy, tattooing, and piercing.</p>`,
        ru: `<p>Вампиры, желающие хорошо владеть Вицисситудом, часто специализируют свои познания в Медицине на искусстве, известном как Телесные Ремёсла. Эта специализация позволяет её обладателю всячески изменять живые и мёртвые плоть и кость. Она также даёт понимание более приземлённых приёмов: многие Цимисхи искусны в свежевании, резьбе по кости, бальзамировании, изготовлении чучел, татуировке и пирсинге.</p>`
      }
    }
  ],
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Malleable Visage', ru: 'Податливый Облик' },
      description: {
        en: `<p>A vampire with this power may alter her own bodily parameters: height, build, voice, facial features, and skin tone, among other things. Such changes are cosmetic and minor in scope — no more than a foot (30 cm) of height gained or lost, for example. She must physically mold the alteration, literally shaping her flesh into the desired result.</p>`,
        ru: `<p>Вампир с этой силой может изменять параметры своего тела: рост, телосложение, голос, черты лица, цвет кожи и прочее. Такие изменения косметические и незначительные — например, рост можно изменить не более чем на 30 см. Изменение нужно вылепить руками, буквально придавая своей плоти желаемую форму.</p>`
      },
      system: {
        en: `<p>The player must spend a blood point for each body part to be changed, then roll <strong>Intelligence + Medicine</strong> (difficulty 6). To duplicate another person or voice requires a <strong>Perception + Medicine</strong> roll (difficulty 8), and five successes are required for a flawless copy; fewer successes leave minute (or not-so-minute) flaws. Increasing one’s Appearance Trait has a difficulty of 9, and the vampire must spend an additional blood point for each dot of Appearance increased beyond their natural total. A botch permanently reduces the Attribute by one.</p>`,
        ru: `<p>Игрок должен потратить пункт крови за каждую изменяемую часть тела, а затем бросить <strong>Интеллект + Медицина</strong> (сложность 6). Чтобы скопировать внешность или голос другого человека, нужен бросок <strong>Восприятие + Медицина</strong> (сложность 8), и для безупречной копии требуется пять успехов; при меньшем числе успехов остаются мелкие (или не такие уж мелкие) огрехи. Повышение Внешности имеет сложность 9, и за каждую точку Внешности сверх естественного значения вампир должен потратить дополнительный пункт крови. Провал навсегда снижает Атрибут на 1.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Fleshcraft', ru: 'Плотеваяние' },
      description: {
        en: `<p>This power is similar to Malleable Visage, above, but allows the vampire to perform drastic, grotesque alterations on other creatures. Tzimisce often use this power to transform their servitors into monstrous guards, the better to frighten foes. Only flesh (skin, muscle, fat, and cartilage, but not bone) may be transformed.</p>`,
        ru: `<p>Эта сила похожа на Податливый Облик (см. выше), но позволяет вампиру проводить радикальные, гротескные изменения над другими существами. Цимисхи часто используют эту силу, чтобы превращать своих слуг в чудовищных стражей, лучше устрашающих врагов. Изменять можно только плоть (кожу, мышцы, жир и хрящи, но не кости).</p>`
      },
      system: {
        en: `<p>After spending a blood point, the vampire must grapple the intended victim. The player of the Fleshcrafting vampire makes a successful <strong>Dexterity + Medicine</strong> roll (difficulty variable: 5 for a crude yank-and-tuck, up to 9 for precise transformations). A vampire who wishes to increase another’s Appearance Trait does so as described under Malleable Visage; reducing the Attribute is considerably easier (difficulty 5), though truly inspired disfigurement may dictate a higher difficulty. In either case, each success increases or reduces the Attribute by one.</p>
<p>A vampire may use this power to move clumps of skin, fat, and muscle tissue, thus providing additional padding where needed. For each success scored on a <strong>Dexterity + Medicine</strong> roll (difficulty 8), the vampire may increase the subject’s soak dice pool by one, at the expense of either a point of Strength or a health level (vampire’s choice).</p>`,
        ru: `<p>Потратив пункт крови, вампир должен захватить жертву. Игрок вампира, применяющего Плотеваяние, должен преуспеть в броске <strong>Ловкость + Медицина</strong> (сложность разная: 5 для грубого «потянуть и подоткнуть», до 9 для точных преобразований). Вампир, желающий повысить чужую Внешность, делает это, как описано в Податливом Облике; понизить Атрибут гораздо проще (сложность 5), хотя по-настоящему изобретательное уродование может потребовать более высокой сложности. В обоих случаях каждый успех повышает или понижает Атрибут на 1.</p>
<p>Вампир может использовать эту силу, чтобы перемещать комки кожи, жира и мышечной ткани, создавая дополнительную защитную прослойку там, где нужно. За каждый успех в броске <strong>Ловкость + Медицина</strong> (сложность 8) вампир может повысить пул поглощения субъекта на 1 за счёт либо точки Силы, либо уровня здоровья (на выбор вампира).</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Bonecraft', ru: 'Костеваяние' },
      illustrationAlt: {
        en: 'A Tzimisce pinches the bone of their own forearm into a row of curved ivory spines.',
        ru: 'Цимисх пальцами вытягивает из кости собственного предплечья изогнутые белые шипы.'
      },
      description: {
        en: `<p>This terrible power allows a vampire to manipulate bone in the same manner that flesh is shaped. In conjunction with Fleshcraft, above, this power enables a Vicissitude practitioner to deform a victim (or herself) beyond recognition. This power should be used in conjunction with the flesh-shaping arts, unless the vampire wants to inflict injury on the victim (see below).</p>`,
        ru: `<p>Эта страшная сила позволяет вампиру управлять костью так же, как плотью. Вместе с Плотеваянием (см. выше) она позволяет практикующему Вицисситуд изуродовать жертву (или себя) до неузнаваемости. Эту силу следует применять вместе с искусством лепки плоти, если только вампир не хочет ранить жертву (см. ниже).</p>`
      },
      system: {
        en: `<p>The vampire’s player must spend a blood point and make a <strong>Strength + Medicine</strong> roll (difficulties as above). Bonecraft may be used without the flesh-shaping arts, as an offensive weapon. Each success scored on the <strong>Strength + Medicine</strong> roll (difficulty 7) inflicts one health level of lethal damage on the victim, as his bones rip, puncture, and slice their way out of his skin.</p>
<p>The vampire may utilize this power (on herself or others) to form spikes or talons of bone, either on the knuckles as an offensive weapon or all over the body as defensive “quills.” If bone spikes are used, the vampire or victim takes one health level of lethal damage (the vampire’s comes from having the very sharp bone pierce through his skin — this weaponry doesn’t come cheaply). In the case of quills, the subject takes a number of health levels equal to five minus the number of successes (a botch kills the subject or sends the vampire into torpor). These health levels may be healed normally. Knuckle spikes inflict Strength +1 lethal damage. Defensive quills inflict a hand-to-hand attacker’s Strength in lethal damage unless the attacker scores three or more successes on the attack roll (in which case the attacker takes no damage); the defender still takes damage normally. Quills also enable the vampire or altered subject to add two to all damage inflicted via holds, clinches, or tackles.</p>
<p>A vampire who scores five or more successes on the <strong>Strength + Medicine</strong> roll may cause a rival vampire’s rib cage to curve inward and pierce the heart. While this does not send a vampire into torpor, it does cause the affected vampire to lose half his blood points, as the seat of his vitae ruptures in a shower of gore.</p>`,
        ru: `<p>Игрок вампира должен потратить пункт крови и совершить бросок <strong>Сила + Медицина</strong> (сложность как выше). Костеваяние можно использовать без искусства лепки плоти — как наступательное оружие. Каждый успех в броске <strong>Сила + Медицина</strong> (сложность 7) наносит жертве один уровень летального урона: её кости разрывают, пронзают и прорезают кожу изнутри.</p>
<p>Вампир может использовать эту силу (на себе или на других), чтобы создавать костяные шипы или когти — либо на костяшках пальцев как наступательное оружие, либо по всему телу как защитные «иглы». Если используются костяные шипы, вампир или жертва получает один уровень летального урона (вампир — потому что очень острая кость прорывается сквозь его кожу: такое оружие даром не даётся). В случае игл субъект получает число уровней урона, равное пяти минус число успехов (провал убивает субъекта или отправляет вампира в торпор). Эти уровни здоровья можно залечить обычным образом. Шипы на костяшках наносят Сила +1 летального урона. Защитные иглы наносят атакующему в рукопашной летальный урон, равный его Силе, если только он не получит три успеха или больше в броске атаки (тогда атакующий урона не получает); защищающийся при этом получает урон как обычно. Кроме того, иглы позволяют вампиру или изменённому субъекту добавлять 2 к урону, наносимому захватами, клинчем или сбиванием с ног.</p>
<p>Вампир, получивший пять успехов или больше в броске <strong>Сила + Медицина</strong>, может заставить рёбра вампира-противника изогнуться внутрь и пронзить сердце. Это не погружает вампира в торпор, но он теряет половину пунктов крови: вместилище его витэ разрывается фонтаном крови.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Horrid Form', ru: 'Ужасающий Облик' },
      description: {
        en: `<p>Kindred use this power to become hideous and deadly monsters. The vampire’s stature increases to a full eight feet (two and a half meters), the skin becomes a sickly greenish-gray or grayish-black chitin, the arms become apelike and ropy with ragged black nails, and the face warps into something out of a nightmare. A row of spines sprouts from the vertebrae, and the external carapace exudes a foul-smelling grease.</p>`,
        ru: `<p>С помощью этой силы Сородичи становятся отвратительными и смертоносными чудовищами. Рост вампира увеличивается до двух с половиной метров, кожа становится болезненно-зеленовато-серым или серовато-чёрным хитином, руки — обезьяньими и жилистыми, с рваными чёрными ногтями, а лицо искажается во что-то из кошмаров. Вдоль позвоночника вырастает ряд шипов, а внешний панцирь источает зловонную слизь.</p>`
      },
      system: {
        en: `<p>The Horrid Form costs two blood points to awaken. All Physical Attributes increase by three, but all Social Attributes drop to zero, except when dealing with others also in Horrid Form. However, a vampire in Horrid Form who is trying to intimidate someone may substitute Strength for a Social Attribute. Damage inflicted in brawling combat increases by one due to the jagged ridges and bony knobs creasing the creature’s hands.</p>`,
        ru: `<p>Пробуждение Ужасающего Облика стоит два пункта крови. Все Физические Атрибуты повышаются на 3, но все Социальные Атрибуты падают до нуля, кроме общения с теми, кто тоже находится в Ужасающем Облике. Однако вампир в Ужасающем Облике, пытающийся кого-то запугать, может использовать Силу вместо Социального Атрибута. Урон в рукопашном бою повышается на 1 благодаря зазубренным гребням и костяным шишкам на руках существа.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Bloodform', ru: 'Облик Крови' },
      description: {
        en: `<p>A vampire with this power can physically transform all or part of her body into sentient vitae. This blood is in all respects identical to the vampire’s normal vitae; she can use it to nourish herself or others, create ghouls, or establish blood bonds. If all this blood is imbibed or otherwise destroyed, the vampire meets Final Death.</p>`,
        ru: `<p>Вампир с этой силой может физически превратить всё своё тело или его часть в разумную витэ. Эта кровь во всём идентична обычной витэ вампира: ею можно питать себя или других, создавать гулей или устанавливать Узы Крови. Если всю эту кровь выпьют или иначе уничтожат, вампир встретит Окончательную Смерть.</p>`
      },
      system: {
        en: `<p>The vampire may transform all or part of herself as she deems fit. Each leg can turn into two blood points worth of vitae, as can the torso; each arm, the head, and the abdomen convert to one blood point each. The blood can be reconverted to the body part, provided it is in contact with the vampire. If the blood has been utilized or destroyed, the vampire must spend a number of blood points equal to what was originally created to regrow the missing body part.</p>
<p>A vampire entirely in this form may not be staked, cut, bludgeoned, or pierced, but can be burned or exposed to the sun. The vampire may ooze along, drip up walls, and flow through the narrowest cracks, as though she were in <a href="disciplines.html#obtenebration/tenebrous-form">Tenebrous Form</a>.</p>
<p>Mental Disciplines may be used, provided no eye contact or vocal utterance is necessary, although the vampire can perceive her surroundings just fine (but the perceptions are always centered on the largest pool of blood). If a vampire in this form “washes” over a mortal or animal, that mortal must make a Courage roll (difficulty 8) or fly into a panic.</p>`,
        ru: `<p>Вампир может превратить себя целиком или частично по своему усмотрению. Каждая нога превращается в витэ объёмом в два пункта крови, как и торс; каждая рука, голова и живот — по одному пункту крови. Кровь можно превратить обратно в часть тела, если она соприкасается с вампиром. Если кровь использована или уничтожена, вампир должен потратить столько пунктов крови, сколько было создано изначально, чтобы отрастить недостающую часть тела.</p>
<p>Вампира, полностью находящегося в этом облике, нельзя пронзить колом, разрезать, оглушить ударом или проколоть, но его можно сжечь или выставить на солнце. Вампир может растекаться, «капать» вверх по стенам и протекать сквозь узчайшие щели, как в <a href="disciplines.html#obtenebration/tenebrous-form">Облике Тьмы</a>.</p>
<p>Можно использовать ментальные Дисциплины, если они не требуют зрительного контакта или произнесения слов; вампир при этом прекрасно воспринимает окружающее (но восприятие всегда сосредоточено в самой большой луже крови). Если вампир в этом облике «окатывает» смертного или животное, тот должен совершить бросок Смелости (сложность 8), иначе впадает в панику.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Chiropteran Marauder', ru: 'Рукокрылый Мародёр' },
      description: {
        en: `<p>Similar to Horrid Form, the Chiropteran Marauder is a terrifying, bipedal bat, bearing a wickedly fanged maw and veined, leathery wings. This power confers all of the benefits of the Horrid Form, in addition to a few others. The mere sight of the marauder is enough to make mortals or weak-willed vampires flee in horror.</p>`,
        ru: `<p>Подобно Ужасающему Облику, Рукокрылый Мародёр — это жуткая двуногая летучая мышь с пастью, полной жестоких клыков, и прожилковыми кожистыми крыльями. Сила даёт все преимущества Ужасающего Облика и ещё несколько. Одного вида мародёра достаточно, чтобы смертные или слабовольные вампиры в ужасе бежали.</p>`
      },
      system: {
        en: `<p>The vampire gains all the effects of the Horrid Form. Further, the Marauder’s fluted wings allow flight at 25 mph (40 kph), during which the vampire may carry, but not manipulate, objects no larger than it can hold in its hands. If the player chooses to, she may make a <strong>Strength + Medicine</strong> roll (difficulty 6) to extend bony claws at the ends of the vampire’s wings. These claws inflict Strength +2 aggravated damage. Also, the vampire subtracts two from all hearing-based Perception rolls (though he adds one to vision-based Wits and Perception rolls). Assuming the mantle of the Chiropteran Marauder costs three blood points.</p>`,
        ru: `<p>Вампир получает все эффекты Ужасающего Облика. Кроме того, рифлёные крылья Мародёра позволяют летать со скоростью 40 км/ч; в полёте вампир может нести, но не использовать предметы, которые помещаются у него в руках. По желанию игрок может совершить бросок <strong>Сила + Медицина</strong> (сложность 6), чтобы выпустить костяные когти на концах крыльев вампира. Эти когти наносят Сила +2 аггравированного урона. Кроме того, вампир вычитает 2 из сложности всех бросков Восприятия, связанных со слухом (но прибавляет 1 к сложности бросков Сообразительности и Восприятия, связанных со зрением). Принятие облика Рукокрылого Мародёра стоит три пункта крови.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Blood of Acid', ru: 'Кислотная Кровь' },
      description: {
        en: `<p>At this level of mastery, the vampire has converted his blood to a viscous acid. Any blood he consumes likewise becomes acid, which is corrosive enough to burn human (and vampiric flesh) as well as wood. This effect is particularly potent when the vampire assumes the Bloodform. One of the side effects of this power is the complete inability to create new vampires and ghouls, or give blood to another vampire — the acid would corrode them as they drank it. The obvious benefit, however, is that would-be diablerists are likewise unable to devour the Cainite’s blood.</p>`,
        ru: `<p>На этом уровне мастерства вампир превратил свою кровь в вязкую кислоту. Любая выпитая им кровь тоже становится кислотой, достаточно едкой, чтобы обжигать плоть людей (и вампиров), а также дерево. Особенно силён этот эффект, когда вампир принимает Облик Крови. Одно из побочных следствий этой силы — полная неспособность создавать новых вампиров и гулей или давать кровь другому вампиру: кислота разъела бы их, пока они пьют. Зато очевидное преимущество в том, что потенциальные диаблеристы тоже не могут поглотить кровь Каинита.</p>`
      },
      system: {
        en: `<p>Each acidified blood point that comes in contact with something other than the vampire himself does five dice worth of aggravated damage. If the vampire is injured in combat, his blood may spatter on an opponent — foes must make <strong>Dexterity + Athletics</strong> rolls to avoid the blood, which must be accomplished by splitting their dice pools. (Unless an opponent knows the vampire has this power, she’s unlikely to split her dice pool on her first attack, which causes many Tzimisce to cackle with glee.)</p>`,
        ru: `<p>Каждый пункт кислотной крови, попавший на что-либо, кроме самого вампира, наносит пять кубиков аггравированного урона. Если вампира ранят в бою, его кровь может брызнуть на противника; чтобы увернуться от крови, враги должны совершить броски <strong>Ловкость + Атлетика</strong>, для чего им придётся разделить пулы кубиков. (Если противник не знает, что у вампира есть эта сила, он вряд ли станет делить пул при первой атаке, что заставляет многих Цимисхов злорадно хихикать.)</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Cocoon', ru: 'Кокон' },
      description: {
        en: `<p>The Cainite can form an opaque cocoon from blood and other fluids excreted from her body. The cocoon hardens after a few moments, turning into a tough, white shell. This cocoon provides considerable protection to the vampire, even shielding her from sunlight and, to a limited degree, fire.</p>`,
        ru: `<p>Каинит может образовать непрозрачный кокон из крови и других выделяемых телом жидкостей. Через несколько мгновений кокон затвердевает, превращаясь в прочную белую оболочку. Кокон даёт вампиру значительную защиту, укрывая его даже от солнечного света и, в ограниченной мере, от огня.</p>`
      },
      system: {
        en: `<p>A vampire may only cocoon herself, and the process takes 10 minutes. Additionally, creating a cocoon costs three blood points. The cocoon offers complete protection from sunlight, and provides a number of dice of soak equal to twice the vampire’s unmodified Stamina against all damage, aggravated or otherwise. It lasts as long as the Cainite wishes, and she may dissolve it at her whim, emerging from a pulpy, bloody paste. A vampire contained within a cocoon may still use mental Disciplines that do not require eye contact or other conditions to be met.</p>`,
        ru: `<p>Вампир может заключить в кокон только себя, и процесс занимает 10 минут. Кроме того, создание кокона стоит три пункта крови. Кокон полностью защищает от солнечного света и даёт против любого урона, аггравированного или нет, число кубиков поглощения, равное удвоенной немодифицированной Выносливости вампира. Он сохраняется, сколько пожелает Каинит, и тот может растворить его по своей прихоти, выйдя из мясистой кровавой массы. Вампир внутри кокона может использовать ментальные Дисциплины, не требующие зрительного контакта или выполнения других условий.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Breath of the Dragon', ru: 'Дыхание Дракона' },
      description: {
        en: `<p>The vampire becomes like one of the terrible draculs of the Old World, able to exhale a deadly gout of flame. This flame does not hurt the vampire himself, though he may become trapped in flames if it engulfs flammable objects.</p>`,
        ru: `<p>Вампир уподобляется одному из страшных драконов Старого Света и может выдыхать смертоносную струю пламени. Это пламя не вредит самому вампиру, хотя он может оказаться в огненной ловушке, если пламя охватит горючие предметы.</p>`
      },
      system: {
        en: `<p>The flaming cloud affects a six-foot area, doing two dice of aggravated damage to anyone in the flames’ circumference. This fire may cause combustible items to ignite, and it may ignite victims who suffer fire damage as per the fire rules.</p>`,
        ru: `<p>Огненное облако охватывает область около 2 метров и наносит два кубика аггравированного урона каждому, кто оказался в пламени. Этот огонь может поджечь горючие предметы и поджечь жертв, получивших урон от огня, по правилам огня.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Earth’s Vast Haven', ru: 'Необъятное Убежище Земли' },
      description: {
        en: `<p>This power, developed in the nights when the Tzimisce were the terrible masters of Eastern Europe, allows the vampire to sink into and disperse himself through the ground. Unlike the Protean power of Earth Meld, however, the vampire actually dissolves his body into the ground; nothing short of a wide-area explosion can affect him, and he may not be dug up bodily. In addition, from sunset to sunrise, the vampire may see and hear everything happening in his environment through his mystical connection to the land. The mere fact that this power exists terrifies many Tzimisce, who are secretly unsure of whether or not the diablerie of their Antediluvian was successful.</p>`,
        ru: `<p>Эта сила, развитая в ночи, когда Цимисхи были грозными владыками Восточной Европы, позволяет вампиру погрузиться в землю и рассеяться в ней. Однако, в отличие от силы Превращения «Слияние с Землёй», вампир действительно растворяет своё тело в земле: на него может подействовать лишь взрыв на большой площади, и его невозможно выкопать. Кроме того, от заката до рассвета благодаря мистической связи с землёй вампир видит и слышит всё, что происходит вокруг. Сам факт существования этой силы приводит в ужас многих Цимисхов, втайне не уверенных, удалось ли диаблери их Допотопного.</p>`
      },
      system: {
        en: `<p>This power costs six blood points to activate, and it lasts as long as the vampire wishes to remain contained within the soil. As per the Cocoon, the vampire may use mental Disciplines that do not require physical solvency or eye contact. He may communicate mentally with anyone who wanders into the area under which he rests.</p>`,
        ru: `<p>Активация силы стоит шесть пунктов крови, и она длится, пока вампир хочет оставаться в почве. Как и в Коконе, вампир может использовать ментальные Дисциплины, не требующие физического тела или зрительного контакта. Он может мысленно общаться с любым, кто забредёт в область, под которой он покоится.</p>`
      }
    }
  ]
});
