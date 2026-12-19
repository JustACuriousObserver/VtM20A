// potence: Discipline data, loaded by disciplines.html when the Discipline is opened.
registerDiscipline('potence', {
  name: { en: 'Potence', ru: 'Могущество' },
  clans: { en: 'Brujah, Giovanni, Lasombra, Nosferatu', ru: 'Бруха, Джованни, Ласомбра, Носферату' },
  bloodlines: { en: 'Angellis Ater, Blood Brothers, Brujah Antitribu, Gargoyles, Lamia, Lasombra Antitribu, Nosferatu Antitribu, True Brujah, Warrior Setites', ru: 'Ангеллис Атер, Братья Крови, Бруха-антитрибу, Горгульи, Истинные Бруха, Ламии, Ласомбра-антитрибу, Носферату-антитрибу, Сетиты-воины' },
  description: {
    en: `<p>Kindred endowed with Potence possess unnatural strength. This Discipline enables vampires to leap massive distances, lift tremendous weights, and strike opponents with brutal force. Even low ranks of this power can give Kindred physical power beyond mortal bounds. More powerful Kindred can leap so far that they appear to be flying, toss cars like soda cans, and punch through walls like cardboard. While the more subtle mental Disciplines can be awe-inspiring, the brutal effectiveness of Potence is formidable in its own right.</p>
<p>The <strong>Brujah</strong>, <strong>Giovanni</strong>, <strong>Lasombra</strong>, and <strong>Nosferatu</strong> are naturally gifted with this Discipline, but members of other Clans often make a point to find someone who can teach them the awesome power of Potence.</p>
<p><strong>System:</strong> Each dot that the vampire has in Potence adds one die to all Strength-related dice rolls. Further, the player can spend one blood point and change his Potence dice into an equal number of automatic successes to all Strength-related rolls for the turn. In melee and brawling combat, successes from Potence (either rolled or automatic) are applied to the damage roll results.</p>`,
    ru: `<p>Вампиры, владеющие этой Дисциплиной, наделены сверхъестественной силой. Могущество позволяет вампирам прыгать на гигантские расстояния, поднимать огромный вес и бить противников с ужасающей силой. Даже самые низкие уровни этой способности даруют Сородичу физическую мощь, превосходящую возможности смертного. А более могущественные бессмертные прыгают так далеко, что кажутся летающими, бросают машины, как пивные жестянки, и пробивают стены, словно картонку. Если ментальные Дисциплины вызывают благоговение, то грубая сила Могущества внушает уважение сама по себе.</p>
<p>Кланы <strong>Бруха</strong>, <strong>Джованни</strong>, <strong>Ласомбра</strong> и <strong>Носферату</strong> наделены этой Дисциплиной от природы, однако представители других кланов нередко ищут того, кто мог бы обучить их этой великолепной силе.</p>
<p><strong>Система:</strong> Каждый пункт Могущества автоматически добавляет один кубик ко всем броскам, связанным с Силой. Кроме того, игрок может потратить пункт крови и использовать пункты Могущества как автоматические успехи во всех бросках, связанных с Силой, в этом ходу. В рукопашном бою и бою на холодном оружии успехи (как автоматические, так и от дополнительных кубиков) добавляются к результатам броска повреждений.</p>`
  },
  specialSection: {
    title: {
      en: 'Potence 6+ — Elder Powers',
      ru: 'Могущество 6+ — Способности Старейшин'
    },
    content: {
      en: `<p>While flesh and blood have their limits, undead sinews and vitae have a bit more latitude when it comes to feats of strength. Vampires who are close to Caine in descent are sometimes capable of strength-based maneuvers that awe even other vampires. A product of blood and will as much as of muscle and bone, mastery of Potence gives a vampire the ability to do far more than just lift progressively heavier objects — if the vampire himself is willing to learn an alternate way.</p>
<p>Advanced Potence powers can be purchased in the same fashion as advanced Celerity or Fortitude powers: a character can choose to learn an alternate power instead of advancing along the Discipline's normal progression, and can later go back and re-purchase what he's missed.</p>`,
      ru: `<p>Плоть и кровь имеют свои пределы, но немёртые сухожилия и Витэ обладают большей свободой действий, когда дело доходит до проявлений силы. Вампиры, близкие по происхождению к Каину, иногда способны на проявления силы, которые поражают даже других вампиров. Будучи продуктом крови и воли в той же мере, что и мышц и костей, овладение Могуществом даёт вампиру способность делать гораздо больше, чем просто поднимать всё более тяжёлые предметы — если сам вампир готов освоить альтернативный путь.</p>
<p>Продвинутые способности Могущества можно приобрести так же, как и улучшенные способности Стремительности или Стойкости: персонаж может выбрать изучение альтернативной способности вместо обычного продвижения по Дисциплине, а затем вернуться и приобрести то, что пропустил.</p>`
    }
  },
  powers: [
    {
      level: 6, dots: '••••• •',
      name: { en: 'Imprint', ru: 'Оттиск' },
      description: {
        en: `<p>A vampire with extensive knowledge of Potence can squeeze very, very hard. As a matter of fact, she can squeeze (or press, or push) so hard that she can leave an imprint of her fingers or hand in any hard surface up to and including solid steel. A use of Imprint can simply serve as a threat, or it can be used, for example, to dig handholds into sheer surfaces for purposes of climbing.</p>`,
        ru: `<p>Вампир с углублённым знанием Могущества умеет сдавливать очень, очень сильно. По сути, он способен сдавить (или сжать, или надавить) настолько сильно, что может оставить оттиск своих пальцев или руки на очень твёрдой поверхности, вплоть до крепкой стали. Оттиск способен служить в качестве угрозы или использоваться, например, для выдавливания опор на гладких поверхностях при лазании.</p>`
      },
      system: {
        en: `<p>Imprint requires a point of blood to activate. The power remains active for the duration of a scene. The depth of the imprint the vampire creates is up to the Storyteller — decisions should take into account how much force the vampire can bring to bear, the toughness of the material, and its thickness. If the object the vampire grasps is thin enough, at the Storyteller's discretion, the vampire might simply be able to push through it (in the case of a wall) or tear it off (in the case of a spear or pipe).</p>`,
        ru: `<p>Для активации «Оттиска» требуется трата пункта крови. Способность остаётся активной до конца сцены. Глубина отпечатков, оставляемых с помощью «Оттиска», остаётся на усмотрение Рассказчика — решение следует принимать в соответствии с тем, сколько силы вампир может приложить, с прочностью материала и его толщиной. Если объект, который хватает вампир, достаточно тонок, по выбору Рассказчика вампир может просто продавить его насквозь (если это стена) или оторвать его (если это прут или труба).</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Earthshock', ru: 'Сотрясение Земли' },
      illustrationAlt: {
        en: 'A Brujah punches the cobblestones. Across the square the impact throws a car into the air.',
        ru: 'Бруха бьёт кулаком по мостовой. На другом конце площади сила удара подбрасывает автомобиль в воздух.'
      },
      description: {
        en: `<p>According to some pundits, Potence is merely the art of hitting something very hard. But what do you do when your target is too far away to hit directly? The answer is, if you're sufficiently talented with the Discipline, to employ Earthshock. On its simplest level, Earthshock is the ability to hit the ground at point A, and subsequently have the force of the blow emerge from the ground at point B.</p>`,
        ru: `<p>По мнению некоторых учёных мужей, Могущество — всего лишь искусство бить очень, очень сильно. Но что делать, если ваша цель находится слишком далеко, чтобы ударить её прямо? Ответом будет — применить «Сотрясение Земли». Говоря упрощённо, «Сотрясение Земли» — это способность ударить землю в точке А, чтобы впоследствии сила удара вышла из земли в точке Б.</p>`
      },
      system: {
        en: `<p>The use of Earthshock requires the expenditure of two blood points, as well as a normal <strong>Dexterity + Brawl</strong> roll. The vampire punches or stamps on the ground, and, if the attack is a success, the force of the blow emerges from the ground as a geyser of stone and earth directly underneath the target. The attack can be dodged at a +2 difficulty.</p>
<p>Earthshock's range is 10 feet (3 meters) for every level of Potence the vampire has, up to the limits of visibility. A failure on the attack roll means that the strike goes errant and is liable to explode anywhere within range; a botch means that the vampire pulverizes the ground beneath him and may well bury himself in the process.</p>`,
        ru: `<p>Для применения «Сотрясения Земли» нужно потратить два пункта крови и сделать стандартный бросок <strong>Ловкость + Борьба</strong>. Вампир бьёт кулаком или ударяет ногой по земле, и, если атака успешна, сила удара вырывается из земли выбросом булыжников и камней прямо под жертвой. Уклонение от такой атаки идёт с +2 к сложности.</p>
<p>Дистанция «Сотрясения Земли» — 3 м за каждый уровень Могущества, имеющийся у вампира, вплоть до пределов видимости. Неудача в броске атаки означает, что удар уходит не туда и должен вырваться наружу где угодно в пределах радиуса действия; провал означает, что вампир раздробил землю под собой и по ходу вполне может закопать себя в яму.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Flick', ru: 'Щелчок' },
      description: {
        en: `<p>It is a truism that "the great ones always make it look easy." In the case of Flick, that saying stops being a truism and becomes literal truth. With this power, a master of Potence can make the slightest gesture — a wave, a snap of the fingers, the toss of a ball — and have it unleash the full, devastating impact of a dead-on strike. The attack can come without warning, limiting the target's ability to dodge or anticipate; this makes Flick one of the most feared applications of Potence.</p>`,
        ru: `<p>Согласно известной банальности — «великие все делают легко». В случае со «Щелчком» эти слова перестают быть банальностью и становятся буквальной правдой. Благодаря этой способности мастер Могущества может сделать легчайший жест — мановение, щелчок пальцами, подбрасывание шарика — и обрушить полную всесокрушающую мощь смертоносного удара. Атака может обрушиться без предупреждения, ограничив возможности жертвы к уклонению или предвосхищению, и это делает «Щелчок» одним из самых пугающих известных проявлений Могущества.</p>`
      },
      system: {
        en: `<p>Flick costs a point of blood, and requires a <strong>Dexterity + Brawl</strong> roll (difficulty 6). The vampire must also make some sort of gesture directing the blow. What the gesture is remains up to the player — anything from a snap of the fingers to a blown kiss has worked in the past.</p>
<p>Flick's range is equal to the limit of the Kindred's perception, and the blow struck does damage equal to a normal punch (including all bonuses).</p>`,
        ru: `<p>«Щелчок» стоит один пункт крови и требует броска <strong>Ловкость + Борьба</strong> (сложность 6). Также нужно, чтобы вампир сделал некий жест, направляющий удар. Что это за жест — остаётся на усмотрение игрока; в прошлом срабатывало всё, от щелчка пальцев до воздушного поцелуя.</p>
<p>Дистанция «Щелчка» равна границам восприятия Сородича, и удар наносит повреждения как при обычном ударе кулаком (включая все бонусы).</p>`
      }
    }
  ]
});
