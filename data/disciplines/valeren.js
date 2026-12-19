// valeren: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('valeren', {
  name: { en: 'Valeren', ru: 'Валерен' },
  clans: { en: 'Salubri Antitribu, Wu Zao', ru: 'Салюбри-антитрибу, У Цзао' },
  description: {
    en: `<p>Valeren is a warrior’s Discipline, a holdover from the nights when warrior Salubri acted as noble fighters and Kindred knights. The Discipline is still applicable to the modern nights, but the Salubri antitribu put it to decidedly more vicious ends.</p>
<p>Like Obeah, Valeren imparts its practitioners with the fabled third eye of Saulot. The third eye appears at the time the vampire masters the second level of Valeren. The precise nature and purpose of the eye are all but unknown to vampires outside the Salubri antitribu. Some suspect the eye grants them sight beyond sight, while others venture that the eye allows them to see the infernal taint in the non-Sabbat Salubri themselves.</p>`,
    ru: `<p>Валерен — Дисциплина воинов, пережиток тех ночей, когда Салюбри-воители были благородными бойцами и рыцарями среди Сородичей. Дисциплина применима и в современные ночи, но Салюбри-антитрибу обращают её к куда более жестоким целям.</p>
<p>Как и Обеа, Валерен даёт своим адептам легендарный третий глаз Саулота. Третий глаз появляется, когда вампир осваивает второй уровень Валерена. Точная природа и назначение глаза почти неизвестны вампирам за пределами Салюбри-антитрибу. Одни подозревают, что глаз даёт им зрение за пределами зрения, другие предполагают, что он позволяет им видеть инфернальную скверну в самих Салюбри, не принадлежащих к Шабашу.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Sense Vitality', ru: 'Чувство Жизненной Силы' },
      description: {
        en: `<p>A healer learns a subject’s illnesses to cure them. The Salubri antitribu, however, learn how close to death a target is so that they may hasten the process.</p>`,
        ru: `<p>Целитель узнаёт о болезнях субъекта, чтобы излечить их. Салюбри-антитрибу же узнают, насколько цель близка к смерти, чтобы ускорить этот процесс.</p>`
      },
      system: {
        en: `<p>This power works identically to the <a href="disciplines.html#obeah/sense-vitality">Obeah power of the same name</a>.</p>`,
        ru: `<p>Эта сила действует так же, как <a href="disciplines.html#obeah/sense-vitality">одноимённая сила Обеа</a>.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Anesthetic Touch', ru: 'Обезболивающее Касание' },
      description: {
        en: `<p>The Salubri antitribu can ameliorate a subject’s pain, allowing him to bolster a ghoul’s effectiveness in combat. This power can also put a mortal to sleep, which has obvious applications for escaping human scrutiny (though the Fury is probably just as likely to kill the mortal in question).</p>`,
        ru: `<p>Салюбри-антитрибу может облегчить боль субъекта, повышая боеспособность гуля. Эта сила может также усыпить смертного, что очевидно полезно, чтобы ускользнуть от людского внимания (хотя Фурия с той же вероятностью может просто убить этого смертного).</p>`
      },
      system: {
        en: `<p>This power works identically to the <a href="disciplines.html#obeah/anesthetic-touch">Obeah power of the same name</a>.</p>`,
        ru: `<p>Эта сила действует так же, как <a href="disciplines.html#obeah/anesthetic-touch">одноимённая сила Обеа</a>.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Burning Touch', ru: 'Жгучее Касание' },
      description: {
        en: `<p>The character’s hands bring searing pain, as though the target is being burnt with red-hot metal. Although the power does not inflict actual damage, prolonged or repeated exposure can be enough to traumatize a victim. This power works extremely well as a torture method.</p>`,
        ru: `<p>Руки персонажа несут обжигающую боль, будто цель жгут раскалённым металлом. Хотя сила не наносит настоящего урона, долгое или повторяющееся воздействие может травмировать жертву. Эта сила прекрасно подходит для пыток.</p>`
      },
      system: {
        en: `<p>The vampire must touch his subject for this power to take effect, and the effects diminish rapidly after he removes his hand. The player spends at least one blood point to activate this power, and each blood point spent reduces the victim’s dice pools by two while the Fury is in contact with the victim. This power is often used for interrogation or torture, wearing down the subject’s resistance and rendering him much more tractable.</p>`,
        ru: `<p>Чтобы сила подействовала, вампир должен коснуться субъекта, и эффект быстро слабеет, когда он убирает руку. Игрок тратит хотя бы один пункт крови, чтобы активировать силу, и каждый потраченный пункт крови снижает пулы кубиков жертвы на два, пока Фурия касается её. Эту силу часто применяют для допросов или пыток, подтачивая сопротивление субъекта и делая его гораздо сговорчивее.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Armor of Caine’s Fury', ru: 'Доспех Ярости Каина' },
      illustrationAlt: {
        en: 'A sword strikes the crimson halo around a three-eyed Salubri warrior’s shoulder, sending sparks across the ruined church.',
        ru: 'Клинок ударяется о багровый ореол у плеча трёхглазой воительницы Салюбри. По разрушенной церкви разлетаются искры.'
      },
      description: {
        en: `<p>The Salubri antitribu is surrounded by a shining, crimson halo. This phantom armor protects the vampire against most physical injury, as well as against Rötschreck.</p>`,
        ru: `<p>Салюбри-антитрибу окружает сияющий багровый ореол. Этот призрачный доспех защищает вампира от большинства физических повреждений, а также от Рётшрека.</p>`
      },
      system: {
        en: `<p>The player spends one blood point and rolls <strong>Stamina + Melee</strong> (difficulty 7). For each success, the character gains one point of armor protection against bashing and lethal damage, to a maximum of five points of protection. Additionally, for every two successes rolled, she gains an additional die to resist Rötschreck from the effects of battle (but not fire or sunlight). This power works for one scene.</p>`,
        ru: `<p>Игрок тратит один пункт крови и бросает <strong>Выносливость + Ближний бой</strong> (сложность 7). Каждый успех даёт персонажу одно очко брони против ударного и летального урона, максимум пять. Кроме того, за каждые два успеха он получает дополнительный кубик для сопротивления Рётшреку от боевых эффектов (но не от огня или солнечного света). Сила действует одну сцену.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Vengeance of Samiel', ru: 'Месть Самиэля' },
      description: {
        en: `<p>The Salubri antitribu strikes his foe with superhuman accuracy and strength, as his third eye opens and changes to a furious, icy blue. Some Furies invoke the names of ancient Salubri warriors, while others simply close their normal eyes and let Samiel guide their hands.</p>`,
        ru: `<p>Салюбри-антитрибу поражает врага с нечеловеческой точностью и силой: его третий глаз открывается и становится яростно-ледяным голубым. Одни Фурии призывают имена древних воителей Салюбри, другие просто закрывают обычные глаза и позволяют Самиэлю направлять их руки.</p>`
      },
      system: {
        en: `<p>This power costs three blood points. Any single attack made by the vampire automatically hits the target as mystic forces guide the blow. Attacks made in this manner may not be dodged, though they may be blocked, parried, and soaked as normal. The blow strikes as if the Salubri antitribu had succeeded with all of his <strong>Dexterity + Melee</strong> or Brawling dice pool (which makes for significant damage). This power may be used only once per turn, and only then the Salubri antitribu’s sole action is the attack. Additionally, this power does not work for ranged weapons; only bare hands or melee weapons.</p>`,
        ru: `<p>Эта сила стоит три пункта крови. Любая одна атака вампира автоматически попадает в цель: удар направляют мистические силы. От таких атак нельзя уклониться, хотя их можно блокировать, парировать и поглощать как обычно. Удар засчитывается так, будто Салюбри-антитрибу получил успехи на всех кубиках своего пула <strong>Ловкость + Ближний бой</strong> или Борьбы (что даёт немалый урон). Силу можно применять лишь раз за ход, и только если атака — единственное действие Салюбри-антитрибу. Кроме того, сила не действует с дистанционным оружием — только голыми руками или оружием ближнего боя.</p>`
      }
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Blissful Agony', ru: 'Блаженная Агония' },
      description: {
        en: `<p>The vampire may cause pain with a mere touch, as per Burning Touch, but this pain lingers and swells even after the Fury has removed her hand. It is believed that this power was originally used to acclimate warrior Salubri to the pain they would experience in battle, but among the Sabbat Salubri, Blissful Agony has been turned to more brutal uses. If applied with enough intensity, Blissful Agony can drive vampires to the point of frenzy, incapacitate Lupines, and even kill mortals outright.</p>`,
        ru: `<p>Вампир может причинять боль одним прикосновением, как Жгучим Касанием, но эта боль остаётся и нарастает даже после того, как Фурия убрала руку. Считается, что изначально эту силу применяли, чтобы приучить Салюбри-воителей к боли, которую они испытают в бою, но у Салюбри Шабаша Блаженная Агония нашла куда более жестокое применение. При достаточной силе Блаженная Агония может довести вампиров до Безумия, вывести из строя люпинов и даже сразу убить смертных.</p>`
      },
      system: {
        en: `<p>The player makes a Willpower roll (difficulty 8) and spends a blood point. The power lasts for one scene, though this duration may be prolonged if the Salubri antitribu wishes by making a subsequent Willpower roll (though no additional blood points need be spent). The character must touch her subject for the power to take effect initially.</p>
<p>At the vampire’s option, she may cause actual physical damage to the victim at the rate of one health level per blood point spent, though touch must be maintained for this to happen. Damage to vampires and other supernatural creatures in this fashion vanishes at the next sunset, but mortals must heal the damage normally. This damage is considered lethal damage, and mortals may not soak it (though vampires and other supernatural entities may).</p>
<p>To induce frenzy in a victim, the Fury must cause damage in excess of the subject’s Willpower. At that point, the subject must make a Willpower roll (difficulty 6) or succumb to frenzy.</p>`,
        ru: `<p>Игрок совершает бросок Силы Воли (сложность 8) и тратит пункт крови. Сила действует одну сцену, хотя Салюбри-антитрибу может по желанию продлить её следующим броском Силы Воли (дополнительные пункты крови тратить не нужно). Чтобы сила подействовала изначально, персонаж должен коснуться субъекта.</p>
<p>По желанию вампир может наносить жертве настоящий физический урон — один уровень здоровья за каждый потраченный пункт крови, но для этого нужно не прерывать касание. Такой урон у вампиров и других сверхъестественных существ исчезает со следующим закатом, а смертные должны залечивать его как обычно. Этот урон считается летальным, и смертные не могут его поглощать (хотя вампиры и другие сверхъестественные существа могут).</p>
<p>Чтобы вызвать у жертвы Безумие, Фурия должна нанести урон, превышающий Силу Воли субъекта. Тогда субъект должен совершить бросок Силы Воли (сложность 6), иначе впадает в Безумие.</p>`
      }
    }
  ]
});
