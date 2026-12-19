// thanatosis: Discipline data, loaded by disciplines.html when the Discipline is opened.
// Source: Reference Markdown Documents (EN/RU pairs). Russian is a draft for review.
registerDiscipline('thanatosis', {
  name: { en: 'Thanatosis', ru: 'Танатозис' },
  clans: { en: 'Samedi', ru: 'Самеди' },
  description: {
    en: `<p>This Discipline is an exclusive development of the Samedi bloodline, and it is tied intrinsically to the Stiffs’ identity and history. Although Thanatosis appears to deal closely with death and the energies of decay, no Giovanni have ever claimed mastery of this power. Outsiders assume the Giovanni must be interested in learning this Discipline. However, the Giovanni view the Samedi with distrust and loathing, while the Samedi take on the Giovanni is usually expressed by muttering a curse on the Clan and spitting blood. Thus, the possibility of an exchange of information approaches nil.</p>`,
    ru: `<p>Эта Дисциплина — исключительная разработка линии крови Самеди, неразрывно связанная с самоопределением и историей Жмуров. Хотя Танатозис, похоже, тесно связан со смертью и энергиями разложения, ни один Джованни никогда не заявлял, что владеет этой силой. Посторонние полагают, что Джованни наверняка хотели бы изучить эту Дисциплину. Однако Джованни относятся к Самеди с недоверием и отвращением, а мнение Самеди о Джованни обычно выражается в бормотании проклятия клану и плевке кровью. Так что вероятность обмена знаниями близка к нулю.</p>`
  },
  powers: [
    {
      level: 1, dots: '•',
      name: { en: 'Hag’s Wrinkles', ru: 'Морщины Карги' },
      description: {
        en: `<p>Perpetual rot makes the character’s flesh malleable. The Samedi can open large folds in her flesh, storing objects in them like a kangaroo’s pouch. She can also massage the slimy flaps of fatty tissue to alter her appearance slightly (though this does nothing for the smell). Other Kindred can learn this Discipline, of course, but if they do not possess the “advantage” of having skin that already falls in droops and folds, large wrinkles and bulges may be visible.</p>`,
        ru: `<p>Вечное гниение делает плоть персонажа податливой. Самеди может раскрывать в своей плоти большие складки и хранить в них предметы, как в сумке кенгуру. Она может также разминать склизкие лоскуты жировой ткани, слегка меняя внешность (хотя на запах это никак не влияет). Конечно, другие Сородичи могут изучить эту Дисциплину, но если у них нет «преимущества» кожи, уже свисающей складками, на них могут быть заметны большие морщины и выпуклости.</p>`
      },
      system: {
        en: `<p>This power requires one turn to shape the wrinkles and the expenditure of a blood point. If the power is used to distort a character’s features, the Samedi player must roll <strong>Stamina + Subterfuge</strong> (difficulty 8). Success raises the difficulty to visually identify the character by one and lasts for one hour per success rolled. If the character is attempting to hide a small object (a wallet, a letter, a small pistol), the roll and duration are the same, but all rolls made to see if the object is detected (for example, a pat-down search or a security guard’s visual inspection) are at +2 difficulty.</p>`,
        ru: `<p>Сила требует одного хода, чтобы придать форму морщинам, и траты пункта крови. Если сила применяется, чтобы исказить черты персонажа, игрок Самеди бросает <strong>Выносливость + Хитрость</strong> (сложность 8). Успех повышает на один сложность опознания персонажа на глаз и действует один час за каждый успех. Если персонаж пытается спрятать небольшой предмет (бумажник, письмо, маленький пистолет), бросок и длительность те же, но все броски на обнаружение предмета (например, при обыске или осмотре охранником) совершаются со сложностью +2.</p>`
      }
    },
    {
      level: 2, dots: '••',
      name: { en: 'Putrefaction', ru: 'Гниение' },
      description: {
        en: `<p>The character can, with a touch, inflict decay upon a target. Hair falls out, teeth loosen, flesh rots and fungus grows on the skin. This power works on targets living and undead, and is obviously quite unsettling both physically and psychologically.</p>`,
        ru: `<p>Прикосновением персонаж может наслать на цель разложение. Волосы выпадают, зубы шатаются, плоть гниёт, а на коже растёт плесень. Сила действует и на живых, и на немёртвых и, очевидно, очень тревожит как физически, так и психологически.</p>`
      },
      system: {
        en: `<p>This power first requires that the character touch his intended target. The player then rolls <strong>Dexterity + Medicine</strong> (difficulty of the target’s <strong>Stamina + Fortitude</strong>) and spends a blood point. Success inflicts one health level of lethal damage on the target and removes one point of the victim’s Appearance. This Appearance loss returns to vampires at the rate of one point per night, but is permanent for mortals (though plastic surgery can correct mortals’ physical disfigurement). If a mortal suffers three or more health levels of damage from repeated uses of this power in one scene, gangrene or other ailments may occur.</p>
<p>Putrefaction can also be used on plants, in which case the target becomes blighted and withered. It cannot, however, be used on inanimate objects such as cars or wooden stakes.</p>`,
        ru: `<p>Сначала персонаж должен коснуться намеченной цели. Затем игрок бросает <strong>Ловкость + Медицина</strong> (сложность равна <strong>Выносливости + Стойкости</strong> цели) и тратит пункт крови. Успех наносит цели один уровень летального урона и отнимает у жертвы одну точку Внешности. Вампиры восстанавливают эту Внешность по одной точке за ночь, а у смертных потеря постоянна (хотя пластическая хирургия может исправить физическое уродство смертного). Если смертный получает три или больше уровня урона от повторных применений этой силы за одну сцену, может начаться гангрена или другие болезни.</p>
<p>Гниение можно также применять к растениям: цель поражает болезнь, и она увядает. Однако его нельзя применять к неодушевлённым предметам вроде машин или деревянных кольев.</p>`
      }
    },
    {
      level: 3, dots: '•••',
      name: { en: 'Ashes to Ashes', ru: 'Прах к Праху' },
      description: {
        en: `<p>The character collapses into a thick, sticky white powder. While in this form, the character cannot move and is only dimly aware of her surroundings, but is immune to fire and sunlight (meaning that this power is an effective escape in some situations). The character must take care, though — if the ashes are scattered, she might never be able to reform.</p>`,
        ru: `<p>Персонаж рассыпается густым липким белым порошком. В этом облике персонаж не может двигаться и лишь смутно сознаёт окружающее, но невосприимчив к огню и солнечному свету (так что в некоторых ситуациях эта сила — действенный способ бегства). Однако персонажу нужно быть осторожным: если прах развеют, он может так и не собраться снова.</p>`
      },
      system: {
        en: `<p>The transformation to ashes requires one turn and the expenditure of two blood points. While the character is in ash form, the player must make a <strong>Perception + Alertness</strong> roll (difficulty 9) for any scene in which she wishes her character to be aware of her surroundings. Reforming from the heap of ashes takes one turn. If the character is in a confined space (such as an urn), she explodes from it in a suitably dramatic manner as she brings herself back to full size. If a Samedi is scattered while in this form, one health level and one blood point are lost for each tenth (roughly) of the character that has been dissipated. Five blood points are required to heal each health level lost in this manner. At the Storyteller’s discretion, the Samedi may be missing limbs or vital organs (though never the head or the heart) until the missing health levels are healed.</p>`,
        ru: `<p>Превращение в прах занимает один ход и требует двух пунктов крови. Пока персонаж в облике праха, игрок должен совершать бросок <strong>Восприятие + Внимательность</strong> (сложность 9) в каждой сцене, в которой хочет, чтобы персонаж сознавал окружающее. Обратное превращение из кучки праха занимает один ход. Если персонаж находится в тесном пространстве (например, в урне), он вырывается из него подобающе эффектно, возвращаясь к полному размеру. Если Самеди развеять в этом облике, он теряет один уровень здоровья и один пункт крови за каждую (примерно) десятую часть себя, что была рассеяна. Чтобы залечить каждый уровень здоровья, потерянный так, нужно пять пунктов крови. На усмотрение Рассказчика у Самеди могут отсутствовать конечности или жизненно важные органы (но никогда голова или сердце), пока потерянные уровни здоровья не залечены.</p>`
      }
    },
    {
      level: 4, dots: '••••',
      name: { en: 'Withering', ru: 'Иссушение' },
      description: {
        en: `<p>The Stiff can shrivel and render useless an opponent’s limb. This power works on Kindred as well as mortals. Kindred, of course, are horrified by the power, as they tend to think of their bodies as immortal and invulnerable to such ravages.</p>`,
        ru: `<p>Жмур может иссушить конечность противника и сделать её бесполезной. Сила действует и на Сородичей, и на смертных. Сородичей она, конечно, приводит в ужас, ведь они склонны считать свои тела бессмертными и неуязвимыми для такого опустошения.</p>`
      },
      system: {
        en: `<p>The Samedi must touch the limb he intends to shrivel. The player spends a Willpower point and rolls <strong>Manipulation + Medicine</strong> (difficulty equal to the victim’s <strong>Stamina + Fortitude</strong>). Three successes are required for this power to shrink a limb. With one or two successes, the victim takes one health level of bashing damage, which may be soaked normally, but is otherwise unaffected. (If the Withering attempt is successful, the subject suffers no health level of damage, but rather the withering of the limb itself.)</p>
<p>The effects of Withering fade after one night if a vampire or other supernatural creature is the victim, but mortals (including mages) are permanently afflicted unless some type of supernatural healing is used. If this power is used on an arm or leg, the limb instantly becomes useless. If this power is used on an opponent’s head, mortal victims die instantly. Kindred lose two points from all Mental Attributes while their heads are shrunken and are unable to use any Disciplines except Celerity, Fortitude, and Potence. Multiple uses of this power on the same appendage have no additional effect.</p>`,
        ru: `<p>Самеди должен коснуться конечности, которую хочет иссушить. Игрок тратит пункт Силы Воли и бросает <strong>Манипулирование + Медицина</strong> (сложность равна <strong>Выносливости + Стойкости</strong> жертвы). Чтобы сила иссушила конечность, нужно три успеха. При одном или двух успехах жертва получает один уровень ударного урона, который можно поглотить как обычно, но в остальном не страдает. (Если попытка Иссушения успешна, субъект не получает уровня урона, а его конечность иссыхает.)</p>
<p>Если жертва — вампир или другое сверхъестественное существо, эффект Иссушения проходит через одну ночь, а смертные (включая магов) остаются поражёнными навсегда, если не применить какое-либо сверхъестественное исцеление. Если сила применена к руке или ноге, конечность мгновенно становится бесполезной. Если сила применена к голове противника, смертные жертвы мгновенно умирают. Сородичи, пока их головы сморщены, теряют по две точки всех Ментальных характеристик и не могут применять никаких Дисциплин, кроме Стремительности, Стойкости и Могущества. Повторные применения силы к той же части тела дополнительного эффекта не дают.</p>`
      }
    },
    {
      level: 5, dots: '•••••',
      name: { en: 'Necrosis', ru: 'Некроз' },
      description: {
        en: `<p>A more horrific and potent form of Putrefaction, this power causes flesh to decay and slough off, exposing the bone beneath. Use of this power can render an opponent unable to move from lack of muscle tissue.</p>`,
        ru: `<p>Эта сила — более ужасная и могущественная форма Гниения: плоть разлагается и слезает, обнажая кость. Применение этой силы может лишить противника способности двигаться из-за нехватки мышечной ткани.</p>`
      },
      system: {
        en: `<p>The Samedi must make contact with the victim. The player spends two blood points and rolls <strong>Dexterity + Medicine</strong> (difficulty of the target’s <strong>Stamina + Fortitude</strong>). The victim takes a number of health levels of lethal damage equal to the number of successes rolled and suffers additional effects as listed below.</p>`,
        ru: `<p>Самеди должен войти в контакт с жертвой. Игрок тратит два пункта крови и бросает <strong>Ловкость + Медицина</strong> (сложность равна <strong>Выносливости + Стойкости</strong> цели). Жертва получает число уровней летального урона, равное числу успехов, и дополнительные эффекты, указанные ниже.</p>`
      },
      tables: [
        {
          headers: {
            en: ['Successes', 'Effects'],
            ru: ['Успехи', 'Эффекты']
          },
          rows: {
            en: [
              ['1 success', 'No additional effects'],
              ['2 successes', 'Lose one point of Appearance'],
              ['3 successes', 'Lose a point each of Appearance and Dexterity'],
              ['4 successes', 'Lose a point each of Appearance, Dexterity, and Strength'],
              ['5+ successes', 'Lose two points of Appearance and one each of Dexterity and Strength']
            ],
            ru: [
              ['1 успех', 'Дополнительных эффектов нет'],
              ['2 успеха', 'Потеря одной точки Внешности'],
              ['3 успеха', 'Потеря одной точки Внешности и одной точки Ловкости'],
              ['4 успеха', 'Потеря одной точки Внешности, Ловкости и Силы'],
              ['5+ успехов', 'Потеря двух точек Внешности и по одной точке Ловкости и Силы']
            ]
          },
          post: {
            en: `<p>Attributes lost in this manner are regained when all damage from the Necrosis attack is healed. If a victim is reduced to zero Strength or Dexterity, he is unable to move except for weak flailing and crawling but may still use Disciplines and spend blood points normally.</p>`,
            ru: `<p>Потерянные так характеристики возвращаются, когда весь урон от атаки Некрозом залечен. Если Сила или Ловкость жертвы опустилась до нуля, она не может двигаться, разве что слабо барахтаться и ползать, но по-прежнему может применять Дисциплины и тратить пункты крови как обычно.</p>`
          }
        }
      ]
    },
    {
      level: 6, dots: '••••• •',
      name: { en: 'Creeping Infection', ru: 'Ползучая Зараза' },
      description: {
        en: `<p>Rumors state that Samedi, especially elders, are infectious, that their presence or touch causes a wasting disease. This power might be the source of these rumors. Creeping Infection allows the Samedi to use Putrefaction, Withering, or Necrosis, but prevent the Discipline from taking effect until the Samedi is well away. This power allows for subtle curses, or insurance against someone who might hire the Samedi and then refuse to pay up.</p>`,
        ru: `<p>Ходят слухи, что Самеди, особенно старейшины, заразны и что их присутствие или прикосновение вызывает изнуряющую болезнь. Возможно, источник этих слухов — эта сила. Ползучая Зараза позволяет Самеди применить Гниение, Иссушение или Некроз, но отсрочить действие Дисциплины, пока Самеди не окажется далеко. Эта сила позволяет насылать скрытые проклятия или подстраховаться против того, кто может нанять Самеди, а потом отказаться платить.</p>`
      },
      system: {
        en: `<p>The player must successfully roll for a use of Putrefaction, Withering, or Necrosis, as above, and may delay the effect for a number of months equal to the Samedi’s Stamina. The player may spend a blood point at any time during this period in order to activate the dormant power. If the Creeping Infection is not used before the end of its duration, it fades away with no effect.</p>`,
        ru: `<p>Игрок должен успешно бросить на применение Гниения, Иссушения или Некроза, как описано выше, и может отсрочить эффект на число месяцев, равное Выносливости Самеди. В любой момент этого срока игрок может потратить пункт крови, чтобы активировать дремлющую силу. Если Ползучая Зараза не использована до конца срока, она угасает без всякого эффекта.</p>`
      }
    },
    {
      level: 7, dots: '••••• ••',
      name: { en: 'Dust to Dust', ru: 'Прах в Прах' },
      illustrationAlt: {
        en: 'A grinning Samedi turns to white ash and slips through the gap beneath a closed door.',
        ru: 'Ухмыляющийся Самеди превращается в белый пепел и просачивается в щель под закрытой дверью.'
      },
      description: {
        en: `<p>With this power, the Samedi retains cohesion, awareness, and mobility while in ash form. While not as impressive as the Tzimisce Horrid Form, a clever Stiff can find many tactical uses for such a power.</p>`,
        ru: `<p>С этой силой Самеди сохраняет целостность, сознание и подвижность в облике праха. Хотя это не так впечатляет, как Ужасающий Облик Цимисхов, умный Жмур найдёт такой силе немало тактических применений.</p>`
      },
      system: {
        en: `<p>While a pile of ash, the Samedi remains fully conscious and may use any Discipline powers that being a pile of dust would permit (for instance, Majesty will make the pile of dust very impressive, and no maid in her right mind would dare sweep it up). The character cannot be blown apart by high winds, and any deliberate attempt to separate the pile of ash may be resisted with a die pool equaling the character’s combined Strength, Stamina, Potence, and Fortitude. The character may move voluntarily at a speed no higher than that at which a pile of normal dust would be blown by the wind, even if he is indoors. He does not have to move in the direction of the prevailing air currents, and may “flatten” himself by spreading his ashes thinly so as to slip under doors and through cracks. This power functions like Ashes to Ashes in all other respects.</p>`,
        ru: `<p>Будучи кучкой праха, Самеди полностью сохраняет сознание и может применять любые силы Дисциплин, которые позволяет такое состояние (например, Величие сделает кучку пыли весьма внушительной, и ни одна горничная в здравом уме не осмелится её вымести). Персонажа не может развеять сильный ветер, а любой намеренной попытке разделить кучку праха можно сопротивляться пулом кубиков, равным сумме Силы, Выносливости, Могущества и Стойкости персонажа. Персонаж может по своей воле перемещаться со скоростью не выше той, с которой ветер разносит кучку обычной пыли, даже в помещении. Ему не обязательно двигаться по направлению воздушных потоков, и он может «расплющиться», тонко распределив свой прах, чтобы проскользнуть под дверью или сквозь щели. Во всём остальном сила действует как Прах к Праху.</p>`
      }
    },
    {
      level: 8, dots: '••••• •••',
      name: { en: 'Putrescent Servitude', ru: 'Гнилое Служение' },
      description: {
        en: `<p>The practice of creating zombified servants is an old one in vodoun, though most powerful Samedi can perform feats of reanimation that put the finest houngan to shame. The Stiff can raise a recently dead person as an undead servant. The zombie can’t think critically or move faster than a quick walk, but it is tough, strong, and unquestioningly loyal.</p>`,
        ru: `<p>Создание слуг-зомби — древняя практика вуду, хотя самые могущественные Самеди способны на такие подвиги оживления, что лучший унган рядом с ними покажется дилетантом. Жмур может поднять недавно умершего человека как немёртвого слугу. Зомби не умеет мыслить критически и двигаться быстрее быстрого шага, но он вынослив, силён и беспрекословно предан.</p>`
      },
      system: {
        en: `<p>The first application of this power allows the Samedi to feed some of her blood to a recently dead corpse (maximum time since death equal to the Samedi’s Stamina in weeks) in order to animate it. Three blood points must be spent to bring the corpse back to a semblance of life. A reanimated corpse has the same Physical Attributes as it did in life. It is capable of limited reasoning (reduce all Mental Attributes by one), but free thought is beyond it and the only person it can clearly understand is its master or an individual who its master has directed it to obey. Reanimated corpses possess two levels of Fortitude and three extra health levels. They suffer no dice pool penalties from wounds until they lose their last health level, at which point they collapse and cannot be reanimated again.</p>
<p>A reanimated corpse crumbles to dust at the third sunrise after its creation. Its “lifespan” can be extended by feeding it more blood at creation — one blood point per extra night.</p>
<p>This power can also be used on a mortal. The Samedi creates a ghoul in the normal fashion, by feeding the subject one blood point. The player then rolls <strong>Manipulation + Medicine</strong> (difficulty equal to the mortal’s permanent Willpower). Three or more successes are required to turn the mortal into a zombie. If this roll succeeds, the mortal loses all free will, becoming completely subjugated to the Samedi’s command. The mortal may try to break free once per night by rolling his Willpower (difficulty equal to the Samedi’s <strong>Manipulation + Leadership</strong>). If the mortal frees himself, he is still considered a ghoul but regains his free will and normal Mental and Social Attributes (see below). A mortal who botches his Willpower roll or who becomes blood-bound to the Samedi may never again attempt to break free.</p>
<p>A mortal under the influence of Putrescent Servitude becomes pale and corpselike. He loses one point from all Social and Mental Attributes (to a minimum value of one). He gains three extra health levels and takes no dice pool penalties from injuries until he reaches Incapacitated, at which point he collapses. One more lethal wound will kill him once he reaches this point. The mortal also gains one level of Potence, as a normal ghoul would, and has the potential to learn other Disciplines if the Samedi feels inclined to teach him.</p>
<p>A ghoul zombie who goes a month without vampiric blood loses all benefits of being a ghoul, as would normally occur. He also loses all effects of this power and regains his free will, though he may still be blood-bound to his master.</p>`,
        ru: `<p>Первое применение этой силы позволяет Самеди напоить своей кровью недавно умерший труп (со смерти прошло не больше недель, чем Выносливость Самеди), чтобы оживить его. Чтобы вернуть трупу подобие жизни, нужно потратить три пункта крови. У оживлённого трупа те же Физические характеристики, что и при жизни. Он способен на ограниченное рассуждение (все Ментальные характеристики снижаются на один), но свободная мысль ему недоступна, и ясно понимать он может только своего хозяина или того, кому хозяин велел подчиняться. У оживлённых трупов два уровня Стойкости и три дополнительных уровня здоровья. Они не получают штрафов к пулам кубиков от ран, пока не потеряют последний уровень здоровья; тогда они падают, и оживить их снова нельзя.</p>
<p>Оживлённый труп рассыпается в прах на третьем рассвете после создания. Его «срок жизни» можно продлить, напоив его при создании большим количеством крови — по пункту за каждую дополнительную ночь.</p>
<p>Эту силу можно также применять к смертному. Самеди создаёт гуля обычным способом, напоив субъекта одним пунктом крови. Затем игрок бросает <strong>Манипулирование + Медицина</strong> (сложность равна постоянной Силе Воли смертного). Чтобы превратить смертного в зомби, нужно три или больше успеха. При успехе смертный теряет всю свободу воли и полностью подчиняется приказам Самеди. Раз за ночь смертный может попытаться вырваться, бросив Силу Воли (сложность равна <strong>Манипулированию + Лидерству</strong> Самеди). Если смертный освобождается, он по-прежнему считается гулем, но возвращает свободу воли и обычные Ментальные и Социальные характеристики (см. ниже). Смертный, провалив бросок Силы Воли или попав в Узы Крови Самеди, больше никогда не может пытаться вырваться.</p>
<p>Смертный под действием Гнилого Служения становится бледным и похожим на труп. Он теряет по одной точке всех Социальных и Ментальных характеристик (не ниже единицы). Он получает три дополнительных уровня здоровья и не получает штрафов к пулам кубиков от ран, пока не дойдёт до состояния «Недееспособен»; тогда он падает. Ещё одна летальная рана в этом состоянии убьёт его. Смертный также получает один уровень Могущества, как обычный гуль, и может изучить другие Дисциплины, если Самеди захочет его научить.</p>
<p>Гуль-зомби, месяц не получавший вампирской крови, теряет все преимущества гуля, как обычно. Он также теряет все эффекты этой силы и возвращает свободу воли, хотя может по-прежнему быть связан Узами Крови со своим хозяином.</p>`
      }
    }
  ]
});
