// obfuscate: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('obfuscate', {
  name: { en: 'Obfuscate', ru: 'Затемнение' },
  clans: { en: 'Assamite, Followers of Set, Malkavian, Nosferatu', ru: 'Ассамит, Малкавиан, Носферату, Последователи Сета' },
  bloodlines: { en: 'Angellis Ater, Assamite Antitribu, Assamite Sorcerers, Baali, City Gangrel, Daitya, Dominate Malkavians, Malkavian Antitribu, Nosferatu Antitribu, Samedi, Serpents of the Light, Tlacique', ru: 'Ангеллис Атер, Ассамиты-антитрибу, Ассамиты-чародеи, Баали, Городские Гангрелы, Дайтья, Змеи Света, Малкавианы с Доминированием, Малкавианы-антитрибу, Носферату-антитрибу, Самеди, Тласике' },
  description: {
    en: `<p>Obfuscate is the uncanny ability for Kindred to conceal themselves from sight, sometimes even in full view of a crowd. An Obfuscated vampire doesn't actually become invisible, however — rather, he is able to delude observers into believing that he has vanished. Obfuscate also allows Kindred to change their features and conceal other people or objects. Typically vampires using Obfuscate must be within a short range of their witnesses (approximately five yards or meters per dot of Wits + Stealth) for their power to be effective.</p>
<p>Unless the Kindred chooses to make herself seen, she can remain obscured for as long as she wills it. At higher levels, the vampire can actually fade from sight so subtly that those nearby can't actually recall the moment at which she left.</p>
<p>Usually, few mortals or supernaturals (even those trained in Awareness) can pierce through the fog of Obfuscate. Animals, who rely more on their instincts than their normal senses, can sometime perceive (and be frightened by) the vampire's presence. Children and those to whom deception is foreign may also be able to pierce the illusion, at the Storyteller's discretion. Finally, the Auspex Discipline enables Kindred to see through Obfuscate. Even that is not guaranteed, however; refer to "Seeing the Unseen" for more details.</p>
<p>Since Obfuscate clouds the mind of the viewer, vampires can't use it to hide their presence from electronic or mechanical devices. Video and photo cameras, for example, capture the vampire's image accurately. Even so, the person using her cell phone to record an Obfuscated vampire will still have her mind impacted by the power, and she won't see the Kindred's image until she views the video at a later date (if even then).</p>
<p>Most Obfuscate powers last for a scene, or until the vampire ceases maintaining them. Once evoked, they require very little mental effort to keep in place.</p>`,
    ru: `<p>Затемнение — это сверхъестественная способность Сородичей скрываться от взоров, порой даже на виду у целой толпы. Вампир, использующий Затемнение, на самом деле не становится невидимым — скорее, он способен внушить наблюдателям, что исчез. Затемнение также позволяет Сородичам менять свою внешность и скрывать других людей или предметы. Как правило, вампиры, использующие Затемнение, должны находиться в непосредственной близости от своих свидетелей (приблизительно пять метров за каждую точку Сообразительности + Скрытности), чтобы их способность была эффективной.</p>
<p>Если Сородич не решит раскрыть себя, он может оставаться скрытым столько, сколько пожелает. На высших уровнях вампир способен исчезнуть из виду настолько незаметно, что окружающие не могут вспомнить момент, когда он ушёл.</p>
<p>Как правило, лишь немногие смертные или сверхъестественные существа (даже обученные Восприимчивости) способны проникнуть сквозь пелену Затемнения. Животные, полагающиеся больше на инстинкты, чем на обычные чувства, иногда могут ощутить (и испугаться) присутствия вампира. Дети и те, кому обман чужд, также могут разглядеть иллюзию по усмотрению Рассказчика. Наконец, Дисциплина Прорицания позволяет Сородичам видеть сквозь Затемнение. Однако даже это не гарантировано; подробнее см. «Узреть Незримое».</p>
<p>Поскольку Затемнение затуманивает разум наблюдателя, вампиры не могут использовать его, чтобы скрыть своё присутствие от электронных или механических устройств. Видео- и фотокамеры, к примеру, запечатлевают образ вампира с полной точностью. Тем не менее, человек, использующий мобильный телефон для съёмки вампира под Затемнением, всё равно будет находиться под воздействием этой способности и не увидит изображение Сородича, пока не просмотрит запись позднее (если вообще увидит).</p>
<p>Большинство способностей Затемнения длятся одну сцену или до тех пор, пока вампир не прекратит их поддерживать. Будучи вызванными, они требуют весьма незначительных ментальных усилий для поддержания.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Cloak of Shadows', ru: 'Покров Теней' },
      description: {
        en: `<p>At this level, the vampire must rely on nearby shadows and cover to assist in hiding his presence. He steps into an out-of-the-way, shadowed place and eases himself from normal sight. The vampire remains unnoticed as long as he stays silent, still, under some degree of cover (such as a curtain, bush, door frame, lamppost, or alley), and out of direct lighting. The immortal's concealment vanishes if he moves, attacks, or falls under direct light. Furthermore, the vampire's deception cannot stand up to concentrated observation without fading.</p>`,
        ru: `<p>На этом уровне вампир должен полагаться на ближайшие тени и укрытия, чтобы скрыть своё присутствие. Он встаёт в укромное, затенённое место и ускользает от обычного взора. Вампир остаётся незамеченным, пока соблюдает тишину, неподвижность, находится хотя бы под какой-то степенью укрытия (например, за шторой, кустом, дверным проёмом, фонарным столбом или в переулке) и не попадает под прямое освещение. Маскировка бессмертного исчезает, если он двигается, атакует или оказывается под прямым светом. Кроме того, обман вампира не выдерживает сосредоточенного наблюдения и рассеивается.</p>`
      },
      system: {
        en: `<p>No roll is required as long as the character fulfills the criteria described above. So long as he remains quiet and motionless, virtually no one but another Kindred with a high enough Auspex rating will see him.</p>`,
        ru: `<p>Бросок не требуется, пока персонаж выполняет описанные выше условия. Пока он остаётся тихим и неподвижным, практически никто, кроме другого Сородича с достаточно высоким уровнем Прорицания, не сможет его увидеть.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Unseen Presence', ru: 'Незримое Присутствие' },
      illustrationAlt: {
        en: 'A crowd parts around a hooded Nosferatu in a busy station. No one looks at him.',
        ru: 'На вокзале толпа расступается перед Носферату в капюшоне. Никто его не замечает.'
      },
      description: {
        en: `<p>With experience, the vampire can move around without being seen. Shadows seem to shift to cover him, and people automatically avert their gazes as he passes by. Others move unconsciously to avoid contact with the cloaked creature; those with weak wills may even scurry away from the area in unacknowledged fear. The vampire remains ignored indefinitely unless someone deliberately seeks him out or he inadvertently reveals himself.</p>
<p>Since the vampire fully retains his physical substance, he must be careful to avoid contact with anything that may disclose his presence (knocking over a vase, bumping into someone). Even a whispered word or the scuffing of a shoe against the floor can be enough to disrupt the power.</p>`,
        ru: `<p>С опытом вампир может перемещаться, оставаясь невидимым. Тени словно сдвигаются, чтобы укрыть его, а люди автоматически отводят взгляд, когда он проходит мимо. Другие бессознательно избегают контакта с укрытым существом; обладатели слабой воли могут даже в неосознанном страхе покинуть территорию. Вампир остаётся незамеченным неопределённо долго, если только кто-то целенаправленно не начнёт его искать или он сам по неосторожности не раскроется.</p>
<p>Поскольку вампир полностью сохраняет физическую субстанцию, он должен тщательно избегать контакта с чем-либо, что может выдать его присутствие (опрокинутая ваза, столкновение с кем-либо). Даже слово, произнесённое шёпотом, или шарканье обуви по полу может оказаться достаточным, чтобы нарушить действие способности.</p>`
      },
      system: {
        en: `<p>No roll is necessary to use this power unless the character speaks, attacks, or otherwise draws attention to himself. The Storyteller should call for a <strong>Wits + Stealth</strong> roll under any circumstances that might cause the character to reveal himself. The difficulty of the roll depends on the situation; stepping on a squeaky floorboard might be a 5, while walking through a pool of water may require a 9. Other acts may require a certain number of successes; speaking quietly without giving away one's position, for instance, demands at least three successes. Upon success, the vampire, all her clothing, and objects that could fit into a pocket are concealed.</p>
<p>Some things are beyond the power of Unseen Presence to conceal. Although the character is cloaked from view while he smashes through a window, yells out, or throws someone across the room, the vampire becomes visible to all in the aftermath. Bystanders snap out of the subtle fugue in which Obfuscate put them. Worse still, each viewer can make a <strong>Wits + Awareness</strong> roll (difficulty 7); if successful, the mental haze clears completely, so those individuals recall every move the character made up until then as if he had been visible the entire time.</p>`,
        ru: `<p>Для использования этой способности бросок не требуется, если только персонаж не заговорит, не атакует или иным образом не привлечёт к себе внимание. Рассказчик должен потребовать бросок <strong>Сообразительность + Скрытность</strong> в любых обстоятельствах, которые могут привести к раскрытию персонажа. Сложность броска зависит от ситуации; наступить на скрипучую половицу может быть сложностью 5, а пройти через лужу воды может потребовать 9. Другие действия могут требовать определённого числа успехов; например, чтобы тихо заговорить, не выдав своего местоположения, необходимо не менее трёх успехов. При успехе вампир, вся его одежда и предметы, помещающиеся в кармане, остаются скрытыми.</p>
<p>Некоторые вещи находятся за пределами возможностей Незримого Присутствия. Хотя персонаж остаётся скрыт от взглядов, пока он вышибает окно, кричит или бросает кого-то через комнату, после совершения подобных действий вампир становится видимым для всех. Наблюдатели выходят из лёгкого оцепенения, в которое их погрузило Затемнение. Хуже того, каждый свидетель может совершить бросок <strong>Сообразительность + Восприимчивость</strong> (сложность 7); при успехе ментальная пелена полностью спадает, и эти люди вспоминают каждое движение персонажа так, словно он был видим всё это время.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Mask of a Thousand Faces', ru: 'Маска Тысячи Лиц' },
      description: {
        en: `<p>The vampire can influence the perception of others, causing them to see a face different from his. Although the Kindred's physical form does not change, any observer who cannot sense the truth sees whomever the vampire wishes her to see.</p>
<p>The vampire must have a firm idea of the visage he wishes to project. The primary decision is whether to create an imaginary face or to superimpose the features of another person. Manufactured features are often more difficult to compose in believable proportions, but such a disguise is easier to maintain than having to impersonate someone else. Of course, things get simpler if the Kindred borrows the face but doesn't bother with the personality.</p>`,
        ru: `<p>Вампир может влиять на восприятие окружающих, заставляя их видеть лицо, отличное от его собственного. Хотя физическая форма Сородича не меняется, любой наблюдатель, неспособный распознать истину, видит того, кого вампир желает ему показать.</p>
<p>Вампир должен иметь чёткое представление о внешности, которую желает спроецировать. Главный выбор состоит в том, создать ли воображаемое лицо или наложить черты другого человека. Вымышленные черты часто сложнее составить в правдоподобных пропорциях, но подобную маскировку легче поддерживать, чем выдавать себя за конкретную личность. Разумеется, всё становится проще, если Сородич заимствует лицо, но не утруждает себя подражанием характеру.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Performance</strong> (difficulty 7) to determine how well the disguise works. If the character tries to impersonate someone, he must get a good look at the subject before putting on the mask. The Storyteller may raise the difficulty if the character catches only a glimpse. The chart below lists the degrees of success in manufacturing another appearance. Vampires wishing to mask themselves as a person more attractive than they are must pay additional blood points equal to the difference between the vampire's Appearance rating and the Appearance of the mask.</p>`,
        ru: `<p>Игрок делает бросок <strong>Манипулирование + Исполнение</strong> (сложность 7), чтобы определить, насколько хорошо работает маскировка. Если персонаж пытается выдать себя за конкретного человека, он должен хорошо рассмотреть объект, прежде чем надевать маску. Рассказчик может повысить сложность, если персонаж лишь мельком увидел объект. Нижеприведённая таблица показывает степени успеха в создании иной внешности. Вампиры, желающие замаскироваться под более привлекательного человека, чем они сами, должны потратить дополнительные пункты крови в количестве, равном разнице между значением Внешности вампира и Внешностью маски.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Result'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'The vampire retains the same height and build, with a few slight alterations to his basic features. Nosferatu can appear as normal, albeit ugly, mortals.'],
            ['2 successes', 'He looks unlike himself; people don\'t easily recognize him or agree about his appearance.'],
            ['3 successes', 'He looks the way he wants to appear.'],
            ['4 successes', 'Complete transformation, including gestures, mannerisms, appearance, and voice.'],
            ['5 successes', 'Profound alteration (appear as the opposite sex, a vastly different age, or an extreme change of size).']
          ],
          ru: [
            ['1 успех', 'Вампир сохраняет тот же рост и телосложение с несколькими незначительными изменениями основных черт. Носферату могут выглядеть как обычные, пусть и уродливые, смертные.'],
            ['2 успеха', 'Он выглядит непохожим на себя; люди не могут легко его узнать или согласиться относительно его внешности.'],
            ['3 успеха', 'Он выглядит именно так, как хочет.'],
            ['4 успеха', 'Полная трансформация, включая жесты, манеры, внешность и голос.'],
            ['5 успехов', 'Глубокое изменение (выглядеть как представитель противоположного пола, совершенно другого возраста или радикально иного телосложения).']
          ]
        }
      },
      systemPost: {
        en: `<p>Actually posing as someone else carries its own problems. The character should know at least basic information about the individual; especially difficult deceptions (fooling a lover or close friend) require at least some familiarity with the target in order to succeed.</p>`,
        ru: `<p>Выдавать себя за конкретного человека сопряжено со своими трудностями. Персонаж должен знать хотя бы базовую информацию об индивидууме; особенно сложные обманы (обмануть возлюбленного или близкого друга) требуют по меньшей мере некоторого знакомства с целью для успеха.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Vanish from the Mind\'s Eye', ru: 'Исчезновение из Виду' },
      description: {
        en: `<p>This potent expression of Obfuscate enables the vampire to disappear from plain view. So profound is this vanishing that the immortal can fade away even if he stands directly in front of someone.</p>
<p>While the disappearance itself is quietly subtle, its impact on those who see it is anything but. Most kine panic and flee in the aftermath. Especially weak-willed individuals wipe the memory of the Kindred from their minds. Although vampires are not shaken so easily, even Kindred may be momentarily surprised by a sudden vanishing.</p>`,
        ru: `<p>Это мощное проявление Затемнения позволяет вампиру исчезнуть на виду у всех. Исчезновение настолько глубоко, что бессмертный может раствориться, даже стоя прямо перед кем-либо.</p>
<p>Хотя само исчезновение тихо и незаметно, его воздействие на тех, кто его наблюдает, далеко не таково. Большинство смертных впадают в панику и спасаются бегством. Особенно слабовольные индивидуумы стирают само воспоминание о Сородиче из своего сознания. Хотя вампиров потрясти не так легко, даже Сородичи могут быть на мгновение застигнуты врасплох внезапным исчезновением.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Charisma + Stealth</strong>; the difficulty equals the target's <strong>Wits + Alertness</strong> (use the highest total in the group if the character disappears in front of a crowd). With three or fewer successes, the character fades but does not vanish, becoming an indistinct, ghostlike figure. With more than three, he disappears completely. If the player scores more successes than an observer's Willpower rating, that person forgets that the vampire was there in the first place.</p>
<p>Tracking the character accurately while he appears ghostlike requires a <strong>Perception + Alertness</strong> roll (difficulty 8). A successful roll means the individual can interact normally with the vampire (although the Kindred looks like a profoundly disturbing ghostly shape). A failed roll results in a +2 difficulty modifier (maximum 10) when attempting to act upon, or interact with, the vampire. The Storyteller may call for new observation checks if the vampire moves to an environment in which he's difficult to see (heads into shadows, crosses behind an obstacle, proceeds through a crowd). When fully invisible, the vampire is handled as described under Unseen Presence.</p>
<p>A person subject to the vanishing makes a <strong>Wits + Courage</strong> roll (mortals at difficulty 9, vampires at difficulty 5). A successful roll means the individual reacts immediately (although after the vampire performs his action for that turn); failure means the person stands uncomprehending for two turns while her mind tries to make sense of what she just experienced.</p>`,
        ru: `<p>Игрок делает бросок <strong>Харизма + Скрытность</strong>; сложность равна <strong>Сообразительности + Внимательности</strong> цели (если персонаж исчезает перед толпой, используйте наивысшую сумму в группе). При трёх или менее успехах персонаж бледнеет, но не исчезает, становясь нечётким, призрачным силуэтом. При более чем трёх он исчезает полностью. Если игрок набирает больше успехов, чем значение Силы Воли наблюдателя, этот человек забывает, что вампир вообще когда-либо там был.</p>
<p>Чтобы точно отслеживать персонажа, пока тот выглядит призрачным, требуется бросок <strong>Восприятие + Внимательность</strong> (сложность 8). Успешный бросок означает, что индивидуум может нормально взаимодействовать с вампиром (хотя Сородич выглядит как крайне пугающий призрачный силуэт). Неудачный бросок приводит к модификатору +2 к сложности (максимум 10) при попытках воздействовать на вампира или взаимодействовать с ним. Рассказчик может потребовать новые проверки наблюдательности, если вампир перемещается в среду, в которой его трудно разглядеть (уходит в тени, скрывается за препятствием, движется сквозь толпу). Будучи полностью невидимым, вампир описывается по правилам Незримого Присутствия.</p>
<p>Человек, ставший свидетелем исчезновения, совершает бросок <strong>Сообразительность + Смелость</strong> (смертные при сложности 9, вампиры при сложности 5). Успешный бросок означает, что индивидуум реагирует немедленно (хотя и после того, как вампир выполнит своё действие на этом ходу); неудача означает, что человек стоит в недоумении два хода, пока его разум пытается осмыслить произошедшее.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Cloak the Gathering', ru: 'Покров Собрания' },
      description: {
        en: `<p>At this degree of power, the vampire may extend his concealing abilities to cover an area. The immortal may use any Obfuscate power upon those nearby as well as upon himself, if he wishes.</p>
<p>Any protected person who compromises the cloak exposes himself to view. Further, if the one who invokes the power gives himself away, the cloak falls from everyone. This power is particularly useful if the vampire needs to bring his retinue through a secure location without drawing the notice of others.</p>`,
        ru: `<p>На этом уровне мастерства вампир может распространить свои способности сокрытия, чтобы покрыть целую область. Бессмертный может применить любую способность Затемнения к находящимся поблизости, равно как и к себе самому, если пожелает.</p>
<p>Любой укрытый человек, который нарушит покров, оказывается на виду. Кроме того, если тот, кто призвал способность, раскроет себя, покров спадает со всех. Эта способность особенно полезна, когда вампиру необходимо провести свою свиту через охраняемое место, не привлекая внимания.</p>`
      },
      system: {
        en: `<p>The character may conceal one extra individual for each dot of Stealth he possesses. He may bestow any single Obfuscate power at a given time to the group. While the power applies to everyone under the character's cloak, his player need only make a single roll. Each individual must follow the requirements described under the relevant Obfuscate power to remain under its effect; any person who fails to do so loses the cloak's protection, but doesn't expose the others. Only if the vampire himself errs does the power drop for everyone.</p>`,
        ru: `<p>Персонаж может скрыть одного дополнительного индивидуума за каждую точку Скрытности, которой обладает. Он может наделить группу любой одной способностью Затемнения в данный момент времени. Хотя способность применяется ко всем, находящимся под покровом персонажа, его игроку достаточно совершить лишь один бросок. Каждый индивидуум должен соблюдать требования, описанные в соответствующей способности Затемнения, чтобы оставаться под действием эффекта; любой, кто не выполнит их, теряет защиту покрова, но не раскрывает остальных. Лишь если ошибётся сам вампир, способность спадает со всех.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Conceal', ru: 'Сокрытие' },
      description: {
        en: `<p>The vampire may mask an inanimate object up to the size of a house (Obfuscate cannot be used to disguise inanimate objects without the use of this power). If the object is hidden, so are all of its contents. While Conceal is in effect, passersby walk around the concealed object as if it were still visible, but refuse to acknowledge that they are making any kind of detour.</p>`,
        ru: `<p>Вампир может скрыть неодушевлённый предмет размером вплоть до дома (без этой способности Затемнение нельзя использовать для маскировки неодушевлённых предметов). Если предмет скрыт, скрыто и всё его содержимое. Пока действует Сокрытие, прохожие обходят скрытый предмет, словно он по-прежнему виден, но отказываются признавать, что совершают какой-либо обход.</p>`
      },
      system: {
        en: `<p>In order to activate this power, a character must be within about 30 feet (approximately 10 meters) of the object to be concealed and the item must hold some personal significance for him. The Conceal power functions as Unseen Presence for purposes of detection, as well as the duration and durability of the disguise.</p>
<p>Conceal can be used on a vehicle in which the character is traveling. In this instance, traffic patterns seem to flow around the vehicle, and accidents are actually less likely as other drivers subconsciously maneuver away from the concealed auto. A police radar gun still registers a speeding car masked in this fashion, but the officer behind the gun is disinclined to make a traffic stop of the phantom blip. Using Conceal on aircraft is problematic, as the power's range generally doesn't extend far enough to cover air traffic controllers and the like.</p>`,
        ru: `<p>Чтобы активировать эту способность, персонаж должен находиться примерно в 10 метрах от скрываемого предмета, и предмет должен иметь для него определённое личное значение. Способность Сокрытия действует как Незримое Присутствие в отношении обнаружения, а также длительности и устойчивости маскировки.</p>
<p>Сокрытие можно использовать на транспортном средстве, в котором едет персонаж. В этом случае дорожное движение, кажется, обтекает автомобиль, и аварии на самом деле становятся менее вероятными, поскольку другие водители подсознательно маневрируют в сторону от скрытой машины. Полицейский радар по-прежнему фиксирует скрытый таким образом автомобиль, превышающий скорость, но офицер за радаром не склонен останавливать фантомную отметку. Использование Сокрытия на воздушных судах проблематично, поскольку радиус действия способности, как правило, недостаточен, чтобы охватить авиадиспетчеров и им подобных.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Mind Blank', ru: 'Пустота Разума' },
      description: {
        en: `<p>A vampire with this power is able to shrug off telepathic contact, easily withstanding invasive probes of her mind.</p>`,
        ru: `<p>Вампир, обладающий этой способностью, может отторгать телепатический контакт, с лёгкостью выдерживая инвазивные зондирования своего разума.</p>`
      },
      system: {
        en: `<p>Any attempt to read or probe the character's mind first requires a successful <strong>Perception + Empathy</strong> roll (difficulty equal to the character's <strong>Wits + Stealth</strong>). Even if a potential intruder does succeed, his dice pool for the attempt is then limited to the number of successes he scored on the initial roll.</p>`,
        ru: `<p>Любая попытка прочитать или прощупать разум персонажа сначала требует успешного броска <strong>Восприятие + Эмпатия</strong> (сложность равна <strong>Сообразительности + Скрытности</strong> персонажа). Даже если потенциальный вторженец преуспеет, его запас кубиков для попытки ограничивается числом успехов, набранных при начальном броске.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Soul Mask', ru: 'Маска Души' },
      description: {
        en: `<p>In addition to concealing her form, a vampire who has developed Soul Mask is able to conceal her aura. She may display whatever combination of colors and shades she wishes, or may appear to have no aura whatsoever. This power is of particular use to those of elder Generation who have reached such heights of power through diablerie.</p>`,
        ru: `<p>Помимо сокрытия своего облика, вампир, овладевший Маской Души, способен скрывать свою ауру. Он может демонстрировать любое сочетание цветов и оттенков по своему желанию или казаться лишённым ауры вовсе. Эта способность особенно полезна тем старейшинам, кто достиг подобных высот могущества через диаблери.</p>`
      },
      system: {
        en: `<p>The use of this power allows the projection of only one aura (or lack thereof) — the vampire chooses the precise colors to be displayed when she first develops Soul Mask. If the character has no experience with the use of Aura Perception, she may not choose an alternate aura, as she has no idea what one would look like, though she can still choose to display no aura whatsoever. Soul Mask can be bought multiple times, if desired, in order to give a vampire multiple alternate auras from which to choose.</p>
<p>Unless the player states otherwise, Soul Mask is always in effect. If the character has bought Soul Mask two or more times, her "default" aura displayed is the first one she learned.</p>`,
        ru: `<p>Использование этой способности позволяет проецировать лишь одну ауру (или её отсутствие) — вампир выбирает точные цвета для отображения, когда впервые осваивает Маску Души. Если персонаж не имеет опыта использования Восприятия Ауры, он не может выбрать альтернативную ауру, поскольку не знает, как она выглядит, хотя по-прежнему может решить не демонстрировать никакой ауры вовсе. Маску Души можно приобретать многократно, если желательно, чтобы у вампира было несколько альтернативных аур на выбор.</p>
<p>Если игрок не заявит иное, Маска Души действует постоянно. Если персонаж приобрёл Маску Души два или более раз, его «стандартная» демонстрируемая аура — та, которую он освоил первой.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Cache', ru: 'Тайник' },
      description: {
        en: `<p>Most Obfuscate powers require the individual using them to be within a short distance of the subjects of the concealment. Cache extends this range considerably, allowing an elder with this power to leave people or objects safely hidden while he goes about his business elsewhere.</p>`,
        ru: `<p>Большинство способностей Затемнения требуют, чтобы использующий их индивидуум находился на небольшом расстоянии от объектов сокрытия. Тайник значительно расширяет этот радиус, позволяя старейшине, владеющему этой способностью, оставлять людей или предметы надёжно скрытыми, пока он занимается своими делами в другом месте.</p>`
      },
      system: {
        en: `<p>A character must be within the normal required distance to initiate an Obfuscate power. Once this is done, the player spends a Willpower point, which activates Cache on top of the already functioning use of the Discipline. The concealment will now remain in effect as long as the vampire is within a distance equal to his <strong>Wits + Stealth</strong> in miles (or one and a half times that in kilometers) from the object or person he wishes to conceal. The enhanced concealment fades at the next sunrise, or breaks (as always) if the Obfuscate subject reveals himself.</p>`,
        ru: `<p>Персонаж должен находиться в пределах обычной необходимой дистанции, чтобы инициировать способность Затемнения. После этого игрок тратит пункт Силы Воли, что активирует Тайник поверх уже действующего использования Дисциплины. Сокрытие теперь остаётся в силе, пока вампир находится на расстоянии, равном его значению <strong>Сообразительности + Скрытности</strong> в милях (примерно полтора раза от этого значения в километрах) от предмета или индивидуума, которого он желает скрыть. Усиленное сокрытие рассеивается на следующем рассвете или нарушается (как обычно), если объект Затемнения раскрывает себя.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Veil of Blissful Ignorance', ru: 'Завеса Блаженного Неведения' },
      description: {
        en: `<p>This power's development is attributed to the Malkavians, but many Nosferatu have also found it to be highly useful. The Veil of Blissful Ignorance allows a vampire to Obfuscate an unwilling victim, removing him from the notice of others. Some Nosferatu use this power to teach a humbling lesson to individuals who take the presence and aid of others for granted, while others utilize it to remove an essential member of a group in the midst of a crisis.</p>`,
        ru: `<p>Разработка этой способности приписывается Малкавиан, однако многие Носферату также нашли её крайне полезной. Завеса Блаженного Неведения позволяет вампиру наложить Затемнение на жертву против её воли, убирая её из поля зрения окружающих. Некоторые Носферату используют эту способность, чтобы преподать урок смирения тем, кто воспринимает присутствие и помощь других как должное, в то время как другие применяют её, чтобы устранить ключевого члена группы в разгар кризиса.</p>`
      },
      system: {
        en: `<p>The character must touch the victim to activate this power. The player spends a blood point and rolls <strong>Wits + Stealth</strong> (difficulty equals the victim's <strong>Appearance + 3</strong>). If the roll is a success, the victim is subject to the effects of Vanish From the Mind's Eye for a length of time determined by the number of successes the player rolls.</p>`,
        ru: `<p>Персонаж должен коснуться жертвы, чтобы активировать эту способность. Игрок тратит пункт крови и делает бросок <strong>Сообразительность + Скрытность</strong> (сложность равна <strong>Внешности</strong> жертвы + 3). При успешном броске жертва подвергается эффектам Исчезновения из Виду на срок, определяемый количеством набранных игроком успехов.</p>`
      },
      table: {
        headers: { en: ['Successes', 'Duration'], ru: ['Кол-во Успехов', 'Эффект'] },
        rows: {
          en: [
            ['1 success', 'Three turns'],
            ['2 successes', 'One minute (20 turns)'],
            ['3 successes', '15 minutes'],
            ['4 successes', 'One hour'],
            ['5 successes', 'One night']
          ],
          ru: [
            ['1 успех', 'Три хода'],
            ['2 успеха', 'Одна минута (20 ходов)'],
            ['3 успеха', '15 минут'],
            ['4 успеха', 'Один час'],
            ['5 успехов', 'Одна ночь']
          ]
        }
      },
      systemPost: {
        en: `<p>The victim of Veil of Blissful Ignorance does not necessarily know that he is under the effect of this power. He is only aware that everyone around him has suddenly begun acting as if he were not there. The victim cannot break this effect, even with violence; if he attacks someone, the target ascribes the act to the visible individual nearest to him. More than one fatal brawl has been incited by this side-effect. The Veil persists even if the vampire who activated it leaves the area.</p>
<p>Curiously enough, Veil of Blissful Ignorance can never be used on anyone who is ready and willing to accept its effects.</p>`,
        ru: `<p>Жертва Завесы Блаженного Неведения не обязательно осознаёт, что находится под воздействием этой способности. Она лишь замечает, что все вокруг внезапно начали вести себя так, словно её не существует. Жертва не может разрушить этот эффект, даже при помощи насилия; если она атакует кого-либо, цель приписывает это действие ближайшему видимому индивидууму. Не одна смертельная драка была спровоцирована этим побочным эффектом. Завеса сохраняется, даже если вампир, активировавший её, покидает территорию.</p>
<p>Любопытно, что Завесу Блаженного Неведения невозможно применить к тому, кто готов и согласен принять её воздействие.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Old Friend', ru: 'Старый Друг' },
      description: {
        en: `<p>Many elder Nosferatu have made reputations for omniscience with the secrets they learn through creative uses of this power. A variation of Mask of a Thousand Faces, Old Friend allows a vampire to probe a subject's subconscious and take the semblance of the individual whom that victim trusts over anyone else. Someone using this power does not appear as someone who the victim is frightened of or awed by, but rather someone to whom the victim feels comfortable revealing intimate secrets. Old Friend doesn't necessarily make its user appear as someone who is still among the living; a long-dead friend or relative is just as likely, and in such cases the subject remembers the encounter as a dream or a ghostly visitation.</p>`,
        ru: `<p>Многие старейшины Носферату снискали себе репутацию всеведущих благодаря тайнам, которые они узнают при изобретательном использовании этой способности. Являясь разновидностью Маски Тысячи Лиц, Старый Друг позволяет вампиру проникнуть в подсознание индивидуума и принять облик того, кому жертва доверяет больше всех на свете. Использующий эту способность выглядит не как тот, кого жертва боится или перед кем благоговеет, а как тот, кому жертва без колебаний доверяет самые сокровенные тайны. Старый Друг не обязательно заставляет своего пользователя выглядеть как живой человек; давно умерший друг или родственник столь же вероятен, и в таких случаях жертва запоминает встречу как сон или призрачное видение.</p>`
      },
      system: {
        en: `<p>The player rolls <strong>Manipulation + Subterfuge</strong> (difficulty equal to the victim's <strong>Perception + Alertness</strong> or Awareness, maximum 10). The more successes, the more convincing the impersonation. This power only affects one victim at a time; other observers see the vampire as she truly is, unless she also establishes a Mask of a Thousand Faces in addition to using Old Friend.</p>`,
        ru: `<p>Игрок делает бросок <strong>Манипулирование + Хитрость</strong> (сложность равна <strong>Восприятию + Внимательности</strong> или Восприимчивости жертвы, максимум 10). Чем больше успехов, тем убедительнее перевоплощение. Эта способность воздействует лишь на одну жертву за раз; другие наблюдатели видят вампира таким, каков он есть на самом деле, если только он не применяет также Маску Тысячи Лиц помимо Старого Друга.</p>`
      }
    },
    {
      level: 9, dots: '••••• ••••',
      name: { en: 'Create Name', ru: 'Создание Личности' },
      description: {
        en: `<p>Some Toreador call this power the ultimate development of method acting. Create Name allows a character to create a completely new identity; face, speech pattern, aura, even thought processes are constructed according to the vampire's desired identity. The power can be used to impersonate an existing individual, or it can project the semblance of a completely fictional identity with perfect accuracy.</p>`,
        ru: `<p>Некоторые Тореадор называют эту способность высшим достижением актёрского перевоплощения. Создание Личности позволяет персонажу сотворить совершенно новую идентичность: лицо, манера речи, аура, даже мыслительные процессы конструируются в соответствии с желаемой вампиром личностью. Эта способность может использоваться для подражания существующему индивидууму или для проецирования облика полностью вымышленной личности с безупречной точностью.</p>`
      },
      system: {
        en: `<p>A vampire working with Create Name must spend three hours a night in relatively uninterrupted quiet to establish a new personality by means of this power. The player makes an extended roll of <strong>Intelligence + Subterfuge</strong> (difficulty 8), one roll per night. A total of 20 successes are necessary to construct a new identity, while a botch removes five successes from the vampire's total. Once a new identity has been successfully created, however, the character can step into it at any time without any sort of roll. Any outside observer without Auspex 9 or the equivalent sees the artificial identity. The character's face, aura, Nature, Demeanor, even thoughts and Psychological Merits and Flaws all appear to be those of the persona selected and crafted by the character.</p>
<p>The only way to pierce this disguise, other than Auspex 9, is to notice any discrepancies between the assumed identity and the Abilities it logically ought to possess. A character with no dots in Medicine should have a hard time pulling off a created identity as a neurosurgeon, for example. The Storyteller should make a secret roll of <strong>Perception + Alertness</strong> (difficulty 9) for each character who should catch a slip made by the impostor.</p>`,
        ru: `<p>Вампир, работающий с Созданием Личности, должен проводить три часа за ночь в относительно непрерывной тишине, чтобы сформировать новую личность при помощи этой способности. Игрок совершает продолжительный бросок <strong>Интеллект + Хитрость</strong> (сложность 8), один бросок за ночь. Для создания новой личности необходимо набрать в общей сложности 20 успехов, в то время как провал убирает пять успехов из общей суммы вампира. Однако после успешного создания новой личности персонаж может войти в неё в любой момент без какого-либо броска. Любой сторонний наблюдатель без Прорицания 9 или его эквивалента видит искусственную идентичность. Лицо, аура, Натура, Маска, даже мысли и Психологические Достоинства и Недостатки персонажа — все они выглядят как принадлежащие личности, выбранной и созданной персонажем.</p>
<p>Единственный способ проникнуть сквозь эту маскировку, помимо Прорицания 9, — заметить несоответствия между принятой личностью и способностями, которыми она логически должна обладать. Персонажу без единой точки в Медицине будет непросто убедительно изобразить нейрохирурга, к примеру. Рассказчик должен совершить тайный бросок <strong>Восприятие + Внимательность</strong> (сложность 9) за каждого персонажа, который мог бы заметить промах самозванца.</p>`
      }
    }
  ]
});
