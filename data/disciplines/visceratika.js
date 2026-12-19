// visceratika: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('visceratika', {
  name: { en: 'Visceratika', ru: 'Висцератика' },
  clans: { en: 'Gargoyles', ru: 'Горгульи' },
  description: {
    en: `<p>Visceratika is an extension of the Gargoyles’ natural affinity for stone and earth. Certain Visceratika powers closely resemble some aspects of Protean and, to a lesser extent, Vicissitude. Tremere in a position to know insist that this is pure coincidence, but the few among the Gargoyles who retain scholarly aspirations insist that the Gangrel and Tzimisce blood used to create the bloodline still maintains a certain hold over its members.</p>
<p>For many years, Visceratika was regarded as endemic to the Gargoyle condition, just like the repulsive visage and the wings with which other Kindred associate the bloodline. That is, vampires — including the Tremere — believed that they couldn’t have the one without the others. Supposedly this isn’t true, and provided one can find a Gargoyle tutor, any vampire can learn the Discipline. Of course, that assumes one can find a willing tutor — the Gargoyles aren’t eager to reveal these secrets. Furthermore, few Kindred want to bet that the Tremere are wrong and risk waking up with wings and horns.</p>`,
    ru: `<p>Висцератика — продолжение природной близости Горгулий к камню и земле. Некоторые силы Висцератики очень напоминают отдельные стороны Превращения и, в меньшей степени, Вицисситуда. Тремер, которым положено это знать, настаивают, что это чистое совпадение, но те немногие Горгульи, что сохранили научные устремления, утверждают, что кровь Гангрелов и Цимисхов, использованная для создания линии крови, всё ещё имеет над ними определённую власть.</p>
<p>Много лет Висцератику считали неотъемлемой частью облика Горгулий, как и отталкивающую внешность и крылья, с которыми другие Сородичи связывают эту линию крови. То есть вампиры, включая Тремер, полагали, что одного без другого не бывает. Говорят, это не так, и, найдя наставника-Горгулью, любой вампир может изучить эту Дисциплину. Конечно, это если удастся найти наставника, согласного учить: Горгульи не стремятся раскрывать эти тайны. К тому же немногие Сородичи готовы поспорить, что Тремер ошибаются, и рискнуть проснуться с крыльями и рогами.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Skin of the Chameleon', ru: 'Кожа Хамелеона' },
      description: {
        en: `<p>This basic power has saved countless Gargoyles breaching the Masquerade — and has allowed just as many to ambush unsuspecting intruders. When Skin of the Chameleon is in effect, the Gargoyle’s skin takes on the color and texture of the surrounding environment. This coloration changes reflexively as long as the Gargoyle maintains a walking pace or slower. More rapid movement causes the Gargoyle’s appearance to blur, negating the camouflaging effect. If this power is used while the Gargoyle is in flight, his skin becomes a reasonable facsimile of the night sky (though it will not shift to mimic nearby skyscrapers or star patterns, and a black silhouette against a brightly lit skyline is likely to be noticed).</p>`,
        ru: `<p>Эта простая сила спасла бесчисленных Горгулий, нарушавших Маскарад, и позволила стольким же устроить засаду ничего не подозревающим незваным гостям. Пока действует Кожа Хамелеона, кожа Горгульи принимает цвет и фактуру окружающей обстановки. Окраска меняется рефлекторно, пока Горгулья движется не быстрее шага. Более быстрое движение размывает облик Горгульи, сводя маскировку на нет. Если сила применяется в полёте, кожа Горгульи становится неплохим подобием ночного неба (хотя она не будет подстраиваться под ближайшие небоскрёбы или рисунок звёзд, и чёрный силуэт на фоне ярко освещённых зданий, скорее всего, заметят).</p>`
      },
      system: {
        en: `<p>The player spends one blood point. For the rest of the scene, the Gargoyle’s Stealth dice pool is increased by five. This power is subject to the limitations described above. Any ground movement faster than a walk negates this power’s effect, as does flight (at the Storyteller’s discretion).</p>`,
        ru: `<p>Игрок тратит один пункт крови. До конца сцены пул кубиков Скрытности Горгульи увеличивается на пять. Сила подчиняется описанным выше ограничениям. Любое передвижение по земле быстрее шага отменяет её эффект, как и полёт (на усмотрение Рассказчика).</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Scry the Hearthstone', ru: 'Взгляд в Очаг' },
      description: {
        en: `<p>The Gargoyles’ first function for the Tremere was that of guardian and watchdog. This power allows them to know instinctively where anyone is inside a given structure. It even allows the Gargoyle to detect characters concealed by magical means, if the Slave is perceptive enough.</p>`,
        ru: `<p>Первым предназначением Горгулий у Тремер была роль стражей и сторожевых псов. Эта сила позволяет им инстинктивно знать, где находится каждый внутри определённого строения. Она даже позволяет Горгулье обнаружить персонажей, скрытых магическими средствами, если Раб достаточно внимателен.</p>`
      },
      system: {
        en: `<p>The player spends a Willpower point to activate this power, which remains in effect as long as the Gargoyle is within or in contact with the target structure, or until the next sunset. Scry the Hearthstone may be used on anything up to the size of a cave complex, a large theatre, a parking garage, or a mansion. The character gains an innate sense of the location and approximate size and physical condition of all living (or unliving) beings within the structure. To pinpoint a specific individual’s location with this power, the player must succeed in a <strong>Perception + Awareness</strong> roll (difficulty 6). If the subject is attempting to hide, he may oppose this roll with a roll of <strong>Wits + Stealth</strong> (difficulty 6).</p>
<p>Scry the Hearthstone may be used to detect the presence of characters who are under Obfuscate or similar powers. In this case, the Gargoyle only knows that there is someone present — she cannot actually see the individual in question. To determine the Gargoyle’s ability to detect Obfuscated characters, compare the relative levels of the Gargoyle’s Visceratika minus one and the intruder’s Obfuscate as per <a href="disciplines.html#auspex/seeing-the-unseen">“Seeing the Unseen”</a> under Auspex.</p>`,
        ru: `<p>Чтобы активировать эту силу, игрок тратит пункт Силы Воли; она действует, пока Горгулья находится внутри строения или касается его, или до следующего заката. Взгляд в Очаг можно применять к чему угодно размером до системы пещер, большого театра, многоэтажной парковки или особняка. Персонаж обретает врождённое чувство расположения, примерного размера и физического состояния всех живых (или неживых) существ в строении. Чтобы точно определить местонахождение конкретного человека, игрок должен преуспеть в броске <strong>Восприятие + Восприимчивость</strong> (сложность 6). Если субъект пытается спрятаться, он может противопоставить этому броску бросок <strong>Сообразительность + Скрытность</strong> (сложность 6).</p>
<p>Взглядом в Очаг можно обнаружить присутствие персонажей под Затемнением или похожими силами. В этом случае Горгулья знает лишь, что кто-то здесь есть, но не может по-настоящему увидеть этого человека. Чтобы определить, способна ли Горгулья обнаружить Затемнённых персонажей, сравните уровень Висцератики Горгульи минус один с Затемнением нарушителя по правилам <a href="disciplines.html#auspex/seeing-the-unseen">«Узреть Незримое»</a> в Прорицании.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Bond with the Mountain', ru: 'Единение с Горой' },
      description: {
        en: `<p>The Gargoyle sinks into a stone surface, disappearing into the rock until he wishes to reappear. This power allowed Gargoyles to invade their masters’ enemies’ strongholds, fight until sunrise, then meld with the rocks or stone walls and reappear the next evening. In modern nights, it can take the place of a haven for itinerant Runaways. Unlike the <a href="disciplines.html#protean/earth-meld">Earth Meld</a> power which it resembles, Bond with the Mountain does not conceal the Gargoyle completely. A faint outline of his body can be seen in the rock where he hides.</p>`,
        ru: `<p>Горгулья погружается в каменную поверхность и исчезает в скале, пока не захочет появиться снова. Эта сила позволяла Горгульям вторгаться в крепости врагов своих хозяев, сражаться до рассвета, а затем сливаться со скалой или каменными стенами и появляться следующим вечером. В современные ночи она может заменить убежище бездомным Беглецам. В отличие от силы <a href="disciplines.html#protean/earth-meld">Слияние с Землёй</a>, на которую она похожа, Единение с Горой не скрывает Горгулью полностью. В камне, где она прячется, виден слабый контур её тела.</p>`
      },
      system: {
        en: `<p>The player spends two blood points, and the merge takes four turns to complete. This power functions in a fashion similar to the Protean 3 power of Earth Meld, and may only be performed upon bare rock or a similar substance. However, the Gargoyle does not sink fully into the substance with which he merges, and his outline can be detected within the stone with a successful <strong>Perception + Alertness</strong> roll (difficulty 9). A Gargoyle attacked while Bonded with the Mountain has triple his normal soak dice pool against all forms of attack. However, if he sustains three or more lethal health levels of damage from a single attack, he is forced out of his bond and suffers disorientation similar to that experienced by an Earth Melded character whose slumber is interrupted.</p>`,
        ru: `<p>Игрок тратит два пункта крови, и слияние занимает четыре хода. Сила действует подобно силе Превращения третьего уровня «Слияние с Землёй» и применима только к голому камню или похожему веществу. Однако Горгулья не погружается полностью в вещество, с которым сливается, и её контур в камне можно заметить успешным броском <strong>Восприятие + Внимательность</strong> (сложность 9). Горгулья, атакованная во время Единения с Горой, получает утроенный обычный пул поглощения против всех видов атак. Однако если она получает от одной атаки три или больше уровня летального урона, её выбрасывает из единения, и она испытывает такую же дезориентацию, как персонаж, чей сон в Слиянии с Землёй был прерван.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Armor of Terra', ru: 'Доспех Земли' },
      description: {
        en: `<p>At this level of Visceratika, the Gargoyle’s skin hardens and becomes truly rock-like to the touch. The Slave becomes harder to harm, even with fire, and grows inured to injury. A non-Gargoyle learning this level of Visceratika would find her skin becoming gray and rock-like, putting lie to the claim that the Discipline doesn’t carry the risk of the Gargoyle’s curse.</p>`,
        ru: `<p>На этом уровне Висцератики кожа Горгульи твердеет и на ощупь становится настоящим камнем. Рабу становится труднее навредить, даже огнём, и он привыкает к ранам. Не-Горгулья, изучивший этот уровень Висцератики, обнаружит, что его кожа сереет и становится похожей на камень, что опровергает утверждение, будто Дисциплина не несёт риска проклятия Горгулий.</p>`
      },
      system: {
        en: `<p>This power is automatic and requires no roll; it is always in effect. A vampire with Armor of Terra has one extra soak die for all aggravated and lethal attacks and two for all bashing attacks, reduces all wound penalties by one, and halves the damage dice pool of any fire-based source of injury (this Discipline does not change the rules for Rötschreck, however). The difficulty of all touch-based Perception rolls is increased by two, due to the desensitization of the character’s skin.</p>`,
        ru: `<p>Эта сила автоматическая и не требует броска: она действует всегда. Вампир с Доспехом Земли получает один дополнительный кубик поглощения против всех аггравированных и летальных атак и два — против всех ударных, снижает все штрафы за раны на один и вдвое уменьшает пул кубиков урона от любого огненного источника (однако эта Дисциплина не меняет правил Рётшрека). Сложность всех бросков Восприятия, связанных с осязанием, повышается на два из-за пониженной чувствительности кожи персонажа.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Flow Within the Mountain', ru: 'Течение в Горе' },
      illustrationAlt: {
        en: 'A Gargoyle emerges from a rippling concrete wall and reaches for a passerby in an underpass.',
        ru: 'Горгулья выступает из бетонной стены подземного перехода и тянется к прохожему. По бетону расходятся волны.'
      },
      description: {
        en: `<p>The Gargoyle is no longer restricted to hiding within stone. Now, he can flow through stone like lava working its way down a mountainside, emerging from the hiding place at any point he wishes. Since this power works on cement or concrete as well as rock, the streets of a modern metropolis afford a Gargoyle some very interesting assassination tools.</p>`,
        ru: `<p>Горгулья больше не ограничена тем, чтобы прятаться в камне. Теперь она может течь сквозь камень, как лава, стекающая по склону горы, и выходить из укрытия в любой точке, где пожелает. Поскольку эта сила действует на цемент и бетон так же, как на камень, улицы современного мегаполиса дают Горгулье весьма интересные возможности для убийств.</p>`
      },
      system: {
        en: `<p>Once the character has used Bond with the Mountain, the player spends two more blood points to activate Flow Within the Mountain for the duration of the scene. The Gargoyle can move within stone and cement (otherwise using the same rules as the Protean power <a href="disciplines.html#protean/earth-control">Earth Control</a>). The character can also use this power to walk through a stone wall and emerge on the other side without first using Bond with the Mountain. In this case, the player spends one blood point and rolls Strength (difficulty 8; Potence adds dice or successes normally). The Gargoyle may flow through a maximum thickness in feet equal to the number of successes rolled, or 30 times the number of successes rolled in centimeters. If the wall or barrier is thicker than this, the character is trapped within it until he is chiseled out or uses Flow Within the Mountain to escape.</p>`,
        ru: `<p>Когда персонаж уже применил Единение с Горой, игрок тратит ещё два пункта крови, чтобы активировать Течение в Горе до конца сцены. Горгулья может перемещаться внутри камня и цемента (в остальном по тем же правилам, что и сила Превращения <a href="disciplines.html#protean/earth-control">«Власть над Землёй»</a>). Персонаж может также применить эту силу, чтобы пройти сквозь каменную стену и выйти с другой стороны, не применяя сначала Единения с Горой. В этом случае игрок тратит один пункт крови и бросает Силу (сложность 8; Могущество добавляет кубики или успехи как обычно). Горгулья может пройти сквозь толщу не больше 30 сантиметров за каждый успех. Если стена или преграда толще, персонаж застревает в ней, пока его не вырубят оттуда или пока он не выберется с помощью Течения в Горе.</p>`
      }
    }
  ]
});
