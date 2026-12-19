// ════════════════════════════════════════
// SYSTEM — CHARACTER CREATION DATA
// Used by system.html (rules reference) and character.html (character creator).
// Text: V20 Chapter Three (Character and Traits.pdf); Generation chart and derangements from Chapter Six and
// Paths of Enlightenment from Chapter Seven (System and Drama.pdf); Merits and Flaws, Ghouls and Sabbat Ritae from
// the Appendix (Appendix.pdf).
// Every text is a pair { "en": …, "ru": … }. The Russian is a draft for review.
// This file can be edited directly: keep each en/ru pair and the ids (keys) unchanged, because saved
// characters refer to Traits by id. Links inside the text use system.html addresses (#attributes/strength).
// Markdown copy: "Reference Markdown Documents/System/".
// ════════════════════════════════════════
const SYS = {
 "sections": {
  "overview": {
   "title": {
    "en": "Overview",
    "ru": "Обзор"
   },
   "html": {
    "en": "<p class=\"sys-quote\">“When first I tasted the fruit of the Trees, felt the seeds of Life and Knowledge burn within me, I swore that day that I would not turn back...”<br><span>— From the Oath of Lilith</span></p>\n<p>As a player of Vampire, you create a character — an alter ego through which you interact with the game world and take your part in the story. Like a character in a novel or movie, this character becomes a protagonist in the stories you tell. Rather than making up a new character for each session, you create a single, richly-detailed character, then assume the role of that character every time you play. As your troupe tells its stories, you watch your character grow and develop. Ultimately, the character you create becomes as real and as timeless as one of the great protagonists (or antagonists) in a literary work.</p>\n<p>This chapter describes how to create a vampire character, beginning with a general concept and translating that concept into the Traits and statistics that are used in the game. Though the process is relatively simple, it is best to create characters under the Storyteller’s supervision, so that she can answer questions and guide the creation process.</p>\n<h3 data-slug=\"traits\">Traits</h3>\n<p>Much of a character’s life comes from the way you describe and roleplay him. For example, your vampire’s general disposition and attitude toward feeding, as decided by you, might contribute to his role in the story.</p>\n<p>However, certain aspects of a character — his physical prowess, his looks and his vampiric powers, for example — are described in numerical terms and used in conjunction with the systems of the game. These features are called Traits. Traits quantify your character’s particular strengths and weaknesses, guiding the character in his interactions with other players’ characters and the characters the Storyteller creates. For example, your character might have high Mental Traits, making him invaluable when brains and cunning are required. However, he might have low Physical Traits, forcing him to rely on a friend’s character when violence or brute force is necessary.</p>\n<p>Traits are commonly described in numerical terms with ratings from 1 to 5. (Humanity/Path ratings and Willpower are exceptions to this guideline, and some particularly ancient and powerful vampires have other Traits exceeding 5.) These numbers represent the quantity and quality of the character’s prowess with a given Trait. One dot is considered poor, while five dots indicate superiority. Think of Trait ratings as similar to the stars with which restaurants and hotels are rated — one is barely adequate, while five is excellent. Trait ratings become important when rolling dice to perform actions.</p>\n<h3 data-slug=\"common-traits-and-terms\">Common Traits and Terms</h3>\n<p>Vampire characters are comprised of the following Traits:</p>\n<dl class=\"sys-terms\">\n<dt>Name</dt><dd>The character’s name — this may be anything from the character’s birth name to a pseudonym. Some ancient vampires are known by many names, while others are no longer known by names at all.</dd>\n<dt>Player</dt><dd>This is the name of the player portraying the character in question.</dd>\n<dt>Chronicle</dt><dd>This is the series of linked stories in which the character participates. Your Storyteller will provide you with the name of the chronicle (though he may need your help in deciding!).</dd>\n<dt>Concept</dt><dd>Your character’s concept is a brief “sketch” of who your character was prior to the Embrace — anything from Crazed Vigilante to Aging Porn Star.</dd>\n<dt>Nature</dt><dd>This is the “true” personality of your character — who she is deep down. See <a href=\"#archetypes\">Archetypes</a>.</dd>\n<dt>Demeanor</dt><dd>This is the personality your character presents to the world. More often than not, Nature and Demeanor are different, especially given the deviousness of the vampire mind. See <a href=\"#archetypes\">Archetypes</a>.</dd>\n<dt>Clan</dt><dd>Your character’s Clan defines her lineage and her relationship to Caine, the progenitor vampire. Clan dictates your character’s vampiric powers and weakness. See the <a href=\"clans.html\">Clans</a> page.</dd>\n<dt>Generation</dt><dd>Closely related to Clan, your character’s Generation defines the potency of her blood and how many steps removed she is from Caine. See <a href=\"#backgrounds/generation\">Generation</a>.</dd>\n<dt>Attributes</dt><dd>Attributes define your character’s inborn aptitudes and potential. See <a href=\"#attributes\">Attributes</a>.</dd>\n<dt>Abilities</dt><dd>Abilities are those proficiencies your character possesses intuitively or has learned. See <a href=\"#abilities\">Abilities</a>.</dd>\n<dt>Advantages</dt><dd>A catch-all term for the numerous benefits a vampire has over normal folk, Advantages refers to a collection of three other Traits: <a href=\"disciplines.html\">Disciplines</a> refer to the vampiric powers a character possesses as a result of her Embrace. <a href=\"#backgrounds\">Backgrounds</a> define the character’s material assets and social network. <a href=\"#virtues\">Virtues</a> show the character’s spiritual and moral fiber — or lack thereof.</dd>\n<dt>Humanity/Path</dt><dd>These Traits define your character’s outlook on unlife. A character has either a Humanity rating or a rating in a specific Path, never both (though a character may pretend). Humanity is the default Trait. See <a href=\"#virtues/humanity\">Humanity</a>.</dd>\n<dt>Willpower</dt><dd>This Trait reflects your character’s inner drive and desire to succeed at tasks she undertakes. See <a href=\"#vitals/willpower\">Willpower</a>.</dd>\n<dt>Blood Pool</dt><dd>Your character’s blood pool dictates how well fed she is, or, conversely, how hungry. See <a href=\"#vitals/blood-pool\">Blood Pool</a>.</dd>\n<dt>Health</dt><dd>Although a vampire is no longer “alive,” her corpse-body may still suffer sufficient trauma to incapacitate her, and a sufficient quantity of damage can even “kill” the vampire anew (forcing you to create a new character). The Health Trait measures how much injury the character has suffered. See <a href=\"#vitals/health\">Health</a>.</dd>\n<dt>Experience</dt><dd>Your character’s Experience Trait represents how much she has learned since her Embrace. All characters begin the game with an Experience Trait of zero. Experience is spent to purchase new Traits. See <a href=\"#experience\">Experience</a>.</dd>\n</dl>\n<h3 data-slug=\"getting-started\">Getting Started</h3>\n<p>The Vampire character-creation system is designed around five basic precepts. Keep these in mind while generating the persona you will assume in the World of Darkness.</p>\n<ul class=\"sys-list\">\n<li>You may create a character of any age, from any culture and from any nation, subject to the Storyteller’s approval. However, all characters are assumed to begin the game as neonate vampires who have only recently left the safety of their sires’ protection with no more than 25 years of experience as Kindred. They know relatively little of Kindred society, other than what their sires have told them. This allows characters to experience the World of Darkness as it unfolds before them in all its mystery, rather than having the lore of ages already under their belts. A character’s apparent age is the age at which she was Embraced and became one of the Kindred.</li>\n<li>The character-creation system is intended more as a persona development device than as a strict mechanical system. Who wants more rules at the expense of an interesting character or a good story? The character cannot exist as mere dots on a page — roleplaying is always more important than numbers.</li>\n<li>Players have a certain number of points to spend on Traits they would like their characters to have. Players also get “freebie points” at the end of character creation; they may spend these to round out their characters, add personality and further differentiate their characters from those of other players.</li>\n<li>A Trait rating of 1 is poor, while a rating of 5 is excellent. Thus, a character with a single dot in a Trait is either not very good with that Trait or is a beginner. Don’t think that your character sucks because she’s only got one dot in Manipulation. The <a href=\"#experience\">experience system</a> allows characters to grow and improve their Traits. Traits are rated according to a human scale (except vampiric Traits like Advantages and blood pool, which are rated on a Kindred standard).</li>\n<li>It is your responsibility to take on a role that’s not detrimental to the coterie. Vampires are solitary creatures, so there has to be some reason you’ve joined up with your Kindred companions (the other players’ characters). Despite the fact that the hostile World of Darkness forces coteries together, Kindred don’t just hang out for the hell of it.</li>\n</ul>\n<div class=\"sys-box\" data-slug=\"advancing-new-characters\"><h4>Advancing New Characters</h4>\n<p>Storytellers may choose to allow players to create more experienced and knowledgeable characters. Indeed, players of Vampire: The Masquerade 20th Anniversary Edition may prefer an “ancilla game” or an all-elders chronicle instead.</p>\n<p>In this case, we recommend first building a neonate character and then granting players a number of experience points that allows them to increase their characters’ Traits to levels suitable to the chronicle and the age of their vampires. As a basic rule of thumb, “idle” Kindred should have a number of Discipline dots equal to the square root of her age. Remember that players’ characters are rarely “idle” like Storyteller characters, so they’ll rapidly outpace this guideline. That’s fine; they’re out there in the world, having exciting encounters and earning more experience than passive Storyteller characters. Remember that the cost for raising a Trait which is already advanced can be very expensive. See <a href=\"#experience\">Experience</a> for more information on spending experience points.</p>\n<table class=\"vtm-table sys-table\"><thead><tr><th>Kindred Age Category</th><th>Experience Points</th></tr></thead><tbody>\n<tr><td>Neonate</td><td>0–35</td></tr><tr><td>Ancilla</td><td>75–220</td></tr><tr><td>Elder</td><td>250–600</td></tr><tr><td>Methuselahs</td><td>1000+</td></tr></tbody></table></div>\n<h3 data-slug=\"storyteller-and-character-creation\">The Storyteller and Character Creation</h3>\n<p>The Storyteller may choose to guide the players through character generation individually, she may wish to run a troupe character creation storytelling session, or she may allow players to create characters at their own leisure before the chronicle begins. Each method has its benefits.</p>\n<p>Storytellers may choose to oversee character creation not only to ensure the players’ understanding of the process, but also to get a feel for the characters they’re creating. Character creation can provide Storytellers with some wonderful plot ideas — ones they would likely never have considered on their own. Likewise, if the players are unfamiliar with the rules, the Storyteller should use character generation as an introduction to the game as a whole, informing the troupe how the rules work and giving them examples based on the personas they’re creating.</p>\n<p>As the Storyteller, start by printing a few character sheets, copying them from the back of the book, or use your own digital character-creation method like a wiki. Take the players on a “tour” of the sheet, explaining what each section is for. Let players ask questions along the way, and help them through the process rather than letting them fend for themselves.</p>\n<p>After the players are familiar with the character sheet, give them a few guidelines about what types of characters will be appropriate for the chronicle. For example, Storytellers running games in Camarilla-held cities might forbid Sabbat or independent vampires outright. Sometimes a player will attempt to portray a character wholly unacceptable to your plotlines, and you should feel free to disallow this in favor of a character who won’t disrupt the game. For instance, if, as Storyteller, you want to position the Tremere as universal antagonists, you may wish to restrict the players’ choice of Tremere. Alternatively, you may wish to run the chronicle with Tremere characters, giving your players the chance to experience the dawning horror of the Clan that claims them.</p>\n<p>Storytellers are advised to spend an entire session simply creating characters and running preludes with the players. Exceptionally complex characters or secretive chronicles might even warrant an entire session for each individual player. Spending an adequate amount of time on character generation ensures that the players create realistic characters and not simply lists of Traits.</p>",
    "ru": "<p class=\"sys-quote\">«Когда я впервые вкусила плод Древ, ощутила, как во мне горят семена Жизни и Знания, я поклялась в тот день, что не поверну назад...»<br><span>— Из Клятвы Лилит</span></p>\n<p>Играя в Vampire, вы создаёте персонажа — своё второе «я», через которое вы взаимодействуете с игровым миром и участвуете в истории. Как герой романа или фильма, этот персонаж становится протагонистом историй, которые вы рассказываете. Вместо того чтобы придумывать нового персонажа на каждую сессию, вы создаёте одного, подробно проработанного, и берёте на себя его роль каждый раз, когда играете. Пока ваша труппа рассказывает свои истории, вы наблюдаете, как ваш персонаж растёт и меняется. В конце концов созданный вами персонаж становится таким же живым и вечным, как великие протагонисты (или антагонисты) литературы.</p>\n<p>Этот раздел описывает, как создать персонажа-вампира: от общей концепции до Характеристик и показателей, которые используются в игре. Хотя процесс довольно прост, создавать персонажей лучше под присмотром Рассказчика, чтобы он мог ответить на вопросы и направлять процесс.</p>\n<h3 data-slug=\"traits\">Характеристики</h3>\n<p>Многое в жизни персонажа рождается из того, как вы его описываете и отыгрываете. Например, общий нрав вашего вампира и его отношение к питанию, которые решаете вы, могут определить его роль в истории.</p>\n<p>Однако некоторые стороны персонажа — например, его физическая мощь, внешность и вампирские силы — описываются числами и используются в игровых системах. Они называются Характеристиками. Характеристики выражают сильные и слабые стороны персонажа и определяют, как он взаимодействует с персонажами других игроков и с персонажами, которых создаёт Рассказчик. Например, у вашего персонажа могут быть высокие Ментальные Характеристики, и он незаменим, когда нужны ум и хитрость. Но при низких Физических Характеристиках ему придётся полагаться на товарища, когда дело дойдёт до насилия или грубой силы.</p>\n<p>Характеристики обычно оцениваются от 1 до 5. (Исключения — Человечность/Путь и Сила Воли; кроме того, у особенно древних и могущественных вампиров и другие Характеристики бывают выше 5.) Эти числа отражают степень и качество мастерства персонажа в данной Характеристике. Одна точка считается слабым показателем, пять точек — превосходным. Думайте об оценках Характеристик как о звёздах у ресторанов и отелей: одна — едва приемлемо, пять — великолепно. Оценки Характеристик важны, когда бросаются кубики для действий.</p>\n<h3 data-slug=\"common-traits-and-terms\">Основные Характеристики и термины</h3>\n<p>Персонаж Vampire состоит из следующих Характеристик:</p>\n<dl class=\"sys-terms\">\n<dt>Имя</dt><dd>Имя персонажа — от имени, данного при рождении, до псевдонима. Некоторые древние вампиры известны под многими именами, а другие уже вовсе не известны ни под каким.</dd>\n<dt>Игрок</dt><dd>Имя игрока, который отыгрывает этого персонажа.</dd>\n<dt>Хроника</dt><dd>Серия связанных историй, в которых участвует персонаж. Название хроники вам сообщит Рассказчик (хотя, возможно, ему понадобится ваша помощь, чтобы его придумать!).</dd>\n<dt>Концепция</dt><dd>Концепция персонажа — краткий «набросок» того, кем он был до Становления: от Безумного Мстителя до Стареющей Порнозвезды.</dd>\n<dt>Натура</dt><dd>«Истинная» личность персонажа — то, кто он на самом деле в глубине души. См. <a href=\"#archetypes\">Архетипы</a>.</dd>\n<dt>Маска</dt><dd>Личность, которую персонаж показывает миру. Чаще всего Натура и Маска различаются, особенно учитывая изворотливость вампирского ума. См. <a href=\"#archetypes\">Архетипы</a>.</dd>\n<dt>Клан</dt><dd>Клан определяет происхождение персонажа и его связь с Каином, прародителем вампиров. От Клана зависят вампирские силы персонажа и его слабость. См. страницу <a href=\"clans.html\">Кланы</a>.</dd>\n<dt>Поколение</dt><dd>Тесно связанное с Кланом Поколение определяет силу крови персонажа и то, на сколько ступеней он отстоит от Каина. См. <a href=\"#backgrounds/generation\">Поколение</a>.</dd>\n<dt>Атрибуты</dt><dd>Атрибуты определяют врождённые задатки и потенциал персонажа. См. <a href=\"#attributes\">Атрибуты</a>.</dd>\n<dt>Способности</dt><dd>Способности — умения, которыми персонаж владеет интуитивно или которым научился. См. <a href=\"#abilities\">Способности</a>.</dd>\n<dt>Преимущества</dt><dd>Общее название многочисленных преимуществ вампира перед обычными людьми; Преимущества включают три другие Характеристики. <a href=\"disciplines.html\">Дисциплины</a> — вампирские силы, которыми персонаж обладает благодаря Становлению. <a href=\"#backgrounds\">Предыстории</a> определяют материальные ресурсы и социальные связи персонажа. <a href=\"#virtues\">Добродетели</a> показывают его духовный и нравственный стержень — или его отсутствие.</dd>\n<dt>Человечность/Путь</dt><dd>Эти Характеристики определяют взгляд персонажа на не-жизнь. У персонажа есть либо Человечность, либо оценка определённого Пути, но никогда не то и другое сразу (хотя персонаж может притворяться). По умолчанию используется Человечность. См. <a href=\"#virtues/humanity\">Человечность</a>.</dd>\n<dt>Сила Воли</dt><dd>Эта Характеристика отражает внутреннюю волю персонажа и его стремление добиться успеха в том, за что он берётся. См. <a href=\"#vitals/willpower\">Сила Воли</a>.</dd>\n<dt>Запас крови</dt><dd>Запас крови показывает, насколько персонаж сыт — или, наоборот, голоден. См. <a href=\"#vitals/blood-pool\">Запас крови</a>.</dd>\n<dt>Здоровье</dt><dd>Хотя вампир больше не «жив», его тело-труп всё ещё может получить травмы, которые выведут его из строя, а достаточный урон может даже «убить» вампира снова (и вам придётся создавать нового персонажа). Характеристика Здоровья показывает, сколько повреждений получил персонаж. См. <a href=\"#vitals/health\">Здоровье</a>.</dd>\n<dt>Опыт</dt><dd>Опыт показывает, сколько персонаж узнал со времени Становления. Все персонажи начинают игру с Опытом, равным нулю. Опыт тратится на покупку новых Характеристик. См. <a href=\"#experience\">Опыт</a>.</dd>\n</dl>\n<h3 data-slug=\"getting-started\">С чего начать</h3>\n<p>Система создания персонажей Vampire построена на пяти основных принципах. Помните о них, создавая образ, который вы примете в Мире Тьмы.</p>\n<ul class=\"sys-list\">\n<li>Вы можете создать персонажа любого возраста, из любой культуры и любой страны — с одобрения Рассказчика. Однако считается, что все персонажи начинают игру неонатами — вампирами, которые лишь недавно покинули безопасную опеку своих сиров и пробыли Сородичами не более 25 лет. Об обществе Сородичей они знают сравнительно мало — только то, что рассказали им сиры. Так персонажи открывают для себя Мир Тьмы во всей его таинственности, а не носят в голове знание веков. Видимый возраст персонажа — это возраст, в котором он пережил Становление и стал одним из Сородичей.</li>\n<li>Система создания персонажей — это скорее инструмент для развития образа, чем строгий механизм. Кому нужны лишние правила в ущерб интересному персонажу или хорошей истории? Персонаж не может существовать как просто точки на бумаге — отыгрыш всегда важнее чисел.</li>\n<li>У игроков есть определённое количество очков, которые они тратят на Характеристики персонажа. Кроме того, в конце создания персонажа игроки получают «свободные очки»; их можно потратить, чтобы довести персонажа до ума, добавить ему характерности и ещё сильнее отличить его от персонажей других игроков.</li>\n<li>Оценка Характеристики 1 — слабая, 5 — превосходная. Значит, персонаж с одной точкой в Характеристике либо не слишком в ней хорош, либо новичок. Не думайте, что ваш персонаж никуда не годится, раз у него всего одна точка Манипулирования. <a href=\"#experience\">Система опыта</a> позволяет персонажам расти и улучшать Характеристики. Характеристики оцениваются по человеческой шкале (кроме вампирских Характеристик, таких как Преимущества и запас крови, которые оцениваются по меркам Сородичей).</li>\n<li>Вы отвечаете за то, чтобы ваша роль не вредила котерии. Вампиры — одиночки, поэтому должна быть причина, по которой вы объединились со своими собратьями-Сородичами (персонажами других игроков). Пусть враждебный Мир Тьмы и вынуждает Сородичей держаться вместе, просто так они друг с другом не водятся.</li>\n</ul>\n<div class=\"sys-box\" data-slug=\"advancing-new-characters\"><h4>Более опытные персонажи</h4>\n<p>Рассказчик может разрешить игрокам создать более опытных и знающих персонажей. Многие игроки Vampire: The Masquerade 20th Anniversary Edition предпочитают «игру за анцилл» или хронику, где все персонажи — старейшины.</p>\n<p>В таком случае мы рекомендуем сначала создать персонажа-неоната, а затем дать игрокам столько очков опыта, чтобы они могли поднять Характеристики персонажей до уровня, подходящего хронике и возрасту их вампиров. Простое правило: у «праздного» Сородича должно быть столько точек Дисциплин, сколько составляет квадратный корень из его возраста. Помните, что персонажи игроков редко бывают «праздными», как персонажи Рассказчика, поэтому они быстро обгонят это правило. Это нормально: они живут в мире, попадают в захватывающие переделки и получают больше опыта, чем пассивные персонажи Рассказчика. Помните, что повышение уже развитой Характеристики может стоить очень дорого. Подробнее о трате очков опыта — в разделе <a href=\"#experience\">Опыт</a>.</p>\n<table class=\"vtm-table sys-table\"><thead><tr><th>Возрастная категория Сородича</th><th>Очки опыта</th></tr></thead><tbody>\n<tr><td>Неонат</td><td>0–35</td></tr><tr><td>Анцилла</td><td>75–220</td></tr><tr><td>Старейшина</td><td>250–600</td></tr><tr><td>Мафусаилы</td><td>1000+</td></tr></tbody></table></div>\n<h3 data-slug=\"storyteller-and-character-creation\">Рассказчик и создание персонажей</h3>\n<p>Рассказчик может провести каждого игрока через создание персонажа по отдельности, устроить общую сессию создания персонажей для всей труппы или позволить игрокам создать персонажей самостоятельно до начала хроники. У каждого способа свои плюсы.</p>\n<p>Рассказчик может следить за созданием персонажей не только для того, чтобы игроки разобрались в процессе, но и чтобы почувствовать, каких персонажей они создают. Создание персонажей может подарить Рассказчику замечательные идеи для сюжета — такие, которые сам он, скорее всего, никогда бы не придумал. Кроме того, если игроки не знакомы с правилами, Рассказчику стоит сделать создание персонажей введением в игру в целом: объяснить труппе, как работают правила, и привести примеры на основе создаваемых образов.</p>\n<p>Рассказчику стоит начать с того, чтобы распечатать несколько листов персонажа или воспользоваться собственным цифровым способом создания персонажей, например вики. Проведите игроков по листу персонажа, объясняя, для чего нужен каждый раздел. Позвольте игрокам задавать вопросы по ходу и помогайте им, а не бросайте разбираться самих.</p>\n<p>Когда игроки освоятся с листом персонажа, дайте им несколько ориентиров: какие персонажи подходят для хроники. Например, Рассказчик, ведущий игру в городе Камарильи, может полностью запретить персонажей Шабаша или независимых вампиров. Иногда игрок пытается сыграть персонажа, совершенно неприемлемого для ваших сюжетов, — смело запрещайте его в пользу персонажа, который не разрушит игру. Например, если вы, как Рассказчик, хотите сделать Тремеров всеобщими антагонистами, вы можете ограничить выбор Тремеров игроками. Или же вы можете провести хронику с персонажами-Тремерами, дав игрокам прочувствовать нарастающий ужас Клана, который их забрал.</p>\n<p>Рассказчикам советуют отвести целую сессию только на создание персонажей и прелюдии с игроками. Особенно сложные персонажи или хроники с секретами могут потребовать отдельной сессии для каждого игрока. Если уделить созданию персонажей достаточно времени, игроки создадут живых персонажей, а не просто списки Характеристик.</p>"
   }
  },
  "process": {
   "title": {
    "en": "Creation Process",
    "ru": "Порядок создания"
   },
   "summary": {
    "en": "<ol class=\"sys-steps\">\n<li><strong>Step One: Character Concept</strong> — Choose concept, Clan, Nature, and Demeanor.</li>\n<li><strong>Step Two: Select Attributes</strong> — Prioritize the three categories: Physical, Social, Mental (7/5/3). Your character automatically has one dot in each Attribute. Rate Physical Traits: Strength, Dexterity, Stamina. Rate Social Traits: Charisma, Manipulation, Appearance. Rate Mental Traits: Perception, Intelligence, Wits.</li>\n<li><strong>Step Three: Select Abilities</strong> — Prioritize the three categories: Talents, Skills, Knowledges (13/9/5). Choose Talents, Skills, Knowledges. No Ability higher than 3 at this stage.</li>\n<li><strong>Step Four: Select Advantages</strong> — Choose Disciplines (3), Backgrounds (5), and rate Virtues (7). Your character automatically has one dot in each Virtue.</li>\n<li><strong>Step Five: Finishing Touches</strong> — Record Humanity (equal to Conscience + Self-Control), Willpower (equal to Courage), and Blood Pool. If your character is on a Path, the Path’s own Virtues are used instead. Spend freebie points (15). Optional: Choose Merits and Flaws (max. 7 points).</li>\n</ol>\n<p class=\"sys-pointline\">Attributes: 7/5/3 • Abilities: 13/9/5 • Disciplines: 3 • Backgrounds: 5 • Virtues: 7 • Freebie Points: 15</p>",
    "ru": "<ol class=\"sys-steps\">\n<li><strong>Шаг первый: концепция персонажа</strong> — выберите концепцию, Клан, Натуру и Маску.</li>\n<li><strong>Шаг второй: Атрибуты</strong> — расставьте приоритеты трёх категорий: Физические, Социальные, Ментальные (7/5/3). У персонажа автоматически есть одна точка в каждом Атрибуте. Оцените Физические Характеристики: Сила, Ловкость, Выносливость. Оцените Социальные: Харизма, Манипулирование, Внешность. Оцените Ментальные: Восприятие, Интеллект, Сообразительность.</li>\n<li><strong>Шаг третий: Способности</strong> — расставьте приоритеты трёх категорий: Таланты, Навыки, Познания (13/9/5). Выберите Таланты, Навыки, Познания. На этом этапе ни одна Способность не выше 3.</li>\n<li><strong>Шаг четвёртый: Преимущества</strong> — выберите Дисциплины (3), Предыстории (5) и оцените Добродетели (7). У персонажа автоматически есть одна точка в каждой Добродетели.</li>\n<li><strong>Шаг пятый: последние штрихи</strong> — запишите Человечность (равна Совести + Самоконтролю), Силу Воли (равна Смелости) и запас крови. Если персонаж следует Пути, используются Добродетели этого Пути. Потратьте свободные очки (15). По желанию: выберите Достоинства и Недостатки (не более 7 очков).</li>\n</ol>\n<p class=\"sys-pointline\">Атрибуты: 7/5/3 • Способности: 13/9/5 • Дисциплины: 3 • Предыстории: 5 • Добродетели: 7 • Свободные очки: 15</p>"
   },
   "step1": {
    "en": "<p>Concept is the birthing chamber for who a character will become. It only needs to be a general idea — brute; slick mobster; manic Malkavian kidnapper — but it should be enough to ignite your imagination. If you choose, a concept may be quite complex — “My character is a streetwise Nosferatu, Embraced as a child but with a precocious level of maturity. Being a Kindred scares him, but he knows that the alternative is Final Death and he’s not ready for that yet.” This stage involves the selection of the character’s concept, Clan, Nature, and Demeanor.</p>\n<h4>Concept</h4>\n<p>A character’s concept generally refers to who the character was before becoming a vampire. Many Kindred cling desperately to any salvageable aspects of their former selves — their self-image, their occupation, how they lived, what was unique about them. In their new nocturnal world, echoes of their mortal lives are all that stand between many Kindred and madness.</p>\n<p>Concept is important because it helps a vampire relate to the world. It’s not a numerical Trait, and it has no mechanical effect on the game. Its benefit is that it allows you to formulate a personality for your character, and it provides an anchor for a vampire who wishes to preserve her dwindling Humanity — or to rail against it.</p>\n<p>Some sample concepts are listed below. If you don’t see a concept you like, make one up! Its sole purpose is to help you express your character idea concisely.</p>\n<h4>Clan</h4>\n<p>A character’s Clan is her vampire “family,” the undead legacy into which she was Embraced. Vampires are always of the same Clan as their sires, the vampires who Embrace them. Look at the <a href=\"clans.html\">Clans</a> and decide which Clan you’d like your character to be. As previously mentioned, the Storyteller may disallow members of certain Clans based on the Sect the chronicle involves. Many chronicles, for example, allow only vampires from the Camarilla Clans, while games run at conventions or by organized play clubs sometimes stipulate specific “venue appropriate” criteria.</p>\n<p>If a player wishes, she need not choose a Clan at all. Many vampires in the modern nights have blood so diluted that they can truly claim no Clan. Unwanted and scorned, these Clanless “Caitiff” are increasingly common. If you wish to play such a character, simply write “Caitiff” under the Clan heading on the character sheet.</p>\n<h4>Nature and Demeanor (Archetypes)</h4>\n<p>After choosing concept and Clan, a player should choose her character’s Nature and Demeanor. These behavioral Traits, known as Archetypes, help players understand their characters’ personalities.</p>\n<p>Demeanor is the way a character presents herself to the outside world. It is the “mask” she wears to protect her inner self. A character’s Demeanor often differs from her Nature, though it might not. Also, Demeanor refers to the attitude a character adopts most often — people change Demeanors as often as they change their minds. Demeanor has no effect on any rules.</p>\n<p>Nature is the character’s “real” self, the person she truly is. The Archetype a player chooses reflects that character’s deep-rooted feelings about herself, others, and the world. Nature should not be the only aspect of a character’s true personality, merely the most dominant. Nature is also used to determine a character’s ability to regain Willpower points.</p>\n<p>For a complete list of Archetypes from which to select Nature and Demeanor, see <a href=\"#archetypes\">Archetypes</a>.</p>",
    "ru": "<p>Концепция — колыбель того, кем станет персонаж. Достаточно общей идеи — громила; лощёный мафиози; маниакальный похититель-Малкавиан, — но её должно хватить, чтобы разжечь воображение. Если хотите, концепция может быть и довольно сложной: «Мой персонаж — Носферату, знающий улицу, обращённый ребёнком, но не по годам зрелый. Быть Сородичем ему страшно, но он знает, что альтернатива — Окончательная Смерть, а к ней он пока не готов». На этом этапе выбираются концепция персонажа, Клан, Натура и Маска.</p>\n<h4>Концепция</h4>\n<p>Концепция персонажа обычно описывает, кем он был до того, как стал вампиром. Многие Сородичи отчаянно цепляются за всё, что можно сохранить от прежнего себя, — за представление о себе, род занятий, образ жизни, то, что делало их особенными. В новом ночном мире лишь отголоски смертной жизни отделяют многих Сородичей от безумия.</p>\n<p>Концепция важна, потому что помогает вампиру соотносить себя с миром. Это не числовая Характеристика, и на игровую механику она не влияет. Её польза в том, что она помогает сформировать личность персонажа и служит якорем для вампира, который хочет сохранить ускользающую Человечность — или восстать против неё.</p>\n<p>Несколько примеров концепций приведены ниже. Если подходящей не нашлось — придумайте свою! Её единственная цель — помочь вам кратко выразить идею персонажа.</p>\n<h4>Клан</h4>\n<p>Клан — вампирская «семья» персонажа, бессмертное наследие, в которое его обратили. Вампиры всегда принадлежат к тому же Клану, что и их сиры, — вампиры, которые их обратили. Посмотрите страницу <a href=\"clans.html\">Кланы</a> и решите, к какому Клану будет принадлежать ваш персонаж. Как уже говорилось, Рассказчик может запретить некоторые Кланы в зависимости от Секты, вокруг которой строится хроника. Многие хроники, например, допускают только вампиров из Кланов Камарильи, а на конвентах и в клубах организованной игры иногда устанавливают особые требования «для площадки».</p>\n<p>Если игрок хочет, он может вообще не выбирать Клан. У многих вампиров современных ночей кровь настолько разбавлена, что они и правда не могут назвать себя членами какого-либо Клана. Нежеланные и презираемые, эти бесклановые «Каитиффы» встречаются всё чаще. Если вы хотите сыграть такого персонажа, просто напишите «Каитифф» в графе Клан на листе персонажа.</p>\n<h4>Натура и Маска (Архетипы)</h4>\n<p>Выбрав концепцию и Клан, игрок выбирает Натуру и Маску персонажа. Эти поведенческие Характеристики, называемые Архетипами, помогают игрокам понять личность своих персонажей.</p>\n<p>Маска — то, каким персонаж показывает себя внешнему миру. Это «маска», которую он носит, чтобы защитить своё внутреннее «я». Маска персонажа часто отличается от его Натуры, хотя может и совпадать. Кроме того, Маска — это поведение, которое персонаж принимает чаще всего: люди меняют Маски так же часто, как меняют мнение. Маска не влияет ни на какие правила.</p>\n<p>Натура — «настоящее» «я» персонажа, то, кто он есть на самом деле. Выбранный игроком Архетип отражает глубинные чувства персонажа по отношению к себе, к другим и к миру. Натура не должна быть единственной чертой истинной личности персонажа — лишь самой заметной. По Натуре также определяется, как персонаж восстанавливает очки Силы Воли.</p>\n<p>Полный список Архетипов, из которых выбираются Натура и Маска, — в разделе <a href=\"#archetypes\">Архетипы</a>.</p>"
   },
   "step2": {
    "en": "<p>Players now assign dots to their sheets. The first step in determining a character’s numeric Traits is to prioritize his Attributes. Attributes are the natural abilities and raw capabilities a character is made of. How strong is a character? How attractive? How quick? How smart? Attributes take all these questions and more into account. All Vampire characters have nine Attributes, which are divided into three categories: Physical (Strength, Dexterity, Stamina), Social (Charisma, Manipulation, Appearance), and Mental (Perception, Intelligence, Wits).</p>\n<p>First, the player must select which group of Attributes is his character’s strong suit (primary). The player then selects the group in which the character is average (secondary). Finally, the remaining group is designated as the character’s weak point (tertiary). Is your character tough but antisocial, or gorgeous but a complete airhead? Character concept and Clan may suggest certain ranks for these priorities or obvious ways to play against type, but feel free to decide upon any scheme you please. Your character is a person first and a vampire second.</p>\n<p>All Vampire characters start with one dot in each Attribute, reflecting the basic capabilities of the mortals from which they’re drawn. (There are exceptions, such as the <a href=\"clans.html#nosferatu/weakness\">Nosferatu</a> and the <a href=\"clans.html#samedi/weakness\">Samedi</a>, who have zero dots in their Appearance Attribute.) A character’s priorities determine how many dots the player may allocate to that cluster of Attributes. A player may distribute seven additional dots to his character’s primary group, five additional dots to the secondary group, and three dots to the tertiary group. For example, a tough, athletic character will likely allocate seven dots to his Physical category, while a clever, wise character will place seven dots in her Mental category.</p>",
    "ru": "<p>Теперь игроки расставляют точки на листе. Первый шаг в определении числовых Характеристик персонажа — расставить приоритеты его Атрибутов. Атрибуты — природные способности и исходные возможности, из которых состоит персонаж. Насколько персонаж силён? Насколько привлекателен? Насколько быстр? Насколько умён? Атрибуты учитывают все эти вопросы и многие другие. У каждого персонажа Vampire девять Атрибутов, разделённых на три категории: Физические (Сила, Ловкость, Выносливость), Социальные (Харизма, Манипулирование, Внешность) и Ментальные (Восприятие, Интеллект, Сообразительность).</p>\n<p>Сначала игрок выбирает, какая группа Атрибутов — сильная сторона персонажа (основная). Затем — группу, в которой персонаж средний (второстепенная). Оставшаяся группа — его слабое место (третичная). Ваш персонаж крепкий, но нелюдимый, или красивый, но совершенно пустоголовый? Концепция и Клан могут подсказать порядок приоритетов или очевидные способы сыграть вопреки типажу, но вы вольны выбрать любую схему. Ваш персонаж прежде всего человек и лишь потом вампир.</p>\n<p>Все персонажи Vampire начинают с одной точкой в каждом Атрибуте — это базовые возможности смертных, из которых они происходят. (Есть исключения, например <a href=\"clans.html#nosferatu/weakness\">Носферату</a> и <a href=\"clans.html#samedi/weakness\">Самеди</a>, у которых Внешность равна нулю.) Приоритеты определяют, сколько точек игрок может распределить в каждой группе Атрибутов. В основную группу игрок распределяет семь дополнительных точек, во второстепенную — пять, в третичную — три. Например, крепкий спортивный персонаж, скорее всего, отдаст семь точек Физическим Атрибутам, а умный и мудрый — Ментальным.</p>"
   },
   "step3": {
    "en": "<p>Abilities are also divided into three categories: Talents, Skills, and Knowledges. Talents are intuitive Abilities that are inherent or learned by honing raw aptitude. Skills are Abilities learned through rigorous training or determination. They may be improved with careful practice, but can also be studied or learned through training. Knowledges are just that — book learning and the like. Knowledges are typically mental pursuits or studies learned through schooling or research.</p>\n<p>Like Attributes, Ability groups are also prioritized during character creation. Players should select primary, secondary, and tertiary groups for their Abilities. The primary group receives 13 dots, the secondary group gets nine, and the tertiary group receives five.</p>\n<p>Note that, unlike Attributes, characters do not begin the game with automatic dots in any Ability. Further, no Ability may be purchased above three dots during this stage of character creation — even among the undead, experts in a field don’t grow on trees. You may raise Abilities higher with freebie points later.</p>",
    "ru": "<p>Способности тоже делятся на три категории: Таланты, Навыки и Познания. Таланты — интуитивные Способности, врождённые или развитые оттачиванием природных задатков. Навыки — Способности, освоенные упорной тренировкой или настойчивостью; их можно улучшать практикой, но можно и изучить или освоить с наставником. Познания — это, собственно, книжные знания и тому подобное: обычно умственные занятия, освоенные в учёбе или исследованиях.</p>\n<p>Как и у Атрибутов, у групп Способностей при создании персонажа есть приоритеты. Игрок выбирает основную, второстепенную и третичную группы. Основная группа получает 13 точек, второстепенная — девять, третичная — пять.</p>\n<p>Обратите внимание: в отличие от Атрибутов, Способности не дают автоматических точек. Кроме того, на этом этапе ни одну Способность нельзя поднять выше трёх точек — даже среди не-мёртвых знатоки своего дела не растут на деревьях. Поднять Способности выше можно позже за свободные очки.</p>"
   },
   "step4": {
    "en": "<p>Now comes the part of character generation during which the vampire truly becomes unique. Advantages are Traits that make the vampire a contender in the hierarchy of the night. Advantages are not prioritized; a set number of dots are allocated to each category. Although this number is fixed, additional Advantage dots may be purchased with freebie points.</p>\n<h4>Disciplines</h4>\n<p>When vampires are Embraced, their sires pass on to them certain blood-based mystical powers, known as <a href=\"disciplines.html\">Disciplines</a>. Each character begins with three dots of Disciplines, which may be allocated as the player chooses. For example, she may spend all three dots on one Discipline or spend a dot each on three Disciplines. Disciplines purchased with Advantage dots must be from the three Clan Disciplines all Clans possess. Each <a href=\"clans.html\">Clan description</a> lists the Disciplines practiced by that Clan (bloodline variations to the Clans can be found on the <a href=\"clans.html#variations\">Bloodlines</a> tab). If the character is a Clanless Caitiff, she may purchase whatever Disciplines she wants, subject to Storyteller approval. (Note: Disciplines purchased with freebie points need not be Clan Disciplines.)</p>\n<h4>Backgrounds</h4>\n<p>A starting character has five dots worth of Backgrounds, which may be distributed at the player’s discretion. Background Traits should fit the character concept — a destitute Gangrel street preacher isn’t likely to have Resources, for example — though the Storyteller may disallow or encourage players to take certain Backgrounds for their characters.</p>\n<div class=\"sys-box\" data-slug=\"more-inhuman-vampires\"><h4>More Inhuman Vampires</h4>\n<p>Some vampires, such as those of the Sabbat, focus more on their vampiric nature than on the world around them. At the Storyteller’s discretion, a new character may start with four dots in Disciplines in lieu of taking any starting dots in Backgrounds.</p></div>\n<h4>Virtues</h4>\n<p>Virtues are very important to Vampire characters. They provide the moral backbone for characters and determine how readily they resist the temptations of the Beast. A character’s emotional responses are very closely tied to her Virtues; these Traits define how well the character resists frenzy and how keenly she feels remorse. Virtues are essential in resisting the urges of the Beast and the Hunger, and most vampires lose points in their Virtues as they grow older and more callous.</p>\n<p>A Vampire character has three Virtues. Conscience governs a character’s sense of right and wrong, while Self-Control determines how readily she maintains her composure and contains her Hunger. Courage measures the character’s gumption and ability to withstand the proximity of fire, sunlight, and other things that vampires dread.</p>\n<p>Given that Vampire is fundamentally about coming to grips with one’s monstrous nature and, hopefully, overcoming it, Storytellers who want to emphasize Vampire’s core struggle of the Beast vs. Humanity can encourage their players to select the Virtues of Conscience and Self-Control for their characters. However, certain Kindred, particularly the vampires of the Sabbat, adhere to different ethical outlooks. For these vampires, the Virtues of Conviction and Instinct may replace the Virtues of Conscience and Self-Control, respectively. (All vampires have the Courage Virtue.) If you decide that your character is sufficiently inhuman to warrant these Virtues, and if the Storyteller permits you to take them, you may circle the appropriate Virtues on the character sheet. Be warned that in taking these Virtues, you have effectively designated your character a monster.</p>\n<p>Every character starts out with one dot in Conscience and Self-Control, and zero dots in Conviction and Instinct. The player may then distribute seven additional dots among the Virtues as she sees fit. These Virtues play instrumental roles in determining a character’s starting Humanity (or Path) and Willpower levels, so be careful how you spend the points.</p>",
    "ru": "<p>Наступает этап, на котором вампир становится по-настоящему уникальным. Преимущества — Характеристики, которые делают вампира заметной фигурой в иерархии ночи. Приоритетов у Преимуществ нет: каждой категории выделено фиксированное количество точек. Хотя это число задано, дополнительные точки Преимуществ можно купить за свободные очки.</p>\n<h4>Дисциплины</h4>\n<p>Обращая вампиров, сиры передают им определённые мистические силы крови, называемые <a href=\"disciplines.html\">Дисциплинами</a>. Каждый персонаж начинает с тремя точками Дисциплин, которые игрок распределяет как пожелает. Например, можно вложить все три точки в одну Дисциплину или по одной — в три разные. Дисциплины, купленные точками Преимуществ, должны быть из трёх клановых Дисциплин, которые есть у каждого Клана. Дисциплины каждого Клана указаны в <a href=\"clans.html\">описании Клана</a> (вариации Кланов-линий крови — на вкладке <a href=\"clans.html#variations\">Линии Крови</a>). Если персонаж — бесклановый Каитифф, он может купить любые Дисциплины с одобрения Рассказчика. (Примечание: Дисциплины, купленные за свободные очки, не обязаны быть клановыми.)</p>\n<h4>Предыстории</h4>\n<p>У начинающего персонажа пять точек Предысторий, которые игрок распределяет по своему усмотрению. Предыстории должны соответствовать концепции персонажа — например, у нищего уличного проповедника-Гангрела вряд ли будут Ресурсы, — хотя Рассказчик может запретить или, наоборот, поощрить определённые Предыстории.</p>\n<div class=\"sys-box\" data-slug=\"more-inhuman-vampires\"><h4>Более бесчеловечные вампиры</h4>\n<p>Некоторые вампиры, например вампиры Шабаша, больше сосредоточены на своей вампирской природе, чем на окружающем мире. По решению Рассказчика новый персонаж может начать с четырьмя точками Дисциплин вместо начальных точек Предысторий.</p></div>\n<h4>Добродетели</h4>\n<p>Добродетели очень важны для персонажей Vampire. Они служат нравственным стержнем персонажей и определяют, насколько легко те сопротивляются искушениям Зверя. Эмоциональные реакции персонажа тесно связаны с его Добродетелями; эти Характеристики определяют, как хорошо персонаж противится Безумию и насколько остро чувствует раскаяние. Добродетели необходимы, чтобы сопротивляться порывам Зверя и Голоду, и большинство вампиров с годами, становясь всё чёрствее, теряют точки Добродетелей.</p>\n<p>У персонажа Vampire три Добродетели. Совесть управляет чувством добра и зла, Самоконтроль определяет, насколько легко персонаж сохраняет самообладание и сдерживает Голод. Смелость измеряет его отвагу и способность выносить близость огня, солнечного света и прочего, чего страшатся вампиры.</p>\n<p>Поскольку Vampire по сути рассказывает о том, как примириться со своей чудовищной природой и, хочется надеяться, преодолеть её, Рассказчики, желающие подчеркнуть главную борьбу Vampire — Зверя против Человечности, — могут советовать игрокам выбирать для персонажей Совесть и Самоконтроль. Однако некоторые Сородичи, особенно вампиры Шабаша, придерживаются иных нравственных взглядов. У таких вампиров Добродетели Убеждённость и Инстинкт могут заменить Совесть и Самоконтроль соответственно. (Смелость есть у всех вампиров.) Если вы решите, что ваш персонаж достаточно бесчеловечен для этих Добродетелей, и Рассказчик разрешит их взять, обведите соответствующие Добродетели на листе персонажа. Учтите: взяв их, вы фактически объявили своего персонажа чудовищем.</p>\n<p>Каждый персонаж начинает с одной точкой Совести и Самоконтроля и нулём точек Убеждённости и Инстинкта. Затем игрок распределяет между Добродетелями семь дополнительных точек по своему усмотрению. Добродетели играют ключевую роль в определении начальной Человечности (или Пути) и Силы Воли, так что тратьте точки обдуманно.</p>"
   },
   "step5": {
    "en": "<p>At this stage, the player may spend 15 freebie points to personalize his character. First, however, a bit of bookkeeping needs to be done.</p>\n<h4>Humanity</h4>\n<p>A character’s starting Humanity rating equals the sum of her Conscience + Self-Control Traits, yielding a score between 5 and 9. Players can also increase their Humanity with freebie points, as too low a rating indicates that the Beast lies in close proximity.</p>\n<p>Note: Characters on Paths other than Humanity may use different Virtues to determine their initial Path ratings. Each Path names the Virtues it uses.</p>\n<h4>Willpower</h4>\n<p>A character’s beginning Willpower rating equals her Courage dots, and thus ranges from 1 to 5. Players often raise their starting Willpower with freebie points, as the Trait is critical to dealing with a Kindred’s dangerous emotional situations. Willpower is also used to resist frenzy, undertake especially daunting tasks, and power certain Discipline effects.</p>\n<h4>Blood Pool</h4>\n<p>The next step in character creation is determining the vampire’s starting blood pool. This part is simple — roll a 10-sided die. The number is the number of blood points a character has in his system at the beginning of the game. This is the only die roll that is made during character creation.</p>\n<h4>Freebie Points</h4>\n<p>The player may now spend 15 freebie points to purchase additional dots in Traits. These points may be spent however the player chooses — thus the term “freebie” — though the Storyteller is the final arbiter of what she chooses to allow in the chronicle. Each dot has a variable freebie-point cost based on which type of Trait it is — consult the chart below for freebie-point costs of Traits. Remember that Disciplines purchased with freebie points need not come from the character’s Clan Disciplines (though purchase of some Disciplines may require explanation about how she acquired them, and the Storyteller may restrict access to certain Disciplines).</p>\n<p>Optionally, the Storyteller may allow the player to take up to seven points of Flaws to gain more freebie points, or use freebie points to purchase Merits.</p>",
    "ru": "<p>На этом этапе игрок может потратить 15 свободных очков, чтобы придать персонажу индивидуальность. Но сначала нужно кое-что подсчитать.</p>\n<h4>Человечность</h4>\n<p>Начальная Человечность персонажа равна сумме его Совести + Самоконтроля, то есть от 5 до 9. Игроки также могут поднять Человечность за свободные очки: слишком низкая оценка означает, что Зверь совсем рядом.</p>\n<p>Примечание: персонажи, следующие иным Путям, чем Человечность, могут определять начальную оценку Пути по другим Добродетелям. У каждого Пути указаны его Добродетели.</p>\n<h4>Сила Воли</h4>\n<p>Начальная Сила Воли персонажа равна его Смелости, то есть от 1 до 5. Игроки часто поднимают начальную Силу Воли за свободные очки: эта Характеристика жизненно важна в опасных эмоциональных ситуациях, в которые попадают Сородичи. Сила Воли также нужна, чтобы сопротивляться Безумию, браться за особенно трудные задачи и питать некоторые эффекты Дисциплин.</p>\n<h4>Запас крови</h4>\n<p>Следующий шаг — определить начальный запас крови вампира. Это просто: бросьте десятигранный кубик. Выпавшее число — количество пунктов крови в организме персонажа в начале игры. Это единственный бросок кубика при создании персонажа.</p>\n<h4>Свободные очки</h4>\n<p>Теперь игрок может потратить 15 свободных очков на дополнительные точки Характеристик. Тратить их можно как угодно — отсюда и название, — хотя последнее слово о том, что допустимо в хронике, за Рассказчиком. Стоимость точки в свободных очках зависит от типа Характеристики — см. таблицу ниже. Помните, что Дисциплины, купленные за свободные очки, не обязаны быть клановыми (хотя покупка некоторых Дисциплин может потребовать объяснения, как персонаж их получил, а Рассказчик может ограничить доступ к некоторым Дисциплинам).</p>\n<p>По желанию Рассказчик может разрешить игроку взять до семи очков Недостатков, чтобы получить больше свободных очков, или тратить свободные очки на Достоинства.</p>"
   },
   "freebieTitle": {
    "en": "Freebie Points",
    "ru": "Свободные очки"
   },
   "spark": {
    "en": "<p>If you go through the steps above, you will have a character — at least in the purely technical sense. All the dots are on the paper, all of your character’s capacities have their systems and values defined, and you can roll all the right combinations of dice at the appropriate times.</p>\n<p>At this point, the onus is on you to breathe a bit of life into the your character’s Traits. If she exists only in game terms, your character’s not much more detailed than a featureless piece on a gameboard. Take a good long look at your Traits and numbers. Why are they there? How will they come across in the story? What parts of the character don’t you know yet? Like a novelist building a literary figure, decide on all the physical, psychological, and background details that make your character one of a kind, even among the undead.</p>\n<p>Sure, your character has an Appearance of 3 — but what does that mean? Does she have a winning smile, does she exude a challenging self-confidence, or does she simply have a killer wardrobe? What color are her eyes and hair? If she’s skilled in Performance or Etiquette or Firearms, how did she acquire her skill? Did she always want to be a movie star? Is her polished veneer a reaction against growing up in an economically depressed household? Did she just, for whatever bizarre reason, walk onto a firing range and discover a natural aptitude for plugging holes in targets? Is her Ally actually her ex-lover, who works as an aide to some appalling governor and with whom she maintains an uneasy, tension-laced friendship? Does he suspect what she’s become, but helps her out for now because he thinks he still has a chance to make things right?</p>\n<p>This last phase of character creation, while the least “necessary,” is nevertheless important. Otherwise, your Brujah with Strength 4, Dexterity 3, Stamina 3 will be just like all the other Brujah with Strength 4, Dexterity 3, Stamina 3 — and believe us, there are a lot of such undistinguished characters out there. And that’s a shame, because characters — especially vampires — should be unique, fascinating, passionate, and memorable.</p>",
    "ru": "<p>Пройдя все шаги выше, вы получите персонажа — по крайней мере в чисто техническом смысле. Все точки на бумаге, у всех возможностей персонажа определены системы и значения, и вы можете бросать нужные комбинации кубиков в нужный момент.</p>\n<p>Теперь ваша задача — вдохнуть немного жизни в Характеристики персонажа. Если он существует только в игровых терминах, он не намного подробнее безликой фишки на игровом поле. Внимательно посмотрите на свои Характеристики и числа. Почему они именно такие? Как они проявятся в истории? Чего вы о персонаже ещё не знаете? Как писатель, создающий литературного героя, решите, какие физические, психологические и биографические подробности делают вашего персонажа единственным в своём роде — даже среди не-мёртвых.</p>\n<p>Да, у вашей героини Внешность 3 — но что это значит? У неё обворожительная улыбка, вызывающая уверенность в себе или просто убийственный гардероб? Какого цвета её глаза и волосы? Если она владеет Исполнением, Этикетом или Стрельбой — как она этому научилась? Она всегда мечтала стать кинозвездой? Её лоск — реакция на детство в бедной семье? Или она по какой-то странной причине просто пришла в тир и обнаружила природный талант к дырявлению мишеней? Может, её Союзник — бывший возлюбленный, помощник какого-нибудь отвратительного губернатора, с которым она поддерживает непростую, напряжённую дружбу? Подозревает ли он, кем она стала, но пока помогает ей, потому что думает, что ещё может всё исправить?</p>\n<p>Этот последний этап создания персонажа, хоть и наименее «обязательный», всё же важен. Иначе ваш Бруха с Силой 4, Ловкостью 3, Выносливостью 3 будет точно таким же, как все остальные Бруха с Силой 4, Ловкостью 3, Выносливостью 3, — а поверьте, таких невыразительных персонажей полно. И это обидно, ведь персонажи — особенно вампиры — должны быть уникальными, увлекательными, страстными и запоминающимися.</p>"
   }
  },
  "archetypes": {
   "title": {
    "en": "Archetypes",
    "ru": "Архетипы"
   },
   "html": {
    "en": "<p>Everyone plays a role, often several, every day. Every individual displays multiple layers of personality, varying from the contrived to the sincere. Each of these roles defines how we interact with the people and places around us, and we choose which parts of ourselves we wish to show.</p>\n<p>It is the same with Kindred. The concept of Nature and Demeanor corresponds directly to the different masks we wear when we interact. A Vampire character’s Nature is her true self, her innermost being — the person she truly is. It is dangerous to show this, though, as it lets others know who we are and what is important to us. Thus, characters also have Demeanors, faces they show to the world. By choosing how we relate to the world, we are able to choose how it relates to us as well, as we guide the responses others give us.</p>\n<p>Philosophy aside, personality also has an effect on the mechanics of Vampire. A character may regain her drive and sense of purpose by acting in accordance with her Nature. Every time a character fulfills the requirement of her Nature Archetype (see below), that character has the opportunity to regain a point of spent Willpower. If the Storyteller allows, the character regains the point.</p>\n<p>Archetypes allow players to build a sense of personality for their characters, and to define a bit of what makes the character tick. It is worth noting that Archetypes are not rigid; characters need not slavishly devote themselves to their Natures and Demeanors. Rather, the character should act as the player reasonably or emotionally believes she would act in a given situation. Players and Storytellers may wish to define their own Archetypes that more closely exemplify how the character in question responds to her surroundings. After all, every character is an individual, and customized Archetypes should be a logical outgrowth of a well-rounded character.</p>\n<p>Here are some example character Archetypes for a wide variety of characters. Some Archetypes are better suited for certain Sects or Clans than others.</p>",
    "ru": "<p>Каждый из нас каждый день играет роль, а то и несколько. У каждого человека много слоёв личности — от наигранных до искренних. Каждая из этих ролей определяет, как мы взаимодействуем с людьми и местами вокруг нас, и мы сами выбираем, какие стороны себя показать.</p>\n<p>С Сородичами то же самое. Натура и Маска прямо соответствуют разным маскам, которые мы надеваем при общении. Натура персонажа Vampire — его истинное «я», его сокровенная суть, то, кем он является на самом деле. Но показывать её опасно: так другие узнают, кто мы и что для нас важно. Поэтому у персонажей есть и Маски — лица, которые они показывают миру. Выбирая, как мы относимся к миру, мы выбираем и то, как он относится к нам, направляя ответные реакции других.</p>\n<p>Если оставить философию, личность влияет и на механику Vampire. Персонаж может вернуть себе волю и чувство цели, поступая в согласии со своей Натурой. Каждый раз, когда персонаж выполняет условие своего Архетипа-Натуры (см. ниже), у него есть возможность восстановить потраченное очко Силы Воли. Если Рассказчик позволит, персонаж восстанавливает очко.</p>\n<p>Архетипы помогают игрокам почувствовать личность персонажа и понять, что им движет. Важно: Архетипы не жёсткие, и персонажи не обязаны рабски следовать своим Натурам и Маскам. Персонаж должен поступать так, как, по разумению или чувству игрока, он поступил бы в данной ситуации. Игроки и Рассказчики могут придумывать собственные Архетипы, которые точнее отражают, как персонаж реагирует на окружающее. Ведь каждый персонаж — личность, и собственные Архетипы должны естественно вытекать из цельного образа.</p>\n<p>Ниже приведены примеры Архетипов для самых разных персонажей. Некоторые Архетипы лучше подходят одним Сектам или Кланам, чем другим.</p>"
   }
  },
  "attributes": {
   "title": {
    "en": "Attributes",
    "ru": "Атрибуты"
   },
   "html": {
    "en": "<p>Every Vampire character has Attributes. They represent the basic potential of every person in the world, as well as most other living (and unliving) things. Most people have Attribute ratings between 1 (poor) and 3 (good), though exceptionally gifted individuals may have ratings of 4 (excellent) or even 5 (peak human capacity). Some vampire elders have higher ratings still, while other Kindred, like the hideously ugly Nosferatu, may have ratings supernaturally lower than the human minimum.</p>\n<div class=\"sys-box\" data-slug=\"specialties\"><h4>Specialties</h4>\n<p>Some characters are especially good at particular applications of their Traits. For example, a mechanic might be particularly good with muscle cars, a thief might excel at breaking and entering, or a brawler might be infamous as a dirty fighter. To represent this, characters with ratings of 4 or higher in Attributes or Abilities may choose specialties for those Traits.</p>\n<p>A specialty is a particular subcategory of an Attribute or Ability — thus, a character with a Strength 5 might choose to be especially adept in deadlifting, while a character with Performance 4 might be renowned for her singing. Whenever a player makes a die roll involving an activity in which her character has specialized, she may count any die that comes up “10” as two successes instead of just one.</p></div>",
    "ru": "<p>У каждого персонажа Vampire есть Атрибуты. Они отражают базовый потенциал любого человека в мире, а также большинства других живых (и не-живых) существ. У большинства людей Атрибуты от 1 (слабо) до 3 (хорошо), хотя у особо одарённых бывает 4 (отлично) и даже 5 (предел человеческих возможностей). У некоторых старейшин-вампиров оценки ещё выше, а у других Сородичей — например, отвратительно уродливых Носферату — оценки могут быть сверхъестественно ниже человеческого минимума.</p>\n<div class=\"sys-box\" data-slug=\"specialties\"><h4>Специализации</h4>\n<p>Некоторым персонажам особенно хорошо даются отдельные применения их Характеристик. Например, механик может особенно хорошо разбираться в маслкарах, вор — мастерски проникать в дома, а драчун — славиться грязными приёмами. Чтобы это отразить, персонажи с оценкой 4 и выше в Атрибуте или Способности могут выбрать для неё специализацию.</p>\n<p>Специализация — отдельная подкатегория Атрибута или Способности: персонаж с Силой 5 может особенно хорошо поднимать тяжести, а персонаж с Исполнением 4 — славиться пением. Каждый раз, когда игрок бросает кубики на действие, в котором его персонаж специализируется, каждая «10» на кубике считается за два успеха, а не за один.</p></div>"
   },
   "physical": {
    "en": "Physical Attributes define the condition of a character’s body. They indicate how strong, agile, and resilient a character is. Physical Attributes should be taken as the primary category for an action-oriented character. Vampires may use ingested blood to supernaturally augment their Physical (and only their Physical) Attributes.",
    "ru": "Физические Атрибуты определяют состояние тела персонажа: насколько он силён, ловок и вынослив. Для персонажа, ориентированного на действие, Физические Атрибуты стоит сделать основной категорией. Вампиры могут сверхъестественно усиливать выпитой кровью свои Физические (и только Физические) Атрибуты."
   },
   "social": {
    "en": "Despite their often lonely fates, Kindred use human society like building blocks to advance their schemes. Social Attributes delineate a character’s appearance, charm, and ability to interact with society. These Traits are paramount in determining a character’s first impressions, personal dynamics, and relations with other individuals.",
    "ru": "Несмотря на свою часто одинокую участь, Сородичи используют человеческое общество как строительный материал для своих замыслов. Социальные Атрибуты описывают внешность персонажа, его обаяние и умение взаимодействовать с обществом. Эти Характеристики решают, какое первое впечатление производит персонаж, как складываются его личные отношения и связи с другими."
   },
   "mental": {
    "en": "Mental Attributes define a character’s epistemic capacities, including such aspects as memory, intelligence, awareness of one’s surroundings, and the ability to think, learn, and react.",
    "ru": "Ментальные Атрибуты определяют познавательные возможности персонажа: память, интеллект, осознание окружающего и способность думать, учиться и реагировать."
   }
  },
  "abilities": {
   "title": {
    "en": "Abilities",
    "ru": "Способности"
   },
   "html": {
    "en": "<p>As mentioned before, Abilities are the Traits used to describe what you know and what you’ve learned to do. Whereas Attributes represent your raw potential, Abilities represent the ways you’ve learned to use that potential. You may not need anything but brute strength to smash through a door — but if you’re trying to use sheer muscle power to force an engine part into place without breaking anything, you’d better know something about mechanics. When rolling dice, you’ll probably pair an Ability with an appropriate Attribute, in order to properly depict the combination of potential and know-how that’s necessary for getting things done.</p>\n<p>There are 30 Abilities: 10 Talents, 10 Skills, and 10 Knowledges. Each Ability typically covers a broad range of aptitudes. For certain Abilities (Expression, Crafts, Performance, Academics, Law, Science, and Technology), it is best to pick a <a href=\"#attributes/specialties\">specialty</a>, even if the character’s rating in the Ability is not yet 4 or higher. Thus, a character with the Crafts Skill is generally versed in handiwork of all sorts, but might be particularly adept at auto mechanics.</p>",
    "ru": "<p>Как уже говорилось, Способности — Характеристики, описывающие то, что вы знаете и чему научились. Если Атрибуты — это ваш исходный потенциал, то Способности — то, как вы научились им пользоваться. Чтобы выбить дверь, вам может хватить грубой силы, но если вы пытаетесь одной силой мышц вставить деталь двигателя на место, ничего не сломав, вам лучше кое-что понимать в механике. При броске кубиков вы, скорее всего, будете сочетать Способность с подходящим Атрибутом, чтобы отразить сочетание потенциала и умения, необходимое для дела.</p>\n<p>Способностей 30: 10 Талантов, 10 Навыков и 10 Познаний. Каждая Способность обычно охватывает широкий круг умений. Для некоторых Способностей (Самовыражение, Ремесло, Исполнение, Академические знания, Право, Наука и Технологии) лучше выбрать <a href=\"#attributes/specialties\">специализацию</a>, даже если оценка ещё не достигла 4. Так, персонаж с Ремеслом в целом умеет работать руками, но может особенно хорошо разбираться в автомеханике.</p>"
   },
   "talents": {
    "en": "Talents describe what you intuitively know, what you can do without coaching or instruction. The only way to improve your Talents is through direct experience — with the exception of a very few cases (such as studying a text on Jeet Kune Do to learn a single dot of Brawl), these things can’t be learned from a book or an Internet video. If you try an action involving a Talent your character doesn’t possess, there’s no penalty to your basic Attribute dice pool. Talents are so intuitive that virtually everyone can execute them with some degree of capacity.",
    "ru": "Таланты описывают то, что вы знаете интуитивно, что умеете без обучения и подсказок. Улучшить Таланты можно только непосредственным опытом — за редчайшими исключениями (например, изучив книгу о джит кун-до, можно получить одну точку Борьбы) им нельзя научиться по книге или видео из интернета. Если вы пытаетесь совершить действие, требующее Таланта, которого у персонажа нет, штрафа к базовому пулу кубиков Атрибута нет. Таланты настолько интуитивны, что почти любой может с ними хоть как-то справиться."
   },
   "skills": {
    "en": "Skills are Abilities learned through training, apprenticeships, or other instruction. If you try to perform an action involving a Skill in which you have no rating, your difficulty is increased by one. An unskilled worker just isn’t as effective as someone who might have lower Attributes but a better understanding of what the procedure entails.",
    "ru": "Навыки — Способности, освоенные через обучение, ученичество или иные занятия с наставником. Если вы пытаетесь совершить действие, требующее Навыка, которого у вас нет, сложность повышается на один. Неумелый работник просто не так эффективен, как тот, у кого Атрибуты, может, и ниже, зато лучше понимание дела."
   },
   "knowledges": {
    "en": "Knowledges involve the application of the mind, not the body. Consequently, Knowledge Abilities are most often paired with Mental Traits. (It’s possible to roll Charisma + Academics, or even Stamina + Medicine, but such things are pretty rare.) The following descriptions speak of Knowledge levels in collegiate terms, although formal schooling is just one way to improve a Knowledge. Indeed, Knowledges can be self-taught, and the World of Darkness is home to any number of autodidacts. If you don’t have any dots in a Knowledge, you cannot even attempt a roll involving it unless the Storyteller gives explicit permission (such as where common trivia is concerned). If you don’t know Spanish, you can’t try holding a conversation en español on your wits alone.",
    "ru": "Познания — это работа ума, а не тела. Поэтому Познания чаще всего сочетаются с Ментальными Характеристиками. (Можно бросить Харизму + Академические знания или даже Выносливость + Медицину, но такое бывает редко.) В описаниях ниже уровни Познаний сравниваются со ступенями образования, хотя формальное обучение — лишь один из способов их развить. Познания можно освоить и самостоятельно, и в Мире Тьмы полно самоучек. Если у вас нет ни одной точки в Познании, вы даже не можете попытаться совершить бросок с ним без явного разрешения Рассказчика (например, если речь об общеизвестных мелочах). Если вы не знаете испанского, вы не сможете вести беседу по-испански на одной смекалке."
   }
  },
  "backgrounds": {
   "title": {
    "en": "Backgrounds",
    "ru": "Предыстории"
   },
   "html": {
    "en": "<p>Backgrounds describe advantages of relationship, circumstance, and opportunity: material possessions, social networks, and the like. Backgrounds are external, not internal, Traits, and you should always rationalize how you came to possess them, as well as what they represent. Who are your contacts? Why do your allies support you? Where did you meet your retainers? What investments do you possess that yield your four dots in Resources? If you’ve put enough detail into your character concept, selecting appropriate Backgrounds should be easy.</p>\n<p>Although it’s uncommon to make rolls involving Background Traits, your Storyteller might have you do so to see if you can obtain information, goods, or favors. For example, you might have to roll Wits + Resources to keep your stock portfolio healthy, or Manipulation + Contacts to wheedle that extra favor from your smuggler “associate.”</p>\n<p>Certain Backgrounds may be “pooled” among characters in a coterie. See <a href=\"#backgrounds/pooling-backgrounds\">Pooling Backgrounds</a> for more information.</p>",
    "ru": "<p>Предыстории описывают преимущества, которые дают связи, обстоятельства и возможности: имущество, социальные сети и тому подобное. Предыстории — внешние, а не внутренние Характеристики, и вам всегда следует объяснить, как персонаж их получил и что они собой представляют. Кто ваши связи? Почему союзники вас поддерживают? Где вы нашли своих слуг? Какие вложения приносят вам четыре точки Ресурсов? Если вы достаточно продумали концепцию персонажа, подобрать подходящие Предыстории будет легко.</p>\n<p>Хотя броски с Предысториями бывают нечасто, Рассказчик может попросить вас бросить кубики, чтобы узнать, удастся ли раздобыть сведения, вещи или услуги. Например, вам может понадобиться бросить Сообразительность + Ресурсы, чтобы ваш инвестиционный портфель оставался здоровым, или Манипулирование + Связи, чтобы выпросить лишнюю услугу у вашего «партнёра»-контрабандиста.</p>\n<p>Некоторые Предыстории члены котерии могут «объединять». Подробнее — в разделе <a href=\"#backgrounds/pooling-backgrounds\">Общие Предыстории</a>.</p>"
   },
   "pooling": {
    "en": "<p>Some Backgrounds lend themselves to joint ownership. Specifically, the members of a coterie may choose to pool their individual stores of Allies, Contacts, Domain, Herd, Influence, Resources, and Retainers.</p>\n<h4>The Anchor</h4>\n<p>You and the other players choose one Background as the anchor that holds the shared assets together. For example, this Background might be Domain, with the physical place the characters claim as their haven and for hunting, which also acts as a meeting ground for the mortals they deal with, a repository for their wealth, and so on. Any of the poolable Backgrounds can serve in this role, however: Herd might be this coterie’s key to sustenance and stability.</p>\n<p>No Background pool can have more dots assigned to it than the Anchor Background does at any time. If the Background is damaged by events during play or between sessions, other assets drift away from the characters’ control, and it takes effort to win them back. Any character contributing to the pool may pull his stake out at any time. The dislocations guarantee some damage: The character gets back one dot less than he put in.</p>\n<p class=\"sys-example\"><em>Example:</em> The members of the Bloody Sunday coterie build their Background pool around Domain. The physical territory of a ruined church and its economically depressed environs give them the opportunity to interact with down-and-out members of their squalid neighborhood and a ragged group of mortals who fear the creepy squatters in the old church. They put a total of four dots into the Domain pool. Members of the coterie also spend three points on pooled Resources and three points on pooled Influence.</p>\n<p class=\"sys-example\">Then things go awry. A Sabbat incursion leads to the arrival of a trouble-shooting Archon, and in the city’s paranoia, another coterie mistakes Bloody Sunday for a Sabbat pack and sets the church on fire. The Domain rating drops from 4 to 2. Nobody comes to a burned-down church to score, so the coterie’s drug-related Resources also drops to 2. With the church slated for demolition (after a particularly harrowing encounter, the coterie barely avoided the fire marshal discovering that they made their haven there), the coterie’s pooled Influence also falls from 3 to 2 as they fight the zoning and demolition permits through proxies.</p>\n<p class=\"sys-example\">Sustained effort by Bloody Sunday can repair the damage. Many options are available, from having the church declared a local historical site and thus exempt from demolition “pending repairs” — to taking a tricky political path and trying to achieve satisfaction from the mistaken coterie (or overzealous Archon…).</p>\n<p>As the Anchor Background rating rises again, so do the ratings of those anchored to it, as a result of storytelling directed toward the goals of improving lost Backgrounds.</p>\n<p>Under normal circumstances, a coterie can’t change its Anchor Background, nor can it acquire a new Anchor Background. While it may choose to abandon a certain Background asset over the course of a chronicle (and thus free itself of the limitations of the pooled Backgrounds in question), the fact that Backgrounds change value only as a result of the story’s events means that the coterie must acquire new Backgrounds in that manner, rather than through freebie or experience points.</p>\n<p>In the end, most vampires end up following personal goals over the course of their unlives. Pooled Backgrounds are a great way for young Kindred to gain an initial advantage as neonates in the World of Darkness, but they quickly become outdated or even liabilities as the Kindred formerly attached to them pursue their own, private agendas.</p>\n<h4>Using Pooled Backgrounds</h4>\n<p>Pooled Backgrounds are shared resources; essentially the coterie’s communal property. Anyone who contributes to the pool (no matter how much he contributes) has equal access to it. Even if the character donates to only one of the pool’s associated Backgrounds, he still has equal access to it. Not everyone can use the pool simultaneously, though. A Herd pool of seven dots can grant access only to the same, finite number of vessels. Just how those points are split up depends on the circumstances and agreements between the characters.</p>\n<p class=\"sys-example\"><em>Example:</em> Four players decide that their characters are forming a Background pool. Their anchor is Resources (the thriving blood doll trade among jaded elders), and they wish to get dots in Contacts (from the elders themselves), Domain (recognition of sovereign hunting grounds from the elders for whom they’re providing fresh vessels), and Retainers (a few lackeys who can move about by day). Jeff contributes three dots of Resources; Michelle contributes another two dots of Resources and two of Domain; Joe contributes another two dots of Retainers, two to Contacts, and one to Domain. Finally, Kelley — who is short on dots — contributes only one dot of Retainers. This makes the pool Resources 5, Contacts 2, Domain 3, Retainers 3. All the players can have their characters tap this pool equally, even Kelley, who contributed only a single dot.</p>\n<p>At the Storyteller’s discretion, players can agree to place individual access limits on shared Backgrounds, to reflect any agreements their characters have made with one another. Sometimes being the Kindred who contributed fewer Backgrounds than the others comes with its own considerations.</p>\n<h4>Upper Limits</h4>\n<p>By pooling points, a coterie can get Backgrounds that surpass the normal five-dot limit. This arrangement is normal, and it reflects the advantages of cooperation. A group can secure a larger domain or maintain a larger network of allies and contacts than a single vampire can. There is no absolute upper limit on the level to which a pooled Background can rise, but things can get downright ludicrous if you aren’t careful. It’s usually best for the Storyteller to impose a 10-dot limit on the Anchor Background (and thus on all others).</p>\n<p>The Storyteller should also take into consideration the scaling of Backgrounds, increasing their reliability rather than their quantitative value as the ratings escalate among the coterie. For example, if an average player group of four players each contributes a single dot or two to a shared Resources pool of 6, the effect shouldn’t be that they’re collectively the world’s secret Kindred billionaires, but rather that they’re of more modest means, and that those means are more difficult to wrest from them by other jealous vampires. This is a question of balancing player expectations with elements of the story, so be sure to set some guidelines for what the shared Backgrounds actually represent before the chronicle begins.</p>",
    "ru": "<p>Некоторые Предыстории хорошо подходят для совместного владения. Члены котерии могут объединить свои Союзники, Связи, Домен, Стадо, Влияние, Ресурсы и Слуг.</p>\n<h4>Якорь</h4>\n<p>Вы и другие игроки выбираете одну Предысторию в качестве якоря, который удерживает общие активы вместе. Например, это может быть Домен: место, которое персонажи считают своим убежищем и охотничьими угодьями, где они также встречаются со смертными, с которыми имеют дело, хранят своё богатство и так далее. Однако якорем может стать любая Предыстория, которую можно объединять: например, для какой-то котерии ключом к пропитанию и стабильности будет Стадо.</p>\n<p>Ни в одну общую Предысторию нельзя вложить больше точек, чем в данный момент есть у Предыстории-якоря. Если события игры или происходящее между сессиями повреждают эту Предысторию, другие активы ускользают из-под контроля персонажей, и вернуть их стоит усилий. Любой персонаж, вложившийся в общий запас, может в любой момент забрать свою долю. Такая встряска неизбежно наносит ущерб: персонаж получает обратно на одну точку меньше, чем вложил.</p>\n<p class=\"sys-example\"><em>Пример:</em> Члены котерии «Кровавое воскресенье» строят общий запас Предысторий вокруг Домена. Территория разрушенной церкви и её нищие окрестности позволяют им общаться с опустившимися обитателями убогого квартала и с жалкой кучкой смертных, которые боятся жутких самозахватчиков старой церкви. В общий Домен они вкладывают в сумме четыре точки. Кроме того, члены котерии тратят три очка на общие Ресурсы и три — на общее Влияние.</p>\n<p class=\"sys-example\">Потом всё идёт наперекосяк. Вторжение Шабаша приводит в город Архонта-«решалу», и в охватившей город паранойе другая котерия принимает «Кровавое воскресенье» за стаю Шабаша и поджигает церковь. Домен падает с 4 до 2. Никто не ходит за дозой в сгоревшую церковь, поэтому связанные с наркотиками Ресурсы котерии тоже падают до 2. Церковь собираются снести (после особенно жуткого эпизода котерия едва не попалась пожарному инспектору, обнаружившему, что они устроили там убежище), и общее Влияние котерии тоже падает с 3 до 2, пока она через подставных лиц борется с разрешениями на снос.</p>\n<p class=\"sys-example\">Упорные усилия «Кровавого воскресенья» могут исправить положение. Вариантов много: от того, чтобы церковь объявили местным историческим памятником и тем самым избавили от сноса «до ремонта», до хитрого политического пути — требовать удовлетворения от ошибившейся котерии (или от слишком ретивого Архонта…).</p>\n<p>Когда оценка Предыстории-якоря снова растёт, растут и оценки привязанных к ней Предысторий — благодаря истории, направленной на восстановление утраченного.</p>\n<p>В обычных обстоятельствах котерия не может сменить Предысторию-якорь или обзавестись новой. Хотя котерия может по ходу хроники отказаться от какого-то актива (и тем самым избавиться от ограничений соответствующих общих Предысторий), Предыстории меняются только в результате событий истории, а значит, новые Предыстории котерия тоже должна получать таким путём, а не за свободные очки или очки опыта.</p>\n<p>В конце концов большинство вампиров на протяжении своих не-жизней преследуют личные цели. Общие Предыстории — отличный способ для молодых Сородичей получить начальное преимущество в Мире Тьмы, но они быстро устаревают или даже становятся обузой, когда Сородичи, некогда с ними связанные, начинают преследовать собственные, личные цели.</p>\n<h4>Как пользоваться общими Предысториями</h4>\n<p>Общие Предыстории — общий ресурс, по сути общая собственность котерии. Каждый, кто вложился в общий запас (сколько бы он ни вложил), имеет к нему равный доступ. Даже если персонаж вложился лишь в одну из общих Предысторий, доступ у него такой же. Однако пользоваться запасом одновременно могут не все: общее Стадо в семь точек даёт доступ лишь к тому же ограниченному числу сосудов. Как именно делятся очки, зависит от обстоятельств и договорённостей между персонажами.</p>\n<p class=\"sys-example\"><em>Пример:</em> Четверо игроков решают, что их персонажи создают общий запас Предысторий. Якорь — Ресурсы (процветающая торговля «кровавыми куклами» среди пресыщенных старейшин), и они хотят получить точки в Связях (среди самих старейшин), Домене (признание суверенных охотничьих угодий от старейшин, которым они поставляют свежие сосуды) и Слугах (несколько прислужников, способных передвигаться днём). Джефф вкладывает три точки Ресурсов; Мишель — ещё две точки Ресурсов и две — Домена; Джо — ещё две точки Слуг, две — Связей и одну — Домена. Наконец, Келли, у которой мало точек, вкладывает лишь одну точку Слуг. В итоге запас таков: Ресурсы 5, Связи 2, Домен 3, Слуги 3. Все игроки могут пользоваться этим запасом наравне — даже Келли, вложившая всего одну точку.</p>\n<p>По решению Рассказчика игроки могут договориться об индивидуальных ограничениях доступа к общим Предысториям, отражающих договорённости персонажей. Порой у того Сородича, кто вложил меньше других, свои особые обстоятельства.</p>\n<h4>Верхние пределы</h4>\n<p>Объединяя очки, котерия может получить Предыстории выше обычного предела в пять точек. Это нормально и отражает выгоды сотрудничества. Группа может удерживать больший домен или поддерживать более широкую сеть союзников и связей, чем одиночка. Абсолютного предела, до которого может вырасти общая Предыстория, нет, но если не проявлять осторожность, всё может стать откровенно нелепым. Обычно Рассказчику лучше установить предел в 10 точек для Предыстории-якоря (а значит, и для всех остальных).</p>\n<p>Рассказчику также стоит учитывать масштаб Предысторий: с ростом оценок в котерии повышать скорее их надёжность, чем количественную ценность. Например, если обычная группа из четырёх игроков вкладывает по точке-две в общие Ресурсы с оценкой 6, это не должно означать, что вместе они — тайные миллиардеры мира Сородичей; скорее у них скромный достаток, который другим завистливым вампирам труднее у них отнять. Это вопрос баланса между ожиданиями игроков и элементами истории, поэтому до начала хроники обязательно договоритесь, что именно представляют собой общие Предыстории.</p>"
   },
   "poolingTitle": {
    "en": "Pooling Backgrounds",
    "ru": "Общие Предыстории"
   }
  },
  "virtues": {
   "title": {
    "en": "Virtues & Humanity",
    "ru": "Добродетели и Человечность"
   },
   "html": {
    "en": "<p>The Virtue Traits define a character’s outlook on unlife — they shape a character’s ethical code and describe his commitment to his chosen morality. Virtues exist to help give a character a sense of being, not to force players to portray their characters in a given way. However, Kindred are passionate creatures, and sometimes an act or situation may force a character to consider exactly how she should react to a given stimulus. Virtues come into play when a character faces an impending frenzy, does something ethically questionable (according to the character’s morality), or confronts something that terrifies or disturbs her.</p>\n<p>A vampire’s Virtues are determined by his Path, the particular code of ethics he follows. Most Camarilla Kindred maintain their mortal values and follow the Path of Humanity (referred to simply as “Humanity”), but other vampires often subscribe to radically different philosophies.</p>\n<p>At character creation, a character’s Humanity is equal to his Conscience + Self-Control Virtues.</p>",
    "ru": "<p>Добродетели определяют взгляд персонажа на не-жизнь: они формируют его нравственный кодекс и показывают, насколько он предан выбранной морали. Добродетели нужны, чтобы придать персонажу ощущение себя, а не чтобы заставлять игроков изображать персонажей определённым образом. Однако Сородичи — существа страстные, и порой поступок или ситуация заставляют персонажа задуматься, как именно ему следует отреагировать. Добродетели вступают в игру, когда персонажу грозит Безумие, когда он совершает что-то сомнительное (с точки зрения своей морали) или сталкивается с тем, что его пугает или тревожит.</p>\n<p>Добродетели вампира определяются его Путём — тем нравственным кодексом, которому он следует. Большинство Сородичей Камарильи сохраняют смертные ценности и следуют Пути Человечности (называемому просто «Человечностью»), но другие вампиры нередко исповедуют радикально иные философии.</p>\n<p>При создании персонажа его Человечность равна Совести + Самоконтролю.</p>"
   },
   "humanityTitle": {
    "en": "Humanity and Paths",
    "ru": "Человечность и Пути"
   },
   "humanity": {
    "en": "<p>Humanity and the Paths define your character’s outlook on unlife. A character has either a Humanity rating or a rating in a specific Path, never both (though a character may pretend). Humanity is the default Trait.</p>\n<p>A character’s starting Humanity rating equals the sum of her Conscience + Self-Control Traits, yielding a score between 5 and 9 (more if she raised her Virtues with freebie points). Players can also increase their Humanity with freebie points, as too low a rating indicates that the Beast lies in close proximity.</p>\n<p>Certain Kindred, particularly the vampires of the Sabbat, adhere to different ethical outlooks. For these vampires, the Virtues of Conviction and Instinct may replace the Virtues of Conscience and Self-Control, respectively. Characters on Paths other than Humanity may use different Virtues to determine their initial Path ratings. Every character starts out with one dot in Conscience and Self-Control, and zero dots in Conviction and Instinct.</p>",
    "ru": "<p>Человечность и Пути определяют взгляд персонажа на не-жизнь. У персонажа есть либо Человечность, либо оценка определённого Пути, но никогда не то и другое сразу (хотя персонаж может притворяться). По умолчанию используется Человечность.</p>\n<p>Начальная Человечность персонажа равна сумме его Совести + Самоконтроля, то есть от 5 до 9 (больше, если он поднял Добродетели за свободные очки). Игроки также могут поднять Человечность за свободные очки: слишком низкая оценка означает, что Зверь совсем рядом.</p>\n<p>Некоторые Сородичи, особенно вампиры Шабаша, придерживаются иных нравственных взглядов. У таких вампиров Добродетели Убеждённость и Инстинкт могут заменить Совесть и Самоконтроль соответственно. Персонажи, следующие иным Путям, чем Человечность, могут определять начальную оценку Пути по другим Добродетелям. Каждый персонаж начинает с одной точкой Совести и Самоконтроля и нулём точек Убеждённости и Инстинкта.</p>"
   }
  },
  "vitals": {
   "title": {
    "en": "Willpower, Blood & Health",
    "ru": "Сила Воли, кровь и Здоровье"
   },
   "willpower": {
    "en": "<p>Willpower measures a character’s inner drive and competence at overcoming unfavorable odds. Unlike other Traits, Willpower has both a permanent rating and a temporary pool of points. The rating is rolled or tested, while the pool is spent. When a player spends a point of a character’s Willpower, she should cross off the point from the Willpower pool (the squares), not the Willpower rating (the circles). The rating stays constant — if a character needs to roll Willpower for some reason, she bases the roll on the permanent rating. The pool is used up during the story.</p>\n<p>A character’s Willpower pool will likely fluctuate a great deal during the course of a story or chronicle. It decreases by one point every time a player uses a Willpower point to enable his character to do something extraordinary, like maintain self-control or gain an automatic success. Eventually, the character will have no Willpower left, and will no longer be able to exert the effort he once could. A character with no Willpower pool is exhausted mentally, physically, and spiritually, and will have great difficulty doing anything, as he can no longer muster the energy to undertake an action or cause. Willpower points can be regained during the course of a story, though players are advised to be frugal with their characters’ Willpower pools.</p>\n<p>The Willpower Trait is measured on a 1–10 scale rather than a 1–5 scale. At character creation, a character’s Willpower is equal to his Courage Virtue.</p>",
    "ru": "<p>Сила Воли измеряет внутреннюю волю персонажа и его способность одолевать неблагоприятные обстоятельства. В отличие от других Характеристик, у Силы Воли есть и постоянная оценка, и временный запас очков. На оценку бросают кубики или проверяют её, а запас тратят. Тратя очко Силы Воли персонажа, игрок вычёркивает очко из запаса (квадратики), а не из оценки (кружки). Оценка остаётся неизменной: если персонажу нужно бросить кубики на Силу Воли, бросок основывается на постоянной оценке. Запас расходуется по ходу истории.</p>\n<p>Запас Силы Воли персонажа, скорее всего, будет сильно колебаться по ходу истории или хроники. Он уменьшается на одно очко каждый раз, когда игрок тратит очко Силы Воли, чтобы персонаж совершил что-то необычное, например сохранил самообладание или получил автоматический успех. В конце концов Сила Воли у персонажа закончится, и он больше не сможет прилагать прежних усилий. Персонаж без запаса Силы Воли истощён умственно, физически и духовно, и ему очень трудно что-либо делать: у него больше нет сил браться за дело или цель. Очки Силы Воли можно восстанавливать по ходу истории, но игрокам советуют расходовать запас Силы Воли бережно.</p>\n<p>Сила Воли измеряется по шкале от 1 до 10, а не от 1 до 5. При создании персонажа его Сила Воли равна его Смелости.</p>"
   },
   "blood": {
    "en": "<p>A character’s blood pool measures how much vitae the vampire has in his system. The blood pool comprises a number of individual blood points. Each blood point corresponds roughly to one-tenth of the blood in an average adult mortal (about half a litre outside of a human).</p>\n<p>The maximum number of blood points a vampire may ingest is dictated by his Generation, as is the number of blood points he may spend in a single turn. A vampire with zero blood points in his system is ravenously hungry and likely in the throes of frenzy.</p>",
    "ru": "<p>Запас крови показывает, сколько виты в организме вампира. Запас крови состоит из отдельных пунктов крови. Каждый пункт крови примерно соответствует одной десятой крови взрослого смертного (около половины литра вне человеческого тела).</p>\n<p>Максимальное количество пунктов крови, которое вампир может в себя вместить, зависит от его Поколения, как и количество пунктов, которое он может потратить за один ход. Вампир с нулём пунктов крови в организме зверски голоден и, скорее всего, охвачен Безумием.</p>"
   },
   "generationNotes": {
    "en": "<p><strong>Max. Trait Rating:</strong> This indicates the highest permanent Trait rating (excluding Humanity/Path ratings and Willpower ratings) a vampire of the given Generation can have. This is especially important with regard to Disciplines and Attributes.</p>\n<p><strong>Blood Pool Max.:</strong> The maximum number of blood points a vampire may keep in her system. Remember that elder vampires concentrate their blood — while the volume of blood in their bodies is no greater than any other vampire’s, each half-litre of blood is worth more than one point.</p>\n<p><strong>Blood Points/Turn:</strong> This indicates how many blood points a vampire can spend in a single turn.</p>",
    "ru": "<p><strong>Макс. оценка Характеристики:</strong> наибольшая постоянная оценка Характеристики (кроме Человечности/Пути и Силы Воли), которая может быть у вампира данного Поколения. Особенно важно для Дисциплин и Атрибутов.</p>\n<p><strong>Макс. запас крови:</strong> наибольшее количество пунктов крови, которое вампир может хранить в организме. Помните, что у старейшин кровь концентрированнее: хотя объём крови в их телах не больше, чем у других вампиров, каждые пол-литра стоят больше одного пункта.</p>\n<p><strong>Пунктов крови за ход:</strong> сколько пунктов крови вампир может потратить за один ход.</p>"
   },
   "health": {
    "en": "<p>The Health Trait measures a character’s physical condition, from perfect health to Final Death. As characters are wounded or otherwise impaired, they lose health levels, then regain them as they heal. A character’s Health Trait consists of seven different “health levels,” and each level applies a different dice pool penalty to any actions taken by the person in question. A character who is Hurt subtracts one die from her action dice pools, while a Crippled character subtracts five dice from her action dice pools. If health level penalties leave a character with no dice in a given dice pool, the character cannot take that action. However, a point of Willpower can be spent to ignore wound penalties for one turn.</p>\n<p>Note that dice pool penalties from health level loss apply only to actions. They do not apply to purely reflexive dice pools, such as soak dice, most Virtue checks, or Willpower rolls to abort to another action. If a character is Wounded and suffers more non-aggravated damage, he may still soak with his full Stamina (plus Fortitude, if he has it). The health level penalties do apply to damage rolls for Strength-based attacks, but not for mechanical weapons like firearms. Ultimately, this rule must be adjudicated by the Storyteller and common sense.</p>\n<p>A character at the Incapacitated health level is utterly immobilized and can take no action of any kind except healing himself with blood points (if the character is a vampire or ghoul) or swallowing blood that is offered to him. A mortal who reaches this stage is a breath away from death; if she takes any more damage, she dies. If a Kindred suffers an aggravated wound after being Incapacitated, he dies the Final Death. A vampire at the Incapacitated health level with no more blood in his body immediately sinks into torpor.</p>",
    "ru": "<p>Здоровье показывает физическое состояние персонажа — от полного здоровья до Окончательной Смерти. Получая раны или иные повреждения, персонажи теряют уровни здоровья, а исцеляясь — восстанавливают их. Здоровье персонажа состоит из семи «уровней здоровья», и каждый уровень даёт свой штраф к пулу кубиков на любые действия. Персонаж в состоянии «Ранен» вычитает из пулов на действия один кубик, а в состоянии «Обездвижен» — пять. Если из-за штрафов за раны в пуле не остаётся кубиков, персонаж не может совершить это действие. Однако можно потратить очко Силы Воли, чтобы на один ход не учитывать штрафы за раны.</p>\n<p>Учтите: штрафы за потерю уровней здоровья применяются только к действиям. Они не касаются чисто рефлекторных пулов — поглощения урона, большинства проверок Добродетелей или бросков Силы Воли, чтобы прервать действие и перейти к другому. Если «Израненный» персонаж получает ещё неаггравированный урон, он всё равно поглощает его полной Выносливостью (плюс Стойкость, если она есть). Штрафы за уровни здоровья применяются к броскам урона для атак, основанных на Силе, но не для механического оружия вроде огнестрельного. В конечном счёте это правило решают Рассказчик и здравый смысл.</p>\n<p>Персонаж на уровне «Недееспособен» полностью обездвижен и не может совершать никаких действий, кроме исцеления пунктами крови (если это вампир или гуль) или глотания предложенной ему крови. Смертный на этой стадии на волосок от смерти: любой дополнительный урон его убьёт. Если Сородич, будучи недееспособным, получает аггравированную рану, он гибнет Окончательной Смертью. Вампир на уровне «Недееспособен» без крови в теле немедленно впадает в торпор.</p>"
   }
  },
  "experience": {
   "title": {
    "en": "Experience",
    "ru": "Опыт"
   },
   "html": {
    "en": "<p>During the course of a chronicle, characters — much like players over the course of their lives — learn from their mistakes and grow. Change is inevitable, even for the eternal undead. Over years and centuries, vampires hone their Disciplines, learn (and forget) the ins and outs of cultures and languages, and refine their skills at the Jyhad.</p>\n<p>A great deal of what characters learn is beyond the scope of any game system to reflect. In many cases the more mundane aspects of growing older — and, one would hope, wiser — are reflected in the players’ increased confidence and perspicacity. Learning to lock your car when you leave it in a public parking place is simply common sense, not really a skill that can be purchased. Emotional transformations are roleplayed, not bought.</p>\n<p>Sometimes, though, characters improve themselves in skills magical or mundane. A system of rewards, called experience points, is used to reflect these more quantitative changes. Experience points reflect the Traits that a vampire hones as time passes.</p>\n<p>At the end of each story, the Storyteller awards experience points to each character. The players then write down how many experience points the character has earned. Between stories, players may spend their characters’ experience points to purchase or increase Traits. Experience points can be used to improve Attributes, to acquire new Abilities or enhance ones the character already has, to raise existing Disciplines or purchase new ones, or to increase Virtues. Backgrounds may not be purchased through experience points, though they may be acquired through roleplaying if, for example, the character makes a new friend, acquires a windfall, or commits diablerie. The costs for all of these different changes vary greatly, as shown on the chart below.</p>\n<p>The Storyteller is the final arbiter of how many experience points each character receives, as well as which Traits may be raised. Accordingly, the Storyteller should oversee where experience points are spent. Players may wish to put points into areas that don’t honestly reflect what the character has learned during the story or chronicle, in which case the Storyteller can veto their actions. For example, if a character did not use his Dominate Discipline at all during a story, he could not have improved it, and thus the Storyteller should not allow him to increase the number of dots in that Discipline. The same stands for improving Virtues: A character who just killed three children and diablerized her sire has no logical grounds for increasing her Humanity rating. Note that a character does not have to use his Traits successfully to be eligible for an increase. We often learn more from failure than from success, and the undead are no different.</p>\n<p>As Storyteller, try to be fair about experience-point expenditure, and never take things to the point at which the player feels he has no control over the character any longer. Ask the players what they feel their characters learned before awarding any points, and use that as part of the basis for giving them experience points. These limitations are put forth to add a level of reality to the game. If the changes in the character are completely random, the impact is lost. Weave the changes into the course of events, and make the changes reflect what has occurred.</p>\n<p>Virtues increased by experience have no impact on the character’s Humanity, Path, or Willpower. Once the character-creation process is finished, that’s the end of the matter. For example, a character who, during a story, manages to act in spite of his fear of fire is eligible for a Courage increase, but increasing Courage does not automatically increase Willpower.</p>\n<p>No Trait may be increased by more than one point during the course of a story. Vast changes in Traits take time, and the game should reflect that limitation.</p>",
    "ru": "<p>По ходу хроники персонажи — как и игроки на протяжении жизни — учатся на ошибках и растут. Перемены неизбежны даже для вечных не-мёртвых. За годы и века вампиры оттачивают Дисциплины, узнают (и забывают) тонкости культур и языков и совершенствуют своё мастерство в Джихаде.</p>\n<p>Многое из того, чему учатся персонажи, не под силу отразить никакой игровой системе. Часто более будничные стороны взросления — и, хочется надеяться, обретения мудрости — проявляются в возросшей уверенности и проницательности самих игроков. Запирать машину на общественной парковке — просто здравый смысл, а не навык, который можно купить. Эмоциональные перемены отыгрываются, а не покупаются.</p>\n<p>Но иногда персонажи совершенствуются в умениях, магических или обыденных. Для этих более измеримых перемен используется система наград — очки опыта. Очки опыта отражают Характеристики, которые вампир оттачивает с течением времени.</p>\n<p>В конце каждой истории Рассказчик выдаёт каждому персонажу очки опыта. Игроки записывают, сколько очков опыта заработал персонаж. Между историями игроки могут тратить очки опыта персонажей на покупку или повышение Характеристик. Очки опыта можно тратить на повышение Атрибутов, на новые Способности или развитие имеющихся, на повышение Дисциплин или покупку новых, на повышение Добродетелей. Предыстории нельзя купить за опыт, но их можно получить через отыгрыш — например, если персонаж заводит нового друга, получает неожиданное богатство или совершает диаблери. Стоимость всех этих изменений сильно различается — см. таблицу ниже.</p>\n<p>Последнее слово о том, сколько очков опыта получает каждый персонаж и какие Характеристики можно повысить, за Рассказчиком. Поэтому Рассказчику стоит следить за тем, на что тратятся очки опыта. Игроки могут захотеть вложить очки в то, что не отражает честно усвоенного персонажем за историю или хронику, — тогда Рассказчик может наложить вето. Например, если персонаж за всю историю ни разу не применил Доминирование, он не мог его развить, и Рассказчику не стоит разрешать ему повышать эту Дисциплину. То же касается Добродетелей: у персонажа, который только что убил троих детей и совершил диаблери над своим сиром, нет никаких логичных оснований повышать Человечность. Учтите: чтобы иметь право на повышение, персонажу не обязательно использовать Характеристику успешно. На неудачах мы часто учимся больше, чем на успехах, и не-мёртвые не исключение.</p>\n<p>Рассказчику стоит быть справедливым в вопросе трат опыта и никогда не доводить дело до того, что игрок почувствует, что больше не управляет своим персонажем. Прежде чем выдавать очки, спросите игроков, чему, по их мнению, научились их персонажи, и учитывайте это при награждении. Эти ограничения нужны, чтобы придать игре реалистичности. Если изменения в персонаже совершенно случайны, они теряют смысл. Вплетайте изменения в ход событий и пусть они отражают то, что произошло.</p>\n<p>Добродетели, повышенные за опыт, не влияют на Человечность, Путь или Силу Воли персонажа. Когда создание персонажа закончено, вопрос закрыт. Например, персонаж, который по ходу истории сумел действовать вопреки страху перед огнём, может повысить Смелость, но повышение Смелости не повышает автоматически Силу Воли.</p>\n<p>Ни одну Характеристику нельзя повысить больше чем на одну точку за историю. Большие изменения Характеристик требуют времени, и игра должна это отражать.</p>"
   },
   "newTraitsTitle": {
    "en": "New Traits",
    "ru": "Новые Характеристики"
   },
   "newTraits": {
    "en": "<p>Increasing existing Traits can be done fairly readily, so long as the character uses or practices the Trait in question. Learning new Traits, however, is a little more difficult. Even a vampire can’t simply pick up a functioning legal knowledge or learn to fight if he doesn’t know even the basics (to say nothing of learning a new Discipline). Thus, learning an entirely new Ability or Discipline requires some tutoring and study, in addition to the required experience-point expenditure. This study can be simple (a night-school course to learn the basics of Computer) or brutally difficult (months or even years of mind-bending rituals, formulas, and blood manipulation to learn the first dot in Thaumaturgy), but it must always be accomplished. Having the Mentor Background helps, but even a mentor can teach only what she herself knows.</p>\n<p>Storytellers: Do not allow players to neglect this requirement! Particularly for more esoteric arts such as Disciplines, pursuit of new knowledge — and payment for same — can lead to all manner of incredible stories.</p>",
    "ru": "<p>Повышать имеющиеся Характеристики довольно легко, если персонаж применяет или упражняет их. Осваивать новые Характеристики несколько труднее. Даже вампир не может просто взять и обзавестись рабочими познаниями в праве или научиться драться, если не знает даже основ (не говоря уже о новой Дисциплине). Поэтому изучение совершенно новой Способности или Дисциплины требует наставничества и учёбы — помимо необходимых очков опыта. Учёба может быть простой (вечерние курсы, чтобы освоить основы Компьютеров) или невероятно тяжёлой (месяцы или даже годы сводящих с ума ритуалов, формул и манипуляций с кровью ради первой точки Тауматургии), но пройти её нужно всегда. Предыстория Наставник помогает, но даже наставник может научить лишь тому, что знает сам.</p>\n<p>Рассказчики: не позволяйте игрокам пренебрегать этим требованием! Особенно в случае столь тайных искусств, как Дисциплины, поиски новых знаний — и плата за них — могут породить самые невероятные истории.</p>"
   },
   "awardingTitle": {
    "en": "Awarding Experience Points",
    "ru": "Как выдавать очки опыта"
   },
   "awarding": {
    "en": "<p>Awarding experience points is a double-edged sword. As a Storyteller, you can hurt your chronicle by giving away too many as well as too few. If you give more to some players than you do to others, you might seem as if you’re playing favorites, and you also risk unbalancing the game. However, the characters who do the most, who take the risks and learn from their mistakes instead of simply sitting on the sidelines, deserve the experience points to reflect the changes they’re going through. The rules below should help you avoid most problems, but you should feel free to experiment and fine-tune them to fit your needs.</p>\n<h4>End of Each Chapter</h4>\n<p>At the end of each game session, or chapter, you should award the characters between one and five experience points. One point is awarded automatically, simply because the character experienced the chapter’s events. Despite ourselves, we tend to learn from the follies of others as we do from our own.</p>\n<ul class=\"sys-list\">\n<li><strong>One Point — Automatic:</strong> Each player gets one point at the end of each chapter.</li>\n<li><strong>One Point — Learning Curve:</strong> Ask the player what his character learned in the course of the night’s events. If you agree with the answer, give the player one experience point.</li>\n<li><strong>One Point — Roleplaying:</strong> The player carried out the role of her character well, not only entertainingly but appropriately. The player performed as the character should in the circumstances. Truly inspired roleplaying might merit two experience points.</li>\n<li><strong>One Point — Heroism:</strong> On rare occasions even vampires can truly behave as heroes, risking all to let friends or even strangers escape from disaster or death. If a character acts heroically and manages to survive, he should be rewarded. Some players might try to take advantage of this idea. Don’t let them. Stupidity and suicidal behavior should not be mistaken for heroism.</li>\n</ul>\n<h4>The End of the Story</h4>\n<p>You might decide to give extra experience points at the end of a story, if the players have done their part and the characters have faced down substantial trials. Only a few points should be given this way, as they are effectively “bonus points” for a job well done.</p>\n<ul class=\"sys-list\">\n<li><strong>One Point — Success:</strong> The characters achieved all or part of the goals they set out to accomplish. Even minor victories can be rewarded if they pushed the game forward.</li>\n<li><strong>One Point — Danger:</strong> The characters survived against harsh odds and grave dangers.</li>\n<li><strong>One Point — Wisdom:</strong> The player, and thus the character, came up with a brilliant plan or even a spontaneous strategy that enabled the coterie to survive when it would likely have failed otherwise.</li>\n</ul>\n<p>More points can be awarded if you decide they should be, or if you want the characters to advance more quickly than they currently are.</p>",
    "ru": "<p>Выдача очков опыта — палка о двух концах. Рассказчик может навредить хронике, раздавая их и слишком щедро, и слишком скупо. Если одним игрокам вы даёте больше, чем другим, может показаться, что у вас любимчики, и вы рискуете нарушить баланс игры. Однако персонажи, которые делают больше всех, рискуют и учатся на ошибках, а не отсиживаются в стороне, заслуживают очков опыта, отражающих перемены, через которые они проходят. Правила ниже помогут избежать большинства проблем, но не стесняйтесь экспериментировать и подстраивать их под свои нужды.</p>\n<h4>В конце каждой главы</h4>\n<p>В конце каждой игровой сессии, или главы, выдавайте персонажам от одного до пяти очков опыта. Одно очко выдаётся автоматически — просто за то, что персонаж пережил события главы. Хотим мы того или нет, мы учимся на чужих глупостях так же, как на своих.</p>\n<ul class=\"sys-list\">\n<li><strong>Одно очко — автоматически:</strong> каждый игрок получает одно очко в конце каждой главы.</li>\n<li><strong>Одно очко — урок:</strong> спросите игрока, чему его персонаж научился за события этой ночи. Если вы согласны с ответом, дайте игроку одно очко опыта.</li>\n<li><strong>Одно очко — отыгрыш:</strong> игрок хорошо отыграл роль персонажа — не только увлекательно, но и уместно. Игрок поступал так, как персонаж поступил бы в этих обстоятельствах. По-настоящему вдохновенный отыгрыш может стоить двух очков опыта.</li>\n<li><strong>Одно очко — героизм:</strong> изредка даже вампиры способны на настоящий героизм, рискуя всем, чтобы друзья или даже незнакомцы спаслись от беды или смерти. Если персонаж поступает героически и выживает, его стоит наградить. Некоторые игроки могут попытаться этим злоупотребить. Не позволяйте. Глупость и самоубийственное поведение не следует путать с героизмом.</li>\n</ul>\n<h4>В конце истории</h4>\n<p>Вы можете дать дополнительные очки опыта в конце истории, если игроки внесли свой вклад, а персонажи прошли серьёзные испытания. Таких очков стоит давать немного: по сути, это «премия» за хорошо сделанную работу.</p>\n<ul class=\"sys-list\">\n<li><strong>Одно очко — успех:</strong> персонажи достигли всех или части поставленных целей. Даже небольшие победы можно наградить, если они продвинули игру.</li>\n<li><strong>Одно очко — опасность:</strong> персонажи выжили вопреки суровым обстоятельствам и смертельным опасностям.</li>\n<li><strong>Одно очко — мудрость:</strong> игрок, а значит, и персонаж, придумал блестящий план или даже спонтанную стратегию, благодаря которой котерия выжила там, где, скорее всего, погибла бы.</li>\n</ul>\n<p>Можно выдавать и больше очков, если вы так решите или хотите, чтобы персонажи развивались быстрее, чем сейчас.</p>"
   },
   "costsTitle": {
    "en": "Experience Costs",
    "ru": "Стоимость в очках опыта"
   },
   "costNotes": {
    "en": "<p>* Caitiff have no Clan-based Disciplines, just as they have no Clan. For them, the cost of raising all Disciplines is the current rating x 6. This is both the curse and the blessing of being Clanless.</p>\n<p>** Increasing a Virtue through experience does not increase Traits based on that Virtue (Humanity, Path, Willpower).</p>",
    "ru": "<p>* У Каитиффов нет клановых Дисциплин, как нет и Клана. Для них повышение любой Дисциплины стоит текущая оценка x 6. В этом и проклятие, и благословение бесклановости.</p>\n<p>** Повышение Добродетели за опыт не повышает основанные на ней Характеристики (Человечность, Путь, Силу Воли).</p>"
   }
  },
  "derangements": {
   "title": {
    "en": "Derangements",
    "ru": "Психозы"
   },
   "intro": [
    {
     "en": "Derangements are behaviors that are created when the mind is forced to confront intolerable or conflicting feelings, such as overwhelming terror or profound guilt. When the mind is faced with impressions or emotions that it cannot reconcile, it attempts to ease the inner conflict by stimulating behavior such as megalomania, bulimia, or hysteria to provide an outlet for the tension and stress that the conflict generates.",
     "ru": "Психозы — это модели поведения, которые возникают, когда разум вынужден столкнуться с невыносимыми или противоречивыми чувствами, такими как всепоглощающий ужас или глубокая вина. Когда разум сталкивается с впечатлениями или эмоциями, которые он не может примирить, он пытается ослабить внутренний конфликт, порождая поведение вроде мегаломании, булимии или истерии, чтобы дать выход напряжению и стрессу, которые порождает этот конфликт."
    },
    {
     "en": "Vampires or mortals receive derangements under conditions of intense terror, guilt, or anxiety. If a player botches a Virtue or Willpower roll (for example, when confronted with Rötschreck), the Storyteller may decide that the experience causes a derangement in the character. Other examples of derangement-inducing events include killing a loved one while in a frenzy, being buried alive as part of a Sabbat ritual, or seeing hundreds of years of careful scheming dashed in an instant of bad luck. Generally, any experience that causes intense and unpleasant emotion or thoroughly violates a character’s beliefs or ethics is severe enough to cause a derangement. The Storyteller determines which derangement a character receives, working with the player to choose (or create) one appropriate to the character’s personality and the circumstances of the event that caused the disorder.",
     "ru": "Вампиры и смертные получают психозы в условиях сильного ужаса, вины или тревоги. Если игрок проваливает с катастрофой бросок Добродетели или Силы Воли (например, перед лицом Рётшрека), Рассказчик может решить, что пережитое вызывает у персонажа психоз. Другие примеры событий, способных вызвать психоз: убийство любимого человека в Безумии, погребение заживо в ходе ритуала Шабаша или крушение сотен лет тщательных интриг из-за мгновенного невезения. В целом любой опыт, вызывающий сильные и неприятные эмоции или грубо нарушающий убеждения или этику персонажа, достаточно серьёзен, чтобы вызвать психоз. Рассказчик определяет, какой психоз получает персонаж, и вместе с игроком выбирает (или придумывает) такой, который подходит к личности персонажа и к обстоятельствам события, вызвавшего расстройство."
    },
    {
     "en": "It must be noted that people who are “crazy” are neither funny nor arbitrary in their actions. Insanity is frightening to those who are watching someone rage against unseen presences or hoard rotten meat to feed to the monsters that live next door; even something as harmless-sounding as talking to an invisible rabbit can become disturbing to observers. The insane, however, are only responding to a pattern known to them, stimuli that they perceive in their own minds. To their skewed perceptions, what’s happening to them is perfectly normal. Your vampire’s derangement is there for a reason, whether he’s a Malkavian who resided at Bedlam before his Embrace or a Ventrue pack member who escaped from five months of torture at the hands of an Inquisitor. What stimuli is his insanity inflicting on him, and how is he reacting to what’s happening? The player should work with his Storyteller to create a pattern of provocations for his derangement, and then decide how his character reacts to such provocation.",
     "ru": "Следует отметить, что «безумцы» не смешны и не произвольны в своих поступках. Безумие пугает тех, кто наблюдает, как кто-то ярится на невидимое присутствие или копит гнилое мясо, чтобы кормить чудовищ, живущих по соседству; даже такая безобидная на слух вещь, как разговор с невидимым кроликом, может тревожить окружающих. Безумный же лишь отвечает на знакомую ему закономерность, на раздражители, которые он воспринимает в собственном разуме. Для его искажённого восприятия всё, что с ним происходит, совершенно нормально. Психоз вашего вампира существует по какой-то причине — будь он Малкавианом, жившим в Бедламе до Становления, или Вентру из стаи, сбежавшим после пяти месяцев пыток в руках инквизитора. Какие раздражители навязывает ему безумие и как он на них отвечает? Игрок должен вместе с Рассказчиком составить набор провокаций для психоза, а затем решить, как его персонаж на них реагирует."
    },
    {
     "en": "Derangements are a challenge to roleplay, without question, but a little time and care can result in an experience that is dramatic for all involved.",
     "ru": "Отыгрывать психозы, без сомнения, трудно, но немного времени и внимания могут дать опыт, драматичный для всех участников."
    }
   ]
  },
  "paths": {
   "title": {
    "en": "Paths of Enlightenment",
    "ru": "Пути Просвещения"
   },
   "intro": [
    {
     "en": "Some vampires forgo the petty mortal concerns embodied by the concept of Humanity. These Kindred reason that they are no longer human, so they have no need to apply the sentiments of the living to themselves.",
     "ru": "Некоторые вампиры отказываются от мелочных смертных забот, воплощённых в понятии Человечности. Эти Сородичи рассуждают так: раз они больше не люди, им незачем применять к себе чувства живых."
    },
    {
     "en": "Whether or not a Kindred chooses to follow the moral tenets of Humanity, some sort of behavioral system must exist. To accept utter randomness is to invite the Beast to rule, and no vampire wishes to sink into the clutches of mindless depravity. Even those vampires who plumb the depths of immorality have some ethical bulwark they use to anchor themselves against the Beast.",
     "ru": "Следует ли Сородич нравственным заповедям Человечности или нет, какая-то система поведения должна существовать. Принять полную случайность — значит позволить Зверю править, а ни один вампир не желает погрузиться в объятия бессмысленной порочности. Даже вампиры, опустившиеся в самые глубины безнравственности, имеют некий этический оплот, которым они удерживают себя от Зверя."
    },
    {
     "en": "Kindred who voluntarily abandon Humanity follow behavioral codes known as Paths of Enlightenment. While mechanically similar to Humanity, these codes have very little — in fact, sometimes nothing — to do with the mores of mortal culture. Adopting a Path of Enlightenment means giving up everything that matters to a “normal” person (or indeed, many vampires).",
     "ru": "Сородичи, добровольно отказавшиеся от Человечности, следуют кодексам поведения, известным как Пути Просвещения. Механически эти кодексы похожи на Человечность, но имеют очень мало общего — а порой и вовсе ничего — с нравами смертной культуры. Принять Путь Просвещения — значит отказаться от всего, что важно для «нормального» человека (да и для многих вампиров)."
    },
    {
     "en": "Only those Cainites who have truly abandoned themselves to the dark majesty of vampirism follow Paths, and rarely do any turn back. Players may choose between a variety of different Paths (at the Storyteller’s discretion). It is important to know a few things before you commit to a Path of Enlightenment, however.",
     "ru": "Путям следуют лишь те Каиниты, что по-настоящему отдались тёмному величию вампиризма, и редко кто из них поворачивает назад. Игроки могут выбирать из множества Путей (на усмотрение Рассказчика). Однако прежде чем посвятить себя Пути Просвещения, важно знать несколько вещей."
    }
   ],
   "points": [
    {
     "b": {
      "en": "Paths are exclusive.",
      "ru": "Пути закрыты для посторонних."
     },
     "t": {
      "en": "Few Kindred are initiated into the secrets of the Paths. Most vampires — even those of the independent Clans and the Sabbat — follow the ways of Humanity; they simply tend to degenerate to very low levels over time. Not just anyone can follow a Path; becoming such an inhuman creature requires discipline and spiritual strength, albeit of a distinctly alien sort. A person seeking to join a Path must have the capacity to discard her human nature, as well as the fortitude to survive the process.",
      "ru": "Немногие Сородичи посвящены в тайны Путей. Большинство вампиров — даже из независимых Кланов и Шабаша — следуют Человечности; просто со временем они обычно деградируют до очень низких значений. Следовать Пути может не каждый: чтобы стать столь бесчеловечным созданием, нужны дисциплина и духовная сила, пусть и совершенно чуждого рода. Тот, кто стремится вступить на Путь, должен быть способен отбросить свою человеческую природу и иметь стойкость, чтобы пережить этот процесс."
     }
    },
    {
     "b": {
      "en": "Paths are utterly inhuman.",
      "ru": "Пути совершенно бесчеловечны."
     },
     "t": {
      "en": "Players wishing their characters to adopt Paths of Enlightenment are in for extremely demanding roleplaying experiences. These are codes of immortal ethics that Kindred have spent hundreds of years, if not millennia, studying. It’s fine and good to have a Lasombra character following the Path of Night, but the player will have to devote an enormous amount of energy toward understanding how that character really thinks.",
      "ru": "Игроков, чьи персонажи принимают Пути Просвещения, ждёт крайне требовательный отыгрыш. Это кодексы бессмертной этики, которые Сородичи изучали сотни, а то и тысячи лет. Персонаж-Ласомбра на Пути Ночи — это прекрасно, но игроку придётся вложить огромные силы, чтобы понять, как этот персонаж на самом деле мыслит."
     }
    },
    {
     "b": {
      "en": "Paths shock conventional moralities.",
      "ru": "Пути шокируют привычную мораль."
     },
     "t": {
      "en": "Paths use game systems similar to Humanity, but the codes that constitute these ideas emphasize such alien ideals that mortal characters observing an adherent are likely to be put off. Some codes espouse killing, while others cannot be bothered with it. Indeed, some codes are so selfish that even thinking about helping others constitutes a moral failure.",
      "ru": "Пути используют игровые системы, похожие на Человечность, но составляющие их кодексы превозносят идеалы настолько чуждые, что смертные, наблюдающие за последователем, скорее всего, будут отталкиваться от него. Одни кодексы проповедуют убийство, другим оно безразлично. Некоторые кодексы настолько эгоистичны, что даже мысль о помощи другим является моральным падением."
     }
    }
   ],
   "after": {
    "en": "These Paths are here to illustrate how utterly inhuman and removed the Kindred are from humankind, and to give them spiritual protection from the talons of the Beast. Use the Paths when the story or character demands them, not to free the characters from penalties for wanton murder or perversion.",
    "ru": "Эти Пути показывают, насколько бесчеловечны и далеки Сородичи от рода людского, и дают им духовную защиту от когтей Зверя. Используйте Пути, когда их требуют история или персонаж, а не для того, чтобы избавить персонажей от наказаний за бессмысленное убийство или извращения."
   },
   "systemsTitle": {
    "en": "Systems",
    "ru": "Системы"
   },
   "systems": [
    {
     "en": "Characters on Paths of Enlightenment use the same systems for degeneration as characters who still subscribe to Humanity. Each Path has its own Hierarchy of Sin, which functions the same as the one for <a href=\"#virtues/hierarchy-of-sin\">Humanity</a>. Some Paths are so far removed from conventional human morality that concepts like Conscience and Self-Control do not apply to them at all. For these codes of ethics, different Virtues apply. Depending upon which Path a character follows, Conscience may be replaced by the Virtue of Conviction, while Self-Control may be replaced by the Virtue of Instinct. No character may have both Conscience and Conviction or Self-Control and Instinct. Which Virtues the character actually possesses depends upon which Path he follows. Remember, however, that all characters have Courage, regardless of Path.",
     "ru": "Персонажи на Путях Просвещения используют те же системы деградации, что и персонажи, всё ещё следующие Человечности. У каждого Пути своя Иерархия Грехов, которая работает так же, как у <a href=\"#virtues/hierarchy-of-sin\">Человечности</a>. Некоторые Пути настолько далеки от привычной человеческой морали, что понятия Совести и Самоконтроля к ним вообще неприменимы. Для таких этических кодексов действуют другие Добродетели. В зависимости от Пути Совесть может быть заменена Добродетелью Убеждённости, а Самоконтроль — Добродетелью Инстинкта. Ни у одного персонажа не может быть одновременно Совести и Убеждённости или Самоконтроля и Инстинкта. Какие Добродетели есть у персонажа, зависит от Пути, которому он следует. Помните, однако, что Смелость есть у всех персонажей, независимо от Пути."
    }
   ],
   "convictionTitle": {
    "en": "Conviction",
    "ru": "Убеждённость"
   },
   "conviction": [
    {
     "en": "The Conviction Virtue quantifies a character’s ability to maintain a sense of reason when faced with desire, suffering, or need. Conviction represents the reconciliation of the predatory urge with the character’s capacity for atrocity.",
     "ru": "Добродетель Убеждённости определяет способность персонажа сохранять рассудок перед лицом желания, страдания или нужды. Убеждённость — это примирение хищного порыва со способностью персонажа к злодеянию."
    },
    {
     "en": "As opposed to Conscience, which deals with remorse and atonement for Path transgressions, a character with Conviction recognizes his failure and plans to overcome it. Conviction is completely inhuman; the character who has this Trait can no longer pass for human under anything but the most cursory of scrutiny. Creatures who can sense the Beast (vampires, werewolves, etc.) immediately recognize someone with the Conviction Virtue for what he truly is: a monster. Like Conscience, Conviction comes into question when a character must check for degeneration.",
     "ru": "В отличие от Совести, которая связана с раскаянием и искуплением проступков против Пути, персонаж с Убеждённостью признаёт свою неудачу и намечает, как её преодолеть. Убеждённость совершенно бесчеловечна: персонаж с этой Характеристикой больше не может сойти за человека ни при каком внимании, кроме самого беглого. Существа, способные чуять Зверя (вампиры, оборотни и т. п.), сразу распознают в обладателе Добродетели Убеждённости того, кто он есть на самом деле: чудовище. Как и Совесть, Убеждённость проверяется, когда персонаж рискует деградацией."
    }
   ],
   "convictionDots": [
    {
     "en": "Steady",
     "ru": "Стойкий"
    },
    {
     "en": "Determined",
     "ru": "Решительный"
    },
    {
     "en": "Driven",
     "ru": "Одержимый целью"
    },
    {
     "en": "Brutal",
     "ru": "Жестокий"
    },
    {
     "en": "Completely self-assured",
     "ru": "Абсолютно уверенный в себе"
    }
   ],
   "instinctTitle": {
    "en": "Instinct",
    "ru": "Инстинкт"
   },
   "instinct": [
    {
     "en": "The Instinct Virtue refers to a character’s ability to control the Beast by familiarity rather than denial. It allows characters to “ride the wave” of frenzy and emotional excess by keeping a close rein on their passion, rather than letting passion control them. As atavistic as Conviction, Instinct is the Virtue of a monster who accepts his nature rather than maintaining a sense of human compassion.",
     "ru": "Добродетель Инстинкта — это способность персонажа управлять Зверем через знакомство с ним, а не через отрицание. Она позволяет «оседлать волну» Безумия и эмоциональных излишеств, крепко держа страсть в узде, а не позволяя страсти управлять собой. Столь же атавистичный, как Убеждённость, Инстинкт — Добродетель чудовища, которое принимает свою природу, а не хранит человеческое сострадание."
    },
    {
     "en": "Instinct allows the character to harness the Beast’s destructive power; a character with high Instinct is primal and turbulent. A player rolls Instinct when attempting to control a character’s existing frenzy.",
     "ru": "Инстинкт позволяет персонажу обуздать разрушительную силу Зверя; персонаж с высоким Инстинктом первобытен и неистов. Игрок бросает Инстинкт, когда пытается управлять уже начавшимся Безумием персонажа."
    },
    {
     "en": "When a character who possesses the Instinct Virtue faces frenzy, she always enters the frenzy, unless the difficulty to avoid it is less than her Instinct Trait, in which case she may choose whether or not to frenzy. Thereafter, for the duration of the frenzy, the character is wholly under the Beast’s sway, and must be run by the player (or controlled by the Storyteller) in an appropriate fashion. Any time the player wishes the character to consciously take an action (known as “riding the wave”), she must roll Instinct against the difficulty to avoid the frenzy. Frenzies affect the character normally (including ignoring wound penalties, etc.), though she may sometimes exert a bit of control while so enraged.",
     "ru": "Когда персонаж с Добродетелью Инстинкта сталкивается с Безумием, он всегда впадает в него, если только сложность избежать Безумия не ниже его Инстинкта — тогда он может сам решить, впадать ли в Безумие. После этого, пока длится Безумие, персонаж целиком во власти Зверя, и игрок (или Рассказчик) должен вести его соответственно. Всякий раз, когда игрок хочет, чтобы персонаж сознательно совершил действие (это называется «оседлать волну»), он должен бросить Инстинкт против сложности избежать Безумия. Безумие действует на персонажа как обычно (в том числе он не замечает штрафов за раны и т. п.), хотя порой он может немного управлять собой в этой ярости."
    }
   ],
   "instinctDots": [
    {
     "en": "Intuitive",
     "ru": "Интуитивный"
    },
    {
     "en": "Feral",
     "ru": "Дикий"
    },
    {
     "en": "Bestial",
     "ru": "Звериный"
    },
    {
     "en": "Visceral",
     "ru": "Нутряной"
    },
    {
     "en": "Primal",
     "ru": "Первобытный"
    }
   ],
   "creatingTitle": {
    "en": "Creating a Path Follower",
    "ru": "Создание последователя Пути"
   },
   "creating": {
    "en": "If a player wishes to create a beginning character on a Path, a few changes in the character-creation rules take place.",
    "ru": "Если игрок хочет создать начинающего персонажа на Пути, правила создания персонажа меняются в нескольких местах."
   },
   "creatingPoints": [
    {
     "b": {
      "en": "Alternate Virtues begin at zero:",
      "ru": "Альтернативные Добродетели начинаются с нуля:"
     },
     "t": {
      "en": "While every human (and thus every recently Embraced Kindred) has a modicum of their “natural” Virtues, vampiric Virtues must be learned from the ground up. So, while a character with Conscience, Self-Control, and Courage is created with one free dot in each Virtue, then has seven points to spend on Virtues, a character with Conviction, Self-Control, and Courage begins with only two free dots (in Self-Control and Courage). A character with Conviction, Instinct, and Courage begins with only one free dot (in Courage). All characters receive seven points to spend, but must use points to buy the inhuman Virtues to at least 1. This may seem unfair, but shunting off one’s human nature is not undertaken lightly. Even monsters are not created overnight.",
      "ru": "У каждого человека (а значит, и у недавно прошедшего Становление Сородича) есть толика «естественных» Добродетелей, но вампирическим Добродетелям приходится учиться с самого начала. Поэтому персонаж с Совестью, Самоконтролем и Смелостью получает при создании по одной бесплатной точке в каждой Добродетели и затем семь очков на Добродетели, а персонаж с Убеждённостью, Самоконтролем и Смелостью начинает лишь с двумя бесплатными точками (в Самоконтроле и Смелости). Персонаж с Убеждённостью, Инстинктом и Смелостью начинает лишь с одной бесплатной точкой (в Смелости). Все персонажи получают семь очков, но обязаны купить бесчеловечные Добродетели хотя бы до 1. Это может показаться несправедливым, но от человеческой природы не отказываются легко. Даже чудовища не рождаются за одну ночь."
     }
    },
    {
     "b": {
      "en": "A vampire following a Path of Enlightenment must begin the game with a Willpower Trait of 5, minimum:",
      "ru": "Вампир на Пути Просвещения должен начинать игру с Силой Воли не меньше 5:"
     },
     "t": {
      "en": "This can be achieved by spending points on Courage or raising Willpower with freebie points. Beings of lesser ego simply do not have the spiritual vigor needed to break down their souls and rebuild them from the ground up.",
      "ru": "Этого можно добиться, вложив очки в Смелость или подняв Силу Воли свободными очками. Существам с более слабым «я» просто не хватает духовной силы, чтобы разрушить свою душу и выстроить её заново."
     }
    },
    {
     "b": {
      "en": "Beginning characters may not start the game with Path ratings above 5:",
      "ru": "Начинающие персонажи не могут начинать игру с оценкой Пути выше 5:"
     },
     "t": {
      "en": "If the combination of the character’s Virtues would indicate a Path rating of higher than 5, simply record “5.” Likewise, freebie points may not be spent to increase a beginning character’s Path rating above 5, either. Beginning character vampires who subscribe to these codes still have only 25 or fewer years of experience as Kindred — hardly enough time to master the rigors of inhuman codes of behavior. (Players starting with older characters may start with increased Path ratings at Storyteller discretion.)",
      "ru": "Если сумма Добродетелей персонажа даёт оценку Пути выше 5, просто запишите «5». Точно так же нельзя тратить свободные очки, чтобы поднять оценку Пути начинающего персонажа выше 5. У начинающих вампиров, следующих этим кодексам, всё ещё не больше 25 лет опыта Сородича — слишком мало, чтобы овладеть суровостью бесчеловечных правил поведения. (Игроки, начинающие более старыми персонажами, могут начать с более высокой оценкой Пути на усмотрение Рассказчика.)"
     }
    },
    {
     "b": {
      "en": "In all other ways, unless otherwise specified, inhuman Paths and Virtues are used like their human counterparts.",
      "ru": "Во всём остальном, если не сказано иное, бесчеловечные Пути и Добродетели используются так же, как их человеческие аналоги."
     },
     "t": {
      "en": "So, if a roll calls for the player to use Perception + Self-Control, and the character has Instinct, roll Perception + Instinct. Mechanically the Virtues often fulfill the same purpose, even if some of the application differs.",
      "ru": "Так, если бросок требует Восприятие + Самоконтроль, а у персонажа Инстинкт, бросайте Восприятие + Инстинкт. Механически Добродетели часто служат одной цели, даже если применяются несколько по-разному."
     }
    }
   ],
   "switchingTitle": {
    "en": "Switching from Humanity to a Path",
    "ru": "Переход с Человечности на Путь"
   },
   "switching": [
    {
     "en": "A character may also elect to eschew his human nature in favor of a Path. This is exceedingly difficult, and those who fail find themselves permanently soulscarred as a result.",
     "ru": "Персонаж может также решить отказаться от своей человеческой природы ради Пути. Это чрезвычайно трудно, и те, кому это не удаётся, остаются с навсегда искалеченной душой."
    },
    {
     "en": "A character seeking to switch from Humanity to a Path must have a Humanity rating of 3 or below, as well as ratings of 1 in whichever Virtue or Virtues are to change to their counterparts. For example, a vampire seeking to follow a Path espousing Conviction and Instinct must have Conscience and Self-Control ratings of 1.",
     "ru": "Персонаж, желающий перейти с Человечности на Путь, должен иметь Человечность 3 или ниже, а также оценку 1 в той Добродетели или тех Добродетелях, которые должны смениться своими аналогами. Например, вампир, стремящийся следовать Пути с Убеждённостью и Инстинктом, должен иметь Совесть и Самоконтроль на 1."
    },
    {
     "en": "During the chronicle, a candidate is typically approached by a Kindred already on the Path; in this sense, Paths resemble secret fraternal orders, approaching candidates they deem worthy rather than being open to solicitation. This process should be roleplayed. If the character chooses to initiate himself toward the Path, he begins a program of rigorous study, and a vampire already on the Path is assigned as the initiate’s mentor. An initiate spends at least a year in contemplation and study of the Path’s ways. During this time, the initiate must forcibly degenerate his human Virtues, dropping them to “acceptable” levels (Humanity 3 or below, ratings of 1 in appropriate Virtues), if he has not done so already.",
     "ru": "В ходе хроники к кандидату обычно обращается Сородич, уже идущий по Пути; в этом смысле Пути напоминают тайные братства, которые сами выбирают достойных кандидатов, а не принимают просителей. Этот процесс следует отыгрывать. Если персонаж решает пройти посвящение, он начинает строгое обучение, и наставником посвящаемого назначается вампир, уже идущий по Пути. Посвящаемый проводит не меньше года в размышлениях и изучении Пути. За это время он должен намеренно разрушить свои человеческие Добродетели, опустив их до «допустимых» значений (Человечность 3 или ниже, оценка 1 в соответствующих Добродетелях), если ещё не сделал этого."
    },
    {
     "en": "The vampire then undertakes a test, which can be roleplayed by the player and Storyteller. This test can involve study of forbidden lore, answering of riddles, completion of ordeals and tasks, or whatever else the Storyteller deems appropriate for the given Path. However, part of the test always involves the vampire committing an act that, in human terms, would be viewed as an atrocity. Such a deed is undertaken not for the sake of mindless evil, but rather to impart a lesson about the character’s nature in relation to the Path.",
     "ru": "Затем вампир проходит испытание, которое игрок и Рассказчик могут отыграть. Испытание может включать изучение запретного знания, разгадывание загадок, прохождение мытарств и заданий или что-то иное, что Рассказчик сочтёт подходящим для данного Пути. Однако часть испытания всегда требует от вампира поступка, который по человеческим меркам считался бы злодеянием. Такое деяние совершается не ради бессмысленного зла, а чтобы преподать урок о природе персонажа по отношению к Пути."
    },
    {
     "en": "Following the completion of the test, the character makes a Willpower roll. If the character’s Humanity is 3, the difficulty of the roll is 8. If the character’s Humanity is 2, the difficulty is 7, and if the character’s Humanity is 1, the difficulty is 6. Willpower may not be spent to gain automatic successes on this roll. If the character succeeds, he sheds his human nature and the Virtues that accompany it, gains ratings of 1 in all appropriate Path Virtues, and gains a Path rating of 1. If the character earns three or more successes, he experiences a profound (if twisted) enlightenment, gaining a Path rating of 2.",
     "ru": "После испытания персонаж делает бросок Силы Воли. Если его Человечность 3, сложность броска 8. Если Человечность 2, сложность 7, а если Человечность 1 — сложность 6. Тратить Силу Воли на автоматические успехи в этом броске нельзя. При успехе персонаж сбрасывает человеческую природу и сопутствующие ей Добродетели, получает оценку 1 во всех Добродетелях Пути и оценку Пути 1. Если персонаж набирает три успеха или больше, он переживает глубокое (пусть и извращённое) просветление и получает оценку Пути 2."
    },
    {
     "en": "If the character fails the roll, he commits a stupid, pointless atrocity without gaining any corresponding understanding. He loses a point of Humanity, fails to attain the rudiments of the Path, but may reattempt the test (at a difficulty appropriate to his lowered Humanity Trait) in a month’s time. If the character botches the roll, he loses a point of Humanity and may not reattempt the test for an entire year.",
     "ru": "При провале персонаж совершает глупое, бессмысленное злодеяние, не обретая никакого понимания. Он теряет пункт Человечности и не постигает основ Пути, но может повторить испытание (со сложностью, соответствующей сниженной Человечности) через месяц. При катастрофическом провале он теряет пункт Человечности и не может повторить испытание целый год."
    },
    {
     "en": "Should a character be driven to Humanity zero in this fashion, his soul is lost to the Beast, and the character is permanently taken over by the Storyteller.",
     "ru": "Если таким образом персонаж опускается до нулевой Человечности, его душа достаётся Зверю, и персонаж навсегда переходит под управление Рассказчика."
    }
   ],
   "bearingTitle": {
    "en": "Bearing",
    "ru": "Осанка"
   },
   "bearing": {
    "en": "A vampire’s morality has a direct impact on her bearing — a feeling the Kindred unconsciously projects. The greater the vampire’s Humanity or Path rating, the stronger this tendency is. For example, vampires on Humanity have a bearing of normalcy; the humane connection that such vampires hold keeps them from seeming strange and terrifying to mortals. Generally, a vampire’s bearing has little or no direct effect on her nightly activities — it’s only a vague impression. Very high or low morality ratings impose a bonus or penalty to specific rolls associated with the character’s bearing — for Humanity, the bearing modifier affects Social rolls for appearing normal and winning sympathy. These modifiers can affect rolls used for Disciplines, where relevant. Paths of Enlightenment have their own bearings, which are listed with each Path description.",
    "ru": "Мораль вампира напрямую влияет на его осанку — ощущение, которое Сородич бессознательно излучает. Чем выше оценка Человечности или Пути, тем сильнее это проявляется. Например, у вампиров на Человечности осанка обыденности: человеческая связь, которую хранят такие вампиры, не даёт им казаться смертным странными и пугающими. Обычно осанка вампира почти не влияет на его ночные дела — это лишь смутное впечатление. Очень высокая или очень низкая оценка морали даёт бонус или штраф к определённым броскам, связанным с осанкой персонажа: для Человечности модификатор осанки влияет на Социальные броски, чтобы выглядеть нормальным и вызывать сочувствие. Эти модификаторы могут влиять и на броски Дисциплин, где это уместно. У Путей Просвещения свои осанки, они указаны в описании каждого Пути."
   },
   "bearingCols": [
    {
     "en": "Humanity/Path Rating",
     "ru": "Оценка Человечности/Пути"
    },
    {
     "en": "Bearing Modifier",
     "ru": "Модификатор осанки"
    }
   ],
   "bearingRows": [
    [
     {
      "en": "10",
      "ru": "10"
     },
     {
      "en": "−2 difficulty",
      "ru": "−2 к сложности"
     }
    ],
    [
     {
      "en": "9–8",
      "ru": "9–8"
     },
     {
      "en": "−1 difficulty",
      "ru": "−1 к сложности"
     }
    ],
    [
     {
      "en": "7–4",
      "ru": "7–4"
     },
     {
      "en": "no modifier",
      "ru": "нет"
     }
    ],
    [
     {
      "en": "3–2",
      "ru": "3–2"
     },
     {
      "en": "+1 difficulty",
      "ru": "+1 к сложности"
     }
    ],
    [
     {
      "en": "1",
      "ru": "1"
     },
     {
      "en": "+2 difficulty",
      "ru": "+2 к сложности"
     }
    ]
   ],
   "listTitle": {
    "en": "The Paths",
    "ru": "Пути"
   }
  },
  "merits": {
   "title": {
    "en": "Merits and Flaws",
    "ru": "Достоинства и Недостатки"
   },
   "intro": [
    {
     "en": "Merits and Flaws are optional Traits that a Storyteller may choose to include, or prohibit, in her chronicle. Properly used, Merits and Flaws help players create and individualize their characters. Merits are special abilities or advantages that are rare or unique in the general Kindred population, while Flaws are liabilities or disadvantages that pose challenges to a character’s nightly existence. These Traits can provide player characters with added depth and personality, but Storytellers should be careful to ensure that any Traits chosen will not adversely influence the course of the chronicle or give one character an unfair advantage over the rest.",
     "ru": "Достоинства и Недостатки — необязательные Характеристики, которые Рассказчик может ввести в свою хронику или запретить. При разумном использовании Достоинства и Недостатки помогают игрокам создавать персонажей и придавать им индивидуальность. Достоинства — это особые способности или преимущества, редкие или уникальные среди Сородичей, а Недостатки — слабости и помехи, которые усложняют персонажу его ночное существование. Эти Характеристики добавляют персонажам глубины и характера, но Рассказчику стоит следить, чтобы выбранные Характеристики не ломали ход хроники и не давали одному персонажу нечестного преимущества перед остальными."
    },
    {
     "en": "Merits and Flaws can be selected only during character creation and are purchased using freebie points (although existing Merits and Flaws can be removed or new ones added by the Storyteller during the course of the chronicle). Each Merit has its own point cost, while each Flaw has a point value which adds to the amount of freebie points a player can spend during the creation process. A character may take as many Merits as the player can afford, but no character may have more than seven points’ worth of Flaws (which would give a character a total of 22 freebie points to spend in other areas).",
     "ru": "Достоинства и Недостатки выбираются только при создании персонажа и покупаются за свободные очки (хотя в ходе хроники Рассказчик может убирать уже имеющиеся Достоинства и Недостатки или добавлять новые). У каждого Достоинства своя стоимость, а каждый Недостаток имеет ценность в очках, которая добавляется к свободным очкам, доступным игроку при создании персонажа. Персонаж может взять столько Достоинств, сколько игрок может себе позволить, но ни у одного персонажа не может быть Недостатков больше чем на семь очков (что даёт персонажу в сумме 22 свободных очка на другие Характеристики)."
    },
    {
     "en": "Merits and Flaws are divided into four categories: physical, mental, social and supernatural. The physical category describes Merits or Flaws that deal with a character’s physical makeup or abilities, while the mental category addresses intellectual abilities or patterns of behavior. The social category comprises relationships and status in Kindred or mortal society, while supernatural Merits and Flaws concern the paranormal abilities of vampires and the way they interact with the physical world. Storytellers are encouraged to not only restrict and disallow any Merits and Flaws that don’t fit with their chronicles or for specific characters, but also to create their own to reflect unique elements of their games. Some example restrictions are given in the text of each Merit and Flaw, but Storytellers can allow (or disallow) any combination that doesn’t make sense for their games.",
     "ru": "Достоинства и Недостатки делятся на четыре категории: физические, ментальные, социальные и сверхъестественные. Физическая категория описывает Достоинства и Недостатки, связанные с телом и физическими способностями персонажа, ментальная — с умом и складом поведения. Социальная категория охватывает связи и положение в обществе Сородичей или смертных, а сверхъестественные Достоинства и Недостатки касаются паранормальных способностей вампиров и того, как они взаимодействуют с физическим миром. Рассказчикам советуется не только ограничивать и запрещать Достоинства и Недостатки, которые не подходят их хронике или конкретным персонажам, но и придумывать собственные, отражающие особенности их игры. Некоторые примеры ограничений даны в описании самих Достоинств и Недостатков, но Рассказчик может разрешить (или запретить) любое сочетание, которое не имеет смысла в его игре."
    }
   ],
   "indexTitle": {
    "en": "All Merits and Flaws",
    "ru": "Все Достоинства и Недостатки"
   },
   "creatorNote": {
    "en": "In the <a href=\"character.html#finishing\">Character Creator</a>, Merits and Flaws are picked from these lists on the Finishing Touches step; the creator adds up their points and warns when a choice breaks one of the restrictions below.",
    "ru": "В <a href=\"character.html#finishing\">Конструкторе персонажа</a> Достоинства и Недостатки выбираются из этих списков на шаге «Последние штрихи»; конструктор сам считает их очки и предупреждает, если выбор нарушает одно из ограничений ниже."
   }
  },
  "ghouls": {
   "title": {
    "en": "Ghouls",
    "ru": "Гули"
   },
   "creatorNote": {
    "en": "The Character Creator builds Kindred only; ghoul characters follow the steps below.",
    "ru": "Конструктор персонажа создаёт только Сородичей; персонажи-гули создаются по шагам ниже."
   }
  },
  "ritae": {
   "title": {
    "en": "Sabbat Ritae",
    "ru": "Ритаэ Шабаша"
   },
   "intro": [
    {
     "en": "The Sabbat values its bonds of loyalty and fraternity above all else. To this end, the Sect has established many rituals, which reinforce pack and Sect solidarity. The entire Sect observes the same auctoritas ritae, while the ignoblis ritae vary greatly in number, subject, and observation from pack to pack.",
     "ru": "Превыше всего Шабаш ценит узы верности и братства. Ради них Секта учредила множество ритуалов, которые укрепляют единство стаи и Секты. Вся Секта соблюдает одни и те же <i>auctoritas ritae</i>, а <i>ignoblis ritae</i> сильно различаются от стаи к стае — числом, предметом и тем, как их соблюдают."
    },
    {
     "en": "Packs observe the auctoritas ritae at common times — at esbats (Sabbat gatherings), before sieges, or when bringing a new member into the pack, for example. The ignoblis ritae may occur at any time, usually when the Pack Priest believes them to be most appropriate. Some packs observe greeting or parting ritae, feeding ritae, ritae of diablerie, and any number of variations. Basically, any event of import, common or otherwise, might have an associated ignoblis ritus in a given pack.",
     "ru": "Стаи совершают <i>auctoritas ritae</i> в общепринятых случаях — на эсбатах (сборищах Шабаша), перед осадами или при принятии в стаю нового члена. <i>Ignoblis ritae</i> могут проводиться когда угодно, обычно тогда, когда Священник стаи сочтёт это уместнее всего. В одних стаях есть ритаэ приветствия или прощания, ритаэ кормления, ритаэ диаблери и бесчисленные их вариации. По сути, у любого важного события, обычного или нет, в той или иной стае может быть свой <i>ignoblis</i>-ритус."
    }
   ],
   "system": {
    "en": "Ritae may be conducted by anyone, in theory, though their mechanical effects only occur when presided over by a vampire with the <a href=\"#backgrounds/rituals\">Rituals</a> Background. You can’t just mix a bunch of vitae in a paper cup and have a Vaulderie.",
    "ru": "В теории ритаэ может проводить кто угодно, но их механические эффекты возникают, только если обряд возглавляет вампир с Предысторией <a href=\"#backgrounds/rituals\">Ритуалы</a>. Нельзя просто смешать немного витэ в бумажном стаканчике и получить Валдери."
   },
   "systemLabel": {
    "en": "System",
    "ru": "Система"
   },
   "auctoritasTitle": {
    "en": "Auctoritas Ritae",
    "ru": "Auctoritas ritae"
   },
   "auctoritasIntro": {
    "en": "The entire Sect practices auctoritas ritae, due to both tradition and their significance in Sabbat beliefs. They strengthen the Sect’s bonds of loyalty and fraternity, by providing emotional power through familiarity with the ritae and the sorcery that accompanies them. These are some of the auctoritas ritae practiced by the Sect (including the <a href=\"glossary.html#vaulderie\">Vaulderie</a>, described in Chapter Six).",
    "ru": "Auctoritas ritae соблюдает вся Секта — и по традиции, и из-за их значения для верований Шабаша. Они укрепляют узы верности и братства в Секте, черпая эмоциональную силу из привычности обрядов и сопровождающего их колдовства. Вот некоторые из <i>auctoritas ritae</i>, принятых в Секте (включая <a href=\"glossary.html#vaulderie\">Валдери</a>, описанное в Главе шестой)."
   },
   "ignoblisTitle": {
    "en": "Ignoblis Ritae",
    "ru": "Ignoblis ritae"
   },
   "ignoblisIntro": {
    "en": "Unlike the auctoritas ritae, the “low” or “common” rituals vary widely from pack to pack. Several of these ritae show up in some form or another in every Sabbat pack, but many of them are unique to regions or even individual packs. Storytellers and players are encouraged to adapt or create their own ritae, to give a sense of camaraderie and significance to the pack.",
    "ru": "В отличие от <i>auctoritas ritae</i>, «низкие», или «простые», ритуалы сильно различаются от стаи к стае. Некоторые из этих ритаэ в том или ином виде встречаются в каждой стае Шабаша, но многие свойственны лишь отдельным краям или даже отдельным стаям. Рассказчикам и игрокам советуется изменять существующие или придумывать собственные ритаэ, чтобы стая чувствовала товарищество и значимость."
   },
   "sectNote": {
    "en": "The Sabbat itself, its packs and its titles are described on the <a href=\"sects.html#sabbat\">Sects</a> page.",
    "ru": "Сам Шабаш, его стаи и титулы описаны на странице <a href=\"sects.html#sabbat\">Секты</a>."
   }
  }
 },
 "concepts": [
  {
   "name": {
    "en": "Criminal",
    "ru": "Преступник"
   },
   "examples": {
    "en": "jailbird, Mafioso, drug dealer, pimp, carjacker, thug, thief, fence",
    "ru": "бывший заключённый, мафиози, наркоторговец, сутенёр, угонщик, головорез, вор, скупщик краденого"
   }
  },
  {
   "name": {
    "en": "Drifter",
    "ru": "Бродяга"
   },
   "examples": {
    "en": "bum, smuggler, prostitute, junkie, pilgrim, biker, gambler",
    "ru": "бомж, контрабандист, проститутка, наркоман, паломник, байкер, игрок"
   }
  },
  {
   "name": {
    "en": "Entertainer",
    "ru": "Артист"
   },
   "examples": {
    "en": "musician, film star, artist, club kid, model, web celebrity",
    "ru": "музыкант, кинозвезда, художник, клубный завсегдатай, модель, звезда интернета"
   }
  },
  {
   "name": {
    "en": "Intellectual",
    "ru": "Интеллектуал"
   },
   "examples": {
    "en": "writer, student, scientist, philosopher, social critic",
    "ru": "писатель, студент, учёный, философ, общественный критик"
   }
  },
  {
   "name": {
    "en": "Investigator",
    "ru": "Сыщик"
   },
   "examples": {
    "en": "detective, beat cop, government agent, private eye, witch-hunter",
    "ru": "детектив, патрульный, правительственный агент, частный сыщик, охотник на ведьм"
   }
  },
  {
   "name": {
    "en": "Kid",
    "ru": "Подросток"
   },
   "examples": {
    "en": "child, runaway, outcast, urchin, gangbanger",
    "ru": "ребёнок, беглец, изгой, беспризорник, член уличной банды"
   }
  },
  {
   "name": {
    "en": "Outsider",
    "ru": "Изгой"
   },
   "examples": {
    "en": "urban primitive, refugee, minority, conspiracy theorist, junkie",
    "ru": "городской дикарь, беженец, представитель меньшинства, конспиролог, наркоман"
   }
  },
  {
   "name": {
    "en": "Politician",
    "ru": "Политик"
   },
   "examples": {
    "en": "judge, public official, councilor, aide, speechwriter",
    "ru": "судья, чиновник, советник, помощник, спичрайтер"
   }
  },
  {
   "name": {
    "en": "Professional",
    "ru": "Профессионал"
   },
   "examples": {
    "en": "engineer, doctor, programmer, lawyer, industrialist",
    "ru": "инженер, врач, программист, юрист, промышленник"
   }
  },
  {
   "name": {
    "en": "Reporter",
    "ru": "Репортёр"
   },
   "examples": {
    "en": "journalist, blogger, paparazzo, talk-show host, media expert",
    "ru": "журналист, блогер, папарацци, ведущий ток-шоу, медиаэксперт"
   }
  },
  {
   "name": {
    "en": "Scenester",
    "ru": "Тусовщик"
   },
   "examples": {
    "en": "clubgoer, goth, skinhead, punk, barfly, hipster, substance abuser",
    "ru": "завсегдатай клубов, гот, скинхед, панк, пьянчуга, хипстер, любитель веществ"
   }
  },
  {
   "name": {
    "en": "Socialite",
    "ru": "Светская персона"
   },
   "examples": {
    "en": "dilettante, host, playboy, sycophant, trophy wife",
    "ru": "дилетант, хозяин приёмов, плейбой, подхалим, жена-трофей"
   }
  },
  {
   "name": {
    "en": "Soldier",
    "ru": "Солдат"
   },
   "examples": {
    "en": "bodyguard, enforcer, soldier of fortune, killer-for-hire",
    "ru": "телохранитель, вышибала, наёмник, киллер"
   }
  },
  {
   "name": {
    "en": "Worker",
    "ru": "Работяга"
   },
   "examples": {
    "en": "trucker, farmer, wage earner, manservant, construction laborer",
    "ru": "дальнобойщик, фермер, наёмный работник, слуга, строитель"
   }
  }
 ],
 "clanShort": {
  "assamite": {
   "en": "The righteous chosen of a blood cult, the Assassins are masters of silent death and an arcane tradition of wisdom.",
   "ru": "Праведные избранники кровавого культа, Ассассины — мастера тихой смерти и хранители тайной традиции мудрости."
  },
  "brujah": {
   "en": "The Rabble are rebels and insurgents, fighting passionately for their disparate causes. The Brujah rage against tyranny — occasionally even their own.",
   "ru": "Бунтари — мятежники и смутьяны, страстно сражающиеся за самые разные цели. Бруха восстают против тирании — порой даже против собственной."
  },
  "followers-of-set": {
   "en": "Guardians of the world’s blackest secrets, the Serpents are feared for what they protect, and all too often seduced by it.",
   "ru": "Хранители самых чёрных тайн мира, Змеи внушают страх тем, что охраняют, — и слишком часто сами поддаются его соблазну."
  },
  "gangrel": {
   "en": "The nomadic Outlanders are feral and wild. These solitary wanderers are the source of much of the lore that likens vampires to dark beasts.",
   "ru": "Кочевые Чужаки дики и неукротимы. От этих странников-одиночек идёт большая часть преданий, сравнивающих вампиров с тёмными зверями."
  },
  "giovanni": {
   "en": "Insular and incestuous, the Necromancers ply their trade in blood, money, and the souls of the dead.",
   "ru": "Замкнутые и кровосмесительные Некроманты торгуют кровью, деньгами и душами мёртвых."
  },
  "lasombra": {
   "en": "The shadowy, wicked Keepers nominally lead the Sabbat. Clan Lasombra serves itself first and its inner darkness second.",
   "ru": "Тёмные и порочные Хранители номинально возглавляют Шабаш. Клан Ласомбра служит прежде всего себе и лишь затем — своей внутренней тьме."
  },
  "malkavian": {
   "en": "Dangerously deranged, the Lunatics nonetheless possess uncanny insight.",
   "ru": "Опасно безумные Безумцы тем не менее обладают сверхъестественной проницательностью."
  },
  "nosferatu": {
   "en": "Disfigured and skulking, the hideous Sewer Rats find themselves shunned by Kindred society, but gather secrets from the darkness that hides them.",
   "ru": "Обезображенных и прячущихся, отвратительных Канализационных Крыс сторонится общество Сородичей, но они собирают тайны во тьме, что их скрывает."
  },
  "ravnos": {
   "en": "The Deceivers are adept with the craft of illusion and guile, and often come to embody the prejudices held against them.",
   "ru": "Обманщики искусны в иллюзиях и хитрости и часто сами становятся воплощением предрассудков, которые питают против них."
  },
  "toreador": {
   "en": "Lovers of the sensuous and the aesthetic, the Degenerates are trapped in the stagnancy of undeath.",
   "ru": "Ценители чувственного и прекрасного, Извращенцы заточены в застое не-жизни."
  },
  "tremere": {
   "en": "A Clan of sorcerous blood magicians, the Warlocks are widely distrusted… and just as widely feared.",
   "ru": "Клан колдунов крови, Чернокнижникам повсюду не доверяют… и так же повсюду их боятся."
  },
  "tzimisce": {
   "en": "A Clan of fallen nobles from Eastern Europe, the brilliant but monstrous Fiends now serve the Sabbat.",
   "ru": "Клан падшей знати Восточной Европы, блестящие, но чудовищные Изверги ныне служат Шабашу."
  },
  "ventrue": {
   "en": "The reluctant aristocracy of the Kindred, the Blue Bloods atone for their damnation by enforcing the Traditions and the Masquerade.",
   "ru": "Неохотная аристократия Сородичей, Голубая Кровь искупает своё проклятие, следя за соблюдением Традиций и Маскарада."
  },
  "caitiff": {
   "en": "Claiming no Clan at all, the Caitiff exhibit no common characteristics, and often find themselves outcast by vampires of distinct pedigree.",
   "ru": "Не принадлежащие ни к какому Клану, Каитиффы не имеют общих черт и часто оказываются отверженными вампирами с родословной."
  }
 },
 "disciplineShort": {
  "animalism": {
   "en": "Supernatural affinity with and control of animals.",
   "ru": "Сверхъестественная связь с животными и власть над ними."
  },
  "auspex": {
   "en": "Extrasensory perception, awareness and premonitions.",
   "ru": "Сверхчувственное восприятие, осознание и предчувствия."
  },
  "celerity": {
   "en": "Supernatural quickness and reflexes.",
   "ru": "Сверхъестественная быстрота и реакция."
  },
  "chimerstry": {
   "en": "The ability to create illusions and hallucinations.",
   "ru": "Способность создавать иллюзии и галлюцинации."
  },
  "dementation": {
   "en": "The ability to inflict madness upon a victim.",
   "ru": "Способность насылать на жертву безумие."
  },
  "dominate": {
   "en": "Mind control practiced through the piercing gaze.",
   "ru": "Власть над разумом через пронзительный взгляд."
  },
  "fortitude": {
   "en": "Unearthly toughness, even to the point of resisting fire and sunlight.",
   "ru": "Неземная стойкость — вплоть до сопротивления огню и солнечному свету."
  },
  "necromancy": {
   "en": "The supernatural power to summon and control the dead.",
   "ru": "Сверхъестественная сила призывать мёртвых и повелевать ими."
  },
  "obfuscate": {
   "en": "The ability to remain obscure and unseen, even in crowds.",
   "ru": "Способность оставаться незаметным и невидимым даже в толпе."
  },
  "obtenebration": {
   "en": "Unearthly control over shadows.",
   "ru": "Неземная власть над тенями."
  },
  "potence": {
   "en": "The Discipline of physical vigor and strength.",
   "ru": "Дисциплина физической мощи и силы."
  },
  "presence": {
   "en": "The ability to attract, sway and control crowds.",
   "ru": "Способность привлекать, склонять на свою сторону и подчинять толпы."
  },
  "protean": {
   "en": "Shapechanging, from growing claws to melding with the earth.",
   "ru": "Изменение облика — от отрастания когтей до слияния с землёй."
  },
  "quietus": {
   "en": "The art of assassination.",
   "ru": "Искусство убийства."
  },
  "serpentis": {
   "en": "The Discipline of reptilian powers.",
   "ru": "Дисциплина змеиных сил."
  },
  "thaumaturgy": {
   "en": "The study and practice of blood sorcery.",
   "ru": "Изучение и практика чародейства крови."
  },
  "vicissitude": {
   "en": "The art of flesh-shaping.",
   "ru": "Искусство лепки плоти."
  }
 },
 "archetypes": {
  "architect": {
   "name": {
    "en": "Architect",
    "ru": "Архитектор"
   },
   "short": {
    "en": "You build something of lasting value.",
    "ru": "Вы создаёте нечто долговечное."
   },
   "text": {
    "en": "The Architect has a sense of purpose even greater than herself. She is truly happy only when creating something of lasting value for others. People will always need things, and the Architect strives to provide at least one necessity. Inventors, pioneers, town founders, entrepreneurs, and the like are all Architect Archetypes. A Kindred Architect might seek to create new laws that affect her fellow undead, or she might aim to establish a new Anarch domain.",
    "ru": "У Архитектора есть цель, которая больше её самой. По-настоящему счастлива она, лишь создавая для других что-то долговечное. Людям всегда что-то нужно, и Архитектор стремится дать им хотя бы одно необходимое. Изобретатели, первопроходцы, основатели городов, предприниматели и им подобные — Архитекторы. Архитектор-Сородич может стремиться создать новые законы для собратьев-не-мёртвых или основать новый домен Анархов."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you establish something of importance or lasting value.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда создаёте что-то важное или долговечное."
   }
  },
  "autocrat": {
   "name": {
    "en": "Autocrat",
    "ru": "Автократ"
   },
   "short": {
    "en": "You need control.",
    "ru": "Вам нужна власть."
   },
   "text": {
    "en": "The Autocrat wants to be in charge. He seeks prominence for its own sake, not because he has an operation’s best interests at heart or because he has the best ideas (though he may certainly think so). He may genuinely believe others are incompetent, but ultimately he craves power and control. Dictators, gang leaders, bullies, corporate raiders, and their ilk are Autocrat Archetypes. A Kindred Autocrat may crave a title, or he may wish to be recognized as the leader of a coterie.",
    "ru": "Автократ хочет командовать. Он стремится к главенству ради него самого — не потому, что печётся об успехе дела или что его идеи лучше (хотя он вполне может так думать). Он может искренне считать других некомпетентными, но в конечном счёте он жаждет власти и контроля. Диктаторы, главари банд, задиры, корпоративные рейдеры и им подобные — Автократы. Автократ-Сородич может жаждать титула или хотеть, чтобы его признали главой котерии."
   },
   "wp": {
    "en": "Regain a point of Willpower when you achieve control over a group or organization involving other individuals.",
    "ru": "Восстанавливайте очко Силы Воли, когда добиваетесь власти над группой или организацией, в которую входят другие."
   }
  },
  "bon-vivant": {
   "name": {
    "en": "Bon Vivant",
    "ru": "Бонвиван"
   },
   "short": {
    "en": "Unlife is for pleasure.",
    "ru": "Не-жизнь создана для удовольствий."
   },
   "text": {
    "en": "The Bon Vivant knows that life — and unlife — is shallow and meaningless. As such, the Bon Vivant decides to enjoy her time on Earth. The Bon Vivant is not necessarily irresponsible. Rather, she is simply predisposed to having a good time along the way. Most Bon Vivants have low Self-Control ratings, as they are so given to excess. Hedonists, sybarites, and dilettantes are all examples of the Bon Vivant Archetype. A Kindred Bon Vivant may sire a brood of fawning childer, or he may spend his time gorging on the blood of drug abusers for the contact high.",
    "ru": "Бонвиван знает, что жизнь — и не-жизнь — пуста и бессмысленна. Поэтому Бонвиван решает наслаждаться своим временем на Земле. Бонвиван не обязательно безответственен — просто он склонен хорошо проводить время по пути. У большинства Бонвиванов низкий Самоконтроль: они слишком склонны к излишествам. Гедонисты, сибариты и дилетанты — примеры Бонвивана. Бонвиван-Сородич может наплодить выводок угодливых птенцов или проводить время, напиваясь кровью наркоманов ради «прихода»."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you truly enjoy yourself and can fully express your exultation. At the Storyteller’s option, a particularly fabulous revel may yield multiple Willpower points.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда по-настоящему наслаждаетесь и можете в полной мере выразить свой восторг. По решению Рассказчика особенно роскошный кутёж может принести несколько очков Силы Воли."
   }
  },
  "bravo": {
   "name": {
    "en": "Bravo",
    "ru": "Задира"
   },
   "short": {
    "en": "Might makes right.",
    "ru": "Кто сильнее, тот и прав."
   },
   "text": {
    "en": "The Bravo is a tough and a bully, and often takes perverse pleasure in tormenting the weak. To the Bravo’s mind, might makes right. Power is what matters, and only those with power should be respected. Naturally, physical power is the best kind, but any kind will do. The Bravo sees overt threats as a perfectly reasonable means of gaining cooperation. The Bravo is not incapable of pity or kindness; he just prefers to do things his way. Robbers, bigots, and thugs are all Bravo Archetypes. A Kindred Bravo may abuse authority the system has granted him, or he may — violently or otherwise — force other Kindred out of his way to get what he wants. He’s almost certainly an asshole.",
    "ru": "Задира — громила и хулиган, нередко находящий извращённое удовольствие в мучении слабых. По мнению Задиры, кто сильнее, тот и прав. Важна только сила, и уважать стоит лишь тех, у кого она есть. Лучшая сила, естественно, физическая, но сойдёт любая. Задира считает открытые угрозы вполне разумным способом добиться сотрудничества. Задира не лишён жалости или доброты — просто предпочитает делать всё по-своему. Грабители, фанатики-ненавистники и головорезы — Задиры. Задира-Сородич может злоупотреблять властью, данной ему системой, или — силой или иначе — убирать других Сородичей со своего пути, чтобы получить желаемое. Он почти наверняка мерзавец."
   },
   "wp": {
    "en": "Regain a point of Willpower any time you achieve your agenda through brutishness or intimidation. This need not be physical, as many Bravos verbally or socially cow their victims.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда добиваетесь своего грубостью или запугиванием. Не обязательно физически: многие Задиры подавляют жертв словами или положением в обществе."
   }
  },
  "capitalist": {
   "name": {
    "en": "Capitalist",
    "ru": "Капиталист"
   },
   "short": {
    "en": "Why give it away for free when you can sell it?",
    "ru": "Зачем отдавать даром то, что можно продать?"
   },
   "text": {
    "en": "You are the ultimate mercenary, realizing that there is always a market to be developed — anything can be a commodity. You have a keen understanding of how to manipulate both kine and Cainites into thinking that they need specific goods or services. Appearance and influence are everything when it comes to the big sale, though you’ll use anything to your advantage. Salesmen, soldiers of fortune, and bootlickers all adhere to the Capitalist Archetype.",
    "ru": "Вы — абсолютный наёмник и понимаете, что рынок можно создать всегда: товаром может стать что угодно. Вы прекрасно умеете убедить и смертных, и Каинитов, что им нужны определённые товары или услуги. Для крупной сделки внешний вид и влияние — всё, хотя вы используете любое преимущество. Продавцы, наёмники и подхалимы — Капиталисты."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you make a successful “sale” of any commodity. Commodities need not be physical items; they may be bits of information, favors, or other intangibles.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда успешно «продаёте» какой-либо товар. Товар не обязательно материален: это может быть информация, услуга или иное нематериальное благо."
   }
  },
  "caregiver": {
   "name": {
    "en": "Caregiver",
    "ru": "Опекун"
   },
   "short": {
    "en": "Everyone needs nurturing.",
    "ru": "Всем нужна забота."
   },
   "text": {
    "en": "Everyone needs a shoulder to cry on. A Caregiver takes her comfort in consoling others, and people often come to her with their problems. Vampires with Caregiver Archetypes often attempt, as best they can, to protect the mortals on whom they feed. Nurses, doctors, and psychiatrists are examples of potential Caregivers. Caregiver Kindred are often the type who — tragically — Embrace mortal loves they’ve left behind in hopes of softening their loss, or even those who create situations of grief in order to ease it and thus validate themselves.",
    "ru": "Каждому нужно плечо, чтобы выплакаться. Опекун находит утешение в том, чтобы утешать других, и к нему часто приходят со своими бедами. Вампиры-Опекуны часто стараются по мере сил защищать смертных, которыми питаются. Медсёстры, врачи и психиатры — возможные Опекуны. Опекуны среди Сородичей часто — к несчастью — обращают оставленных смертных возлюбленных в надежде смягчить потерю, а то и сами создают горе, чтобы утешать его и тем самым утверждаться."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you successfully protect or nurture someone else.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда успешно защищаете кого-то или заботитесь о нём."
   }
  },
  "celebrant": {
   "name": {
    "en": "Celebrant",
    "ru": "Энтузиаст"
   },
   "short": {
    "en": "Your cause brings you joy.",
    "ru": "Ваше дело приносит вам радость."
   },
   "text": {
    "en": "The Celebrant takes joy in her cause. Whether the character’s passion is battle, religion, foiling her rivals, or reading fine literature, it gives the Celebrant the strength to withstand adversity. Given the chance, the Celebrant will indulge in her passion as deeply as possible. Unlike the <a href=\"#archetypes/fanatic\">Fanatic</a>, the Celebrant pursues her cause not out of duty, but out of enthusiasm. Crusaders, hippies, political activists, and art enthusiasts are Celebrant Archetypes. Celebrant Kindred may cleave to mortal ideologies that are incongruous with their new Damned conditions, or they may be the advocates of new trends and causes that move through undead society.",
    "ru": "Энтузиаст радуется своему делу. Будь страсть персонажа битвой, религией, расстройством планов соперников или чтением хорошей литературы, она даёт Энтузиасту силы противостоять невзгодам. При возможности Энтузиаст отдаётся своей страсти без остатка. В отличие от <a href=\"#archetypes/fanatic\">Фанатика</a>, Энтузиаст служит своему делу не из долга, а из увлечённости. Крестоносцы, хиппи, политические активисты и ценители искусства — Энтузиасты. Энтузиасты среди Сородичей могут держаться смертных идеологий, плохо совместимых с их новым проклятым состоянием, или быть проводниками новых веяний и идей, проходящих через общество не-мёртвых."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you pursue your cause or convert another character to the same passion. Conversely, lose a point of temporary Willpower whenever you are denied your passion or it is badly lost to you.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда служите своему делу или обращаете в свою страсть другого персонажа. И наоборот: теряйте очко временной Силы Воли каждый раз, когда вас лишают вашей страсти или она для вас безвозвратно потеряна."
   }
  },
  "chameleon": {
   "name": {
    "en": "Chameleon",
    "ru": "Хамелеон"
   },
   "short": {
    "en": "You manage to blend into any situation.",
    "ru": "Вы вписываетесь в любую обстановку."
   },
   "text": {
    "en": "Independent and self-reliant, you carefully study the behavior and mannerisms of everyone you come in contact with so you can pass yourself off as someone else later. You spend so much time altering your mannerisms and appearance that your own sire may not even recognize you. Spies, con artists, drag queens, and impostors best represent the Chameleon.",
    "ru": "Независимый и самостоятельный, вы внимательно изучаете поведение и манеры каждого, с кем сталкиваетесь, чтобы потом выдать себя за другого. Вы так много времени меняете манеры и внешность, что вас может не узнать даже собственный сир. Лучше всего Хамелеона представляют шпионы, мошенники, драг-квин и самозванцы."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you fool someone into thinking you’re someone else for your own (or your pack or coterie’s) benefit.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда обманом заставляете кого-то принять вас за другого ради собственной выгоды (или выгоды своей стаи или котерии)."
   }
  },
  "child": {
   "name": {
    "en": "Child",
    "ru": "Дитя"
   },
   "short": {
    "en": "Won’t somebody be there for you?",
    "ru": "Неужели никто о вас не позаботится?"
   },
   "text": {
    "en": "The Child is still immature in personality and temperament. He wants what he wants now, and often prefers someone to give it to him. Although he can typically care for himself, he would rather have someone cater to his capricious desires. Some Child Archetypes are actually innocent rather than immature, ignorant of the cold ways of the real world. Actual children, spoiled individuals, and some drug abusers are Child Archetypes. Kindred with the Child Archetype might have not yet fully reached an understanding of the world and have some characteristic such as cruelty, entitlement, sympathy, or hunger that is out of balance with their other personality aspects, as they haven’t yet reached the “rounded” state of adulthood. Note that a Child Archetype need not be a physical, literal child at the time of Embrace. Some people simply never grow up.",
    "ru": "Дитя всё ещё незрело по характеру и темпераменту. Оно хочет то, чего хочет, сейчас, и предпочитает, чтобы ему это дали. Хотя обычно оно может о себе позаботиться, оно предпочло бы, чтобы кто-то потакал его капризам. Некоторые Дети не столько незрелы, сколько невинны и не знают холодных законов реального мира. Настоящие дети, избалованные люди и некоторые наркоманы — Дети. Сородичи-Дети, возможно, ещё не до конца поняли мир, и какая-то черта — жестокость, чувство избранности, сочувствие или голод — у них не уравновешена остальными сторонами личности, ведь они ещё не достигли «округлённости» взрослого. Заметьте: Дитя не обязательно было ребёнком в момент Становления. Некоторые просто никогда не взрослеют."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you manage to convince someone to help you with no gain to herself, or to nurture you.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда вам удаётся убедить кого-то помочь вам без выгоды для себя или позаботиться о вас."
   }
  },
  "competitor": {
   "name": {
    "en": "Competitor",
    "ru": "Соперник"
   },
   "short": {
    "en": "You must be the best.",
    "ru": "Вы должны быть лучшим."
   },
   "text": {
    "en": "The Competitor takes great excitement in the pursuit of victory. To the Competitor, every task is a new challenge to meet and a new contest to win. Indeed, the Competitor sees all interactions as some sort of opportunity for her to be the best — the best leader, the most productive, the most valuable, or whatever. Corporate raiders, professional athletes, and impassioned researchers are all examples of Competitor Archetypes. Kindred Competitors have any number of resources and accomplishments over which to assert themselves, from mortal herds and creature comforts to titles and prestige in Kindred society.",
    "ru": "Соперника страстно влечёт погоня за победой. Для Соперника каждая задача — новый вызов и новое состязание. Он видит в любом взаимодействии возможность стать лучшим — лучшим лидером, самым продуктивным, самым ценным, кем угодно. Корпоративные рейдеры, профессиональные спортсмены и одержимые исследователи — Соперники. У Соперников среди Сородичей множество поводов самоутвердиться — от смертных стад и комфорта до титулов и престижа в обществе Сородичей."
   },
   "wp": {
    "en": "Regain one point of Willpower whenever you succeed at a test or challenge. Note that a test or challenge is more than just a dice roll; it’s an entire dramatic situation. Especially difficult victories may, at the Storyteller’s discretion, allow you to regain multiple Willpower points.",
    "ru": "Восстанавливайте одно очко Силы Воли каждый раз, когда одерживаете верх в испытании или состязании. Учтите: испытание или состязание — это не просто бросок кубиков, а целая драматическая ситуация. Особенно трудные победы по решению Рассказчика могут вернуть несколько очков Силы Воли."
   }
  },
  "conformist": {
   "name": {
    "en": "Conformist",
    "ru": "Конформист"
   },
   "short": {
    "en": "You follow and assist.",
    "ru": "Вы следуете за другими и помогаете им."
   },
   "text": {
    "en": "The Conformist is a follower, taking another’s lead and finding security in the decisions of others. She prefers not to take charge, instead seeking to throw in with the rest of the group and lend her own unique aid. The Conformist is drawn to the most dynamic personality or the individual she perceives to be the “best.” Being a Conformist is not necessarily a bad thing — every group needs followers to lend stability to their causes. Groupies, party voters, and “the masses” are Conformist Archetypes. Conformist Kindred can take many forms, from the ardent Sabbat pack member, to the Kindred who follows a Clan-first agenda, to the trusted supporters of a titled vampire or rising star.",
    "ru": "Конформист — ведомый: он следует за другим и находит опору в чужих решениях. Он предпочитает не брать на себя руководство, а присоединиться к остальным и внести свой особый вклад. Конформиста тянет к самой яркой личности или к тому, кого он считает «лучшим». Быть Конформистом не обязательно плохо — каждой группе нужны последователи, придающие её делу устойчивость. Фанаты, партийные избиратели и «массы» — Конформисты. Конформисты среди Сородичей бывают разными — от ревностного члена стаи Шабаша и Сородича, ставящего интересы Клана превыше всего, до верных сторонников титулованного вампира или восходящей звезды."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever the group or your supported leader achieves a goal due to your support.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда группа или поддерживаемый вами лидер достигает цели благодаря вашей поддержке."
   }
  },
  "conniver": {
   "name": {
    "en": "Conniver",
    "ru": "Интриган"
   },
   "short": {
    "en": "Others exist for your benefit.",
    "ru": "Другие существуют вам на пользу."
   },
   "text": {
    "en": "Why work for something when you can trick somebody else into getting it for you? The Conniver always tries to find the easy way, the fast track to success and wealth. Some people call him a thief, a swindler, or less pleasant terms, but he knows that everybody in the world would do unto him if they could. He just does it first, and better. Criminals, con artists, salespeople, urchins, and entrepreneurs might be Connivers. Some would argue that all Kindred are Connivers in some sense, but those that have the Conniver archetype may be abusive to their childer and ghouls, or they may be more persuasive in gaining support for their machinations.",
    "ru": "Зачем трудиться ради чего-то, если можно обманом заставить другого добыть это за вас? Интриган всегда ищет лёгкий путь, кратчайшую дорогу к успеху и богатству. Одни называют его вором, мошенником или похуже, но он знает: любой в мире поступил бы с ним так же, если бы мог. Он просто делает это первым — и лучше. Преступники, мошенники, продавцы, беспризорники и предприниматели могут быть Интриганами. Кто-то скажет, что все Сородичи в каком-то смысле Интриганы, но те, у кого этот Архетип, могут жестоко обращаться со своими птенцами и гулями или убедительнее заручаться поддержкой своих махинаций."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you trick someone into doing something for you, or when you convince someone to help you against their own best interests.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда обманом заставляете кого-то что-то для вас сделать или убеждаете кого-то помочь вам вопреки собственным интересам."
   }
  },
  "creep-show": {
   "name": {
    "en": "Creep Show",
    "ru": "Страшилище"
   },
   "short": {
    "en": "Disgusting the straights makes you smile.",
    "ru": "Вам нравится шокировать обывателей."
   },
   "text": {
    "en": "You strive to shock and disgust those around you with gratuitous acts and ostentatiously “evil” mannerisms. You realize, of course, that it’s all show and merely a way to intimidate and control others. Outsiders, on the other hand, think you are the Devil incarnate, and you revel in this image. Shock-rockers, rebellious teenagers, circus freaks, and the attention-starved exemplify the Creep Show Archetype.",
    "ru": "Вы стремитесь шокировать и вызывать отвращение у окружающих нарочитыми поступками и показательно «злодейскими» манерами. Вы, конечно, понимаете, что это лишь представление, способ запугать и подчинить других. Посторонние же считают вас воплощением дьявола, и вы упиваетесь этим образом. Шок-рокеры, бунтующие подростки, цирковые уроды и обделённые вниманием — примеры Страшилища."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever someone recoils from you in horror or otherwise reacts in fear.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда кто-то отшатывается от вас в ужасе или иначе проявляет страх."
   }
  },
  "curmudgeon": {
   "name": {
    "en": "Curmudgeon",
    "ru": "Брюзга"
   },
   "short": {
    "en": "Everything has its flaws.",
    "ru": "У всего есть изъяны."
   },
   "text": {
    "en": "A Curmudgeon is bitter and cynical, finding flaws in everything and seeing little humor in life or unlife. He is often fatalistic or pessimistic, and has very little esteem for others. To the Curmudgeon, the glass is never more than half-full, though it may be damn near empty when other people are involved. Many Internet junkies, pop-culture fans, and Generation Xers are Curmudgeons. Kindred Curmudgeons see elder oppression or spoiled neonates running amok behind every development in undead society, and may or may not rise beyond acerbic grumbling to change any problems they perceive.",
    "ru": "Брюзга озлоблен и циничен: он находит изъяны во всём и почти не видит смешного в жизни или не-жизни. Он часто фаталист или пессимист и не слишком уважает других. Для Брюзги стакан никогда не бывает наполовину полон, а когда дело касается других людей, он почти пуст. Многие интернет-зависимые, фанаты поп-культуры и представители поколения X — Брюзги. Брюзги среди Сородичей видят за каждым событием в обществе не-мёртвых гнёт старейшин или распоясавшихся избалованных неонатов и могут так и не подняться выше едкого ворчания, чтобы исправить замеченное."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever someone does something specific and negative, just like you said they would. You must predict and quantify this failure aloud, such as by warning, “The Prince is going to fuck us on this one,” or “Just watch, that Malkavian’s ghoul is going to do something really reckless.” You may simply whisper your prophecy of grief to the Storyteller if you wish, instead of announcing it to the whole troupe.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда кто-то совершает конкретную неудачу, в точности как вы и говорили. Вы должны предсказать и описать эту неудачу вслух, например предупредив: «Князь нас на этом здорово подставит» или «Вот увидите, гуль этого Малкавиана выкинет что-нибудь безрассудное». Если хотите, можете просто шепнуть своё мрачное пророчество Рассказчику, а не объявлять его всей труппе."
   }
  },
  "dabbler": {
   "name": {
    "en": "Dabbler",
    "ru": "Дилетант"
   },
   "short": {
    "en": "It’s always about the next big thing.",
    "ru": "Главное — следующее большое увлечение."
   },
   "text": {
    "en": "The Dabbler is interested in everything but focuses on nothing. He flits from idea to idea, passion to passion, and project to project without actually finishing anything. Others may get swept up in the Dabbler’s enthusiasm, and be left high and dry when he moves on to something else without warning. Most Dabblers have high Intelligence, Charisma, and Manipulation ratings, but not much in the way of Wits or Stamina. Toreador are often Dabblers, particularly those afflicted with the derisive sobriquet “Poseurs.”",
    "ru": "Дилетанту интересно всё, но ни на чём он не сосредоточен. Он порхает от идеи к идее, от страсти к страсти, от проекта к проекту, так ничего и не завершая. Других может увлечь его энтузиазм — и они остаются ни с чем, когда он без предупреждения переключается на что-то новое. У большинства Дилетантов высокие Интеллект, Харизма и Манипулирование, но немного Сообразительности и Выносливости. Тореадоры часто бывают Дилетантами, особенно те, кого презрительно прозвали «Позёрами»."
   },
   "wp": {
    "en": "Regain Willpower whenever you find a new enthusiasm and drop your old one completely.",
    "ru": "Восстанавливайте Силу Воли каждый раз, когда находите новое увлечение и полностью бросаете старое."
   }
  },
  "deviant": {
   "name": {
    "en": "Deviant",
    "ru": "Отщепенец"
   },
   "short": {
    "en": "The status quo is for sheep.",
    "ru": "Устои — для баранов."
   },
   "text": {
    "en": "The Deviant is a freak, ostracized from society by unique tastes or beliefs that place her outside the mainstream. Deviants are not indolent rebels or shiftless “unrecognized geniuses”; rather, they are independent thinkers who don’t quite fit in the status quo. Deviant Archetypes often feel that the world stands against them, and as such reject traditional morality. Some have bizarre tastes, preferences, and ideologies. Extremists, eccentric celebrities, and straight-up weirdoes are Deviant Archetypes. Kindred deviants may observe heretical or outlawed habits like diablerie or deference to elders, and they may well go Anarch or Autarkis instead of having to constantly defend their subversion of Traditions or Sect customs.",
    "ru": "Отщепенец — чудак, отвергнутый обществом из-за необычных вкусов или убеждений, ставящих его вне общепринятого. Отщепенцы — не ленивые бунтари и не никчёмные «непризнанные гении», а независимые мыслители, которые не вписываются в устоявшийся порядок. Им часто кажется, что весь мир против них, и потому они отвергают традиционную мораль. У некоторых странные вкусы, предпочтения и идеологии. Экстремисты, эксцентричные знаменитости и откровенные чудаки — Отщепенцы. Отщепенцы среди Сородичей могут следовать еретическим или запрещённым обычаям, будь то диаблери или почтение к старейшинам, и вполне могут податься в Анархи или Автаркисы, чтобы не защищать постоянно своё пренебрежение Традициями или обычаями Секты."
   },
   "wp": {
    "en": "Regain a point of Willpower any time you are able to flout social mores without retribution.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда вам удаётся безнаказанно нарушить общественные нормы."
   }
  },
  "director": {
   "name": {
    "en": "Director",
    "ru": "Руководитель"
   },
   "short": {
    "en": "You oversee what must be done.",
    "ru": "Вы следите за тем, что должно быть сделано."
   },
   "text": {
    "en": "To the Director, nothing is worse than chaos and disorder. The Director seeks to be in charge, adopting a “my way or the highway” attitude on matters of decision-making. The Director is more concerned with bringing order out of strife, however, and need not be truly “in control” of a group to guide it. Coaches, teachers, and many political figures exemplify the Director Archetype. Kindred Directors may be simple advocates of established codes, or they may prove instrumental in tearing down corrupt existing orders to make way for new leaders or factional movements.",
    "ru": "Для Руководителя нет ничего хуже хаоса и беспорядка. Руководитель стремится распоряжаться, принимая решения по принципу «по-моему или никак». Однако его больше заботит наведение порядка среди раздоров, и чтобы направлять группу, ему не обязательно по-настоящему её «контролировать». Тренеры, учителя и многие политики — примеры Руководителя. Руководители среди Сородичей могут быть простыми сторонниками установленных порядков, а могут сыграть ключевую роль в свержении прогнивших порядков, освобождая место новым лидерам или движениям."
   },
   "wp": {
    "en": "Regain a point of Willpower when you influence or aid a group or influential individual in the completion of a difficult task.",
    "ru": "Восстанавливайте очко Силы Воли, когда влияете на группу или влиятельное лицо или помогаете им выполнить трудную задачу."
   }
  },
  "enigma": {
   "name": {
    "en": "Enigma",
    "ru": "Загадка"
   },
   "short": {
    "en": "Just when people think they’ve figured you out, you change the game.",
    "ru": "Как только вас начинают понимать, вы меняете правила игры."
   },
   "text": {
    "en": "Your actions are bizarre, puzzling, and inexplicable to everyone except yourself. Your strangeness may be a residual effect from your Embrace, or the most effective way for you to carry out your work. To the rest of the world, however, your erratic actions suggest that you’re eccentric if not completely crazy. Conspiracy theorists, deep-cover agents, and Jyhad fanatics all live up to the Enigma Archetype.",
    "ru": "Ваши поступки странны, загадочны и необъяснимы для всех, кроме вас самих. Ваша странность может быть следствием Становления или самым действенным способом делать своё дело. Но остальному миру ваше непредсказуемое поведение говорит о том, что вы чудак, если не совсем сумасшедший. Конспирологи, глубоко законспирированные агенты и фанатики Джихада — воплощение Загадки."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever someone is completely perplexed or baffled by one of your actions that later turns out to be a fruitful endeavor.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда кто-то полностью озадачен или сбит с толку одним из ваших поступков, который позже оказывается плодотворным."
   }
  },
  "eye-of-the-storm": {
   "name": {
    "en": "Eye of the Storm",
    "ru": "Око Бури"
   },
   "short": {
    "en": "Chaos and havoc follow you, but it never gets to you.",
    "ru": "За вами следуют хаос и разрушение, но вас они не трогают."
   },
   "text": {
    "en": "Despite your calm appearance, chaos and havoc seems to follow you. From burning cities to emotional upheaval, death and destruction circle you like albatrosses. For you, unlife is a never-ending trial with uncertainty around every corner. Gang leaders, political figures, and other influential individuals exemplify the Eye of the Storm Archetype.",
    "ru": "Несмотря на вашу невозмутимость, хаос и разрушение будто следуют за вами. От горящих городов до эмоциональных потрясений — смерть и разрушение кружат вокруг вас, как альбатросы. Для вас не-жизнь — бесконечное испытание, где за каждым углом неизвестность. Главари банд, политики и другие влиятельные люди — примеры Ока Бури."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever a ruckus, riot, or less violent but equally chaotic phenomenon occurs around you.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда вокруг вас возникает скандал, бунт или иное, менее жестокое, но столь же хаотичное явление."
   }
  },
  "fanatic": {
   "name": {
    "en": "Fanatic",
    "ru": "Фанатик"
   },
   "short": {
    "en": "The cause is all that matters.",
    "ru": "Важно только дело."
   },
   "text": {
    "en": "The Fanatic has a purpose, and that purpose consumes his existence. The Fanatic pours himself into his cause, and he may even feel guilty for undertaking any objective that deviates from his higher goal. To the Fanatic, the end justifies the means — the cause is more important than those who serve it. Players who choose Fanatic Archetypes must select a cause for their character to further. Revolutionaries, zealots, and sincere firebrands are all examples of Fanatic Archetypes. Kindred Fanatics are often champions for or against a particular aspect of undead society, such as equality among all vampires, the extermination of Anarchs, or stamping infernalism out of the Sword of Caine.",
    "ru": "У Фанатика есть цель, и эта цель поглощает всё его существование. Фанатик отдаёт себя делу целиком и может даже чувствовать вину, берясь за что-либо, что уводит от высшей цели. Для Фанатика цель оправдывает средства: дело важнее тех, кто ему служит. Игрок, выбравший Фанатика, должен выбрать дело, которому служит персонаж. Революционеры, ревнители и искренние подстрекатели — Фанатики. Фанатики среди Сородичей часто выступают за или против какой-то стороны общества не-мёртвых — например, за равенство всех вампиров, за истребление Анархов или за искоренение инфернализма в Мече Каина."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you accomplish some task that directly relates to your cause.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда выполняете задачу, напрямую связанную с вашим делом."
   }
  },
  "gallant": {
   "name": {
    "en": "Gallant",
    "ru": "Позёр"
   },
   "short": {
    "en": "You’re not the showstopper: you’re the show!",
    "ru": "Вы не просто звезда шоу — вы и есть шоу!"
   },
   "text": {
    "en": "Gallants are flamboyant souls, always seeking attention and the chance to be the brightest star. Gallants seek the company of others, if only to earn their adoration. Attention drives the Gallant, and the chase is often as important as its end. Nothing excites a Gallant so much as a new audience to woo. Performers, only children, and those with low self-esteem often embody the Gallant Archetype. Kindred Gallants may be Harpies, or they may have enormous herds of doting thralls.",
    "ru": "Позёры — яркие натуры, вечно ищущие внимания и возможности засиять ярче всех. Позёры ищут общества других, хотя бы ради их обожания. Позёра движет внимание, и погоня часто важна не меньше её итога. Ничто не волнует Позёра так, как новая публика, которую нужно покорить. Артисты, единственные дети в семье и люди с низкой самооценкой часто воплощают этот Архетип. Позёры среди Сородичей могут быть Гарпиями или иметь огромные стада обожающих их рабов."
   },
   "wp": {
    "en": "Regain a Willpower point whenever you successfully impress another person. Ultimately, the Storyteller is the arbiter of how much you dazzle someone, even in the case of other players’ characters.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда успешно производите впечатление на другого человека. В конечном счёте Рассказчик решает, насколько вы кого-то ослепили, даже если речь о персонажах других игроков."
   }
  },
  "guru": {
   "name": {
    "en": "Guru",
    "ru": "Гуру"
   },
   "short": {
    "en": "People find you spiritually compelling.",
    "ru": "Люди находят вас духовно притягательным."
   },
   "text": {
    "en": "Your enlightenment draws others to you. You may be a mentor of a particular Path of Enlightenment, a priest with the Church, or merely an idealist. Whatever the case, your presence motivates and moves others to engage in spiritual or ideological pursuits. Your peers view you as calm, centered, and “with it,” even when you are preaching violence as a means to an end. Cult leaders, Zen masters, and Pack Priests are examples of Gurus.",
    "ru": "Ваше просветление притягивает к вам других. Вы можете быть наставником определённого Пути Просвещения, священником Церкви или просто идеалистом. Как бы то ни было, ваше присутствие побуждает и вдохновляет других на духовные или идейные искания. Окружающие видят вас спокойным, уравновешенным и «понимающим» — даже когда вы проповедуете насилие как средство достижения цели. Лидеры культов, мастера дзэн и Священники стай — примеры Гуру."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever someone seeks out your help in spiritual matters and your guidance moves that individual to an enlightened action that he normally would not have taken. Also, regain a point of Willpower whenever you achieve an epiphany that relates to your personal philosophy.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда кто-то обращается к вам за помощью в духовных делах и ваше наставление побуждает его к просветлённому поступку, на который он обычно не пошёл бы. Кроме того, восстанавливайте очко Силы Воли каждый раз, когда переживаете озарение, связанное с вашей личной философией."
   }
  },
  "idealist": {
   "name": {
    "en": "Idealist",
    "ru": "Идеалист"
   },
   "short": {
    "en": "You believe in something greater.",
    "ru": "Вы верите в нечто большее."
   },
   "text": {
    "en": "The Idealist believes — truly, madly, deeply — in some higher goal or morality. The object of his idealism may be something as pragmatic as the Camarilla’s eventual triumph or as amorphous as the ultimate good, but the belief is there. Idealists are frequently either very new to the Blood or very old, and many seek Golconda as the final expression of their idealism. In the meantime, an Idealist tries to reconcile his beliefs with the demands of vampiric existence, often acting contrary to his self-interest in doing so.",
    "ru": "Идеалист верит — истинно, безумно, глубоко — в некую высшую цель или мораль. Предметом его идеализма может быть нечто столь практичное, как окончательная победа Камарильи, или столь расплывчатое, как высшее благо, но вера есть. Идеалисты часто либо совсем недавно стали вампирами, либо очень стары, и многие ищут Голконду как высшее выражение своего идеализма. А пока Идеалист пытается примирить свои убеждения с требованиями вампирского существования, часто поступая вопреки собственным интересам."
   },
   "wp": {
    "en": "Regain a point of Willpower any time an action in pursuit of your ideals furthers your goals and brings your ideal closer to fruition.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда поступок во имя ваших идеалов продвигает ваши цели и приближает воплощение идеала."
   }
  },
  "judge": {
   "name": {
    "en": "Judge",
    "ru": "Судья"
   },
   "short": {
    "en": "Your judgment will improve things.",
    "ru": "Ваше суждение сделает мир лучше."
   },
   "text": {
    "en": "The Judge perpetually seeks to improve the system. A Judge takes pleasure in her rational nature and ability to draw the right conclusion when presented with facts. The Judge respects justice, as it is the most efficient model for resolving issues. Judges, while they pursue the “streamlining” of problems, are rarely visionary, as they prefer proven models to insight. Engineers, lawyers, and doctors are often Judge Archetypes. Kindred Judges might gravitate toward enforcement roles in local society, or they might be a voice of reason in an otherwise radical coterie.",
    "ru": "Судья неустанно стремится улучшить систему. Судья гордится своей рассудительностью и умением сделать верный вывод из фактов. Судья уважает справедливость как самый действенный способ разрешать споры. Стремясь «упорядочить» проблемы, Судьи редко бывают провидцами: проверенные модели им милее озарений. Инженеры, юристы и врачи часто бывают Судьями. Судьи среди Сородичей могут тяготеть к ролям блюстителей порядка в местном обществе или быть голосом разума в радикальной котерии."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you correctly solve a problem by considering the evidence presented, or when one of your arguments unites dissenting parties.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда верно решаете задачу, взвесив представленные доказательства, или когда ваш довод объединяет спорящие стороны."
   }
  },
  "loner": {
   "name": {
    "en": "Loner",
    "ru": "Одиночка"
   },
   "short": {
    "en": "You make your own way.",
    "ru": "Вы идёте своим путём."
   },
   "text": {
    "en": "Even in a crowd the Loner sticks out, because he so obviously does not belong. Others view Loners as pariahs, remote, and isolated, but in truth the Loner prefers his own company to that of others. For whatever reason, the Loner simply disdains others, and this feeling is often reciprocated. Criminals, radicals, and free thinkers are all Loner Archetypes. Kindred Loners often hail from one of the rugged individualist Clans like the Gangrel or Ravnos, and they have a proclivity for ending up Autarkis by dint of not giving a shit what some up-his-own-ass Prince or Archbishop says is a law.",
    "ru": "Даже в толпе Одиночка выделяется — настолько явно он здесь чужой. Другие считают Одиночек изгоями, отстранёнными и замкнутыми, но на самом деле Одиночка просто предпочитает собственное общество чужому. По той или иной причине Одиночка презирает других, и чувство это часто взаимно. Преступники, радикалы и вольнодумцы — Одиночки. Одиночки среди Сородичей часто происходят из Кланов закоренелых индивидуалистов, таких как Гангрелы или Равнос, и склонны в итоге становиться Автаркисами, потому что им плевать, что какой-то зазнавшийся Князь или Архиепископ называет законом."
   },
   "wp": {
    "en": "Regain a point of Willpower when you accomplish something by yourself, yet which still benefits the coterie in some way.",
    "ru": "Восстанавливайте очко Силы Воли, когда в одиночку добиваетесь чего-то, что всё же приносит пользу котерии."
   }
  },
  "martyr": {
   "name": {
    "en": "Martyr",
    "ru": "Мученик"
   },
   "short": {
    "en": "You suffer for the greater good.",
    "ru": "Вы страдаете ради общего блага."
   },
   "text": {
    "en": "The Martyr suffers for his cause, enduring his trials out of the belief that his discomfort will ultimately improve others’ lot. Some Martyrs simply want the attention or sympathy their ordeals engender, while others are sincere in their cause, greeting their opposition with unfaltering faith. Many revolutionaries, staunch idealists, and outcasts are Martyr Archetypes. Kindred Martyrs are often associated with reform movements among Kindred society, but rarely as figureheads — and they need not necessarily be on the pro-reform side of the issue.",
    "ru": "Мученик страдает за своё дело, перенося испытания в убеждении, что его мучения в конце концов облегчат участь других. Одни Мученики просто хотят внимания или сочувствия, которые вызывают их страдания, другие искренне преданы делу и встречают противников с непоколебимой верой. Многие революционеры, стойкие идеалисты и изгои — Мученики. Мученики среди Сородичей часто связаны с движениями за реформы в обществе Сородичей, но редко как их лидеры — и вовсе не обязательно на стороне реформ."
   },
   "wp": {
    "en": "Regain a point of Willpower when you suffer some amount of damage or loss of a definable resource for your ideals or another’s immediate gain.",
    "ru": "Восстанавливайте очко Силы Воли, когда терпите урон или теряете ощутимый ресурс ради своих идеалов или ради немедленной выгоды другого."
   }
  },
  "masochist": {
   "name": {
    "en": "Masochist",
    "ru": "Мазохист"
   },
   "short": {
    "en": "Pain reminds you that you still exist.",
    "ru": "Боль напоминает, что вы ещё существуете."
   },
   "text": {
    "en": "The Masochist exists to test his limits, to see how much pain he can tolerate before he collapses. He gains satisfaction in humiliation, suffering, denial, and even physical pain. The Masochist defines who he is by his capacity to feel discomfort — he rises each night only to greet a new pain. Certain extreme athletes, urban tribalists, and the clinically depressed exemplify the Masochist Archetype. Kindred Masochists might be overtly self-mortifying horrors who play to their Beast’s self-destructive whims, or they may be ambitious taskmasters, as with a coterie leader who refuses to accept failure and pushes his own limits in his exacting schemes.",
    "ru": "Мазохист существует, чтобы испытывать свои пределы, — узнать, сколько боли он вынесет, прежде чем сломаться. Он находит удовлетворение в унижении, страдании, лишениях и даже физической боли. Мазохист определяет себя через способность чувствовать дискомфорт: он встаёт каждую ночь лишь затем, чтобы встретить новую боль. Некоторые экстремальные спортсмены, городские «племена» и люди в клинической депрессии — примеры Мазохиста. Мазохисты среди Сородичей могут быть откровенными чудовищами-самоистязателями, потакающими саморазрушительным прихотям своего Зверя, или честолюбивыми надсмотрщиками — как глава котерии, который не терпит неудач и выходит за свои пределы в своих взыскательных замыслах."
   },
   "wp": {
    "en": "Regain one point of Willpower when your own suffering leads to some tangible gain for you, and two points of Willpower whenever you experience pain in a truly unique way.",
    "ru": "Восстанавливайте одно очко Силы Воли, когда ваши страдания приносят вам ощутимую выгоду, и два очка Силы Воли каждый раз, когда вы испытываете боль поистине уникальным образом."
   }
  },
  "monster": {
   "name": {
    "en": "Monster",
    "ru": "Чудовище"
   },
   "short": {
    "en": "You’re Damned, so act like it!",
    "ru": "Вы прокляты — так и ведите себя соответственно!"
   },
   "text": {
    "en": "The Monster knows she is a creature of darkness and acts like it. Evil and suffering are the Monster’s tools, and she uses them wherever she goes. No villainy is below her, no hurt goes uninflicted, and no lie remains untold. The Monster does not commit evil for its own sake, but rather as a means to understand what she has become. Unstable individuals, those who have been greatly wronged or harmed, and those defined as sociopaths may come to display characteristics of the Monster Archetype. Kindred Monsters include many Sabbat, degenerate Kindred elders, and those who never adjust properly to what they have become after the Embrace.",
    "ru": "Чудовище знает, что оно — создание тьмы, и ведёт себя соответственно. Зло и страдание — его инструменты, и оно пускает их в ход повсюду. Нет низости, до которой оно не опустится, нет боли, которую оно не причинит, нет лжи, которую не произнесёт. Чудовище творит зло не ради самого зла, а чтобы понять, чем оно стало. Неуравновешенные люди, те, с кем жестоко обошлись или кому причинили большой вред, и те, кого называют социопатами, могут проявлять черты Чудовища. Чудовища среди Сородичей — это многие вампиры Шабаша, деградировавшие старейшины и те, кто так и не смог приспособиться к тому, чем стал после Становления."
   },
   "wp": {
    "en": "Malignant deeds reinforce the Monster’s sense of purpose. Monster characters should pick a specific atrocity, regaining Willpower whenever they indulge that urge. For example, a tempter regains Willpower for luring someone into wickedness, while an apostate earns back Willpower for causing another to doubt her faith. Pick a destiny and fulfill it. Storytellers, be careful with how you reward this Archetype. For example, a player who chooses violence as an atrocity shouldn’t recoup Willpower in every combat, but perhaps only in those that involve wanton destruction, or even cause degeneration checks due to their gruesomeness. Monster is a difficult Archetype for which to offer rewards, and those rewards should come as a result of the character challenging his own descent into the Beast, not rampaging ungovernably because he gains an ever-refreshing pool of bonus dice.",
    "ru": "Злодеяния укрепляют в Чудовище чувство цели. Персонаж-Чудовище должен выбрать определённое злодеяние и восстанавливать Силу Воли каждый раз, когда поддаётся этой тяге. Например, искуситель восстанавливает Силу Воли, совращая кого-то во грех, а вероотступник — заставляя другого усомниться в вере. Выберите своё предназначение и исполните его. Рассказчики, осторожнее с наградами за этот Архетип. Например, игрок, выбравший злодеянием насилие, не должен восстанавливать Силу Воли в каждом бою — разве что в тех, где творится бессмысленное разрушение или которые из-за своей жестокости даже требуют проверки на деградацию. За Архетип Чудовища трудно награждать, и награды должны приходить, когда персонаж противится собственному падению во власть Зверя, а не когда он неудержимо буйствует ради вечно пополняемого запаса дополнительных кубиков."
   }
  },
  "pedagogue": {
   "name": {
    "en": "Pedagogue",
    "ru": "Педагог"
   },
   "short": {
    "en": "You save others through knowledge.",
    "ru": "Вы спасаете других знанием."
   },
   "text": {
    "en": "The Pedagogue knows it all, and desperately wants to inform others. Whether through a sense of purpose or a genuine desire to help others, the Pedagogue makes sure his message is heard — at length, if necessary. Pedagogue Archetypes may range from well-meaning mentors to verbose blowhards who love to hear themselves talk. Instructors, the overeducated, and “veterans of their field” are all examples of Pedagogue Archetypes. Kindred Pedagogues include watchdogs of the Traditions, ideological Anarchs, and perhaps even that rare soul seeking Golconda who wants company on the journey.",
    "ru": "Педагог знает всё и отчаянно хочет просветить других. Из чувства долга или искреннего желания помочь, Педагог добивается, чтобы его услышали, — если нужно, подробно. Педагоги бывают разными — от благонамеренных наставников до многословных пустозвонов, обожающих слушать себя. Преподаватели, переучившиеся и «ветераны своего дела» — Педагоги. Педагоги среди Сородичей — это блюстители Традиций, идейные Анархи и, возможно, даже та редкая душа, ищущая Голконду, которой нужны спутники в пути."
   },
   "wp": {
    "en": "Regain one point of Willpower whenever you see or learn of someone who has benefited from the wisdom you shared with them.",
    "ru": "Восстанавливайте одно очко Силы Воли каждый раз, когда видите или узнаёте, что кому-то пошла на пользу мудрость, которой вы поделились."
   }
  },
  "penitent": {
   "name": {
    "en": "Penitent",
    "ru": "Кающийся"
   },
   "short": {
    "en": "Unlife is a curse, and you must atone for it.",
    "ru": "Не-жизнь — проклятие, и вы должны его искупить."
   },
   "text": {
    "en": "The Penitent exists to atone for the grave sin she commits simply by being who she is. Penitents have either low self-esteem or traumatic past experiences, and feel compelled to “make up” for inflicting themselves upon the world. Penitent Archetypes are not always religious in outlook; some truly want to scourge the world of the grief they bring to it. Repentant sinners, persons with low self-esteem, and remorseful criminals are examples of the Penitent Archetype. Penitent Kindred include those who scourge themselves of the Beast like medieval monks, vampires who stand up for the rights of mortals, and those who subsist entirely on the vitae of animals.",
    "ru": "Кающийся существует, чтобы искупить тяжкий грех, который совершает, просто будучи собой. У Кающихся либо низкая самооценка, либо травмирующее прошлое, и они чувствуют, что должны «загладить» то, что навязали миру своё присутствие. Кающиеся не всегда религиозны; некоторые искренне хотят избавить мир от горя, которое приносят. Раскаявшиеся грешники, люди с низкой самооценкой и раскаивающиеся преступники — примеры Кающегося. Кающиеся среди Сородичей — это те, кто бичует в себе Зверя, как средневековые монахи, вампиры, отстаивающие права смертных, и те, кто питается исключительно витой животных."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you feel that you have achieved absolution for a given grievance. This redemption should be of the same magnitude as the transgression — the greater the crime, the greater the penance. The Storyteller is the ultimate arbiter of what constitutes a reasonable act of reparation.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда чувствуете, что получили отпущение за определённый проступок. Искупление должно быть соразмерно прегрешению: чем тяжелее преступление, тем тяжелее покаяние. Что считать разумным искуплением, в конечном счёте решает Рассказчик."
   }
  },
  "perfectionist": {
   "name": {
    "en": "Perfectionist",
    "ru": "Перфекционист"
   },
   "short": {
    "en": "You strive for an unattainable goal.",
    "ru": "Вы стремитесь к недостижимой цели."
   },
   "text": {
    "en": "Perfectionist Archetypes demand flawless execution. A half-hearted job gives the Perfectionist no satisfaction, and she expects the same degree of commitment and attention to detail from others that she demands from herself. Although the Perfectionist may be exacting, the achievement of the end goal drives her, and often those for whom she is responsible. Prima donnas, artists, and architects exemplify the Perfectionist Archetype. A Perfectionist Kindred might be a zealous Sabbat member who expects more than his pack can consistently deliver, or she may be a moralist who sometimes applies her own high standards of Humanity to others in her coterie.",
    "ru": "Перфекционист требует безупречного исполнения. Работа спустя рукава не приносит ему удовлетворения, и от других он ждёт той же преданности делу и внимания к мелочам, что и от себя. Перфекционист может быть придирчив, но его движет достижение цели — и часто тех, за кого он отвечает. Примадонны, художники и архитекторы — примеры Перфекциониста. Перфекционист-Сородич может быть ревностным членом Шабаша, который ждёт от стаи больше, чем она способна стабильно дать, или моралистом, порой применяющим свои высокие мерки Человечности к другим членам котерии."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you accomplish your goal without any demonstrable flaw or impediment, and regain a Willpower point whenever you motivate another character to succeed as a result of your own shining example.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда достигаете цели без заметных изъянов или помех, а также каждый раз, когда ваш блестящий пример вдохновляет другого персонажа на успех."
   }
  },
  "rebel": {
   "name": {
    "en": "Rebel",
    "ru": "Бунтарь"
   },
   "short": {
    "en": "You follow no one’s rules.",
    "ru": "Вы не подчиняетесь ничьим правилам."
   },
   "text": {
    "en": "The Rebel is a malcontent, never satisfied with the status quo or the system as it is. He hates the very idea of authority and does everything in his power to challenge and undermine it. Perhaps the Rebel truly believes in his ideals, but it is just as likely that he bears authority figures some ill will over a “wrong” done to him in the past. A Rebel may hate institutions categorically, or she may be consumed with opposition toward a single particular authority. Teenagers, insurrectionists, and nonconformists all exemplify the Rebel Archetype. Rebel Kindred certainly include the Sabbat, Anarchs, and temperamental Brujah, but also have room for Tremere who chafe at the rigid Clan hierarchy or neonates who deplore their sires.",
    "ru": "Бунтарь — вечно недовольный, никогда не довольный существующим порядком или системой. Он ненавидит саму идею власти и делает всё возможное, чтобы бросить ей вызов и подорвать её. Возможно, Бунтарь искренне верит в свои идеалы, но столь же вероятно, что он держит зло на власть имущих за какую-то «несправедливость» из прошлого. Бунтарь может ненавидеть любые институты или быть одержим противостоянием одной конкретной власти. Подростки, повстанцы и нонконформисты — примеры Бунтаря. Бунтари среди Сородичей — это, конечно, Шабаш, Анархи и вспыльчивые Бруха, но и Тремеры, которым тесно в жёсткой иерархии Клана, и неонаты, презирающие своих сиров."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever your actions adversely affect your chosen opposition. Rebels may oppose the government, the Church, a vampire Prince, or any other holder of authority. The player should choose whom or what his character rebels against when he adopts this Archetype. Storytellers should take rebellion against “all authority” with a grain of salt, and apply the Willpower reward for such a broad concept to only greater and greater actions of insurgency.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда ваши действия вредят выбранному вами противнику. Бунтари могут противостоять правительству, Церкви, Князю-вампиру или любой другой власти. Игрок, выбирая этот Архетип, должен решить, против кого или чего бунтует его персонаж. Рассказчикам стоит относиться к бунту «против любой власти» с долей скепсиса и вознаграждать Силой Воли за столь широкую идею лишь всё более масштабные акты неповиновения."
   }
  },
  "rogue": {
   "name": {
    "en": "Rogue",
    "ru": "Эгоист"
   },
   "short": {
    "en": "It’s all about you.",
    "ru": "Всё вращается вокруг вас."
   },
   "text": {
    "en": "Only one thing matters to the Rogue: herself. To each his own, and if others cannot protect their claims, they have no right to them. The Rogue is not necessarily a thug or bully, however. She simply refuses to succumb to the whims of others. Rogues almost universally possess a sense of self-sufficiency. They have their own best interests in mind at all times. Prostitutes, capitalists, and criminals all embody the Rogue Archetype. Kindred Rogues include diablerists, Autarkis, and a Primogen who puts his Clan’s opportunities before the supremacy of the Kindred as a whole.",
    "ru": "Для Эгоиста важно только одно — он сам. Каждому своё, и если другие не могут защитить своё, то не имеют на него права. Однако Эгоист не обязательно головорез или хулиган. Он просто отказывается подчиняться чужим прихотям. Почти все Эгоисты самодостаточны и всегда держат в уме собственные интересы. Проститутки, капиталисты и преступники — воплощения Эгоиста. Эгоисты среди Сородичей — это диаблеристы, Автаркисы и Примоген, ставящий возможности своего Клана выше главенства Сородичей в целом."
   },
   "wp": {
    "en": "Regain a point of Willpower when your self-centered disposition leads you to profit, materially or otherwise. At the Storyteller’s discretion, accumulating gain without exposing your own weaknesses may let you regain two points of Willpower. As well, you may regain a point of Willpower when your efforts benefit the group to which you belong when that benefit comes at the expense of another group.",
    "ru": "Восстанавливайте очко Силы Воли, когда ваша себялюбивая натура приносит вам выгоду, материальную или иную. По решению Рассказчика выгода, полученная без раскрытия собственных слабостей, может вернуть два очка Силы Воли. Кроме того, вы можете восстановить очко Силы Воли, когда ваши усилия приносят пользу группе, к которой вы принадлежите, за счёт другой группы."
   }
  },
  "sadist": {
   "name": {
    "en": "Sadist",
    "ru": "Садист"
   },
   "short": {
    "en": "You live to cause pain.",
    "ru": "Вы живёте, чтобы причинять боль."
   },
   "text": {
    "en": "You exist to inflict pain and suffering upon others. Killing is too easy; torture is the best way to truly harm a person, and you seek the slowest, most painful means to push others to the ultimate limits. Pain — others’ pain — gives you immense pleasure. Drill sergeants, jilted ex-lovers, and some of the terminally deranged may all embody the Sadist Archetype at one time or another; sadism is rare enough to appear only in aberrant cases, rather than reliably in any type or class of person.",
    "ru": "Вы существуете, чтобы причинять другим боль и страдания. Убить — слишком просто; пытка — лучший способ по-настоящему навредить человеку, и вы ищете самые медленные и мучительные способы довести других до предела. Боль — чужая боль — доставляет вам огромное удовольствие. Сержанты-муштровщики, брошенные бывшие и некоторые неизлечимо безумные могут в то или иное время воплощать Садиста; садизм достаточно редок и встречается лишь в отдельных отклонениях, а не в каком-то определённом типе или классе людей."
   },
   "wp": {
    "en": "Regain a point of Willpower whenever you inflict pain upon someone for no reason other than your own pleasure.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда причиняете кому-то боль исключительно ради собственного удовольствия."
   }
  },
  "scientist": {
   "name": {
    "en": "Scientist",
    "ru": "Учёный"
   },
   "short": {
    "en": "Everything is a puzzle to solve.",
    "ru": "Всё — головоломка, которую нужно решить."
   },
   "text": {
    "en": "To a Scientist, existence is a puzzle which she can help to reassemble. A Scientist logically and methodically examines her every situation and maneuver, looking for logical outcomes and patterns. This is not to say that the Scientist is always looking for a scientific or rational explanation, but rather she examines her surroundings rigorously and with a critical eye. The system a Scientist attempts to impose on the world may be completely ludicrous, but it is a system, and she sticks by it.",
    "ru": "Для Учёного существование — головоломка, которую он может помочь собрать. Учёный логично и методично изучает каждую ситуацию и каждый шаг, отыскивая закономерности и логичные исходы. Это не значит, что Учёный всегда ищет научное или рациональное объяснение, — просто он строго и критично изучает окружающее. Система, которую Учёный пытается навязать миру, может быть совершенно нелепой, но это система, и он её придерживается."
   },
   "wp": {
    "en": "Regain Willpower any time a logical, systematic approach to a problem helps you solve it, or information gathered logically is of use in another, similar situation.",
    "ru": "Восстанавливайте Силу Воли каждый раз, когда логичный, систематичный подход помогает вам решить задачу или логично собранные сведения пригождаются в другой, похожей ситуации."
   }
  },
  "sociopath": {
   "name": {
    "en": "Sociopath",
    "ru": "Социопат"
   },
   "short": {
    "en": "The inferior must be destroyed.",
    "ru": "Низших нужно уничтожить."
   },
   "text": {
    "en": "All inferior beings both living and undead should be exterminated in order to bring about a harmonious existence. You likely feel no remorse when you kill (depending upon your Humanity or Path). On the contrary, you are doing a glorious deed for society. Some vampires are critical of your violent nature, but you sometimes manage to sway them with arguments like, “Darwin would agree that I’m only helping nature along!” and, “Only the strongest shall survive!”",
    "ru": "Все низшие существа, живые и не-мёртвые, должны быть истреблены ради гармоничного существования. Вероятно, убивая, вы не чувствуете раскаяния (в зависимости от вашей Человечности или Пути). Напротив, вы совершаете славное дело для общества. Некоторые вампиры осуждают вашу жестокость, но иногда вам удаётся переубедить их доводами вроде «Дарвин бы согласился, что я просто помогаю природе!» и «Выживет сильнейший!»."
   },
   "wp": {
    "en": "Regain Willpower whenever you are the greatest contributor to a body count after everything has settled down. This count includes times when you are the only killer, and it needs not result from a massive combat — like killing every member of a movie audience or gunning down defenseless patrons in a bank robbery.",
    "ru": "Восстанавливайте Силу Воли каждый раз, когда после того, как всё уляжется, на вашем счету больше всего трупов. Это включает случаи, когда убийца только вы, и не обязательно требует большого боя — как убийство всех зрителей в кинотеатре или расстрел беззащитных посетителей при ограблении банка."
   }
  },
  "soldier": {
   "name": {
    "en": "Soldier",
    "ru": "Солдат"
   },
   "short": {
    "en": "You follow orders, but in your own way.",
    "ru": "Вы выполняете приказы, но по-своему."
   },
   "text": {
    "en": "The Soldier is not a blindly loyal follower. While she exists for orders, she does not adhere to them unquestioningly. More independent than a Conformist but too tied into the idea of command to be a Loner, the Soldier applies her own techniques to others’ goals. While she may seek command herself someday, her ambitions lie within the established hierarchy and structure. The Soldier has no compunctions about using whatever means necessary to do what needs to be done, so long as the orders to do so came from the right place.",
    "ru": "Солдат — не слепо преданный исполнитель. Хотя он существует ради приказов, он не выполняет их не раздумывая. Более независимый, чем Конформист, но слишком привязанный к идее командования, чтобы быть Одиночкой, Солдат применяет собственные методы для достижения чужих целей. Он может когда-нибудь сам стремиться к командованию, но его амбиции не выходят за рамки установленной иерархии и структуры. Солдат без колебаний использует любые средства, чтобы сделать то, что нужно, — если приказ пришёл откуда следует."
   },
   "wp": {
    "en": "Regain a point of Willpower when you achieve your orders’ objectives. The more difficult the orders are to fulfill, the better it feels to accomplish them. At Storyteller discretion, pulling off a spectacular success or fulfilling a lengthy mission may well be worth additional Willpower points.",
    "ru": "Восстанавливайте очко Силы Воли, когда выполняете задачи, поставленные приказом. Чем труднее приказ, тем приятнее его выполнить. По решению Рассказчика блестящий успех или выполнение долгого задания могут стоить дополнительных очков Силы Воли."
   }
  },
  "survivor": {
   "name": {
    "en": "Survivor",
    "ru": "Выживший"
   },
   "short": {
    "en": "Nothing can keep you down.",
    "ru": "Ничто не может вас сломить."
   },
   "text": {
    "en": "No matter what happens, no matter the odds or opposition, the Survivor always manages to pull through. Whether alone or with a group, the Survivor’s utter refusal to accept defeat often makes the difference between success and failure. Survivors are frustrated by others’ acceptance of “what fate has in store” or willingness to withstand less than what they can achieve. Outcasts, street folk, and idealists may well be Survivor Archetypes. A Kindred Survivor might be a renegade under a Prince’s edict of Blood Hunt, an erstwhile Bishop forced from power, or a lowly Nosferatu who finds himself kicked from hunting ground to hunting ground with no acknowledged claim of domain.",
    "ru": "Что бы ни случилось, каковы бы ни были шансы и противники, Выживший всегда выкарабкивается. Один или в группе, Выживший так упорно отказывается признать поражение, что это часто решает исход дела. Выживших раздражает, когда другие смиряются с тем, «что уготовила судьба», или довольствуются меньшим, чем могли бы достичь. Изгои, уличные жители и идеалисты вполне могут быть Выжившими. Выживший-Сородич может быть отступником, на которого Князь объявил Охоту Крови, бывшим Епископом, лишённым власти, или жалким Носферату, которого гонят с одних охотничьих угодий на другие, не признавая за ним права на домен."
   },
   "wp": {
    "en": "Regain one point of Willpower whenever you survive a threatening situation through tenacity, or when your counsel causes someone else to persist in spite of opposition.",
    "ru": "Восстанавливайте одно очко Силы Воли каждый раз, когда переживаете опасную ситуацию благодаря своему упорству или когда ваш совет помогает кому-то выстоять вопреки противодействию."
   }
  },
  "thrill-seeker": {
   "name": {
    "en": "Thrill-Seeker",
    "ru": "Искатель острых ощущений"
   },
   "short": {
    "en": "The rush is all that matters.",
    "ru": "Главное — адреналин."
   },
   "text": {
    "en": "The Thrill-Seeker lives for the rush of danger. Unlike those of arguably saner disposition, the Thrill-Seeker actively pursues hazardous and possibly deadly situations. The Thrill-Seeker is not consciously suicidal or self-destructive — he simply seeks the stimulation of imminent disaster. Gangbangers, petty thieves, and exhibitionists are all examples of the Thrill-Seeker Archetype. Kindred Thrill-Seekers might habitually break the Masquerade just to see if they’ll get caught, they might maintain contacts in a rival Clan or Sect, or they might actively plot a Prince’s overthrow just to see if they can pull it off.",
    "ru": "Искатель острых ощущений живёт ради прилива адреналина от опасности. В отличие от тех, кто, пожалуй, здравомыслящее, он сознательно ищет рискованные и, возможно, смертельные ситуации. Он не стремится к самоубийству или саморазрушению — ему просто нужен трепет близкой катастрофы. Члены уличных банд, мелкие воришки и эксгибиционисты — примеры этого Архетипа. Такие Сородичи могут то и дело нарушать Маскарад, просто чтобы проверить, поймают ли их, водить знакомства в соперничающем Клане или Секте или замышлять свержение Князя просто ради того, чтобы узнать, получится ли."
   },
   "wp": {
    "en": "Regain a point of Willpower any time you succeed at a dangerous task that you have deliberately undertaken. Thrill-Seekers are not stupid, however, and the Storyteller may choose not to reward a player who heedlessly sends her character into danger for the sole intent of harvesting Willpower.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда успешно выполняете опасную задачу, за которую взялись намеренно. Однако Искатели острых ощущений не глупы, и Рассказчик может не награждать игрока, который бездумно бросает персонажа в опасность лишь ради сбора Силы Воли."
   }
  },
  "traditionalist": {
   "name": {
    "en": "Traditionalist",
    "ru": "Традиционалист"
   },
   "short": {
    "en": "As it has always been, so it must be.",
    "ru": "Как было всегда, так и должно быть."
   },
   "text": {
    "en": "The orthodox ways satisfy the Traditionalist, who prefers to accomplish her goals with time-tested methods. Why vary your course when what has worked in the past is good enough? The Traditionalist finds the status quo acceptable, even preferable, to a change that might yield unpredictable results. Conservatives, judges, and authority figures are all examples of Traditionalist Archetypes. Traditionalist Kindred unsurprisingly look to the Traditions as a behavior model, though a few Anarchs and elders may espouse a “traditionalism” that predates both Camarilla and Sabbat.",
    "ru": "Традиционалиста устраивают проверенные пути: он предпочитает добиваться целей испытанными методами. Зачем менять курс, если то, что работало раньше, достаточно хорошо? Традиционалисту существующий порядок приемлем и даже предпочтительнее перемен, которые могут дать непредсказуемый результат. Консерваторы, судьи и представители власти — Традиционалисты. Традиционалисты среди Сородичей, что неудивительно, видят образец поведения в Традициях, хотя некоторые Анархи и старейшины исповедуют «традиционализм», более древний, чем Камарилья и Шабаш."
   },
   "wp": {
    "en": "Regain a point of Willpower any time the proven ways turn out to be the best. Also, regain a point of Willpower any time you adhere to one of your previously espoused positions and it proves to be a wise course of action.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда проверенные пути оказываются лучшими. Кроме того, восстанавливайте очко Силы Воли каждый раз, когда вы придерживаетесь ранее высказанной позиции и это оказывается мудрым решением."
   }
  },
  "trickster": {
   "name": {
    "en": "Trickster",
    "ru": "Шутник"
   },
   "short": {
    "en": "Laughter dims the pain.",
    "ru": "Смех притупляет боль."
   },
   "text": {
    "en": "The Trickster finds the absurd in everything. No matter how grim life (or unlife) may become, the Trickster always uncovers a kernel of humor within it. Tricksters cannot abide sorrow or pain, and so they strive to lighten the spirits of those around them. Some Tricksters have even higher ideals, challenging static dogma by exposing its failures in humorous ways. Comedians, satirists, and social critics are examples of Trickster Archetypes. Kindred Tricksters may call attention to the flaws in a leader’s policy, they may be glib-tongued devil’s advocates who question the Traditions or ritae of their Sect, or they may simply have an acute sense of the ironies of a world that makes vampiric predator and mortal prey almost indistinguishable physically.",
    "ru": "Шутник во всём находит абсурд. Какой бы мрачной ни стала жизнь (или не-жизнь), Шутник всегда отыщет в ней зерно юмора. Шутники не выносят печали и боли и стараются поднять дух окружающих. У некоторых Шутников цели ещё выше: они бросают вызов закостенелым догмам, с юмором выставляя напоказ их провалы. Комики, сатирики и общественные критики — Шутники. Шутники среди Сородичей могут привлекать внимание к изъянам политики вожака, быть бойкими адвокатами дьявола, ставящими под сомнение Традиции или ритаэ своей Секты, или просто остро чувствовать иронию мира, в котором хищник-вампир и смертная добыча почти неотличимы внешне."
   },
   "wp": {
    "en": "Regain a point of Willpower any time you manage to lift others’ spirits, especially if you are able to assuage your own pain in the process.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда вам удаётся поднять другим настроение, особенно если при этом вы смягчаете и собственную боль."
   }
  },
  "visionary": {
   "name": {
    "en": "Visionary",
    "ru": "Визионер"
   },
   "short": {
    "en": "Something exists beyond all this.",
    "ru": "За всем этим есть что-то ещё."
   },
   "text": {
    "en": "The Visionary is strong enough to look beyond the mundane and perceive the truly wondrous. Visionaries test accepted societal limits, and seek what few others have the courage to imagine. The Visionary rarely finds satisfaction in what society has to offer; she prefers to encourage society to offer what it could instead of what it does. Typically, society responds poorly to Visionaries, though it is they who are responsible for bringing about progress and change. Philosophers, inventors, and the most inspired artists often have Visionary Natures. Kindred Visionaries may want to plunge all mortals into vampiric thrall, they may adapt technologies that other, more static Kindred fear or overlook, or they may have a “better way” to coexist with other vampires than all of this Prince-and-Regent nonsense.",
    "ru": "Визионер достаточно силён, чтобы заглянуть за пределы обыденного и увидеть поистине чудесное. Визионеры испытывают общепринятые границы и ищут то, что мало у кого хватает смелости вообразить. Визионер редко довольствуется тем, что может предложить общество; он предпочитает подталкивать общество предлагать то, что оно могло бы, а не то, что предлагает. Обычно общество плохо принимает Визионеров, хотя именно они приносят прогресс и перемены. У философов, изобретателей и самых вдохновенных художников часто Натура Визионера. Визионеры среди Сородичей могут желать погрузить всех смертных в вампирское рабство, осваивать технологии, которых боятся или не замечают другие, более косные Сородичи, или знать «лучший способ» сосуществовать с другими вампирами, чем вся эта чепуха с Князьями и Регентами."
   },
   "wp": {
    "en": "Regain a point of Willpower each time you are able to convince others to have faith in your dreams and follow the course of action dictated by your vision. Note that gaining support is the key to a Visionary regaining Willpower. Success need not come to a Visionary, at least not with every step in changing the structures in question. Her greatest successes may indeed come after her Final Death.",
    "ru": "Восстанавливайте очко Силы Воли каждый раз, когда вам удаётся убедить других поверить в вашу мечту и следовать пути, который диктует ваше видение. Учтите: ключ к восстановлению Силы Воли для Визионера — поддержка. Успех не обязательно приходит к Визионеру, по крайней мере не на каждом шаге изменения устоев. Его величайшие успехи могут прийти уже после его Окончательной Смерти."
   }
  }
 },
 "attributes": {
  "strength": {
   "name": {
    "en": "Strength",
    "ru": "Сила"
   },
   "group": "physical",
   "short": {
    "en": "Raw physical power: lifting, hitting, breaking.",
    "ru": "Грубая физическая мощь: поднять, ударить, сломать."
   },
   "text": {
    "en": "Strength is the raw, brute power of a character. It governs how much weight a character can lift, how much he can physically push, and how hard he can hit another character or object. The Strength Trait is added to a character’s damage dice pool when he hits his opponent in hand-to-hand combat. It is also used when a character wishes to break, lift, or carry something, as well as when a character tries to jump a distance.",
    "ru": "Сила — грубая физическая мощь персонажа. От неё зависит, какой вес он может поднять, насколько сильно толкнуть и как сильно ударить другого персонажа или предмет. Сила прибавляется к пулу урона, когда персонаж поражает противника в рукопашном бою. Она также используется, когда персонаж хочет что-то сломать, поднять или унести, и когда он пытается прыгнуть на расстояние."
   },
   "dots": [
    {
     "en": "Poor: You can lift about 20 kg.",
     "ru": "Слабо: вы можете поднять около 20 кг."
    },
    {
     "en": "Average: You can lift close to 50 kg.",
     "ru": "Средне: вы можете поднять почти 50 кг."
    },
    {
     "en": "Good: You can lift a little over 100 kg.",
     "ru": "Хорошо: вы можете поднять чуть больше 100 кг."
    },
    {
     "en": "Exceptional: You can lift close to 200 kg.",
     "ru": "Отлично: вы можете поднять почти 200 кг."
    },
    {
     "en": "Outstanding: You can lift nearly 300 kg and crush skulls like grapes.",
     "ru": "Превосходно: вы можете поднять почти 300 кг и давите черепа, как виноград."
    }
   ],
   "spec": {
    "en": "Never Lets Go, Powerful Arms, Reserves of Strength, Vicious",
    "ru": "Мёртвая хватка, Мощные руки, Запас сил, Свирепость"
   }
  },
  "dexterity": {
   "name": {
    "en": "Dexterity",
    "ru": "Ловкость"
   },
   "group": "physical",
   "short": {
    "en": "Speed, agility and precision.",
    "ru": "Быстрота, ловкость и точность."
   },
   "text": {
    "en": "The Dexterity Attribute measures a character’s general physical prowess. It encompasses the character’s speed, agility, and overall quickness, as well as indicating the character’s ability to manipulate objects with control and precision. Also included under Dexterity’s heading are hand-eye coordination, reflexes, and bodily grace.",
    "ru": "Ловкость измеряет общую физическую сноровку персонажа. Сюда входят его скорость, проворство и быстрота, а также умение обращаться с предметами точно и уверенно. К Ловкости относятся и координация рук и глаз, рефлексы и грация."
   },
   "dots": [
    {
     "en": "Poor: You are clumsy and awkward. Put that gun down before you hurt yourself.",
     "ru": "Слабо: вы неуклюжи и неловки. Положите пистолет, пока не поранились."
    },
    {
     "en": "Average: You’re no clod, but you’re no ballerina, either.",
     "ru": "Средне: вы не увалень, но и не балерина."
    },
    {
     "en": "Good: You possess some degree of athletic potential.",
     "ru": "Хорошо: у вас есть некоторые спортивные задатки."
    },
    {
     "en": "Exceptional: You could be an acrobat if you wished.",
     "ru": "Отлично: при желании вы могли бы стать акробатом."
    },
    {
     "en": "Outstanding: Your movements are liquid and hypnotic — almost superhuman.",
     "ru": "Превосходно: ваши движения текучи и завораживают — почти сверхчеловеческие."
    }
   ],
   "spec": {
    "en": "Precise, Swift, Feline Grace, Lightning Reflexes",
    "ru": "Точность, Быстрота, Кошачья грация, Молниеносная реакция"
   }
  },
  "stamina": {
   "name": {
    "en": "Stamina",
    "ru": "Выносливость"
   },
   "group": "physical",
   "short": {
    "en": "Toughness and endurance; soaks damage.",
    "ru": "Крепость и выносливость; поглощает урон."
   },
   "text": {
    "en": "The Stamina Trait reflects a character’s health, toughness, and resilience. It indicates how long a character can exert herself and how much punishment she can withstand before suffering physical trauma. Stamina also includes a bit of psychic fortitude, indicating a character’s grit and tenacity.",
    "ru": "Выносливость отражает здоровье, крепость и стойкость персонажа: как долго он может напрягать силы и сколько вынесет, прежде чем получит физическую травму. Выносливость включает и немного душевной стойкости — твёрдость и упорство персонажа."
   },
   "dots": [
    {
     "en": "Poor: You bruise in a stiff wind.",
     "ru": "Слабо: вы получаете синяки от сильного ветра."
    },
    {
     "en": "Average: You are moderately healthy and can take a punch or two.",
     "ru": "Средне: вы в меру здоровы и выдержите удар-другой."
    },
    {
     "en": "Good: You are in good shape and rarely fall ill.",
     "ru": "Хорошо: вы в хорошей форме и редко болеете."
    },
    {
     "en": "Exceptional: You can run — and perhaps win — any marathon you choose.",
     "ru": "Отлично: вы можете пробежать — а может, и выиграть — любой марафон."
    },
    {
     "en": "Outstanding: Your constitution is truly herculean.",
     "ru": "Превосходно: у вас поистине геркулесово сложение."
    }
   ],
   "spec": {
    "en": "Tireless, Determined, Tough as Nails, Vigorous",
    "ru": "Неутомимость, Упорство, Крепкий как гвоздь, Бодрость"
   }
  },
  "charisma": {
   "name": {
    "en": "Charisma",
    "ru": "Харизма"
   },
   "group": "social",
   "short": {
    "en": "Charm and the ability to win people over.",
    "ru": "Обаяние и умение располагать к себе."
   },
   "text": {
    "en": "Charisma is a character’s ability to entice and please others through her personality. Charisma comes into question when a character tries to win another character’s sympathies or encourage others to trust her. Charisma reflects the power of a character’s charm and influence. It governs a character’s ability to convince others to see her point of view. This Attribute doesn’t necessarily indicate how the character is charismatic, whether she’s a silver-tongued charmer or a grinning bully. (These should come across through roleplaying and specialties.)",
    "ru": "Харизма — способность персонажа располагать к себе и очаровывать других своей личностью. Харизма нужна, когда персонаж пытается завоевать чью-то симпатию или внушить доверие. Харизма отражает силу обаяния и влияния персонажа и определяет, насколько он способен убедить других принять его точку зрения. Этот Атрибут не обязательно указывает, в чём именно состоит харизма персонажа — сладкоречивый ли он обольститель или ухмыляющийся громила. (Это должно проявляться в отыгрыше и специализациях.)"
   },
   "dots": [
    {
     "en": "Poor: There’s something a little sketchy about you.",
     "ru": "Слабо: в вас есть что-то подозрительное."
    },
    {
     "en": "Average: You are generally likable and have several friends.",
     "ru": "Средне: вы в целом симпатичны людям, и у вас есть несколько друзей."
    },
    {
     "en": "Good: People trust you implicitly.",
     "ru": "Хорошо: люди безоговорочно вам доверяют."
    },
    {
     "en": "Exceptional: You have significant personal magnetism.",
     "ru": "Отлично: вы обладаете сильным личным магнетизмом."
    },
    {
     "en": "Outstanding: Entire cultures could follow your lead.",
     "ru": "Превосходно: за вами могли бы пойти целые народы."
    }
   ],
   "spec": {
    "en": "Graceful, Smooth Talker, Forceful, Urbane, Witty, Eloquent, Hustler",
    "ru": "Изящество, Красноречие, Напор, Светскость, Остроумие, Велеречивость, Пройдоха"
   }
  },
  "manipulation": {
   "name": {
    "en": "Manipulation",
    "ru": "Манипулирование"
   },
   "group": "social",
   "short": {
    "en": "Getting others to do what you want.",
    "ru": "Умение заставить других делать то, что нужно вам."
   },
   "text": {
    "en": "Manipulation measures a character’s ability for self-expression in the interests of getting others to share her outlook or follow her whims. In short, it’s getting others to do what she wants. Manipulation comes into play when a character tries to influence or subtly guide another’s behavior. Manipulation is used to trick, bluff, fast-talk, and railroad other characters. Whether or not the characters in question actually like the manipulator is irrelevant (this is why Manipulation differs from Charisma). After all, a skilled motivator can even employ the talents of people who hate her.</p>\n<p>Manipulation is a dangerous affair, though it is way many Kindred primarily affect the world around them. Failed attempts at manipulation often earn the ire of the would-be patsy. Botching a Manipulation roll may add a name to the character’s list of enemies.</p>\n<p>People are manipulated every day, and typically ignore it. (“Would you run to the store for me?”) If the fact is brought to their attention, however, many people become quite defensive. Manipulation can be the most powerful tool in a Kindred’s repertoire, but failure can be disastrous. Characters with high Manipulation ratings are often distrusted by those around them.",
    "ru": "Манипулирование измеряет умение персонажа выражать себя так, чтобы другие разделили его взгляды или исполнили его прихоти. Проще говоря, это умение заставлять других делать то, что ему нужно. Манипулирование нужно, когда персонаж пытается повлиять на чужое поведение или исподволь его направить. Манипулированием обманывают, блефуют, заговаривают зубы и продавливают решения. Нравится ли манипулятор тем, на кого он влияет, неважно (этим Манипулирование и отличается от Харизмы). Ведь умелый вдохновитель может использовать таланты даже тех, кто его ненавидит.</p>\n<p>Манипулирование — дело опасное, хотя именно так многие Сородичи в основном влияют на окружающий мир. Неудачные попытки манипуляции часто навлекают гнев несостоявшейся жертвы. Провал броска Манипулирования может добавить ещё одно имя в список врагов персонажа.</p>\n<p>Людьми манипулируют каждый день, и обычно они этого не замечают. («Сбегаешь для меня в магазин?») Но если обратить на это их внимание, многие начинают защищаться. Манипулирование может быть самым мощным инструментом в арсенале Сородича, но неудача может обернуться катастрофой. Персонажам с высоким Манипулированием окружающие часто не доверяют."
   },
   "dots": [
    {
     "en": "Poor: A person of few (often ineffectual) words.",
     "ru": "Слабо: человек немногих (и часто бесполезных) слов."
    },
    {
     "en": "Average: You can fool some of the people some of the time, just like anybody else.",
     "ru": "Средне: вы можете дурачить некоторых людей какое-то время, как и любой другой."
    },
    {
     "en": "Good: You never pay full price.",
     "ru": "Хорошо: вы никогда не платите полную цену."
    },
    {
     "en": "Exceptional: You could be a politician or cult leader.",
     "ru": "Отлично: вы могли бы стать политиком или лидером культа."
    },
    {
     "en": "Outstanding: “Of course I’ll tell the Prince I was the one who tried to stake him!”",
     "ru": "Превосходно: «Конечно, я скажу Князю, что это я пытался его заколоть!»"
    }
   ],
   "spec": {
    "en": "Persuasive, Seductive, Well-Reasoned, Misdirection, Conjurer of “Facts”",
    "ru": "Убедительность, Соблазнение, Логичность, Отвлечение внимания, Сочинитель «фактов»"
   }
  },
  "appearance": {
   "name": {
    "en": "Appearance",
    "ru": "Внешность"
   },
   "group": "social",
   "short": {
    "en": "Looks and the impression they make.",
    "ru": "Внешность и впечатление, которое она производит."
   },
   "text": {
    "en": "The Appearance Attribute is a measure of how well a character makes a first impression. This may be conventional “attractiveness,” but it can also be the effect of distinctive features, an exotic mien, an air of confidence, distinctive posture, a flair for dressing well — anything remarkable upon initial observation can contribute to a character’s Appearance. Indeed, Appearance is the amalgamation of many descriptive personal characteristics. Appearance is subconscious and instinctual — it appeals to the lower levels of the psyche, so it shapes first impressions and the nature of memories thereafter.</p>\n<p>This Trait is useful for getting potential vessels to heed your beckoning across a crowded dance floor. In situations in which first impressions are paramount, or that involve people who view Appearance as very important, a character may have no more dice in a Social dice pool than her Appearance rating. Thus, it is critically important to either look your best or get to know people before you start trying to convince them to firebomb the Justicar’s haven.",
    "ru": "Внешность показывает, насколько хорошее первое впечатление производит персонаж. Это может быть обычная «привлекательность», но и запоминающиеся черты, экзотический облик, уверенный вид, характерная осанка, умение хорошо одеваться — всё, что бросается в глаза с первого взгляда, может влиять на Внешность. Внешность — сплав многих описательных личных черт. Она действует подсознательно и инстинктивно: обращается к глубинным уровням психики, поэтому формирует первое впечатление и характер последующих воспоминаний.</p>\n<p>Эта Характеристика полезна, чтобы потенциальный сосуд откликнулся на ваш знак через переполненный танцпол. В ситуациях, где первое впечатление решает всё, или с людьми, для которых Внешность очень важна, у персонажа в Социальном пуле может быть не больше кубиков, чем его оценка Внешности. Поэтому крайне важно либо выглядеть наилучшим образом, либо узнать людей получше, прежде чем убеждать их забросать коктейлями Молотова убежище Юстициара."
   },
   "dots": [
    {
     "en": "Poor: Your clothes stink, you turn people off right away, or you’re just damned ugly.",
     "ru": "Слабо: от вашей одежды воняет, вы сразу отталкиваете людей или просто чертовски уродливы."
    },
    {
     "en": "Average: You don’t stand out in a crowd, for better or for worse.",
     "ru": "Средне: вы не выделяетесь в толпе — к лучшему или к худшему."
    },
    {
     "en": "Good: “Let me buy you a drink.”",
     "ru": "Хорошо: «Позвольте вас угостить»."
    },
    {
     "en": "Exceptional: People go out of their way to make your acquaintance.",
     "ru": "Отлично: люди из кожи вон лезут, чтобы с вами познакомиться."
    },
    {
     "en": "Outstanding: People never forget you.",
     "ru": "Превосходно: вас никогда не забывают."
    }
   ],
   "spec": {
    "en": "Unconventional Looks, Photogenic, Fashion Sense, Unforgettable Face, Memorable Pose",
    "ru": "Необычная внешность, Фотогеничность, Чувство стиля, Незабываемое лицо, Запоминающаяся поза"
   }
  },
  "perception": {
   "name": {
    "en": "Perception",
    "ru": "Восприятие"
   },
   "group": "mental",
   "short": {
    "en": "Noticing details with the senses and intuition.",
    "ru": "Замечать детали чувствами и интуицией."
   },
   "text": {
    "en": "Perception measures a character’s ability to observe his environment. This may involve a conscious effort, such as searching an area, but it is more often intuitive, as the character’s keen senses notice something out of the ordinary. Perception is a sensitivity to one’s surroundings, and is seldom present in the cynical or jaded (who have seen it all before).</p>\n<p>Perception is used to determine whether or not a character understands a given situation or detects an environmental stimulus. It can warn a character of ambushes, distinguish a clue from a pile of refuse, or uncover any other hidden or overlookable detail, whether physical or otherwise.",
    "ru": "Восприятие измеряет способность персонажа наблюдать за окружением. Это может требовать сознательного усилия, например при обыске, но чаще происходит интуитивно: острые чувства персонажа замечают что-то необычное. Восприятие — это чуткость к окружающему, и оно редко встречается у циников и пресыщенных (которые всё это уже видели).</p>\n<p>Восприятие определяет, понимает ли персонаж ситуацию и замечает ли раздражитель в окружающей среде. Оно может предупредить о засаде, помочь отличить улику от кучи мусора или обнаружить любую другую скрытую или легко упускаемую подробность, физическую или иную."
   },
   "dots": [
    {
     "en": "Poor: Perhaps you are absurdly self-absorbed, perhaps merely an airhead. In any event, watch out for that car!",
     "ru": "Слабо: возможно, вы до нелепости поглощены собой, а может, просто пустоголовы. Как бы то ни было — осторожно, машина!"
    },
    {
     "en": "Average: The very subtle evades you, but you’re aware of the bigger picture.",
     "ru": "Средне: тонкости от вас ускользают, но общую картину вы видите."
    },
    {
     "en": "Good: You perceive moods, textures, and small changes in your environment.",
     "ru": "Хорошо: вы улавливаете настроения, текстуры и мелкие изменения в окружении."
    },
    {
     "en": "Exceptional: Almost nothing escapes your notice.",
     "ru": "Отлично: от вас почти ничего не ускользает."
    },
    {
     "en": "Outstanding: You instantly observe things almost imperceptible to human senses.",
     "ru": "Превосходно: вы мгновенно замечаете то, что почти неуловимо для человеческих чувств."
    }
   ],
   "spec": {
    "en": "Attentive, Insightful, Careful, Discerning, Tactical",
    "ru": "Внимательность, Проницательность, Осторожность, Разборчивость, Тактическое мышление"
   }
  },
  "intelligence": {
   "name": {
    "en": "Intelligence",
    "ru": "Интеллект"
   },
   "group": "mental",
   "short": {
    "en": "Memory, reasoning and understanding.",
    "ru": "Память, рассуждение и понимание."
   },
   "text": {
    "en": "The Intelligence Attribute refers to a character’s grasp of facts and knowledge. It also governs a character’s ability to reason, solve problems, and evaluate situations. Intelligence also includes critical thinking and flexibility of thought.</p>\n<p>Intelligence does not include savvy, wisdom, or common sense, as those are properties of the character’s personality, not Traits. Even the smartest character may be too foolish to realize the thugs who want to “borrow” her car keys are up to no good.</p>\n<p>Characters with low Intelligence aren’t necessarily stupid (though they might be); they are just uneducated or simple thinkers. Likewise, characters with high Intelligence aren’t all Einsteins; they may be better at rote memorization or have particularly keen judgment.",
    "ru": "Интеллект — это владение фактами и знаниями. Он также определяет способность персонажа рассуждать, решать задачи и оценивать ситуации. Сюда же входят критическое мышление и гибкость ума.</p>\n<p>Интеллект не включает смекалку, мудрость или здравый смысл: это свойства личности персонажа, а не Характеристики. Даже самый умный персонаж может оказаться настолько наивным, что не поймёт, что громилы, желающие «одолжить» ключи от её машины, замышляют недоброе.</p>\n<p>Персонажи с низким Интеллектом не обязательно глупы (хотя могут быть); они просто необразованны или мыслят незамысловато. И наоборот, персонажи с высоким Интеллектом — не все Эйнштейны; возможно, они лучше запоминают наизусть или особенно здраво судят."
   },
   "dots": [
    {
     "en": "Poor: Not the sharpest knife in the drawer.",
     "ru": "Слабо: звёзд с неба не хватаете."
    },
    {
     "en": "Average: Smart enough to realize you’re normal.",
     "ru": "Средне: достаточно умны, чтобы понимать, что вы обычный человек."
    },
    {
     "en": "Good: More enlightened than the masses.",
     "ru": "Хорошо: просвещённее большинства."
    },
    {
     "en": "Exceptional: You’re not just bright, you’re downright brilliant.",
     "ru": "Отлично: вы не просто умны, вы блестящи."
    },
    {
     "en": "Outstanding: Certified genius.",
     "ru": "Превосходно: признанный гений."
    }
   ],
   "spec": {
    "en": "Book Knowledge, Creative, Analytical, Problem Solver, Subject Authority",
    "ru": "Книжные знания, Творческое мышление, Аналитический ум, Решение задач, Знаток предмета"
   }
  },
  "wits": {
   "name": {
    "en": "Wits",
    "ru": "Сообразительность"
   },
   "group": "mental",
   "short": {
    "en": "Thinking and reacting quickly.",
    "ru": "Быстро соображать и реагировать."
   },
   "text": {
    "en": "The Wits Trait measures the character’s ability to think on her feet and react quickly to a certain situation. It also reflects a character’s general cleverness. Characters with low Wits ratings are thick and mentally lethargic, or maybe gullible and unsophisticated. By contrast, characters with high Wits Traits almost always have a plan immediately and adapt to their surroundings with striking expedience. Characters with high Wits also manage to keep their cool in stressful situations.",
    "ru": "Сообразительность измеряет способность персонажа думать на ходу и быстро реагировать на ситуацию. Она также отражает общую смекалку. Персонажи с низкой Сообразительностью туго соображают и медлительны умом, а может, доверчивы и наивны. Персонажи с высокой Сообразительностью, напротив, почти всегда сразу находят план и поразительно быстро приспосабливаются к обстановке. Кроме того, они сохраняют хладнокровие в напряжённых ситуациях."
   },
   "dots": [
    {
     "en": "Poor: Pull my finger.",
     "ru": "Слабо: «Дёрни меня за палец»."
    },
    {
     "en": "Average: You know when to bet or fold in poker.",
     "ru": "Средне: вы знаете, когда в покере повышать, а когда сбрасывать."
    },
    {
     "en": "Good: You are seldom surprised or left speechless.",
     "ru": "Хорошо: вас редко застают врасплох или лишают дара речи."
    },
    {
     "en": "Exceptional: You’re one of the people who make others think, “Ooh, I should have said...” the next day.",
     "ru": "Отлично: вы из тех, после разговора с кем на следующий день думают: «Ох, надо было сказать...»"
    },
    {
     "en": "Outstanding: You think and respond almost more quickly than you can act.",
     "ru": "Превосходно: вы думаете и отвечаете чуть ли не быстрее, чем действуете."
    }
   ],
   "spec": {
    "en": "Getting the Jump on Others, Witty Bon Mots, Changes in Strategy, Ambushes",
    "ru": "Опережать других, Остроты, Смена стратегии, Засады"
   }
  }
 },
 "abilities": {
  "alertness": {
   "name": {
    "en": "Alertness",
    "ru": "Внимательность"
   },
   "group": "talents",
   "short": {
    "en": "Noticing what goes on around you, even when you aren’t looking for it.",
    "ru": "Замечать, что происходит вокруг, даже когда не присматриваешься."
   },
   "text": {
    "en": "This is your basic knack for noticing things that go on around you, even when you’re not actively looking for them. Alertness describes the attention you pay to the outside world, whether otherwise occupied or not. This Talent is typically paired with Perception, and is best used when sensing physical stimuli (as opposed to moods or clues).",
    "ru": "Это ваше природное умение замечать, что происходит вокруг, даже когда вы специально не присматриваетесь. Внимательность описывает внимание, которое вы уделяете внешнему миру, занятые чем-то другим или нет. Этот Талант обычно сочетается с Восприятием и лучше всего подходит для восприятия физических раздражителей (в отличие от настроений или улик)."
   },
   "dots": [
    {
     "en": "Novice: You’re no mindless drone.",
     "ru": "Новичок: вы не безмозглый автомат."
    },
    {
     "en": "Practiced: Habitual eavesdropper",
     "ru": "Опытный: привычно подслушиваете"
    },
    {
     "en": "Competent: You keep a sharp eye on your surroundings.",
     "ru": "Умелый: вы зорко следите за окружающим."
    },
    {
     "en": "Expert: Whether from paranoia or good sense, you are rarely caught off-guard.",
     "ru": "Эксперт: из паранойи или здравого смысла, но вас редко застают врасплох."
    },
    {
     "en": "Master: Your senses are on par with those of a wild animal.",
     "ru": "Мастер: ваши чувства не уступают чувствам дикого зверя."
    }
   ],
   "by": {
    "en": "Hunters, Bodyguards, Security Personnel, Journalists, Burglars",
    "ru": "Охотники, телохранители, сотрудники охраны, журналисты, взломщики"
   },
   "spec": {
    "en": "Noises, Eavesdropping, Fine Details, Hidden Weapons, Crowds, Forests, Animals",
    "ru": "Звуки, Подслушивание, Мелкие детали, Спрятанное оружие, Толпы, Леса, Животные"
   }
  },
  "athletics": {
   "name": {
    "en": "Athletics",
    "ru": "Атлетика"
   },
   "group": "talents",
   "short": {
    "en": "Running, jumping, climbing, swimming, throwing and dodging.",
    "ru": "Бег, прыжки, лазание, плавание, метание и уклонение."
   },
   "text": {
    "en": "This Talent represents your basic athletic ability, as well as any training you might have had in sports or other rigorous activities. Athletics concerns all forms of running, jumping, throwing, swimming, sports, and the like. However, Athletics doesn’t cover basic motor actions such as lifting weights, nor does it govern athletic feats covered by another Ability (such as Melee).",
    "ru": "Этот Талант отражает ваши общие спортивные способности, а также любую подготовку в спорте или иных напряжённых занятиях. Атлетика охватывает все виды бега, прыжков, бросков, плавания, спорта и тому подобного. Однако Атлетика не включает простые двигательные действия вроде подъёма тяжестей и не управляет спортивными подвигами, которые относятся к другой Способности (например, к Ближнему бою)."
   },
   "dots": [
    {
     "en": "Novice: You had an active childhood.",
     "ru": "Новичок: у вас было активное детство."
    },
    {
     "en": "Practiced: High-school athlete",
     "ru": "Опытный: школьный спортсмен"
    },
    {
     "en": "Competent: Talented lifelong amateur",
     "ru": "Умелый: талантливый любитель с многолетним стажем"
    },
    {
     "en": "Expert: Professional athlete",
     "ru": "Эксперт: профессиональный спортсмен"
    },
    {
     "en": "Master: Olympic medalist",
     "ru": "Мастер: олимпийский призёр"
    }
   ],
   "by": {
    "en": "Athletes, Hobbyists, Park Rangers, Jocks, Kids",
    "ru": "Спортсмены, любители, лесничие, качки, дети"
   },
   "spec": {
    "en": "Swimming, Rock Climbing, Acrobatics, Dancing, Parkour, specific sports",
    "ru": "Плавание, Скалолазание, Акробатика, Танцы, Паркур, отдельные виды спорта"
   }
  },
  "awareness": {
   "name": {
    "en": "Awareness",
    "ru": "Восприимчивость"
   },
   "group": "talents",
   "short": {
    "en": "Sensing the supernatural: magic, ghosts and the uncanny.",
    "ru": "Чутьё на сверхъестественное: магию, призраков и необъяснимое."
   },
   "text": {
    "en": "Awareness is an instinctual reaction to the presence of the supernatural. It differs from Alertness (which measures sensitivity to mundane events) and Occult (which covers actual knowledge about the supernatural). Usually, only supernatural creatures have access to this particular Talent, but some unique mortals have a sense that something is strange in the world (such as those with True Faith).</p>\n<p>Characters with Awareness sometimes get hunches, chills, or sudden flashes of inspiration when they are near supernatural creatures, objects, or events. This insight is purely subconscious, and knowing that something’s wrong doesn’t mean that the character knows what it is. To get more specific information, the Kindred will need to use Occult or a particular power – Awareness only makes the vampire more receptive to the presence of the unusual.</p>\n<p>A vampire can use Awareness deliberately if he suspects that something is supernatural, but more often the Storyteller can ask for an Awareness roll to determine whether a vampire notices a strange event that’s not immediately visible.",
    "ru": "Восприимчивость — инстинктивная реакция на присутствие сверхъестественного. Она отличается от Внимательности (чуткости к обыденным событиям) и Оккультных Знаний (настоящих знаний о сверхъестественном). Обычно этот Талант доступен только сверхъестественным существам, но некоторые необычные смертные чувствуют, что в мире что-то не так (например, обладатели Истинной Веры).</p>\n<p>Персонажам с Восприимчивостью порой приходят догадки, бросает в холод или их внезапно озаряет рядом со сверхъестественными существами, предметами или событиями. Это чутьё целиком подсознательно, и знание, что что-то не так, не означает, что персонаж знает, что именно. Чтобы получить более точные сведения, Сородичу понадобятся Оккультные Знания или особая сила — Восприимчивость лишь делает вампира чувствительнее к присутствию необычного.</p>\n<p>Вампир может намеренно использовать Восприимчивость, если подозревает что-то сверхъестественное, но чаще Рассказчик просит бросить Восприимчивость, чтобы узнать, заметил ли вампир странное событие, которое не видно сразу."
   },
   "dots": [
    {
     "en": "Novice: Once in a while, you get the feeling that something isn’t right.",
     "ru": "Новичок: время от времени у вас возникает чувство, что что-то не так."
    },
    {
     "en": "Practiced: You sometimes get strange vibes from a particular direction or vague area (like a building).",
     "ru": "Опытный: иногда вы ощущаете странные вибрации с определённого направления или из какого-то места (например, здания)."
    },
    {
     "en": "Competent: You can walk into a room and know that something unusual is going on within.",
     "ru": "Умелый: вы можете войти в комнату и понять, что в ней происходит что-то необычное."
    },
    {
     "en": "Expert: If you concentrate, you can sense whether a someone in a group of people or a collection of objects is supernatural.",
     "ru": "Эксперт: сосредоточившись, вы чувствуете, есть ли сверхъестественное среди группы людей или собрания предметов."
    },
    {
     "en": "Master: You instinctually know if something or someone is mundane or supernatural.",
     "ru": "Мастер: вы инстинктивно знаете, обыденно что-то или кто-то либо сверхъестественно."
    }
   ],
   "by": {
    "en": "Psychics, New Agers, Mystics, Paranormal Researchers",
    "ru": "Экстрасенсы, приверженцы нью-эйдж, мистики, исследователи паранормального"
   },
   "spec": {
    "en": "Ghostly Activity, Mystical Objects, Someone’s In My Head, Debunking",
    "ru": "Призрачная активность, Мистические предметы, «Кто-то у меня в голове», Разоблачение"
   }
  },
  "brawl": {
   "name": {
    "en": "Brawl",
    "ru": "Борьба"
   },
   "group": "talents",
   "short": {
    "en": "Fighting without weapons: punches, kicks, grapples and bites.",
    "ru": "Бой без оружия: удары, пинки, захваты и укусы."
   },
   "text": {
    "en": "The Brawl Talent represents how well you fight in tooth-and-nail situations. This Talent represents skill in unarmed combat, whether from formal martial arts training or simply from plenty of experience. Effective brawlers are coordinated, resistant to pain, quick, strong, and mean. The willingness to do whatever it takes to hurt your opponent wins plenty of fights.",
    "ru": "Талант Борьбы показывает, насколько хорошо вы деретесь в схватке «зубами и когтями». Он отражает мастерство в рукопашном бою — от формального обучения боевым искусствам или просто от большого опыта. Хорошие бойцы скоординированы, терпимы к боли, быстры, сильны и злы. Готовность сделать что угодно, лишь бы навредить противнику, выигрывает множество драк."
   },
   "dots": [
    {
     "en": "Novice: You were picked on as a kid.",
     "ru": "Новичок: в детстве вас задирали."
    },
    {
     "en": "Practiced: You’ve participated in the occasional barroom tussle.",
     "ru": "Опытный: вы иногда участвовали в кабацких потасовках."
    },
    {
     "en": "Competent: You’ve fought regularly and routinely, and generally walked away in better shape than your opponents.",
     "ru": "Умелый: вы дрались регулярно и постоянно и обычно уходили в лучшем состоянии, чем противники."
    },
    {
     "en": "Expert: You could be a serious contender on the MMA circuit.",
     "ru": "Эксперт: вы могли бы всерьёз выступать в боях ММА."
    },
    {
     "en": "Master: Somewhere on the Internet, there’s a video of you taking down three men in four seconds.",
     "ru": "Мастер: где-то в интернете есть видео, где вы укладываете троих за четыре секунды."
    }
   ],
   "by": {
    "en": "Military, Police, Roughnecks, Thugs",
    "ru": "Военные, полиция, громилы, головорезы"
   },
   "spec": {
    "en": "Dirty Fighting, Strikes, Throws, Submission Holds, specific martial arts or combat styles",
    "ru": "Грязные приёмы, Удары, Броски, Болевые захваты, отдельные боевые искусства или стили"
   }
  },
  "empathy": {
   "name": {
    "en": "Empathy",
    "ru": "Эмпатия"
   },
   "group": "talents",
   "short": {
    "en": "Reading and sharing other people’s feelings; spotting lies.",
    "ru": "Понимать и разделять чувства других; распознавать ложь."
   },
   "text": {
    "en": "You understand the emotions of others, and can sympathize with, feign sympathy for, or play on such emotions as you see fit. You are adept at discerning motive, and might be able to discern when someone’s lying to you. However, you may be so in tune with other people’s feelings that your own emotions are affected.",
    "ru": "Вы понимаете чувства других и можете сочувствовать им, изображать сочувствие или играть на этих чувствах, как сочтёте нужным. Вы умеете распознавать мотивы и, возможно, понимаете, когда вам лгут. Однако вы можете так тонко чувствовать других, что это затрагивает и ваши собственные эмоции."
   },
   "dots": [
    {
     "en": "Novice: You lend the occasional shoulder to cry on.",
     "ru": "Новичок: иногда вы подставляете плечо, чтобы кто-то выплакался."
    },
    {
     "en": "Practiced: You can sometimes literally feel someone else’s suffering.",
     "ru": "Опытный: порой вы буквально чувствуете чужие страдания."
    },
    {
     "en": "Competent: You have a keen insight into other people’s motivations.",
     "ru": "Умелый: вы хорошо понимаете мотивы других людей."
    },
    {
     "en": "Expert: It’s almost impossible to lie to you.",
     "ru": "Эксперт: вам почти невозможно солгать."
    },
    {
     "en": "Master: The human soul conceals no mysteries from you.",
     "ru": "Мастер: человеческая душа не таит от вас тайн."
    }
   ],
   "by": {
    "en": "Social Workers, Parents, Actors, Psychologists, Detectives, Seducers, Mediums, Best Friends",
    "ru": "Соцработники, родители, актёры, психологи, детективы, соблазнители, медиумы, лучшие друзья"
   },
   "spec": {
    "en": "Emotions, Insight, Motives, Gaining Trust",
    "ru": "Эмоции, Проницательность, Мотивы, Завоевание доверия"
   }
  },
  "expression": {
   "name": {
    "en": "Expression",
    "ru": "Самовыражение"
   },
   "group": "talents",
   "short": {
    "en": "Getting your ideas across in speech, writing or art.",
    "ru": "Доносить свои мысли словом, письмом или искусством."
   },
   "specAlways": true,
   "text": {
    "en": "This is your ability to get your point across clearly, whether through conversation, poetry, or even in 140 characters or fewer. Characters with high Expression can phrase their opinions or beliefs in a manner that cannot be ignored (even if their opinions are misinformed or worthless). They might also be talented actors, skilled at conveying moods or communicating emotion with every gesture. Additionally, this Talent represents your ability for poetry, creative writing, or other literary art forms. For many elders, Expression is the subtle art of crafting a satirical epigram capable of socially crippling one’s longtime rival. For younger Kindred, Expression may well be the key to convincing thirty stake-wielding Anarchs to converge on the Sheriff’s private hunting ground with the right text message. You can choose a specialty in Expression, even at less than 4 dots.",
    "ru": "Это умение ясно донести свою мысль — в разговоре, в стихах или даже в 140 символах. Персонажи с высоким Самовыражением умеют излагать мнения или убеждения так, что их невозможно проигнорировать (даже если эти мнения ошибочны или ничего не стоят). Они могут быть и талантливыми актёрами, умеющими передавать настроение или выражать чувства каждым жестом. Кроме того, этот Талант отражает способности к поэзии, художественной прозе и другим литературным формам. Для многих старейшин Самовыражение — тонкое искусство сочинить сатирическую эпиграмму, способную уничтожить давнего соперника в глазах общества. Для младших Сородичей Самовыражение вполне может быть ключом к тому, чтобы правильным сообщением убедить тридцать вооружённых кольями Анархов собраться в личных охотничьих угодьях Шерифа. Специализацию Самовыражения можно выбрать и при оценке меньше 4."
   },
   "dots": [
    {
     "en": "Novice: Your talent has matured past crude poetry on notebook paper.",
     "ru": "Новичок: ваш талант уже перерос корявые стишки в тетрадке."
    },
    {
     "en": "Practiced: You could lead a college debate team.",
     "ru": "Опытный: вы могли бы возглавить студенческий дискуссионный клуб."
    },
    {
     "en": "Competent: You could be a successful writer.",
     "ru": "Умелый: вы могли бы стать успешным писателем."
    },
    {
     "en": "Expert: Your work is Pulitzer material.",
     "ru": "Эксперт: ваши работы достойны Пулитцеровской премии."
    },
    {
     "en": "Master: Steve Jobs asks you for input on his next mobile device.",
     "ru": "Мастер: Стив Джобс спрашивает вашего мнения о своём следующем мобильном устройстве."
    }
   ],
   "by": {
    "en": "Actors, Writers, Poets, Politicians, Journalists, Web Personalities, Rabble-Rousers",
    "ru": "Актёры, писатели, поэты, политики, журналисты, интернет-знаменитости, подстрекатели"
   },
   "spec": {
    "en": "Acting, Poetry, Fiction, Impromptu, Conversation, Social Media",
    "ru": "Актёрская игра, Поэзия, Проза, Импровизация, Беседа, Соцсети"
   }
  },
  "intimidation": {
   "name": {
    "en": "Intimidation",
    "ru": "Запугивание"
   },
   "group": "talents",
   "short": {
    "en": "Frightening others into doing what you want.",
    "ru": "Запугивать других, чтобы они делали, что нужно вам."
   },
   "text": {
    "en": "Intimidation takes many forms, from outright threats and physical violence to mere force of personality. It needn’t be coarse or callous, and a well-placed intimidating word under the right circumstances might well be called “diplomacy” in certain circles. You know the right method for each occasion, and can be very… persuasive.",
    "ru": "Запугивание принимает много форм — от прямых угроз и физического насилия до одной лишь силы личности. Оно не обязательно грубо или бессердечно, и в некоторых кругах удачно сказанное угрожающее слово в нужных обстоятельствах вполне могут назвать «дипломатией». Вы знаете верный способ для каждого случая и умеете быть очень… убедительным."
   },
   "dots": [
    {
     "en": "Novice: Shady teenager",
     "ru": "Новичок: подозрительный подросток"
    },
    {
     "en": "Practiced: Skinhead thug",
     "ru": "Опытный: бритоголовый громила"
    },
    {
     "en": "Competent: Drill sergeant",
     "ru": "Умелый: сержант-муштровщик"
    },
    {
     "en": "Expert: Your air of authority cows casual passersby.",
     "ru": "Эксперт: ваша властность подавляет случайных прохожих."
    },
    {
     "en": "Master: You can frighten off vicious animals.",
     "ru": "Мастер: вы можете отпугнуть свирепых животных."
    }
   ],
   "by": {
    "en": "Bullies, Anonymous, Military Officers, Bouncers, Gangsters, Sabbat",
    "ru": "Хулиганы, Anonymous, офицеры, вышибалы, гангстеры, Шабаш"
   },
   "spec": {
    "en": "Veiled Threats, Pulling Rank, Physical Coercion, Blackmail, Internet",
    "ru": "Завуалированные угрозы, Давление чином, Физическое принуждение, Шантаж, Интернет"
   }
  },
  "leadership": {
   "name": {
    "en": "Leadership",
    "ru": "Лидерство"
   },
   "group": "talents",
   "short": {
    "en": "Getting people to follow you and work together.",
    "ru": "Вести людей за собой и заставлять их действовать сообща."
   },
   "text": {
    "en": "You are an example to others and can inspire them to do what you want. Leadership has less to do with manipulating people’s desires than it does with presenting yourself as the sort of person they want to follow. Anyone can lead a group into some sort of conflict; a good leader can get them back out intact. This Talent is usually paired with Charisma rather than Manipulation.",
    "ru": "Вы служите примером для других и можете вдохновить их делать то, что нужно вам. Лидерство меньше связано с игрой на желаниях людей, чем с умением показать себя тем, за кем они хотят идти. Втянуть группу в конфликт может любой; хороший лидер выведет её из него целой. Этот Талант обычно сочетается с Харизмой, а не с Манипулированием."
   },
   "dots": [
    {
     "en": "Novice: Captain of your Little League team",
     "ru": "Новичок: капитан детской бейсбольной команды"
    },
    {
     "en": "Practiced: Student body president",
     "ru": "Опытный: председатель студенческого совета"
    },
    {
     "en": "Competent: An effective CEO",
     "ru": "Умелый: эффективный генеральный директор"
    },
    {
     "en": "Expert: Presidential material",
     "ru": "Эксперт: материал для президента"
    },
    {
     "en": "Master: You could be beloved dictator of a nation.",
     "ru": "Мастер: вы могли бы стать обожаемым диктатором целой страны."
    }
   ],
   "by": {
    "en": "Politicians, Princes, Managers, Executives, Military Officers, Police",
    "ru": "Политики, Князья, менеджеры, руководители, офицеры, полиция"
   },
   "spec": {
    "en": "Oratory, Compelling, Friendly, Open, Noble, Military, Multimedia",
    "ru": "Ораторское искусство, Убедительность, Дружелюбие, Открытость, Благородство, Военное командование, Медиа"
   }
  },
  "streetwise": {
   "name": {
    "en": "Streetwise",
    "ru": "Знание Улиц"
   },
   "group": "talents",
   "short": {
    "en": "Knowing the streets: gangs, drugs, fences and street slang.",
    "ru": "Знать улицу: банды, наркотики, скупщиков и уличный жаргон."
   },
   "text": {
    "en": "The streets can provide a lot of information or money to those who know the language. Streetwise allows you to blend in unobtrusively with the local scene, pick up gossip, understand slang, or even dabble in criminal doings.",
    "ru": "Улица может дать много сведений или денег тем, кто знает её язык. Знание Улиц позволяет незаметно вливаться в местную среду, собирать слухи, понимать жаргон и даже баловаться преступными делишками."
   },
   "dots": [
    {
     "en": "Novice: You know who’s holding.",
     "ru": "Новичок: вы знаете, у кого есть товар."
    },
    {
     "en": "Practiced: You’re accorded respect on the street.",
     "ru": "Опытный: на улице вас уважают."
    },
    {
     "en": "Competent: You could head your own gang.",
     "ru": "Умелый: вы могли бы возглавить собственную банду."
    },
    {
     "en": "Expert: You have little to fear in even the worst neighborhoods.",
     "ru": "Эксперт: вам почти нечего бояться даже в худших кварталах."
    },
    {
     "en": "Master: If you haven’t heard it, it hasn’t been said.",
     "ru": "Мастер: если вы этого не слышали, этого не говорили."
    }
   ],
   "by": {
    "en": "Criminals, Homeless People, Reporters, Clubgoers, Savvy Detectives, Neonates",
    "ru": "Преступники, бездомные, репортёры, завсегдатаи клубов, ушлые детективы, неонаты"
   },
   "spec": {
    "en": "Fencing, Illegal Drugs, Illegal Weapons, Free Wifi, Gangs, Being On the Guest List, Local Slang",
    "ru": "Сбыт краденого, Наркотики, Нелегальное оружие, Бесплатный вайфай, Банды, Попадание в списки гостей, Местный жаргон"
   }
  },
  "subterfuge": {
   "name": {
    "en": "Subterfuge",
    "ru": "Хитрость"
   },
   "group": "talents",
   "short": {
    "en": "Lying, misleading and keeping your own secrets.",
    "ru": "Лгать, сбивать с толку и хранить свои секреты."
   },
   "text": {
    "en": "You know how to conceal your own motives and project what you wish. Furthermore, if you can root out other people’s motives, you can then use those motives against them. This Talent defines your talent for intrigue, secrets, and double-dealing. Mastery of Subterfuge can make you the ultimate seducer or a brilliant spy.",
    "ru": "Вы умеете скрывать собственные мотивы и показывать то, что хотите. Более того, если вам удаётся выведать чужие мотивы, вы можете обратить их против их обладателей. Этот Талант определяет вашу способность к интригам, тайнам и двурушничеству. Мастерство в Хитрости может сделать вас непревзойдённым соблазнителем или блестящим шпионом."
   },
   "dots": [
    {
     "en": "Novice: You tell the occasional white lie.",
     "ru": "Новичок: иногда вы говорите невинную ложь."
    },
    {
     "en": "Practiced: Vampire",
     "ru": "Опытный: вампир"
    },
    {
     "en": "Competent: Criminal lawyer",
     "ru": "Умелый: адвокат по уголовным делам"
    },
    {
     "en": "Expert: Deep-cover agent",
     "ru": "Эксперт: глубоко законспирированный агент"
    },
    {
     "en": "Master: You’re the very last person anyone would suspect.",
     "ru": "Мастер: вы последний, на кого кто-либо подумает."
    }
   ],
   "by": {
    "en": "Politicians, Lawyers, Vampires, Teenagers, Con Men, Pick-up Artists",
    "ru": "Политики, юристы, вампиры, подростки, мошенники, пикаперы"
   },
   "spec": {
    "en": "Seduction, Impeccable Lies, Feigning Mortality, the Long Con",
    "ru": "Соблазнение, Безупречная ложь, Притворство смертным, Долгая игра"
   }
  },
  "hobby-talent": {
   "name": {
    "en": "Hobby Talent",
    "ru": "Талант-хобби"
   },
   "group": "talents",
   "short": {
    "en": "A Talent of your own invention, made with the Storyteller.",
    "ru": "Талант, который вы придумываете вместе с Рассказчиком."
   },
   "catchall": true,
   "text": {
    "en": "This category encompasses anything that the Storyteller deems to be mainly self-taught and is usually (though not always) more active than intellectual. Storytellers should first examine the list of existing Talents to determine if a particular activity might fall under one of those (for example, Swimming and Climbing would be specialties of Athletics).",
    "ru": "Эта категория охватывает всё, что Рассказчик считает в основном самостоятельно освоенным и обычно (хотя не всегда) скорее практическим, чем умственным. Рассказчику стоит сначала проверить список имеющихся Талантов, не подпадает ли занятие под один из них (например, плавание и лазание — специализации Атлетики)."
   },
   "dots": [
    {
     "en": "Novice: You’ve dabbled.",
     "ru": "Новичок: вы пробовали."
    },
    {
     "en": "Practiced: You’ve got a good grasp of your hobby’s basics.",
     "ru": "Опытный: вы хорошо освоили основы своего хобби."
    },
    {
     "en": "Competent: Other practitioners regard you as fairly skilled and competent.",
     "ru": "Умелый: другие увлечённые считают вас довольно умелым и знающим."
    },
    {
     "en": "Expert: You are familiar with the subtle nuances and applications of your Talent.",
     "ru": "Эксперт: вам знакомы тонкие нюансы и применения вашего Таланта."
    },
    {
     "en": "Master: You could write a book on what you do. Perhaps you already have.",
     "ru": "Мастер: вы могли бы написать книгу о своём деле. Возможно, уже написали."
    }
   ],
   "suggested": {
    "en": "Carousing, Diplomacy, Fortune Telling, Negotiation, Scrounging",
    "ru": "Кутежи, Дипломатия, Гадание, Переговоры, Добывание"
   }
  },
  "animal-ken": {
   "name": {
    "en": "Animal Ken",
    "ru": "Знание Животных"
   },
   "group": "skills",
   "short": {
    "en": "Understanding, calming and training animals.",
    "ru": "Понимать, успокаивать и дрессировать животных."
   },
   "text": {
    "en": "You can understand animals’ behavior patterns. This Skill allows you to predict how an animal might react in a given situation, train a domesticated creature, or even try to calm or enrage animals.",
    "ru": "Вы понимаете поведение животных. Этот Навык позволяет предсказать, как животное поведёт себя в данной ситуации, дрессировать домашнее животное и даже пытаться успокоить или разъярить животных."
   },
   "dots": [
    {
     "en": "Novice: You can get a domesticated horse to let you pet it.",
     "ru": "Новичок: вы можете уговорить домашнюю лошадь дать себя погладить."
    },
    {
     "en": "Practiced: You can housebreak a puppy.",
     "ru": "Опытный: вы можете приучить щенка к порядку."
    },
    {
     "en": "Competent: You could train a seeing-eye dog.",
     "ru": "Умелый: вы могли бы выдрессировать собаку-поводыря."
    },
    {
     "en": "Expert: Circus trainer",
     "ru": "Эксперт: цирковой дрессировщик"
    },
    {
     "en": "Master: You can tame wild beasts without benefit of supernatural powers.",
     "ru": "Мастер: вы можете приручать диких зверей без помощи сверхъестественных сил."
    }
   ],
   "by": {
    "en": "Farmers, Animal Trainers, Zookeepers, Veterinarians, Pet Owners, Domitors",
    "ru": "Фермеры, дрессировщики, работники зоопарков, ветеринары, владельцы питомцев, доминаторы"
   },
   "spec": {
    "en": "Dogs, Attack Training, Big Cats, Horses, Farm Animals, Falconry",
    "ru": "Собаки, Боевая дрессировка, Большие кошки, Лошади, Сельскохозяйственные животные, Соколиная охота"
   }
  },
  "crafts": {
   "name": {
    "en": "Crafts",
    "ru": "Ремесло"
   },
   "group": "skills",
   "short": {
    "en": "Making and repairing things with your hands.",
    "ru": "Создавать и чинить вещи своими руками."
   },
   "specAlways": true,
   "specRequired": true,
   "text": {
    "en": "This Skill covers your ability to make or fix things with your hands. Crafts allows you to work in fields such as carpentry, leatherworking, weaving, or even mechanical expertise such as car repair. You can even create lasting works of art with this Skill, depending on the number of successes you achieve. You must always choose a specialization in Crafts, even though you retain some skill in multiple fields.",
    "ru": "Этот Навык описывает умение делать или чинить вещи своими руками. Ремесло позволяет работать в таких областях, как плотницкое дело, работа с кожей, ткачество или даже механика вроде ремонта машин. С этим Навыком можно даже создавать долговечные произведения искусства — в зависимости от количества успехов. Для Ремесла всегда нужно выбрать специализацию, хотя некоторые умения сохраняются и в других областях."
   },
   "dots": [
    {
     "en": "Novice: High school wood shop",
     "ru": "Новичок: школьная столярная мастерская"
    },
    {
     "en": "Practiced: You’re starting to develop your own style.",
     "ru": "Опытный: у вас начинает складываться собственный стиль."
    },
    {
     "en": "Competent: You could start your own shop.",
     "ru": "Умелый: вы могли бы открыть свою мастерскую."
    },
    {
     "en": "Expert: You wrote instruction manuals on your field of specialization.",
     "ru": "Эксперт: вы писали инструкции по своей специализации."
    },
    {
     "en": "Master: Your craftsmanship and insight is virtually without peer.",
     "ru": "Мастер: вашему мастерству и чутью практически нет равных."
    }
   ],
   "by": {
    "en": "Mechanics, Artisans, Artists, Designers, Inventors, Back-to-the-Land Types",
    "ru": "Механики, ремесленники, художники, дизайнеры, изобретатели, любители жизни на земле"
   },
   "spec": {
    "en": "Pottery, Sewing, Home Repair, Carpentry, Appraisal, Carburetors",
    "ru": "Гончарное дело, Шитьё, Домашний ремонт, Плотницкое дело, Оценка, Карбюраторы"
   }
  },
  "drive": {
   "name": {
    "en": "Drive",
    "ru": "Вождение"
   },
   "group": "skills",
   "short": {
    "en": "Driving cars and other vehicles under pressure.",
    "ru": "Водить машину и другой транспорт в трудных условиях."
   },
   "text": {
    "en": "You can drive a car, and maybe other vehicles as well. This Skill does not automatically entail familiarity with complicated vehicles such as tanks or 18-wheelers, and difficulties may vary depending on your experience with individual automobiles. After all, helming a station wagon doesn’t prepare you for double-clutching a Maserati at 160 km/h.",
    "ru": "Вы умеете водить машину, а может, и другие транспортные средства. Этот Навык не означает автоматически, что вы знакомы со сложной техникой вроде танков или фур, и сложность может зависеть от вашего опыта с конкретными машинами. В конце концов, управление семейным универсалом не готовит к переключению передач с перегазовкой на «Мазерати» на скорости 160 км/ч."
   },
   "dots": [
    {
     "en": "Novice: You know how to work an automatic transmission.",
     "ru": "Новичок: вы умеете водить машину с автоматической коробкой."
    },
    {
     "en": "Practiced: You can drive a stick shift.",
     "ru": "Опытный: вы умеете водить с механической коробкой."
    },
    {
     "en": "Competent: Professional trucker",
     "ru": "Умелый: профессиональный дальнобойщик"
    },
    {
     "en": "Expert: NASCAR daredevil or tank pilot",
     "ru": "Эксперт: сорвиголова из NASCAR или танкист"
    },
    {
     "en": "Master: Whether it’s a Fiat or a Ferrari, you can make it sing.",
     "ru": "Мастер: будь то «Фиат» или «Феррари», у вас она запоёт."
    }
   ],
   "by": {
    "en": "Cabbies, Truckers, Race Car Drivers, Automotive Show Hosts, Rebels",
    "ru": "Таксисты, дальнобойщики, автогонщики, ведущие автошоу, бунтари"
   },
   "spec": {
    "en": "Off-Road, Motorcycles, High Speed, Heavy Traffic, Avoiding Traffic Cops",
    "ru": "Бездорожье, Мотоциклы, Высокая скорость, Плотное движение, Уход от дорожной полиции"
   }
  },
  "etiquette": {
   "name": {
    "en": "Etiquette",
    "ru": "Этикет"
   },
   "group": "skills",
   "short": {
    "en": "The manners of a culture or class, from high society to Elysium.",
    "ru": "Манеры культуры или сословия, от высшего света до Элизиума."
   },
   "text": {
    "en": "You understand the nuances of proper behavior, in both mortal society and Kindred culture. In many cases, knowing how to broach a topic is as important as the discussion itself, and a person with poor etiquette will never have an opportunity to make herself heard because she doesn’t know when or how to interject. This Skill is used during meetings, haggling, seduction, dancing, dinner etiquette, and all forms of diplomacy.",
    "ru": "Вы понимаете тонкости правильного поведения — и в обществе смертных, и в культуре Сородичей. Часто умение поднять тему не менее важно, чем само обсуждение, и человек с плохими манерами никогда не получит возможности быть услышанным, потому что не знает, когда и как вставить слово. Этот Навык используется на встречах, при торге, соблазнении, в танцах, за столом и в любой дипломатии."
   },
   "dots": [
    {
     "en": "Novice: You know when to keep your mouth shut.",
     "ru": "Новичок: вы знаете, когда держать язык за зубами."
    },
    {
     "en": "Practiced: You’ve been to a black-tie event or two.",
     "ru": "Опытный: вы бывали на паре приёмов с дресс-кодом."
    },
    {
     "en": "Competent: You know your way around even obscure silverware.",
     "ru": "Умелый: вы разбираетесь даже в редких столовых приборах."
    },
    {
     "en": "Expert: Her Majesty would consider you charming.",
     "ru": "Эксперт: Её Величество сочла бы вас очаровательным."
    },
    {
     "en": "Master: If the right people came to dinner, you could end wars — or start them.",
     "ru": "Мастер: пригласив к ужину нужных людей, вы могли бы прекращать войны — или начинать их."
    }
   ],
   "by": {
    "en": "Diplomats, Travelers, High Society, Executives, Kindred of Status",
    "ru": "Дипломаты, путешественники, высший свет, руководители, Сородичи высокого Статуса"
   },
   "spec": {
    "en": "At Elysium, Business, High Society, Sabbat Protocol",
    "ru": "Элизиум, Бизнес, Высший свет, Протокол Шабаша"
   }
  },
  "firearms": {
   "name": {
    "en": "Firearms",
    "ru": "Стрельба"
   },
   "group": "skills",
   "short": {
    "en": "Shooting, cleaning and repairing guns.",
    "ru": "Стрелять, чистить и чинить огнестрельное оружие."
   },
   "text": {
    "en": "Executing a mortal with a sword starts investigations. Clawing someone to ribbons tears the edges of the Masquerade. So Cainites adapt, and many have devoted their energies to learning how to kill with guns. This Skill represents familiarity with a range of firearms, from holdout pistols to heavy machine guns. Further, someone skilled in Firearms can clean, repair, recognize, and accurately fire most forms of small arms. This Skill is also used to unjam guns (Wits + Firearms).",
    "ru": "Казнь смертного мечом влечёт расследования. Разорвать кого-то когтями в клочья — значит надорвать края Маскарада. Поэтому Каиниты приспосабливаются, и многие посвятили себя тому, чтобы научиться убивать из огнестрельного оружия. Этот Навык отражает знакомство с самым разным огнестрельным оружием — от карманных пистолетов до тяжёлых пулемётов. Кроме того, умелый стрелок может чистить, чинить, опознавать и метко стрелять из большинства видов стрелкового оружия. Этот Навык используется и для устранения осечек (Сообразительность + Стрельба)."
   },
   "dots": [
    {
     "en": "Novice: You had a BB gun as a kid.",
     "ru": "Новичок: в детстве у вас было пневматическое ружьё."
    },
    {
     "en": "Practiced: You while away the occasional hour at the gun club.",
     "ru": "Опытный: иногда вы коротаете часок в стрелковом клубе."
    },
    {
     "en": "Competent: You’ve survived a firefight or two.",
     "ru": "Умелый: вы пережили пару перестрелок."
    },
    {
     "en": "Expert: You could pick off people for a living.",
     "ru": "Эксперт: вы могли бы зарабатывать на жизнь, отстреливая людей."
    },
    {
     "en": "Master: You’ve been practicing since the debut of the Winchester.",
     "ru": "Мастер: вы практикуетесь с тех пор, как появился «Винчестер»."
    }
   ],
   "by": {
    "en": "Anarchs, Neonates, Policemen, Military Personnel, Survivalists, Hunters",
    "ru": "Анархи, неонаты, полицейские, военные, выживальщики, охотники"
   },
   "spec": {
    "en": "Fast-Draw, Gunsmithing, Pistols, Marksmanship, Revolvers, Shotguns",
    "ru": "Быстрое выхватывание, Оружейное дело, Пистолеты, Меткость, Револьверы, Дробовики"
   }
  },
  "larceny": {
   "name": {
    "en": "Larceny",
    "ru": "Воровство"
   },
   "group": "skills",
   "short": {
    "en": "Picking locks, pockets and security systems.",
    "ru": "Вскрывать замки, карманы и охранные системы."
   },
   "text": {
    "en": "This Skill entails familiarity with the tools and techniques for the sorts of physical manipulation typically associated with criminal activity. Picking locks, manual forgery, safecracking, simple hotwiring, various forms of breaking and entering, and even sleight-of-hand all fall under the auspices of Larceny. Larceny is useful not only for theft, but also for setting up “the unbeatable system” or deducing where a thief broke in. This skill does not confer any aptitude with advanced security or anti-crime technologies such as video surveillance or alarm systems — those are covered by the Technology Knowledge.",
    "ru": "Этот Навык подразумевает знакомство с инструментами и приёмами физических манипуляций, обычно связанных с преступной деятельностью. Взлом замков, подделка документов вручную, вскрытие сейфов, простой угон с замыканием проводов, разные способы проникновения со взломом и даже ловкость рук — всё это относится к Воровству. Воровство полезно не только для краж, но и чтобы устроить «непобедимую систему» или понять, где вор проник внутрь. Этот Навык не даёт умения обращаться с продвинутыми системами безопасности вроде видеонаблюдения или сигнализации — это относится к Технологиям."
   },
   "dots": [
    {
     "en": "Novice: You can pick a simple lock.",
     "ru": "Новичок: вы можете вскрыть простой замок."
    },
    {
     "en": "Practiced: You could run a shell game hustle on the corner.",
     "ru": "Опытный: вы могли бы разводить прохожих на напёрстках на углу."
    },
    {
     "en": "Competent: You can open a standard locked window from the outside.",
     "ru": "Умелый: вы можете открыть снаружи обычное запертое окно."
    },
    {
     "en": "Expert: You can “retool” a passport or ID card.",
     "ru": "Эксперт: вы можете «переделать» паспорт или удостоверение."
    },
    {
     "en": "Master: You could get into (or out of…) a multinational bank’s central vault.",
     "ru": "Мастер: вы могли бы проникнуть в центральное хранилище транснационального банка (или выбраться из него…)."
    }
   ],
   "by": {
    "en": "Burglars, Security Consultants, Policemen, Car Thieves, Street Magicians",
    "ru": "Взломщики, консультанты по безопасности, полицейские, угонщики, уличные фокусники"
   },
   "spec": {
    "en": "Safecracking, Misdirection, Lockpicking, Hotwiring, Pickpocketing",
    "ru": "Вскрытие сейфов, Отвлечение внимания, Взлом замков, Угон, Карманные кражи"
   }
  },
  "melee": {
   "name": {
    "en": "Melee",
    "ru": "Ближний бой"
   },
   "group": "skills",
   "short": {
    "en": "Fighting with hand weapons: knives, swords, clubs and stakes.",
    "ru": "Бой ручным оружием: ножами, мечами, дубинками и кольями."
   },
   "text": {
    "en": "As the Kindred maxim runs, “Guns mean nothing to a lifeless heart”. A blade is often worth far more, as is the skill to use it properly. Melee covers your ability to use hand-to-hand weapons of all forms, from swords and clubs to esoteric martial-arts paraphernalia such as sai or nunchaku. And, of course, there is always the utility of the wooden stake.…",
    "ru": "Как гласит присказка Сородичей, «пули ничего не значат для безжизненного сердца». Клинок часто ценнее — как и умение им пользоваться. Ближний бой отражает умение обращаться с любым холодным оружием — от мечей и дубинок до экзотического снаряжения боевых искусств вроде саев или нунчаку. И, конечно, всегда пригодится деревянный кол.…"
   },
   "dots": [
    {
     "en": "Novice: You know the right way to hold a knife.",
     "ru": "Новичок: вы знаете, как правильно держать нож."
    },
    {
     "en": "Practiced: You may have been in the occasional street fight.",
     "ru": "Опытный: возможно, вы бывали в уличных драках."
    },
    {
     "en": "Competent: You could make a college fencing team.",
     "ru": "Умелый: вы могли бы попасть в университетскую сборную по фехтованию."
    },
    {
     "en": "Expert: You could keep order in the Prince’s court.",
     "ru": "Эксперт: вы могли бы поддерживать порядок при дворе Князя."
    },
    {
     "en": "Master: Your enemies would rather face a SWAT team than your blade.",
     "ru": "Мастер: враги скорее встретятся со спецназом, чем с вашим клинком."
    }
   ],
   "by": {
    "en": "Assassins, Gang Members, Martial Artists, Police, Duelists",
    "ru": "Убийцы, члены банд, мастера боевых искусств, полиция, дуэлянты"
   },
   "spec": {
    "en": "Knives, Swords, Improvised Weaponry, Riposte, Disarms",
    "ru": "Ножи, Мечи, Подручное оружие, Контратака, Обезоруживание"
   }
  },
  "performance": {
   "name": {
    "en": "Performance",
    "ru": "Исполнение"
   },
   "group": "skills",
   "short": {
    "en": "Singing, dancing, acting or playing before an audience.",
    "ru": "Петь, танцевать, играть на сцене или на инструменте перед публикой."
   },
   "specAlways": true,
   "specRequired": true,
   "text": {
    "en": "The Performance Skill governs your ability to perform artistic endeavors such as singing, dancing, acting, or playing a musical instrument. You are almost certainly specialized in one field, although true virtuosos may be talented in many forms of performance. This Skill represents not only technical know-how, but the ability to work an audience and enrapture them with your show. As with Crafts, you must choose a specialty, even though this Skill also imparts a general sense for watching and responding to your audience’s mood regardless of medium.",
    "ru": "Навык Исполнения определяет умение заниматься исполнительскими искусствами — петь, танцевать, играть на сцене или на музыкальном инструменте. Почти наверняка вы специализируетесь в одной области, хотя настоящие виртуозы бывают талантливы во многих. Этот Навык отражает не только технику, но и умение работать с публикой и увлечь её своим выступлением. Как и для Ремесла, нужно выбрать специализацию, хотя Навык даёт и общее чутьё к настроению публики независимо от жанра."
   },
   "dots": [
    {
     "en": "Novice: You could sing in the church choir.",
     "ru": "Новичок: вы могли бы петь в церковном хоре."
    },
    {
     "en": "Practiced: Your Internet videos have over a hundred thousand views.",
     "ru": "Опытный: у ваших видео в интернете больше ста тысяч просмотров."
    },
    {
     "en": "Competent: You almost always have a gig booked.",
     "ru": "Умелый: у вас почти всегда запланировано выступление."
    },
    {
     "en": "Expert: You have the talent to be a national sensation.",
     "ru": "Эксперт: у вас талант стать звездой всей страны."
    },
    {
     "en": "Master: You are a virtuoso without peer.",
     "ru": "Мастер: вы виртуоз, которому нет равных."
    }
   ],
   "by": {
    "en": "Musicians, College Students, Actors, Ballerinas, Mimes",
    "ru": "Музыканты, студенты, актёры, балерины, мимы"
   },
   "spec": {
    "en": "Dancing, Singing, Rock and Roll, Acting, Guitar Solos, Drunken Karaoke",
    "ru": "Танцы, Пение, Рок-н-ролл, Актёрская игра, Гитарные соло, Пьяное караоке"
   }
  },
  "stealth": {
   "name": {
    "en": "Stealth",
    "ru": "Скрытность"
   },
   "group": "skills",
   "short": {
    "en": "Sneaking, hiding and shadowing someone unseen.",
    "ru": "Красться, прятаться и незаметно следить за кем-то."
   },
   "text": {
    "en": "This Skill is the ability to avoid being detected, whether you’re hiding or moving at the time. Stealth is often tested against someone else’s Perception + Alertness. This Ability is, for obvious reasons, highly useful in stalking prey. In many cases, Stealth is also used to conceal items, whether on one’s person or somewhere in the environment.",
    "ru": "Этот Навык — умение оставаться незамеченным, прячетесь вы или передвигаетесь. Скрытность часто проверяется против Восприятия + Внимательности другого персонажа. По очевидным причинам эта Способность очень полезна для выслеживания добычи. Часто Скрытность используется и чтобы спрятать предметы — на себе или где-то вокруг."
   },
   "dots": [
    {
     "en": "Novice: You can hide in a darkened room.",
     "ru": "Новичок: вы можете спрятаться в тёмной комнате."
    },
    {
     "en": "Practiced: You can shadow someone from streetlight to streetlight.",
     "ru": "Опытный: вы можете следовать за кем-то от фонаря к фонарю."
    },
    {
     "en": "Competent: You have little difficulty finding prey from evening to evening.",
     "ru": "Умелый: вам несложно находить добычу из ночи в ночь."
    },
    {
     "en": "Expert: You can move quietly over dry leaves.",
     "ru": "Эксперт: вы можете бесшумно пройти по сухим листьям."
    },
    {
     "en": "Master: Nosferatu elder",
     "ru": "Мастер: старейшина-Носферату"
    }
   ],
   "by": {
    "en": "Burglars, Assassins, Kindred, Spies, Reporters, Commandos",
    "ru": "Взломщики, убийцы, Сородичи, шпионы, репортёры, спецназовцы"
   },
   "spec": {
    "en": "Hiding, Silent Movement, Shadowing, Crowds",
    "ru": "Укрытие, Бесшумное передвижение, Слежка, Толпы"
   }
  },
  "survival": {
   "name": {
    "en": "Survival",
    "ru": "Выживание"
   },
   "group": "skills",
   "short": {
    "en": "Finding food, water, shelter and a trail in the wild.",
    "ru": "Находить пищу, воду, укрытие и след в дикой местности."
   },
   "text": {
    "en": "Although vampires have little to fear from starvation and exposure, the wilderness can still be dangerous to a Cainite. This Skill allows you to find shelter, navigate your way to civilization, track prey, establish a makeshift haven, and possibly even avoid supernatural threats like werewolves that also prowl the World of Darkness. Note that Survival need not be used only in areas considered “wilderness.” There’s plenty of Survival that goes into getting by in various parts of modern cities.",
    "ru": "Хотя вампирам почти нечего бояться голода и непогоды, дикая природа всё равно может быть опасна для Каинита. Этот Навык позволяет найти укрытие, добраться до цивилизации, выследить добычу, устроить временное убежище и, возможно, даже избежать сверхъестественных угроз вроде оборотней, которые тоже рыщут по Миру Тьмы. Учтите: Выживание нужно не только в местах, которые считаются «дикими». Чтобы держаться на плаву в некоторых районах современных городов, тоже нужно немало Выживания."
   },
   "dots": [
    {
     "en": "Novice: You can survive a night spent outside.",
     "ru": "Новичок: вы можете пережить ночь под открытым небом."
    },
    {
     "en": "Practiced: You’ve “roughed it” on a regular basis.",
     "ru": "Опытный: вы регулярно живёте «в походных условиях»."
    },
    {
     "en": "Competent: You can separate poison or spoilage from edible forage.",
     "ru": "Умелый: вы умеете отличить яд или порченое от съедобного."
    },
    {
     "en": "Expert: You could live for months in the challenging environment of your choice.",
     "ru": "Эксперт: вы могли бы месяцами жить в выбранной суровой среде."
    },
    {
     "en": "Master: You could get dropped naked into the Andes and do all right for yourself.",
     "ru": "Мастер: вас могли бы голым забросить в Анды, и вы бы прекрасно справились."
    }
   ],
   "by": {
    "en": "Scouts, Soldiers, Outdoors Enthusiasts, Survivalists, Hunters",
    "ru": "Скауты, солдаты, любители природы, выживальщики, охотники"
   },
   "spec": {
    "en": "Tracking, Woodlands, Jungle, Street Life, Hunting, Urban Exploration",
    "ru": "Выслеживание, Леса, Джунгли, Улица, Охота, Городские исследования"
   }
  },
  "professional-skill": {
   "name": {
    "en": "Professional Skill",
    "ru": "Профессиональный Навык"
   },
   "group": "skills",
   "short": {
    "en": "A Skill of your own invention, made with the Storyteller.",
    "ru": "Навык, который вы придумываете вместе с Рассказчиком."
   },
   "catchall": true,
   "text": {
    "en": "This category encompasses anything that the Storyteller deems to be a taught Ability and is primarily active in application. Storytellers should first examine the list of existing Skills to determine if a particular task might fall under one of those (e.g. Tracking would be a specialty of Survival).",
    "ru": "Эта категория охватывает всё, что Рассказчик считает Способностью, которой обучают, и которая применяется в основном на практике. Рассказчику стоит сначала проверить список имеющихся Навыков, не подпадает ли задача под один из них (например, выслеживание — специализация Выживания)."
   },
   "dots": [
    {
     "en": "Novice: You’ve apprenticed.",
     "ru": "Новичок: вы были подмастерьем."
    },
    {
     "en": "Practiced: You have a handle on the basics.",
     "ru": "Опытный: вы владеете основами."
    },
    {
     "en": "Competent: You could make a living, although not a fortune, doing what you do.",
     "ru": "Умелый: вы могли бы зарабатывать этим на жизнь, хотя и не сколотить состояние."
    },
    {
     "en": "Expert: You know the more esoteric uses of your Skill, and are rarely at a loss.",
     "ru": "Эксперт: вы знаете более тайные применения своего Навыка и редко оказываетесь в тупике."
    },
    {
     "en": "Master: You are an acknowledged authority in your chosen field of endeavor.",
     "ru": "Мастер: вы признанный авторитет в своей области."
    }
   ],
   "suggested": {
    "en": "Blacksmith, Cooking, Fast-Draw, Forgery, Game Playing, Gunsmith, Navigation, Torture",
    "ru": "Кузнечное дело, Кулинария, Быстрое выхватывание, Подделка, Игры, Оружейное дело, Навигация, Пытки"
   }
  },
  "academics": {
   "name": {
    "en": "Academics",
    "ru": "Академические знания"
   },
   "group": "knowledges",
   "short": {
    "en": "The humanities: history, literature, philosophy, art and languages.",
    "ru": "Гуманитарные знания: история, литература, философия, искусство и языки."
   },
   "specAlways": true,
   "text": {
    "en": "This catchall Knowledge covers the character’s erudition in the humanities: literature, history, art, philosophy, and other “liberal” arts and sciences. A character with dots in Academics is generally well rounded in these fields, and at high levels may be considered an expert in one or more areas of study. Not only can this Knowledge impress at salons and other Elysium functions, but it can also offer valuable clues to certain past — and future — movements in the Jyhad. If you like, you can choose a specialty for Academics even at less than 4 dots.",
    "ru": "Это всеобъемлющее Познание охватывает эрудицию персонажа в гуманитарных областях: литературе, истории, искусстве, философии и других «свободных» искусствах и науках. Персонаж с точками в Академических знаниях обычно всесторонне образован в этих областях, а на высоких уровнях может считаться экспертом в одной или нескольких. Это Познание не только впечатлит в салонах и на других собраниях Элизиума, но и может дать ценные подсказки о прошлых — и будущих — ходах Джихада. Если хотите, можно выбрать специализацию Академических знаний и при оценке меньше 4."
   },
   "dots": [
    {
     "en": "Student: You’re aware that 1066 isn’t a Beverly Hills area code.",
     "ru": "Ученик: вы знаете, что 1066 — не телефонный код Беверли-Хиллз."
    },
    {
     "en": "College: You can quote from the classics, identify major cultural movements, and expound on the difference between Ming and Moghul.",
     "ru": "Студент: вы можете цитировать классиков, назвать главные культурные течения и рассуждать о разнице между Мин и Моголами."
    },
    {
     "en": "Masters: You could get a paper published in a scholarly journal.",
     "ru": "Магистр: вы могли бы опубликовать статью в научном журнале."
    },
    {
     "en": "Doctorate: Professor emeritus",
     "ru": "Доктор: заслуженный профессор"
    },
    {
     "en": "Scholar: Scholars worldwide acknowledge you as one of the foremost experts of your time.",
     "ru": "Учёный: учёные всего мира признают вас одним из ведущих экспертов вашего времени."
    }
   ],
   "by": {
    "en": "Professors, Literati, Topical Bloggers, Elders",
    "ru": "Профессора, литераторы, тематические блогеры, старейшины"
   },
   "spec": {
    "en": "Poststructuralism, Impressionist Painting, Imperial Rome, Color Theory, Linguistics",
    "ru": "Постструктурализм, Импрессионизм, Имперский Рим, Теория цвета, Лингвистика"
   }
  },
  "computer": {
   "name": {
    "en": "Computer",
    "ru": "Компьютеры"
   },
   "group": "knowledges",
   "short": {
    "en": "Using, programming and breaking into computers.",
    "ru": "Пользоваться компьютерами, программировать и взламывать их."
   },
   "text": {
    "en": "This Knowledge represents the ability to operate and program computers, including mobile devices. Most Computer use also imparts a degree of Internet awareness (if not savvy).",
    "ru": "Это Познание отражает умение работать с компьютерами, включая мобильные устройства, и программировать их. Обычно работа с компьютером даёт и некоторое знакомство с интернетом (если не умение в нём разбираться)."
   },
   "dots": [
    {
     "en": "Student: You can navigate touchscreen and traditional point-and-click GUIs.",
     "ru": "Ученик: вы умеете пользоваться сенсорным экраном и обычным интерфейсом с мышью."
    },
    {
     "en": "College: You know your way around various applications and the Internet.",
     "ru": "Студент: вы ориентируетесь в разных программах и в интернете."
    },
    {
     "en": "Masters: You know what to do with a text command prompt.",
     "ru": "Магистр: вы знаете, что делать с командной строкой."
    },
    {
     "en": "Doctorate: You can make a very comfortable living as a consultant.",
     "ru": "Доктор: вы можете очень неплохо зарабатывать консультантом."
    },
    {
     "en": "Scholar: You have all the SDKs and comprehend data structures for a stunning variety of programming languages.",
     "ru": "Учёный: у вас есть все SDK, и вы понимаете структуры данных поразительного множества языков программирования."
    }
   ],
   "by": {
    "en": "Hackers, Office Workers, Programmers, Data Processors, Students",
    "ru": "Хакеры, офисные работники, программисты, операторы данных, студенты"
   },
   "spec": {
    "en": "“The YouTubes,” Computer Languages, Internet, Database Administration, HCI, Viruses, specific devices and programs",
    "ru": "«Ютубчики», Языки программирования, Интернет, Администрирование баз данных, Человеко-компьютерное взаимодействие, Вирусы, отдельные устройства и программы"
   }
  },
  "finance": {
   "name": {
    "en": "Finance",
    "ru": "Финансы"
   },
   "group": "knowledges",
   "short": {
    "en": "Money, markets, accounting and making wealth grow.",
    "ru": "Деньги, рынки, бухгалтерия и приумножение богатства."
   },
   "text": {
    "en": "You know the ins and outs of commerce, from evaluating an item’s relative worth to keeping up with currency exchange rates. This Knowledge can be invaluable when brokering items, running numbers, or playing the stock market. Sufficiently high levels in Finance allow you to raise your standards of living to a very comfortable level.",
    "ru": "Вы знаете все тонкости коммерции — от оценки относительной стоимости вещи до слежения за курсами валют. Это Познание бесценно при посредничестве в сделках, подсчётах или игре на бирже. Достаточно высокие Финансы позволяют поднять уровень жизни до весьма комфортного."
   },
   "dots": [
    {
     "en": "Student: You’ve taken a few business classes.",
     "ru": "Ученик: вы прослушали несколько курсов по бизнесу."
    },
    {
     "en": "College: You have some practical experience and can keep your books fairly neat.",
     "ru": "Студент: у вас есть некоторый практический опыт, и ваша бухгалтерия в довольно хорошем порядке."
    },
    {
     "en": "Masters: You’d make a fine stockbroker.",
     "ru": "Магистр: из вас вышел бы отличный биржевой брокер."
    },
    {
     "en": "Doctorate: Corporations follow your financial lead.",
     "ru": "Доктор: корпорации следуют вашим финансовым решениям."
    },
    {
     "en": "Scholar: You could turn a $20 bill into a fortune.",
     "ru": "Учёный: вы могли бы превратить двадцатидолларовую купюру в состояние."
    }
   ],
   "by": {
    "en": "Executives, Upper Class, Stockbrokers, Accountants, Fences, Drug Dealers, Smugglers",
    "ru": "Руководители, высший класс, биржевые брокеры, бухгалтеры, скупщики краденого, наркоторговцы, контрабандисты"
   },
   "spec": {
    "en": "Stock Market, Laundering, Appraisal, Foreign Currencies, Accounting, Fencing, Corporations, Federal Bailouts",
    "ru": "Фондовый рынок, Отмывание денег, Оценка, Иностранные валюты, Бухгалтерия, Сбыт краденого, Корпорации, Государственная помощь"
   }
  },
  "investigation": {
   "name": {
    "en": "Investigation",
    "ru": "Расследование"
   },
   "group": "knowledges",
   "short": {
    "en": "Finding clues, searching scenes and following leads.",
    "ru": "Находить улики, осматривать место и идти по следу."
   },
   "text": {
    "en": "You’ve learned to notice details others might overlook, and might make an admirable detective. This Knowledge represents not only a good eye for detail, but also an ability to do research and follow leads. Such research may include Internet searches or more specific research techniques like hitting the law books and periodicals archives at the library.",
    "ru": "Вы научились замечать подробности, которые другие упускают, и могли бы стать прекрасным детективом. Это Познание отражает не только намётанный глаз, но и умение вести поиск и идти по следу. Поиск может включать запросы в интернете или более специальные методы — например, работу с юридическими справочниками и архивами периодики в библиотеке."
   },
   "dots": [
    {
     "en": "Student: You can parse a broad Web search for clues.",
     "ru": "Ученик: вы можете вычленить зацепки из широкого поиска в интернете."
    },
    {
     "en": "College: Police officer",
     "ru": "Студент: полицейский"
    },
    {
     "en": "Masters: Private detective",
     "ru": "Магистр: частный детектив"
    },
    {
     "en": "Doctorate: Federal agent",
     "ru": "Доктор: федеральный агент"
    },
    {
     "en": "Scholar: Sherlock Holmes",
     "ru": "Учёный: Шерлок Холмс"
    }
   ],
   "by": {
    "en": "Detectives, Mystery Buffs, Policemen, Stalkers",
    "ru": "Детективы, любители детективов, полицейские, преследователи"
   },
   "spec": {
    "en": "Forensics, Shadowing, Search, Discolorations, Database Research",
    "ru": "Криминалистика, Слежка, Обыск, Изменения цвета, Поиск по базам данных"
   }
  },
  "law": {
   "name": {
    "en": "Law",
    "ru": "Право"
   },
   "group": "knowledges",
   "short": {
    "en": "The law, the courts, the police and how to work them.",
    "ru": "Законы, суды, полиция и как ими пользоваться."
   },
   "specAlways": true,
   "text": {
    "en": "The Law Knowledge represents a knowledge of both legal statutes and proper procedures for enforcing them. Law can be useful for filing suits, avoiding lawsuits, or getting out of jail. What’s more, the Kindred keep their own laws, and more than one vampire has saved his own unlife by deftly exploiting a loophole in one of the Traditions. The Law Knowledge has any number of specialties, and a player may choose one for her character when she takes this Ability, representing both her field of experience and a general sense for how the legal system (especially in her locality) functions, though this is not mandatory.",
    "ru": "Право — это знание как законов, так и надлежащих процедур их применения. Право полезно, чтобы подавать иски, избегать исков или выбираться из тюрьмы. Более того, у Сородичей свои законы, и не один вампир спас свою не-жизнь, ловко воспользовавшись лазейкой в одной из Традиций. Специализаций у Права множество, и игрок может выбрать одну, когда берёт эту Способность: она отражает и область опыта персонажа, и общее понимание того, как работает правовая система (особенно в его местности), — хотя это не обязательно."
   },
   "dots": [
    {
     "en": "Student: You’ve paid a traffic ticket and know whether to plead guilty, not guilty, or nolo contendere next time.",
     "ru": "Ученик: вы оплачивали штраф за нарушение правил движения и в следующий раз будете знать, признавать вину, не признавать или не оспаривать обвинение."
    },
    {
     "en": "College: You’re either studying for or just passed the bar exam.",
     "ru": "Студент: вы либо готовитесь к экзамену на адвокатский статус, либо только что его сдали."
    },
    {
     "en": "Masters: You can make a living of the practice, and probably do.",
     "ru": "Магистр: вы можете зарабатывать практикой на жизнь — и, вероятно, зарабатываете."
    },
    {
     "en": "Doctorate: If you’re not partner yet, you will be soon.",
     "ru": "Доктор: если вы ещё не партнёр фирмы, то скоро станете."
    },
    {
     "en": "Scholar: You could find the loopholes in the Devil’s contracts.",
     "ru": "Учёный: вы могли бы найти лазейки в договорах с Дьяволом."
    }
   ],
   "by": {
    "en": "Lawyers, Police, Judges, Detectives, Legislators",
    "ru": "Юристы, полиция, судьи, детективы, законодатели"
   },
   "spec": {
    "en": "Criminal, Suits, Courtroom Protocol, Contracts, Police Procedure, the Traditions, the Code of Milan",
    "ru": "Уголовное право, Иски, Судебный протокол, Договоры, Полицейские процедуры, Традиции, Миланский Кодекс"
   }
  },
  "medicine": {
   "name": {
    "en": "Medicine",
    "ru": "Медицина"
   },
   "group": "knowledges",
   "short": {
    "en": "The human body: anatomy, treatment, drugs and diagnosis.",
    "ru": "Человеческое тело: анатомия, лечение, лекарства и диагностика."
   },
   "text": {
    "en": "You have an understanding of how the human body — and to a lesser extent the vampiric body — works. This Ability covers knowledge of medicines, ailments, first-aid procedures, and diagnosis or treatment of disease. Medicine is of great use to those Kindred with an interest in repairing, damaging, or reworking the human body.",
    "ru": "Вы понимаете, как устроено человеческое тело — и в меньшей степени тело вампира. Эта Способность охватывает знание лекарств, болезней, первой помощи, диагностики и лечения. Медицина очень полезна тем Сородичам, кого интересует восстановление, повреждение или переделка человеческого тела."
   },
   "dots": [
    {
     "en": "Student: You’ve taken a CPR course.",
     "ru": "Ученик: вы прошли курс сердечно-лёгочной реанимации."
    },
    {
     "en": "College: Premed or paramedic",
     "ru": "Студент: студент-медик или фельдшер"
    },
    {
     "en": "Masters: General practitioner",
     "ru": "Магистр: врач общей практики"
    },
    {
     "en": "Doctorate: You can perform transplants.",
     "ru": "Доктор: вы можете проводить пересадки органов."
    },
    {
     "en": "Scholar: You are respected by the world’s medical community as a pioneer.",
     "ru": "Учёный: мировое медицинское сообщество уважает вас как первопроходца."
    }
   ],
   "by": {
    "en": "Med Students, Doctors, Lifeguards, Parents, Paramedics, Tzimisce",
    "ru": "Студенты-медики, врачи, спасатели, родители, фельдшеры, Цимисхи"
   },
   "spec": {
    "en": "Organ Transplants, Emergency Care, Poison Treatments, Pathology, Pharmaceuticals, the Kindred Condition",
    "ru": "Пересадка органов, Неотложная помощь, Лечение отравлений, Патология, Фармакология, Природа Сородичей"
   }
  },
  "occult": {
   "name": {
    "en": "Occult",
    "ru": "Оккультные Знания"
   },
   "group": "knowledges",
   "short": {
    "en": "Hidden lore: magic, curses, the supernatural and Kindred legend.",
    "ru": "Тайное знание: магия, проклятия, сверхъестественное и легенды Сородичей."
   },
   "text": {
    "en": "You are knowledgeable in occult areas such as mysticism, curses, magic, folklore, and particularly vampire lore. Unlike most other Knowledges, Occult does not imply a command of hard facts. Much of what you know may well be rumor, myth, speculation, or hearsay. However, the secrets to be learned in this field are worth centuries of sifting legend from fact. High levels of Occult imply a deep understanding of vampire lore, as well as a good grounding in other aspects of the occult. At the very least, you can discern what is patently false.",
    "ru": "Вы сведущи в таких оккультных областях, как мистицизм, проклятия, магия, фольклор и особенно предания о вампирах. В отличие от большинства других Познаний, Оккультные Знания не подразумевают владения точными фактами. Многое из того, что вы знаете, вполне может быть слухами, мифами, домыслами или пересудами. Однако тайны этой области стоят веков отделения легенд от фактов. Высокие Оккультные Знания подразумевают глубокое понимание преданий о вампирах и хорошую подготовку в других областях оккультного. По меньшей мере вы способны распознать явную ложь."
   },
   "dots": [
    {
     "en": "Student: You’ve got a blog about the eerie and the disturbing.",
     "ru": "Ученик: у вас есть блог о жутком и тревожном."
    },
    {
     "en": "College: There seems to be some unsettling truth to some of the rumors you’ve heard.",
     "ru": "Студент: кажется, в некоторых слухах, что вы слышали, есть пугающая доля правды."
    },
    {
     "en": "Masters: You’ve heard a lot and actually seen a little for yourself.",
     "ru": "Магистр: вы много слышали и кое-что даже видели сами."
    },
    {
     "en": "Doctorate: You can recognize blatantly false sources and make educated guesses about the rest.",
     "ru": "Доктор: вы распознаёте откровенно ложные источники и делаете обоснованные догадки об остальных."
    },
    {
     "en": "Scholar: You know most of the basic truths about the hidden world.",
     "ru": "Учёный: вы знаете большинство основных истин о скрытом мире."
    }
   ],
   "by": {
    "en": "Occultists, The Superstitious, New Agers, Tremere",
    "ru": "Оккультисты, суеверные люди, приверженцы нью-эйдж, Тремеры"
   },
   "spec": {
    "en": "Kindred Lore, Rituals, Infernalism, Witches, Noddist Lore",
    "ru": "Предания Сородичей, Ритуалы, Инфернализм, Ведьмы, Учение Нода"
   }
  },
  "politics": {
   "name": {
    "en": "Politics",
    "ru": "Политика"
   },
   "group": "knowledges",
   "short": {
    "en": "Who holds power and how to win it, mortal or Kindred.",
    "ru": "Кто держит власть и как её получить — у смертных или у Сородичей."
   },
   "text": {
    "en": "You are familiar with the politics of the moment, including the people in charge and how they got there. This Knowledge can aid you in dealing with or influencing mortal politicians, or even offer some insight into the local Cainite power structure. The Politics Knowledge includes the ability to practically navigate various bureaucracies, as it assumes that certain organizational structures and relationship currencies are universal.",
    "ru": "Вы знакомы с текущей политикой: знаете, кто у власти и как туда попал. Это Познание помогает иметь дело со смертными политиками или влиять на них и даже даёт некоторое понимание местной структуры власти Каинитов. Политика включает умение на практике ориентироваться в разных бюрократических системах, поскольку предполагается, что некоторые организационные структуры и «валюта» отношений универсальны."
   },
   "dots": [
    {
     "en": "Student: Activist; you can pay a speeding ticket online.",
     "ru": "Ученик: активист; вы можете оплатить штраф за превышение скорости онлайн."
    },
    {
     "en": "College: Political science major; you know how to file a request for information.",
     "ru": "Студент: студент-политолог; вы знаете, как подать запрос на получение информации."
    },
    {
     "en": "Masters: Campaign manager or talk-radio host; the clerk will help you navigate the forms you need to complete and tell you who needs the duplicates.",
     "ru": "Магистр: руководитель предвыборного штаба или ведущий радио-ток-шоу; клерк поможет вам разобраться с нужными формами и подскажет, кому нужны копии."
    },
    {
     "en": "Doctorate: Senator; “We’re not supposed to show this to anyone without press credentials, so don’t quote me.”",
     "ru": "Доктор: сенатор; «Нам не положено показывать это никому без журналистского удостоверения, так что не ссылайтесь на меня»."
    },
    {
     "en": "Scholar: You could choose the next President of the United States. “Sure, here are the keys to the file morgue. Turn off the light when you leave.”",
     "ru": "Учёный: вы могли бы выбрать следующего президента США. «Конечно, вот ключи от архива. Уходя, выключите свет»."
    }
   ],
   "by": {
    "en": "Activists, Politicians, Lawyers, vampires of all sorts",
    "ru": "Активисты, политики, юристы, всевозможные вампиры"
   },
   "spec": {
    "en": "City, State, Federal, Bureaucracy, Dogma, Radical, Camarilla",
    "ru": "Город, Штат, Федеральный уровень, Бюрократия, Догма, Радикалы, Камарилья"
   }
  },
  "science": {
   "name": {
    "en": "Science",
    "ru": "Наука"
   },
   "group": "knowledges",
   "short": {
    "en": "The physical sciences: chemistry, physics, biology, geology.",
    "ru": "Естественные науки: химия, физика, биология, геология."
   },
   "specAlways": true,
   "text": {
    "en": "You have at least a basic understanding of most of the physical sciences, such as chemistry, biology, physics, and geology. This Knowledge can be put to all forms of practical use. In most cases, a player should select a specialty to reflect a focus for her character’s scientific studies, but this isn’t strictly necessary.",
    "ru": "У вас есть хотя бы базовое понимание большинства естественных наук — химии, биологии, физики, геологии. Это Познание можно применять на практике самыми разными способами. В большинстве случаев игроку стоит выбрать специализацию, отражающую направление научных занятий персонажа, но это не строго обязательно."
   },
   "dots": [
    {
     "en": "Student: You know most of the high-school basics.",
     "ru": "Ученик: вы знаете большую часть школьных основ."
    },
    {
     "en": "College: You’re familiar with the major theories.",
     "ru": "Студент: вы знакомы с основными теориями."
    },
    {
     "en": "Masters: You could teach high-school science.",
     "ru": "Магистр: вы могли бы преподавать естественные науки в школе."
    },
    {
     "en": "Doctorate: You’re fully capable of advancing the knowledge in your field.",
     "ru": "Доктор: вы вполне способны продвигать знание в своей области."
    },
    {
     "en": "Scholar: Your Nobel Prize is waiting for you.",
     "ru": "Учёный: ваша Нобелевская премия уже ждёт вас."
    }
   ],
   "by": {
    "en": "Scientists, Students, Researchers, Teachers, Engineers, Technicians, Pilots",
    "ru": "Учёные, студенты, исследователи, учителя, инженеры, техники, пилоты"
   },
   "spec": {
    "en": "Chemistry, Biology, Geology, Physics, Astronomy",
    "ru": "Химия, Биология, Геология, Физика, Астрономия"
   }
  },
  "technology": {
   "name": {
    "en": "Technology",
    "ru": "Технологии"
   },
   "group": "knowledges",
   "short": {
    "en": "Electronics and machinery: building, fixing, bypassing.",
    "ru": "Электроника и механизмы: собрать, починить, обойти."
   },
   "specAlways": true,
   "specRequired": true,
   "text": {
    "en": "The Technology Knowledge represents a broad acumen with electronics, computer hardware, and devices more elaborate than “machines,” which fall under the Crafts Skill. If it has a processor, a transistor, or an integrated circuit — if it’s electronic rather than electrical — manipulating it uses the Technology Knowledge. This is the wide-ranging Ability used to build one’s own computer, install (or subvert) a security system, repair a mobile phone, or kitbash a shortwave radio. You must always choose a specialization in Technology, even though you possess some skill in multiple fields.",
    "ru": "Технологии отражают широкую осведомлённость в электронике, компьютерном железе и устройствах сложнее «машин», которые относятся к Ремеслу. Если в нём есть процессор, транзистор или микросхема — если оно электронное, а не просто электрическое, — работа с ним требует Технологий. Это широкая Способность, с которой собирают собственный компьютер, устанавливают (или обходят) систему безопасности, чинят мобильный телефон или собирают из чего придётся коротковолновое радио. Для Технологий всегда нужно выбрать специализацию, хотя некоторые умения у вас есть во многих областях."
   },
   "dots": [
    {
     "en": "Student: You can perform simple modifications or repairs.",
     "ru": "Ученик: вы можете выполнять простые доработки или ремонт."
    },
    {
     "en": "College: You could make your living in assembly or repair.",
     "ru": "Студент: вы могли бы зарабатывать на жизнь сборкой или ремонтом."
    },
    {
     "en": "Masters: You can design new technologies from a set of objective requirements.",
     "ru": "Магистр: вы можете разрабатывать новые технологии по набору объективных требований."
    },
    {
     "en": "Doctorate: For you, it’s not, “Can this be done?” but “How can this be done?”",
     "ru": "Доктор: для вас вопрос не «Можно ли это сделать?», а «Как это сделать?»"
    },
    {
     "en": "Scholar: A visionary in the field; you shape how people interact with their world through devices.",
     "ru": "Учёный: провидец в своей области; вы определяете, как люди взаимодействуют с миром через устройства."
    }
   ],
   "by": {
    "en": "Engineers, Scientists, Defense Contractors, the Cable Guy",
    "ru": "Инженеры, учёные, оборонные подрядчики, мастер по кабельному"
   },
   "spec": {
    "en": "Telecom, Computers, Security, Communications, Improvised Solutions, Industrial Espionage",
    "ru": "Телекоммуникации, Компьютеры, Системы безопасности, Связь, Подручные решения, Промышленный шпионаж"
   }
  },
  "expert-knowledge": {
   "name": {
    "en": "Expert Knowledge",
    "ru": "Экспертное Познание"
   },
   "group": "knowledges",
   "short": {
    "en": "A Knowledge of your own invention, made with the Storyteller.",
    "ru": "Познание, которое вы придумываете вместе с Рассказчиком."
   },
   "catchall": true,
   "text": {
    "en": "Like Hobby Talent and Professional Skill, this is a catchall category. An Expert Knowledge is anything that is primarily intellectual or mental in nature and must be studied. Storytellers should first examine the list of existing Knowledges to determine if a particular field of expertise might fall under one of those (e.g. Forensics would be a specialty of Investigation).",
    "ru": "Как Талант-хобби и Профессиональный Навык, это всеобъемлющая категория. Экспертное Познание — всё, что по природе в основном интеллектуально или умственно и требует изучения. Рассказчику стоит сначала проверить список имеющихся Познаний, не подпадает ли область под одно из них (например, криминалистика — специализация Расследования)."
   },
   "dots": [
    {
     "en": "Student: You’ve taken an undergraduate course or read a few books.",
     "ru": "Ученик: вы прослушали вводный курс или прочитали несколько книг."
    },
    {
     "en": "College: You may have minored in the field.",
     "ru": "Студент: возможно, это была ваша дополнительная специальность."
    },
    {
     "en": "Masters: You might hold a degree and are well versed in what’s been written.",
     "ru": "Магистр: возможно, у вас есть диплом, и вы хорошо знаете, что об этом написано."
    },
    {
     "en": "Doctorate: You are well-versed in what hasn’t been written.",
     "ru": "Доктор: вы хорошо знаете то, о чём ещё не написано."
    },
    {
     "en": "Scholar: You know the hidden mysteries of your field and are a veritable font of information.",
     "ru": "Учёный: вы знаете сокровенные тайны своей области и настоящий кладезь сведений."
    }
   ],
   "suggested": {
    "en": "Archaeology, Game Theory, Military Science, Psychology",
    "ru": "Археология, Теория игр, Военная наука, Психология"
   }
  }
 },
 "backgrounds": {
  "allies": {
   "name": {
    "en": "Allies",
    "ru": "Союзники"
   },
   "short": {
    "en": "Mortal confederates, usually family or friends.",
    "ru": "Смертные соратники, обычно родные или друзья."
   },
   "pool": true,
   "text": {
    "en": "Allies are mortals who support and help you — family, friends, or even a mortal organization that owes you some loyalty. Although allies aid you willingly, without coaxing or coercion, they are not always available to offer assistance; they have their own concerns and can do only so much for the sake of your relationship. However, they might have some useful Background Traits of their own, and could provide you with indirect access to their contacts, influence, or resources.</p>\n<p>Allies are typically persons of influence and power in your home city. They can be of almost any sort, depending on what your Storyteller will allow. You may have friends in the precinct morgue, at a prominent blog, among the high society of local celebrities, or at a construction site. Your Allies might be a clan of nomads who move their mobile home camp around the area, or they might be a family of generations of police officers. You may even count the mayor himself among your friends, depending on how many dots you spend on this Trait. Your Allies are generally trustworthy (though they probably don’t know that you’re a vampire, or even that vampires exist). However, nothing comes for free. If you wind up drawing favors from your friend in the Cosa Nostra, he’ll probably ask you to do him a favor in kind in the future. This often leads to the beginning of a story.…</p>\n<p>Allies may be pooled among a coterie of characters.",
    "ru": "Союзники — смертные, которые поддерживают вас и помогают вам: родные, друзья или даже смертная организация, которая вам чем-то обязана. Хотя союзники помогают по доброй воле, без уговоров и принуждения, они не всегда могут прийти на помощь: у них свои заботы, и ради ваших отношений они могут сделать лишь столько, сколько могут. Однако у них самих могут быть полезные Предыстории, и через них вы можете косвенно получить доступ к их связям, влиянию или ресурсам.</p>\n<p>Обычно союзники — люди влиятельные и сильные в вашем родном городе. Они могут быть почти кем угодно, насколько позволит Рассказчик. У вас могут быть друзья в окружном морге, в известном блоге, среди местных светских знаменитостей или на стройке. Вашими Союзниками может быть табор кочевников, перевозящих свой лагерь трейлеров по округе, или семья потомственных полицейских. Вы можете даже числить среди друзей самого мэра — в зависимости от того, сколько точек потратите на эту Характеристику. Союзникам в целом можно доверять (хотя они, вероятно, не знают, что вы вампир, и даже что вампиры существуют). Однако ничего не даётся даром. Если вы воспользуетесь услугой своего друга из Коза Ностры, он, вероятно, когда-нибудь попросит ответной услуги. С этого часто начинается история.…</p>\n<p>Союзников могут объединять члены котерии."
   },
   "dots": [
    {
     "en": "One ally of moderate influence and power",
     "ru": "Один союзник с умеренным влиянием и властью"
    },
    {
     "en": "Two allies, both of moderate power",
     "ru": "Двое союзников, оба с умеренной властью"
    },
    {
     "en": "Three allies, one of whom is quite influential",
     "ru": "Трое союзников, один из которых довольно влиятелен"
    },
    {
     "en": "Four allies, one of whom is very influential",
     "ru": "Четверо союзников, один из которых очень влиятелен"
    },
    {
     "en": "Five allies, one of whom is extremely influential",
     "ru": "Пятеро союзников, один из которых чрезвычайно влиятелен"
    }
   ]
  },
  "alternate-identity": {
   "name": {
    "en": "Alternate Identity",
    "ru": "Альтернативная личность"
   },
   "short": {
    "en": "A false identity, complete with documentation.",
    "ru": "Фальшивая личность с документами."
   },
   "text": {
    "en": "You maintain an alternate identity, complete with papers, birth certificates, or any other documentation you desire. Only a few may know your real name or identity. Your alternate persona may be highly involved in organized crime, a member of the opposite Sect, a con artist who uses alternate identities for her game, or you may simply gather information about the enemy. Indeed, some vampires may know you as one individual while others believe you to be someone else entirely.",
    "ru": "У вас есть альтернативная личность с паспортом, свидетельством о рождении и любыми другими документами, какие пожелаете. Лишь немногие могут знать ваше настоящее имя или кто вы. Ваша вторая личность может быть глубоко вовлечена в организованную преступность, принадлежать к враждебной Секте, быть мошенником, который использует подставные личности в своей игре, или вы можете просто собирать сведения о враге. Одни вампиры могут знать вас под одним именем, а другие — считать совсем другим человеком."
   },
   "dots": [
    {
     "en": "You are new at this identity game. Sometimes you slip and forget your other persona.",
     "ru": "Вы новичок в этой игре. Иногда вы сбиваетесь и забываете о второй личности."
    },
    {
     "en": "You are well grounded in your alternate identity. You are convincing enough to play the part of a doctor, lawyer, funeral salesman, drug-smuggler, or a capable spy.",
     "ru": "Вы прочно вжились в свою альтернативную личность и достаточно убедительны, чтобы сыграть врача, юриста, торговца похоронными услугами, наркокурьера или толкового шпиона."
    },
    {
     "en": "You have a fair reputation as your alternate persona and get name-recognition in the area where you have infiltrated.",
     "ru": "У вашей второй личности неплохая репутация, и её имя знают в той среде, куда вы внедрились."
    },
    {
     "en": "Your alternate identity has respect and trust within your area of infiltration.",
     "ru": "Ваша альтернативная личность пользуется уважением и доверием в среде, куда вы внедрились."
    },
    {
     "en": "You command respect in your area of infiltration, and you may even have accumulated a bit of influence. You have the trust (or at least the recognition) of many powerful individuals within your area.",
     "ru": "Вы пользуетесь уважением в среде, куда внедрились, и, возможно, даже накопили там некоторое влияние. Вам доверяют (или хотя бы вас знают) многие влиятельные люди в этой среде."
    }
   ]
  },
  "black-hand-membership": {
   "name": {
    "en": "Black Hand Membership",
    "ru": "Членство в Чёрной Руке"
   },
   "short": {
    "en": "The number of Black Hand members you can call on.",
    "ru": "Сколько членов Чёрной Руки вы можете позвать на помощь."
   },
   "sabbat": true,
   "text": {
    "en": "This Background is for Sabbat characters only.</p>\n<p>You are a member of the feared Black Hand, the body of soldiers and assassins that serves the Sabbat fervently. Having this Background indicates that you are a full-fledged member of the organization, and you have all the responsibilities and benefits that accompany membership.</p>\n<p>You may call upon members of the Black Hand to aid you, should you ever need it. Of course, this ability is a two-way street, and other Hand members may call upon you to aid them. Thus, you may find yourself assigned to perform assassinations, lend martial aid, or even further the political ends of the Hand as a diplomat or spy. You may also be required to attend crusades that take you away from your pack. All members of the Black Hand must heed the call of another Hand member, especially the superiors of the faction.</p>\n<p>Being a member of the Black Hand is a prestigious matter, and other members of the Sabbat respect the organization. When dealing with other Sabbat, should you choose to reveal your affiliation with the Hand, you may add your rating in this Background to any Social dice pools, even after Status or other Abilities have been taken into account. Most Hand members, however, choose not to reveal their allegiance. The Black Hand is also remarkably adept at hunting down Sabbat who claim membership in the Sect but do not truly belong — liars, beware.",
    "ru": "Эта Предыстория только для персонажей Шабаша.</p>\n<p>Вы — член грозной Чёрной Руки, отряда солдат и убийц, ревностно служащих Шабашу. Эта Предыстория означает, что вы полноправный член организации со всеми её обязанностями и привилегиями.</p>\n<p>Вы можете призвать членов Чёрной Руки на помощь, если понадобится. Разумеется, это работает в обе стороны: другие члены Руки могут призвать на помощь вас. Вам могут поручить убийства, военную помощь или даже продвижение политических целей Руки в роли дипломата или шпиона. От вас могут потребовать участия в крестовых походах, уводящих вас от стаи. Все члены Чёрной Руки обязаны откликаться на зов другого члена Руки, особенно вышестоящих.</p>\n<p>Членство в Чёрной Руке престижно, и другие члены Шабаша уважают организацию. Имея дело с другими членами Шабаша, если вы решите раскрыть свою принадлежность к Руке, вы можете добавить оценку этой Предыстории к любому Социальному пулу, даже после учёта Статуса или других Способностей. Однако большинство членов Руки предпочитают не раскрывать свою принадлежность. Кроме того, Чёрная Рука на удивление хорошо выслеживает тех, кто называет себя членами Секты, но на деле к ней не принадлежит, — лжецы, берегитесь."
   },
   "dots": [
    {
     "en": "You are a grunt; you may call upon one Black Hand member once per story.",
     "ru": "Вы рядовой; вы можете позвать одного члена Чёрной Руки раз за историю."
    },
    {
     "en": "You are known and respected in the Black Hand; you may call upon two Black Hand members once per story.",
     "ru": "Вас знают и уважают в Чёрной Руке; вы можете позвать двоих её членов раз за историю."
    },
    {
     "en": "You are held in the Black Hand’s regard; you may call upon five Black Hand members once per story.",
     "ru": "Чёрная Рука высоко вас ценит; вы можете позвать пятерых её членов раз за историю."
    },
    {
     "en": "You are a hero among members of the Black Hand; you may call upon seven Black Hand members twice per story (but you’d better have just cause — if it seems you’re becoming soft, you may lose points in this Background). You may also lead large numbers of Hand members into action should it ever become necessary.",
     "ru": "Вы герой среди членов Чёрной Руки; вы можете позвать семерых её членов дважды за историю (но лучше, чтобы у вас был веский повод — если покажется, что вы размякли, вы можете потерять точки этой Предыстории). Кроме того, при необходимости вы можете повести в бой большие отряды Руки."
    },
    {
     "en": "You are part of Black Hand legend; you may call upon 12 Black Hand members twice per story (but see the preceding caution). You may also lead large numbers of Hand members into action should it ever become necessary. The Seraphim may even seek your counsel on matters of import.",
     "ru": "Вы — часть легенды Чёрной Руки; вы можете позвать двенадцать её членов дважды за историю (но см. предостережение выше). Кроме того, при необходимости вы можете повести в бой большие отряды Руки. Даже Серафимы могут спрашивать вашего совета в важных делах."
    }
   ]
  },
  "contacts": {
   "name": {
    "en": "Contacts",
    "ru": "Связи"
   },
   "short": {
    "en": "The information sources the character possesses.",
    "ru": "Источники сведений, которыми располагает персонаж."
   },
   "pool": true,
   "text": {
    "en": "You know people all over the city. When you start making phone calls around your network, the amount of information you can dig up is impressive. Rather than friends you can rely on to help you, like Allies, Contacts are largely people whom you can bribe, manipulate, or coerce into offering information. You also have a few major Contacts — associates who can give you accurate information in their fields of expertise. You should describe each major contact in some detail before the game begins.</p>\n<p>In addition to your major contacts, you also have a number of minor contacts spread throughout the city. Your major contact might be in the district attorney’s office, while your minor contacts might include beat cops, DMV clerks, club bouncers, or members of an online social network. You don’t need to detail these various “passing acquaintances” before play. Instead, to successfully get in touch with a minor contact, you should roll your Contacts rating (difficulty 7). You can reach one minor contact for each success. Of course, you still have to convince them to give you the information you need, assuming they can get it.</p>\n<p>Contacts may be pooled within the characters’ coterie.",
    "ru": "Вы знаете людей по всему городу. Когда вы начинаете обзванивать свою сеть, количество сведений, которые вы можете раскопать, впечатляет. В отличие от Союзников — друзей, на чью помощь можно положиться, — Связи это в основном люди, которых можно подкупить, обмануть или принудить поделиться сведениями. Кроме того, у вас есть несколько главных связей — знакомых, которые могут дать точные сведения в своих областях. Каждую главную связь стоит подробно описать до начала игры.</p>\n<p>Помимо главных связей, у вас есть и множество второстепенных, разбросанных по городу. Главная связь может работать в окружной прокуратуре, а второстепенными могут быть патрульные, клерки автоинспекции, вышибалы клубов или участники какой-нибудь соцсети. Описывать этих «случайных знакомых» до игры не нужно. Чтобы связаться со второстепенной связью, бросьте кубики по оценке Связей (сложность 7). За каждый успех вы выходите на одну второстепенную связь. Разумеется, вам ещё предстоит убедить их дать нужные сведения — если они вообще могут их достать.</p>\n<p>Связи могут объединять члены котерии."
   },
   "dots": [
    {
     "en": "One major contact",
     "ru": "Одна главная связь"
    },
    {
     "en": "Two major contacts",
     "ru": "Две главные связи"
    },
    {
     "en": "Three major contacts",
     "ru": "Три главные связи"
    },
    {
     "en": "Four major contacts",
     "ru": "Четыре главные связи"
    },
    {
     "en": "Five major contacts",
     "ru": "Пять главных связей"
    }
   ]
  },
  "domain": {
   "name": {
    "en": "Domain",
    "ru": "Домен"
   },
   "short": {
    "en": "Feeding grounds acknowledged by Kindred society.",
    "ru": "Охотничьи угодья, признанные обществом Сородичей."
   },
   "pool": true,
   "text": {
    "en": "Domain is physical territory (usually within the chronicle’s central city) to which your character controls access for the purpose of feeding. Some Kindred refer to their domain as hunting grounds, and most jealously guard their domains, even invoking the Tradition of the same name to protect their claims. As part of this Background, the character’s claim to the domain is recognized by the Prince or some other Kindred authority in the city where it is located.</p>\n<p>The Kindred who claims the domain can’t keep the living inhabitants from going about their business, nor does she exercise any direct influence over them, but she can keep watch herself and mind their comings and goings. She can also have Allies or Retainers specifically look for unfamiliar vampires and alert her when they find some.</p>\n<p>Domain refers specifically to the geography (in most cases a neighborhood or street) and properties on it, as opposed to the people who may dwell there (which is the emphasis of Herd). Domain plays an important part in Kindred society — vampires who lack significant Domain seldom earn respect — but it isn’t an automatic entitlement to status among the Damned.</p>\n<p>You may designate one or more dots in Domain to increase the security of your character’s territory rather than its size. Each dot so assigned to security provides a +1 difficulty penalty to efforts to intrude into the domain by anyone your character hasn’t specifically allowed in, and a -1 difficulty bonus to efforts by your character to identify and track intruders in the domain. A Domain of one dot’s size and two dots’ security, for instance, is small but quite resistant to intrusion, as opposed to a Domain rating of three dots’ size with no extraordinary security.</p>\n<p>Each level of Domain reduces the difficulty of hunting checks by one for your character and those whom the character allows in. It also adds to your starting (not maximum) blood pool. If you use the domain security option, each dot of domain security raises the difficulty of hunting checks by one for uninvited vampires.</p>\n<p>Domain (both size and security) can be used with pooled Background points.",
    "ru": "Домен — физическая территория (обычно в главном городе хроники), доступ к которой ради питания контролирует ваш персонаж. Некоторые Сородичи называют свои домены охотничьими угодьями, и большинство ревниво их охраняют, вплоть до обращения к одноимённой Традиции. В рамках этой Предыстории право персонажа на домен признано Князем или иной властью Сородичей в городе.</p>\n<p>Сородич, владеющий доменом, не может помешать живым обитателям заниматься своими делами и не имеет над ними прямой власти, но может сам присматривать за ними и следить, кто приходит и уходит. Он также может поручить Союзникам или Слугам высматривать незнакомых вампиров и предупреждать о них.</p>\n<p>Домен — это именно география (чаще всего квартал или улица) и недвижимость на ней, а не люди, которые там живут (это скорее Стадо). Домен играет важную роль в обществе Сородичей — вампиров без значительного домена редко уважают, — но не даёт автоматического права на положение среди Проклятых.</p>\n<p>Вы можете направить одну или несколько точек Домена на безопасность территории вместо её размера. Каждая такая точка даёт штраф +1 к сложности попыток проникнуть в домен для всех, кого персонаж не впустил сам, и бонус −1 к сложности попыток персонажа обнаружить и выследить чужаков в домене. Например, Домен размером в одну точку и с двумя точками безопасности мал, но очень хорошо защищён от вторжения — в отличие от Домена размером в три точки без особой защиты.</p>\n<p>Каждый уровень Домена снижает на один сложность проверок охоты для вашего персонажа и тех, кого он впускает. Кроме того, он прибавляется к начальному (но не максимальному) запасу крови. Если вы используете безопасность домена, каждая её точка повышает на один сложность проверок охоты для незваных вампиров.</p>\n<p>Домен (и размер, и безопасность) можно объединять с другими членами котерии."
   },
   "dots": [
    {
     "en": "A single small building, such as a single-family home or a social establishment — enough for a basic haven.",
     "ru": "Одно небольшое здание, например частный дом или заведение, — достаточно для простого убежища."
    },
    {
     "en": "A church, factory, warehouse, mid-rise, or other large structure — a location with ready but easily controllable access to the outside world.",
     "ru": "Церковь, завод, склад, здание средней этажности или другое крупное строение — место с удобным, но легко контролируемым выходом во внешний мир."
    },
    {
     "en": "A high-rise, city block, or an important intersection — a location or area that offers areas for concealment as well as controlled access.",
     "ru": "Высотка, городской квартал или важный перекрёсток — место или район, где есть укрытия и контролируемый доступ."
    },
    {
     "en": "A sewer subsection, a network of service tunnels, the enclave of homes on a hill overlooking the city — a place with inherently protective features, such as an isolated mountain road, bridge-only access, or vigilant private security force.",
     "ru": "Участок канализации, сеть служебных тоннелей, анклав домов на холме над городом — место с природной защитой: уединённая горная дорога, доступ только по мосту или бдительная частная охрана."
    },
    {
     "en": "An entire neighborhood, an ethnic subdivision like “Chinatown” or “Little Italy,” or a whole suburb.",
     "ru": "Целый район, этнический квартал вроде «Чайна-тауна» или «Маленькой Италии» или целый пригород."
    }
   ],
   "after": {
    "en": "As noted previously, characters in a coterie can share their domain resources for better results. Six to eight dots secure all of a small town or a distinct city region as a domain. Ten to 15 dots secure an important but not geographically huge city sector, such as “the docks,” or “Highland Park.” A large city itself might be a hundred-plus Domain points, as with Atlanta, Dallas, Geneva, or Baghdad. A city such as New York, London, Paris, Rome, Sao Paolo, or Shanghai would require many hundreds of Domain points.",
    "ru": "Как уже говорилось, персонажи котерии могут объединить ресурсы своих доменов ради лучшего результата. Шесть-восемь точек обеспечивают доменом весь маленький город или отдельный район большого. Десять–15 точек — важный, но не слишком большой по площади сектор города, например «доки» или «Хайленд-Парк». Сам большой город может потребовать сотню с лишним точек Домена, как Атланта, Даллас, Женева или Багдад. А такой город, как Нью-Йорк, Лондон, Париж, Рим, Сан-Паулу или Шанхай, потребовал бы многих сотен точек."
   }
  },
  "fame": {
   "name": {
    "en": "Fame",
    "ru": "Слава"
   },
   "short": {
    "en": "How well-known the character is among mortals.",
    "ru": "Насколько персонаж известен среди смертных."
   },
   "text": {
    "en": "You enjoy widespread recognition in mortal society, perhaps as an entertainer, writer, or athlete. People may enjoy just being seen with you. This gives you all manner of privileges when moving in mortal society, but can also attract an unwanted amount of attention now that you’re no longer alive. The greatest weapon fame has to offer is the ability to sway public opinion — as modern media constantly proves. Fame isn’t always tied to entertainment: A heinous criminal in a high-profile trial probably has a certain amount of fame, as do a lawmaker and a scientist who has made a popularized discovery.</p>\n<p>This Background is obviously a mixed blessing. You can certainly enjoy the privileges of your prestige — getting the best seats, being invited to events you’d otherwise miss, getting appointments with the elite — but you’re sometimes recognized when you’d rather not be. However, your enemies can’t just make you disappear without causing an undue stir, and you find it much easier to hunt in populated areas as people flock to you (reduce the difficulties of hunting rolls by one for each dot in Fame). Additionally, your Storyteller might permit you to reduce difficulties of certain Social rolls against particularly star-struck or impressionable people.",
    "ru": "Вы широко известны в обществе смертных — возможно, как артист, писатель или спортсмен. Людям может просто нравиться, что их видят с вами. Это даёт всевозможные привилегии в обществе смертных, но теперь, когда вы больше не живы, может привлекать нежелательное внимание. Главное оружие славы — способность влиять на общественное мнение, что постоянно доказывают современные СМИ. Слава не всегда связана с развлечениями: известностью обладают и чудовищный преступник на громком процессе, и законодатель, и учёный, совершивший популярное открытие.</p>\n<p>Эта Предыстория — палка о двух концах. Вы, конечно, можете пользоваться привилегиями своего положения — лучшие места, приглашения на мероприятия, куда иначе не попасть, встречи с элитой, — но иногда вас узнают, когда вам этого совсем не хочется. Зато враги не могут просто заставить вас исчезнуть, не подняв лишнего шума, а охотиться в людных местах вам гораздо проще: люди сами тянутся к вам (снижайте сложность бросков охоты на один за каждую точку Славы). Кроме того, Рассказчик может разрешить снижать сложность некоторых Социальных бросков против особенно впечатлительных или ослеплённых звёздностью людей."
   },
   "dots": [
    {
     "en": "You’re known to a select subculture — local club-goers, industry bloggers, or the Park Avenue set, for instance.",
     "ru": "Вас знают в узкой субкультуре — например, местные завсегдатаи клубов, отраслевые блогеры или светская публика Парк-авеню."
    },
    {
     "en": "Random people start to recognize your face; you’re a minor celebrity such as a small-time criminal or a local news anchor.",
     "ru": "Случайные люди начинают узнавать ваше лицо; вы мелкая знаменитость вроде мелкого преступника или ведущего местных новостей."
    },
    {
     "en": "You have greater renown; perhaps you’re a senator or an entertainer who regularly gets hundreds of thousands of YouTube hits.",
     "ru": "Вы известнее; возможно, вы сенатор или артист, чьи видео регулярно набирают сотни тысяч просмотров."
    },
    {
     "en": "A full-blown celebrity; your name is often recognized by the average person on the street.",
     "ru": "Настоящая знаменитость; ваше имя часто знает обычный прохожий."
    },
    {
     "en": "You’re a household word. People name their children after you.",
     "ru": "Ваше имя у всех на устах. Люди называют в вашу честь детей."
    }
   ]
  },
  "generation": {
   "name": {
    "en": "Generation",
    "ru": "Поколение"
   },
   "short": {
    "en": "How far removed from Caine the character is.",
    "ru": "Насколько далеко персонаж отстоит от Каина."
   },
   "text": {
    "en": "This Background represents your Generation: the purity of your blood, and your proximity to the First Vampire. A high Generation rating may represent a powerful sire or a decidedly dangerous taste for diablerie. If you don’t take any dots in this Trait, you begin play as a Thirteenth Generation vampire. See <a href=\"#vitals/generation\">the Generation chart</a> for further information.",
    "ru": "Эта Предыстория отражает ваше Поколение — чистоту вашей крови и близость к Первому Вампиру. Высокая оценка может означать могущественного сира или весьма опасную тягу к диаблери. Если вы не берёте точек в этой Характеристике, вы начинаете игру вампиром Тринадцатого Поколения. Подробнее — в <a href=\"#vitals/generation\">таблице Поколений</a>."
   },
   "dots": [
    {
     "en": "Twelfth Generation: 11 blood pool, can spend 1 blood point per turn",
     "ru": "Двенадцатое Поколение: запас крови 11, можно тратить 1 пункт крови за ход"
    },
    {
     "en": "Eleventh Generation: 12 blood pool, can spend 1 blood point per turn",
     "ru": "Одиннадцатое Поколение: запас крови 12, можно тратить 1 пункт крови за ход"
    },
    {
     "en": "Tenth Generation: 13 blood pool, can spend 1 blood point per turn",
     "ru": "Десятое Поколение: запас крови 13, можно тратить 1 пункт крови за ход"
    },
    {
     "en": "Ninth Generation: 14 blood pool, can spend 2 blood points per turn",
     "ru": "Девятое Поколение: запас крови 14, можно тратить 2 пункта крови за ход"
    },
    {
     "en": "Eighth Generation: 15 blood pool, can spend 3 blood points per turn",
     "ru": "Восьмое Поколение: запас крови 15, можно тратить 3 пункта крови за ход"
    }
   ]
  },
  "herd": {
   "name": {
    "en": "Herd",
    "ru": "Стадо"
   },
   "short": {
    "en": "The vessels to which the character has free and safe access.",
    "ru": "Сосуды, к которым у персонажа есть свободный и безопасный доступ."
   },
   "pool": true,
   "text": {
    "en": "You have built a group of mortals from whom you can feed without fear. A herd may take many forms, from circles of kinky clubgoers to actual cults built around you as a god-figure. In addition to providing nourishment, your herd might come in handy for minor tasks, though they are typically not very controllable, closely connected to you, or particularly skilled (for more effective pawns, purchase Allies or Retainers). Your Herd rating adds dice to your rolls for hunting.</p>\n<p>Players may purchase pooled Herd with Background points.",
    "ru": "Вы собрали группу смертных, которыми можете питаться без опаски. Стадо может принимать самые разные формы — от кружков клубных извращенцев до настоящих культов, где вы — божество. Помимо пропитания, стадо может пригодиться для мелких поручений, хотя обычно оно плохо управляемо, не слишком тесно с вами связано и не особенно умело (для более полезных пешек берите Союзников или Слуг). Оценка Стада добавляет кубики к броскам охоты.</p>\n<p>Игроки могут покупать общее Стадо точками Предысторий."
   },
   "dots": [
    {
     "en": "Three vessels",
     "ru": "Три сосуда"
    },
    {
     "en": "Seven vessels",
     "ru": "Семь сосудов"
    },
    {
     "en": "15 vessels",
     "ru": "15 сосудов"
    },
    {
     "en": "30 vessels",
     "ru": "30 сосудов"
    },
    {
     "en": "60 vessels",
     "ru": "60 сосудов"
    }
   ]
  },
  "influence": {
   "name": {
    "en": "Influence",
    "ru": "Влияние"
   },
   "short": {
    "en": "The character’s political power within mortal society.",
    "ru": "Политическая власть персонажа в обществе смертных."
   },
   "pool": true,
   "text": {
    "en": "You have pull in the mortal community, whether through wealth, prestige, political office, blackmail, or supernatural manipulation. Kindred with high Influence can sway, and in rare cases even control, the political and social processes of human society. Influence represents the sum of your opinion- or policy-swaying power in your community, particularly among the police and bureaucracy. In some cases, cultivating Influence is a path to generating Resources.</p>\n<p>Some rolls may require you to use Influence in place of an Ability, particularly when attempting to sway minor bureaucrats. It’s easier to institute sweeping changes on a local level than a worldwide scale (e.g., having an “abandoned” building demolished is relatively easy, while starting a war is a bit more difficult).</p>\n<p>Influence can be used with pooled Background points.",
    "ru": "У вас есть вес в обществе смертных — благодаря богатству, престижу, должности, шантажу или сверхъестественному воздействию. Сородичи с высоким Влиянием могут склонять в нужную сторону, а в редких случаях и контролировать политические и общественные процессы человеческого общества. Влияние отражает вашу общую способность влиять на мнения и решения в вашем сообществе, особенно в полиции и бюрократии. Иногда развитие Влияния становится путём к получению Ресурсов.</p>\n<p>Некоторые броски могут требовать Влияния вместо Способности, особенно при попытках повлиять на мелких чиновников. Проводить масштабные перемены на местном уровне проще, чем в мировом масштабе (например, добиться сноса «заброшенного» здания сравнительно легко, а развязать войну — несколько труднее).</p>\n<p>Влияние можно объединять с другими членами котерии."
   },
   "dots": [
    {
     "en": "Moderately influential; a factor in city politics",
     "ru": "Умеренно влиятелен; фактор в городской политике"
    },
    {
     "en": "Well-connected; a force in state politics",
     "ru": "Хорошие связи; сила в политике штата"
    },
    {
     "en": "Position of influence; a factor in regional politics",
     "ru": "Влиятельное положение; фактор в региональной политике"
    },
    {
     "en": "Broad personal power; a force in national politics",
     "ru": "Обширная личная власть; сила в национальной политике"
    },
    {
     "en": "Vastly influential; a factor in global politics",
     "ru": "Огромное влияние; фактор в мировой политике"
    }
   ]
  },
  "mentor": {
   "name": {
    "en": "Mentor",
    "ru": "Наставник"
   },
   "short": {
    "en": "The Kindred patron who advises and supports the character.",
    "ru": "Покровитель-Сородич, который советует персонажу и поддерживает его."
   },
   "text": {
    "en": "This Trait represents a Kindred or group of Kindred who looks out for you, offering guidance or aid once in a while. A mentor may be powerful, but his power need not be direct. Depending on the number of dots in this Background, your mentor might be nothing more than a vampire with a remarkable information network, or might be a centuries-old creature with tremendous influence and supernatural power. He may offer advice, speak to the Prince or Archbishop on your behalf, steer other elders clear of you, or warn you when you’re walking into situations you don’t understand.</p>\n<p>Most often your mentor is your sire, but it could well be any Cainite with an interest in your wellbeing. A high Mentor rating could even represent a group of like-minded vampires, such as the elders of the city’s Tremere chantry or a Black Hand cell.</p>\n<p>Bear in mind that this Trait isn’t a “Get out of Jail Free” card. Your mentor won’t necessarily arrive like the cavalry whenever you’re endangered (and if she does, you’re likely to lose a dot or more in this Background after rousing her ire). What’s more, she might occasionally expect something in return for her patronage, which can lead to a number of interesting stories. A mentor typically remains aloof, giving you useful information or advice out of camaraderie, but will abandon you without a thought if you prove an unworthy or troublesome protégé.",
    "ru": "Эта Характеристика отражает Сородича или группу Сородичей, которые присматривают за вами, время от времени давая совет или помогая. Наставник может быть могущественным, но его власть не обязательно прямая. В зависимости от количества точек ваш наставник может быть просто вампиром с выдающейся сетью осведомителей или многовековым созданием с огромным влиянием и сверхъестественной силой. Он может дать совет, замолвить за вас слово перед Князем или Архиепископом, отвадить от вас других старейшин или предупредить, когда вы ввязываетесь в то, чего не понимаете.</p>\n<p>Чаще всего наставник — ваш сир, но им может быть любой Каинит, заинтересованный в вашем благополучии. Высокая оценка Наставника может даже означать группу единомышленников — например, старейшин городской капеллы Тремеров или ячейку Чёрной Руки.</p>\n<p>Помните: эта Характеристика — не карточка «Бесплатно выйти из тюрьмы». Наставник не обязательно примчится, как кавалерия, всякий раз, когда вам грозит опасность (а если примчится, вы, скорее всего, потеряете точку-другую этой Предыстории, навлёкши его гнев). Более того, иногда он может ждать чего-то в ответ за своё покровительство, что может привести к множеству интересных историй. Обычно наставник держится отстранённо, делясь полезными сведениями или советами по-приятельски, но не задумываясь бросит вас, если вы окажетесь недостойным или хлопотным протеже."
   },
   "dots": [
    {
     "en": "Mentor is an ancilla of little influence, or a Ductus or Pack Priest.",
     "ru": "Наставник — малоприметная анцилла, Дуктор или Священник стаи."
    },
    {
     "en": "Mentor is respected: an elder or highly-decorated veteran, for instance.",
     "ru": "Наставник уважаем: например, старейшина или прославленный ветеран."
    },
    {
     "en": "Mentor is heavily influential, such as a member of the Primogen or a Bishop.",
     "ru": "Наставник весьма влиятелен — например, Примоген или Епископ."
    },
    {
     "en": "Mentor has a great deal of power over the city: a Prince or Archbishop, for example.",
     "ru": "У наставника большая власть над городом: например, это Князь или Архиепископ."
    },
    {
     "en": "Mentor is extraordinarily powerful, perhaps even a Justicar or Cardinal.",
     "ru": "Наставник необычайно могущественен — возможно, даже Юстициар или Кардинал."
    }
   ]
  },
  "resources": {
   "name": {
    "en": "Resources",
    "ru": "Ресурсы"
   },
   "short": {
    "en": "Wealth, belongings, and income.",
    "ru": "Богатство, имущество и доход."
   },
   "pool": true,
   "text": {
    "en": "Resources are valuable goods whose disposition your character controls. These assets may be actual cash, but as this Background increases, they’re more likely to be investments, property, or earning capital of some sort — land, industrial assets, stocks and bonds, commercial inventories, criminal infrastructure, contraband, even taxes or tithes. Remember that vampires don’t need to arrange for any food except blood and their actual needs (as opposed to wants) for shelter are very easily accommodated. Resources for vampires go mostly to pay for luxuries and the associated expenses of developing and maintaining Status, Influence, and other Backgrounds. A character with no dots in Resources may have enough clothing and supplies to get by, or she may be destitute and squatting in a refrigerator box under an overpass.</p>\n<p>You receive a basic allowance each month based on your rating, so be certain to detail exactly where this money comes from, be it a job, trust fund or dividends. (Storytellers, decide for your locality and any relevant time period what an appropriate amount of cash this monthly allowance is.) After all, a Kindred’s fortune may well run out over the course of the chronicle, depending on how well he maintains it. You can also sell your less liquid resources if you need the cash, but this can take weeks or even months, depending on what exactly you’re trying to sell. Art buyers don’t just pop out of the woodwork, after all.</p>\n<p>Players may purchase Resources for their characters with pooled Background points.",
    "ru": "Ресурсы — ценности, которыми распоряжается ваш персонаж. Это могут быть наличные, но с ростом этой Предыстории скорее вложения, недвижимость или иной приносящий доход капитал: земля, промышленные активы, акции и облигации, товарные запасы, преступная инфраструктура, контрабанда, даже налоги или десятина. Помните, что вампирам не нужна никакая еда, кроме крови, а их реальные потребности (в отличие от желаний) в жилье удовлетворить очень легко. Ресурсы вампира уходят в основном на роскошь и сопутствующие расходы на развитие и поддержание Статуса, Влияния и других Предысторий. У персонажа без точек Ресурсов может хватать одежды и вещей, чтобы как-то перебиваться, а может, он нищий и ночует в коробке из-под холодильника под эстакадой.</p>\n<p>Каждый месяц вы получаете базовое содержание в зависимости от оценки, поэтому обязательно уточните, откуда эти деньги — работа, трастовый фонд или дивиденды. (Рассказчики, решите для своей местности и эпохи, какая сумма уместна для такого содержания.) Ведь состояние Сородича вполне может иссякнуть по ходу хроники — смотря как он его поддерживает. При нужде в деньгах вы можете продать менее ликвидные активы, но это может занять недели или даже месяцы — смотря что вы пытаетесь продать. Покупатели предметов искусства, в конце концов, не появляются из ниоткуда.</p>\n<p>Игроки могут покупать Ресурсы персонажам общими точками Предысторий."
   },
   "dots": [
    {
     "en": "Sufficient. You can maintain a typical residence in the style of the working class with stability, even if spending sprees come seldom.",
     "ru": "Достаточно. Вы можете стабильно содержать обычное жильё в стиле рабочего класса, хотя траты напропалую бывают редко."
    },
    {
     "en": "Moderate. You can display yourself as a member in good standing of the middle class, with the occasional gift and indulgence seemly for a person of even higher station. You can maintain a servant or hire specific help as necessary. A fraction of your resources are available in cash, readily portable property (like jewelry or furniture), and other valuables (such as a car or modest home) that let you maintain a standard of living at the one-dot level wherever you happen to be, for up to six months.",
     "ru": "Умеренно. Вы можете показывать себя добропорядочным представителем среднего класса, иногда позволяя себе подарки и излишества, уместные даже для людей повыше положением. Вы можете содержать слугу или нанимать помощников по необходимости. Часть ваших средств доступна наличными, в легко переносимом имуществе (украшениях или мебели) и других ценностях (машине или скромном доме), которые позволяют где бы вы ни были поддерживать уровень жизни одной точки до шести месяцев."
    },
    {
     "en": "Comfortable. You are a prominent and established member of your community, with land and an owned dwelling, and you have a reputation that lets you draw on credit at very generous terms. You likely have more tied up in equity and property than you do in ready cash. You can maintain a one-dot quality of existence wherever you are without difficulty, for as long as you choose.",
     "ru": "Комфортно. Вы видный и уважаемый член общества, с землёй и собственным жильём, и ваша репутация позволяет брать кредиты на очень выгодных условиях. Скорее всего, в акциях и недвижимости у вас больше, чем наличными. Вы без труда поддерживаете уровень жизни одной точки где угодно и сколько угодно."
    },
    {
     "en": "Wealthy. You rarely touch cash, as most of your assets exist in tangible forms that are themselves more valuable and stable than paper money. You hold more wealth than many of your local peers (if they can be called such a thing). When earning your Resources doesn’t enjoy your usual degree of attention, you can maintain a three-dot existence for up to a year, and a two-dot existence indefinitely.",
     "ru": "Богато. Вы редко держите в руках наличные: большая часть ваших активов существует в материальной форме, которая сама по себе ценнее и надёжнее бумажных денег. У вас больше богатства, чем у многих местных ровней (если их можно так назвать). Даже если зарабатыванию Ресурсов вы уделяете меньше внимания, чем обычно, вы можете поддерживать уровень жизни трёх точек до года, а двух точек — бессрочно."
    },
    {
     "en": "Extremely Wealthy. You are the model to which others strive to achieve, at least in the popular mind. Television shows, magazine spreads, and gossip websites speculate about your clothing, the appointments of your numerous homes, and the luxury of your modes of transportation. You have vast and widely distributed assets, perhaps tied to the fates of nations, each with huge staffs and connections to every level of society through a region. You travel with a minimum of three-dot comforts, more with a little effort. Corporations and governments sometimes come to you to buy into stocks or bond programs.",
     "ru": "Чрезвычайно богато. Вы — образец, к которому стремятся другие, по крайней мере в глазах публики. Телешоу, журнальные развороты и сайты сплетен обсуждают вашу одежду, обстановку ваших многочисленных домов и роскошь ваших средств передвижения. У вас огромные и широко рассредоточенные активы, возможно, связанные с судьбами государств, каждый с большим штатом и связями на всех уровнях общества в регионе. Вы путешествуете с комфортом не ниже трёх точек, а приложив немного усилий — и выше. Корпорации и правительства порой приходят к вам, предлагая вложиться в акции или облигации."
    }
   ]
  },
  "retainers": {
   "name": {
    "en": "Retainers",
    "ru": "Слуги"
   },
   "short": {
    "en": "Followers, guards, and servants.",
    "ru": "Последователи, охрана и прислуга."
   },
   "pool": true,
   "text": {
    "en": "Not precisely Allies or Contacts, your retainers are servants, assistants, or other people who are your loyal and steadfast companions. Many vampires’ servants are ghouls — their supernatural powers and blood bond-enforced loyalty make them the servants of choice. Retainers may also be people whom you’ve repeatedly Dominated until they have no free will left, or followers so enthralled with your Presence that their loyalty borders on blind fanaticism. Some vampires, particularly those with the Animalism Discipline, use animal ghouls as retainers.</p>\n<p>You must maintain some control over your retainers, whether through a salary, the gift of your vitae, or the use of Disciplines. Retainers are never “blindly loyal no matter what” — if you treat them poorly without exercising strict control, they might well turn on you.</p>\n<p>Retainers may be useful, but they should never be flawless. A physically powerful ghoul might be rebellious, inconveniently dull-witted, or lacking in practical skills. A loyal manservant might be physically weak or possess no real personal initiative or creativity. This Background isn’t an excuse to craft an unstoppable bodyguard or pet assassin — it’s a method to bring more fully-developed characters into the chronicle, as well as to reflect the followers for which the Kindred are notorious. Generally, retainers are more like Renfield than Anita Blake. (If the player and Storyteller agree, a player may create a more competent single Retainer by combining more points in this Background, putting more eggs in one basket, as the saying goes.)</p>\n<p>Players can spend pooled Background points on Retainers.",
    "ru": "Не совсем Союзники и не Связи, ваши слуги — прислуга, помощники или другие люди, которые преданы вам и неизменно вас сопровождают. Многие вампиры держат в слугах гулей: их сверхъестественные способности и преданность, скреплённая Узами Крови, делают их предпочтительными слугами. Слугами могут быть и люди, которых вы столько раз подвергали Доминированию, что у них не осталось свободной воли, или последователи, так очарованные вашим Присутствием, что их преданность граничит со слепым фанатизмом. Некоторые вампиры, особенно владеющие Анимализмом, держат в слугах животных-гулей.</p>\n<p>Вы должны поддерживать определённый контроль над слугами — жалованьем, даром своей виты или Дисциплинами. Слуги никогда не бывают «слепо преданными несмотря ни на что»: если вы плохо с ними обращаетесь, не держа их в строгой узде, они вполне могут обернуться против вас.</p>\n<p>Слуги могут быть полезны, но безупречными они быть не должны. Физически сильный гуль может быть строптивым, досадно туповатым или неумелым в практических делах. Преданный дворецкий может быть физически слаб или лишён инициативы и творческой жилки. Эта Предыстория — не повод создать неудержимого телохранителя или ручного убийцу, а способ ввести в хронику более полноценных персонажей и отразить свиту, которой славятся Сородичи. Как правило, слуги больше похожи на Ренфилда, чем на Аниту Блейк. (Если игрок и Рассказчик согласны, игрок может создать одного более способного слугу, вложив в него больше точек этой Предыстории, — как говорится, сложив все яйца в одну корзину.)</p>\n<p>Игроки могут тратить на Слуг общие точки Предысторий."
   },
   "dots": [
    {
     "en": "One retainer",
     "ru": "Один слуга"
    },
    {
     "en": "Two retainers",
     "ru": "Двое слуг"
    },
    {
     "en": "Three retainers",
     "ru": "Трое слуг"
    },
    {
     "en": "Four retainers",
     "ru": "Четверо слуг"
    },
    {
     "en": "Five retainers",
     "ru": "Пятеро слуг"
    }
   ]
  },
  "rituals": {
   "name": {
    "en": "Rituals",
    "ru": "Ритуалы"
   },
   "short": {
    "en": "How many ritae the Cainite knows and can perform.",
    "ru": "Сколько ритаэ Каинит знает и может провести."
   },
   "sabbat": true,
   "text": {
    "en": "This Background is for Sabbat characters only.</p>\n<p>You know the ritae and rituals of the Sabbat, and you can enact many of them. This Background is vital to being a Pack Priest — without this Background, ritae will not function. This Background is actually a supernatural investment, drawing on the magic of the eldest Tzimisce sorcerers. Sabbat vampires who are not their pack’s priests should have an outstanding reason for acquiring this Background, as Pack Priests are loath to share their secrets with more secular members of the Sect. Some example rituals include the <a href=\"glossary.html#vaulderie\">Vaulderie</a>.",
    "ru": "Эта Предыстория только для персонажей Шабаша.</p>\n<p>Вы знаете ритаэ и ритуалы Шабаша и можете проводить многие из них. Эта Предыстория жизненно необходима Священнику стаи: без неё ритаэ не действуют. Эта Предыстория на самом деле — сверхъестественная инвеститура, опирающаяся на магию древнейших чародеев-Цимисхов. У вампиров Шабаша, не являющихся Священниками своих стай, должна быть веская причина обзавестись этой Предысторией: Священники неохотно делятся своими тайнами с более мирскими членами Секты. Один из примеров ритуалов — <a href=\"glossary.html#vaulderie\">Валдери</a>."
   },
   "dots": [
    {
     "en": "You know a few of the auctoritas ritae (your choice).",
     "ru": "Вы знаете несколько ритаэ auctoritas (на ваш выбор)."
    },
    {
     "en": "You know some of the auctoritas ritae (your choice) and a few ignoblis ritae (your choice).",
     "ru": "Вы знаете некоторые ритаэ auctoritas (на ваш выбор) и несколько ритаэ ignoblis (на ваш выбор)."
    },
    {
     "en": "You know all of the auctoritas ritae and some ignoblis ritae (your choice). Also, you may create your own ignoblis ritae, given enough time (consult your Storyteller for development time and game effects).",
     "ru": "Вы знаете все ритаэ auctoritas и некоторые ритаэ ignoblis (на ваш выбор). Кроме того, при достаточном времени вы можете создавать собственные ритаэ ignoblis (о сроках разработки и игровых эффектах договоритесь с Рассказчиком)."
    },
    {
     "en": "You know all the auctoritas ritae and many ignoblis ritae (your choice). You may create your own ignoblis ritae, given enough time (consult your Storyteller for development time and game effects). You are also familiar with the functions of numerous regional and pack-specific ignoblis ritae, even if you cannot perform them.",
     "ru": "Вы знаете все ритаэ auctoritas и многие ритаэ ignoblis (на ваш выбор). При достаточном времени вы можете создавать собственные ритаэ ignoblis (о сроках разработки и игровых эффектах договоритесь с Рассказчиком). Кроме того, вы знаете, для чего служат многие местные ритаэ ignoblis и ритаэ отдельных стай, даже если не можете их провести."
    },
    {
     "en": "You know all the auctoritas ritae and dozens of ignoblis ritae (your choice). You may create your own ignoblis ritae, given enough time (consult your Storyteller for development time and game effects). You are also familiar with the functions of almost all regional and pack-specific ignoblis ritae, even if you cannot perform them; if it’s been written down or passed around in lore, you’ve heard of it.",
     "ru": "Вы знаете все ритаэ auctoritas и десятки ритаэ ignoblis (на ваш выбор). При достаточном времени вы можете создавать собственные ритаэ ignoblis (о сроках разработки и игровых эффектах договоритесь с Рассказчиком). Кроме того, вы знаете, для чего служат почти все местные ритаэ ignoblis и ритаэ отдельных стай, даже если не можете их провести; если что-то записано или передаётся в преданиях, вы об этом слышали."
    }
   ]
  },
  "status": {
   "name": {
    "en": "Status",
    "ru": "Статус"
   },
   "short": {
    "en": "The character’s standing in undead society.",
    "ru": "Положение персонажа в обществе не-мёртвых."
   },
   "text": {
    "en": "You have something of a reputation and standing (earned or unearned) within the local community of Kindred. Status among Camarilla society is as often derived from your sire’s status and the respect due your particular bloodline as it is by personal achievement. Among the Sabbat, status is more likely to stem from the reputation of your pack or the zeal of your outlook. Elders are known for having little respect for their juniors; this Background can mitigate that somewhat.</p>\n<p>High status within the Camarilla does not transfer to Sabbat society (and will most likely make you a notorious target for your Sect’s rivals), and vice versa. Similarly, Autarkis generally have zero Status, unless they have somehow garnered so much power and attention that they are considered forces to be reckoned with. You may have occasion to roll your Status in conjunction with a Social Trait; this reflects the positive effects of your prestige.</p>\n<p>Note that Caitiff characters may not purchase Status during character creation. Caitiff are the lowest of the low, and any respect they achieve must be earned during the course of the chronicle.",
    "ru": "У вас есть определённая репутация и положение (заслуженные или нет) среди местных Сородичей. Статус в Камарилье так же часто основан на статусе вашего сира и уважении к вашей линии крови, как и на личных достижениях. В Шабаше статус скорее происходит от репутации вашей стаи или пылкости ваших убеждений. Старейшины известны тем, что не слишком уважают младших; эта Предыстория может отчасти это смягчить.</p>\n<p>Высокий статус в Камарилье не переносится в общество Шабаша (и скорее всего сделает вас печально известной мишенью для соперников вашей Секты), и наоборот. Точно так же у Автаркисов обычно нулевой Статус, если только они каким-то образом не набрали столько силы и внимания, что с ними приходится считаться. Иногда вам может понадобиться бросить Статус вместе с Социальной Характеристикой — это отражает благотворное действие вашего престижа.</p>\n<p>Учтите: Каитиффы не могут покупать Статус при создании персонажа. Каитиффы — низшие из низших, и любое уважение им придётся заслужить по ходу хроники."
   },
   "dots": [
    {
     "en": "Known: a neonate/Pack Priest",
     "ru": "Известен: неонат/Священник стаи"
    },
    {
     "en": "Respected: an ancilla/respected Ductus",
     "ru": "Уважаем: анцилла/уважаемый Дуктор"
    },
    {
     "en": "Influential: an elder/Templar",
     "ru": "Влиятелен: старейшина/Тамплиер"
    },
    {
     "en": "Powerful: a member of the Primogen/a Bishop",
     "ru": "Могущественен: Примоген/Епископ"
    },
    {
     "en": "Luminary: a Prince/Archbishop",
     "ru": "Светило: Князь/Архиепископ"
    }
   ]
  }
 },
 "virtues": {
  "conscience": {
   "name": {
    "en": "Conscience",
    "ru": "Совесть"
   },
   "alt": {
    "en": "Conviction",
    "ru": "Убеждённость"
   },
   "text": {
    "en": "Conscience is a Trait that allows characters to evaluate their conduct with relation to what is “right” and “wrong.” A character’s moral judgment with Conscience stems from her attitude and outlook. Conscience is what prevents a vampire from succumbing to the Beast, by defining the Beast’s urges as unacceptable.</p>\n<p>Conscience factors into the difficulty of many rolls to avoid committing a transgression. Additionally, Conscience determines whether or not a character loses Humanity by committing acts that do not uphold her moral code. A character with a high Conscience rating feels remorse for transgressions, while a character with a lower Conscience may be more callous or ethically lax.</p>\n<p>Some vampires replace the Conscience Virtue with the Virtue of Conviction; unless your Storyteller tells you it’s OK to do this, assume Conscience is used.",
    "ru": "Совесть — Характеристика, позволяющая персонажу оценивать своё поведение с точки зрения «правильного» и «неправильного». Нравственное суждение персонажа через Совесть вытекает из его взглядов и мировоззрения. Именно Совесть не даёт вампиру поддаться Зверю, объявляя порывы Зверя недопустимыми.</p>\n<p>Совесть влияет на сложность многих бросков, чтобы удержаться от проступка. Кроме того, Совесть определяет, теряет ли персонаж Человечность, совершая поступки, противоречащие его нравственному кодексу. Персонаж с высокой Совестью раскаивается в проступках, а персонаж с низкой может быть черствее или менее разборчив в средствах.</p>\n<p>Некоторые вампиры заменяют Совесть Добродетелью Убеждённости; если Рассказчик не скажет, что это допустимо, считайте, что используется Совесть."
   },
   "dots": [
    {
     "en": "Uncaring",
     "ru": "Безразличный"
    },
    {
     "en": "Normal",
     "ru": "Обычный"
    },
    {
     "en": "Ethical",
     "ru": "Нравственный"
    },
    {
     "en": "Righteous",
     "ru": "Праведный"
    },
    {
     "en": "Remorseful",
     "ru": "Совестливый"
    }
   ]
  },
  "self-control": {
   "name": {
    "en": "Self-Control",
    "ru": "Самоконтроль"
   },
   "alt": {
    "en": "Instinct",
    "ru": "Инстинкт"
   },
   "text": {
    "en": "Self-Control defines a character’s discipline and mastery over the Beast. Characters with high Self-Control rarely succumb to emotional urges, and are thus able to restrain their darker sides more readily than characters with low Self-Control.</p>\n<p>Self-Control comes into play when a character faces her Beast in the form of frenzy. Self-Control allows the character to resist the frenzy. Note: A character may never roll more dice to resist or control a frenzy than she has in her blood pool — it’s hard to deny the Beast when one’s mind clouds with hunger.</p>\n<p>As with Conscience, Self-Control can be replaced, in this case by the Virtue of Instinct. Again, unless the Storyteller specifically says it’s all right to do so, assume Self-Control is used.",
    "ru": "Самоконтроль определяет дисциплину персонажа и его власть над Зверем. Персонажи с высоким Самоконтролем редко поддаются эмоциональным порывам и потому сдерживают свою тёмную сторону лучше, чем персонажи с низким.</p>\n<p>Самоконтроль вступает в игру, когда персонаж сталкивается со своим Зверем в форме Безумия. Самоконтроль позволяет персонажу сопротивляться Безумию. Примечание: персонаж никогда не может бросать на сопротивление Безумию или его контроль больше кубиков, чем у него пунктов в запасе крови, — трудно противостоять Зверю, когда разум затуманен голодом.</p>\n<p>Как и Совесть, Самоконтроль может быть заменён — в данном случае Добродетелью Инстинкта. И снова: если Рассказчик прямо не скажет, что это допустимо, считайте, что используется Самоконтроль."
   },
   "dots": [
    {
     "en": "Unstable",
     "ru": "Неуравновешенный"
    },
    {
     "en": "Normal",
     "ru": "Обычный"
    },
    {
     "en": "Temperate",
     "ru": "Умеренный"
    },
    {
     "en": "Hardened",
     "ru": "Закалённый"
    },
    {
     "en": "Total self-mastery",
     "ru": "Полное самообладание"
    }
   ]
  },
  "courage": {
   "name": {
    "en": "Courage",
    "ru": "Смелость"
   },
   "text": {
    "en": "All characters have a Courage Trait, regardless of the Path they follow. Courage is the quality that allows characters to stand in the face of fear or daunting adversity. It is bravery, mettle, and stoicism combined. A character with high Courage meets her fears head-on, while a character of lesser Courage may flee in terror.</p>\n<p>Kindred use the Courage Virtue when faced with circumstances they endemically dread: fire, sunlight, True Faith. Courage is also used to resist Rötschreck, the Red Fear.",
    "ru": "Смелость есть у всех персонажей, какому бы Пути они ни следовали. Смелость — качество, позволяющее персонажу стоять перед лицом страха или устрашающих невзгод. Это сочетание храбрости, твёрдости духа и стойкости. Персонаж с высокой Смелостью встречает свои страхи лицом к лицу, а персонаж с низкой может в ужасе бежать.</p>\n<p>Сородичи используют Смелость, сталкиваясь с тем, чего они страшатся по самой своей природе: с огнём, солнечным светом, Истинной Верой. Смелость также используется, чтобы противостоять Рётшреку — Красному Страху."
   },
   "dots": [
    {
     "en": "Timid",
     "ru": "Боязливый"
    },
    {
     "en": "Normal",
     "ru": "Обычный"
    },
    {
     "en": "Bold",
     "ru": "Смелый"
    },
    {
     "en": "Resolute",
     "ru": "Стойкий"
    },
    {
     "en": "Heroic",
     "ru": "Героический"
    }
   ]
  }
 },
 "willpowerLevels": [
  {
   "en": "Spineless",
   "ru": "Бесхребетный"
  },
  {
   "en": "Weak",
   "ru": "Слабый"
  },
  {
   "en": "Unassertive",
   "ru": "Неуверенный"
  },
  {
   "en": "Diffident",
   "ru": "Робкий"
  },
  {
   "en": "Certain",
   "ru": "Уверенный"
  },
  {
   "en": "Confident",
   "ru": "Самоуверенный"
  },
  {
   "en": "Determined",
   "ru": "Решительный"
  },
  {
   "en": "Controlled",
   "ru": "Сдержанный"
  },
  {
   "en": "Iron-willed",
   "ru": "Железная воля"
  },
  {
   "en": "Unshakable",
   "ru": "Непоколебимый"
  }
 ],
 "health": [
  {
   "name": {
    "en": "Bruised",
    "ru": "Задет"
   },
   "penalty": {
    "en": "0",
    "ru": "0"
   },
   "text": {
    "en": "Character is only bruised and suffers no dice pool penalties due to damage.",
    "ru": "Персонаж только в ушибах и не получает штрафов к пулу кубиков из-за урона."
   }
  },
  {
   "name": {
    "en": "Hurt",
    "ru": "Ранен"
   },
   "penalty": {
    "en": "-1",
    "ru": "-1"
   },
   "text": {
    "en": "Character is superficially hurt and suffers no movement hindrance.",
    "ru": "Персонаж поверхностно ранен; передвижению это не мешает."
   }
  },
  {
   "name": {
    "en": "Injured",
    "ru": "Травмирован"
   },
   "penalty": {
    "en": "-1",
    "ru": "-1"
   },
   "text": {
    "en": "Character suffers minor injuries and movement is mildly inhibited (halve maximum running speed).",
    "ru": "Персонаж получил лёгкие травмы, передвижение немного затруднено (максимальная скорость бега вдвое меньше)."
   }
  },
  {
   "name": {
    "en": "Wounded",
    "ru": "Изранен"
   },
   "penalty": {
    "en": "-2",
    "ru": "-2"
   },
   "text": {
    "en": "Character suffers significant damage and may not run (though he may still walk). At this level, a character may only move or attack; he always loses dice when moving and attacking in the same turn.",
    "ru": "Персонаж серьёзно повреждён и не может бегать (хотя ещё может идти). На этом уровне персонаж может либо двигаться, либо атаковать; если он двигается и атакует в один ход, он всегда теряет кубики."
   }
  },
  {
   "name": {
    "en": "Mauled",
    "ru": "Искалечен"
   },
   "penalty": {
    "en": "-2",
    "ru": "-2"
   },
   "text": {
    "en": "Character is badly injured and may only hobble about (3 metres per turn).",
    "ru": "Персонаж тяжело ранен и может лишь ковылять (3 метра за ход)."
   }
  },
  {
   "name": {
    "en": "Crippled",
    "ru": "Обездвижен"
   },
   "penalty": {
    "en": "-5",
    "ru": "-5"
   },
   "text": {
    "en": "Character is catastrophically injured and may only crawl (1 metre per turn).",
    "ru": "Персонаж катастрофически изувечен и может только ползти (1 метр за ход)."
   }
  },
  {
   "name": {
    "en": "Incapacitated",
    "ru": "Недееспособен"
   },
   "penalty": {
    "en": "",
    "ru": ""
   },
   "text": {
    "en": "Character is incapable of movement and is likely unconscious. Incapacitated vampires with no blood in their bodies enter torpor.",
    "ru": "Персонаж не может двигаться и, скорее всего, без сознания. Недееспособные вампиры без крови в теле впадают в торпор."
   }
  },
  {
   "name": {
    "en": "Torpor",
    "ru": "Торпор"
   },
   "penalty": {
    "en": "",
    "ru": ""
   },
   "text": {
    "en": "Character enters a deathlike trance. He may do nothing, not even spend blood, until a certain period of time has passed.",
    "ru": "Персонаж впадает в подобный смерти транс. Он ничего не может делать, даже тратить кровь, пока не пройдёт определённое время."
   }
  },
  {
   "name": {
    "en": "Final Death",
    "ru": "Окончательная Смерть"
   },
   "penalty": {
    "en": "",
    "ru": ""
   },
   "text": {
    "en": "Character dies again, this time forever.",
    "ru": "Персонаж умирает снова — на этот раз навсегда."
   }
  }
 ],
 "generationNames": {
  "3": {
   "en": "Third",
   "ru": "Третье"
  },
  "4": {
   "en": "Fourth",
   "ru": "Четвёртое"
  },
  "5": {
   "en": "Fifth",
   "ru": "Пятое"
  },
  "6": {
   "en": "Sixth",
   "ru": "Шестое"
  },
  "7": {
   "en": "Seventh",
   "ru": "Седьмое"
  },
  "8": {
   "en": "Eighth",
   "ru": "Восьмое"
  },
  "9": {
   "en": "Ninth",
   "ru": "Девятое"
  },
  "10": {
   "en": "Tenth",
   "ru": "Десятое"
  },
  "11": {
   "en": "Eleventh",
   "ru": "Одиннадцатое"
  },
  "12": {
   "en": "Twelfth",
   "ru": "Двенадцатое"
  },
  "13": {
   "en": "Thirteenth",
   "ru": "Тринадцатое"
  },
  "14": {
   "en": "Fourteenth",
   "ru": "Четырнадцатое"
  },
  "15": {
   "en": "Fifteenth",
   "ru": "Пятнадцатое"
  }
 },
 "freebieCosts": [
  [
   {
    "en": "Attribute",
    "ru": "Атрибут"
   },
   {
    "en": "5 per dot",
    "ru": "5 за точку"
   }
  ],
  [
   {
    "en": "Ability",
    "ru": "Способность"
   },
   {
    "en": "2 per dot",
    "ru": "2 за точку"
   }
  ],
  [
   {
    "en": "Discipline",
    "ru": "Дисциплина"
   },
   {
    "en": "7 per dot",
    "ru": "7 за точку"
   }
  ],
  [
   {
    "en": "Background",
    "ru": "Предыстория"
   },
   {
    "en": "1 per dot",
    "ru": "1 за точку"
   }
  ],
  [
   {
    "en": "Virtue",
    "ru": "Добродетель"
   },
   {
    "en": "2 per dot",
    "ru": "2 за точку"
   }
  ],
  [
   {
    "en": "Humanity/Path",
    "ru": "Человечность/Путь"
   },
   {
    "en": "2 per dot",
    "ru": "2 за точку"
   }
  ],
  [
   {
    "en": "Willpower",
    "ru": "Сила Воли"
   },
   {
    "en": "1 per dot",
    "ru": "1 за точку"
   }
  ]
 ],
 "xpCosts": [
  [
   {
    "en": "New Ability",
    "ru": "Новая Способность"
   },
   {
    "en": "3",
    "ru": "3"
   }
  ],
  [
   {
    "en": "New Discipline",
    "ru": "Новая Дисциплина"
   },
   {
    "en": "10",
    "ru": "10"
   }
  ],
  [
   {
    "en": "New Path (Necromancy or Thaumaturgy)",
    "ru": "Новый Путь (Некромантия или Тауматургия)"
   },
   {
    "en": "7",
    "ru": "7"
   }
  ],
  [
   {
    "en": "Attribute",
    "ru": "Атрибут"
   },
   {
    "en": "current rating x 4",
    "ru": "текущая оценка x 4"
   }
  ],
  [
   {
    "en": "Ability",
    "ru": "Способность"
   },
   {
    "en": "current rating x 2",
    "ru": "текущая оценка x 2"
   }
  ],
  [
   {
    "en": "Clan Discipline",
    "ru": "Клановая Дисциплина"
   },
   {
    "en": "current rating x 5*",
    "ru": "текущая оценка x 5*"
   }
  ],
  [
   {
    "en": "Other Discipline",
    "ru": "Другая Дисциплина"
   },
   {
    "en": "current rating x 7*",
    "ru": "текущая оценка x 7*"
   }
  ],
  [
   {
    "en": "Secondary Path (Necromancy or Thaumaturgy)",
    "ru": "Вторичный Путь (Некромантия или Тауматургия)"
   },
   {
    "en": "current rating x 4",
    "ru": "текущая оценка x 4"
   }
  ],
  [
   {
    "en": "Virtue",
    "ru": "Добродетель"
   },
   {
    "en": "current rating x 2**",
    "ru": "текущая оценка x 2**"
   }
  ],
  [
   {
    "en": "Humanity or Path of Enlightenment",
    "ru": "Человечность или Путь Просвещения"
   },
   {
    "en": "current rating x 2",
    "ru": "текущая оценка x 2"
   }
  ],
  [
   {
    "en": "Willpower",
    "ru": "Сила Воли"
   },
   {
    "en": "current rating",
    "ru": "текущая оценка"
   }
  ]
 ],
 "humanity": {
  "sinsTitle": {
   "en": "Hierarchy of Sin — Humanity",
   "ru": "Иерархия Грехов — Человечность"
  },
  "sinsIntro": {
   "en": "Whenever a character commits a dubious act, see how that action relates to the hierarchy. If the action is at or below the level of the character’s Humanity rating, a roll is warranted: the player rolls Conscience (difficulty 8). With even one success the character loses no Humanity; on a failure she loses a point of Humanity; on a botch she loses a point of both Humanity and Conscience and gains a derangement. Paths of Enlightenment use Hierarchies of Sin as well, though their ideas of “sin” are different.",
   "ru": "Когда персонаж совершает сомнительный поступок, посмотрите, где он находится в иерархии. Если поступок на уровне Человечности персонажа или ниже, нужен бросок: игрок бросает Совесть (сложность 8). Даже при одном успехе персонаж не теряет Человечности; при провале он теряет пункт Человечности; при катастрофическом провале — по пункту Человечности и Совести и получает психоз. Пути Просвещения тоже используют Иерархии Грехов, хотя их представления о «грехе» иные."
  },
  "sins": [
   {
    "en": "Selfish thoughts",
    "ru": "Эгоистичные мысли"
   },
   {
    "en": "Minor selfish acts",
    "ru": "Мелкие эгоистичные поступки"
   },
   {
    "en": "Injury to another (accidental or otherwise)",
    "ru": "Причинение вреда другому (случайное или нет)"
   },
   {
    "en": "Theft",
    "ru": "Кража"
   },
   {
    "en": "Accidental violation (drinking a vessel dry out of starvation)",
    "ru": "Случайное насилие (выпить сосуд досуха от голода)"
   },
   {
    "en": "Intentional property damage",
    "ru": "Намеренная порча имущества"
   },
   {
    "en": "Impassioned violation (manslaughter, killing a vessel in frenzy)",
    "ru": "Насилие в порыве страсти (непредумышленное убийство, убийство сосуда в Безумии)"
   },
   {
    "en": "Planned violation (outright murder, savored exsanguination)",
    "ru": "Спланированное насилие (прямое убийство, смакуемое обескровливание)"
   },
   {
    "en": "Casual violation (thoughtless killing, feeding past satiation)",
    "ru": "Небрежное насилие (бездумное убийство, питание сверх насыщения)"
   },
   {
    "en": "Utter perversion or heinous acts",
    "ru": "Полное извращение или чудовищные поступки"
   }
  ],
  "bearingName": {
   "en": "Normalcy",
   "ru": "Обыденность"
  },
  "bearing": {
   "en": "The bearing modifier affects Social rolls for appearing normal and winning sympathy.",
   "ru": "Модификатор осанки влияет на Социальные броски, чтобы выглядеть нормальным и вызывать сочувствие."
  }
 },
 "derangements": {
  "bipolar-disorder": {
   "name": {
    "en": "Bipolar Disorder",
    "ru": "Биполярное расстройство"
   },
   "short": {
    "en": "Swings between crippling depression and relentless, manic energy.",
    "ru": "Метания между тяжёлой депрессией и неутомимой маниакальной энергией."
   },
   "text": [
    {
     "en": "Bipolar individuals suffer from severe mood swings, sometimes resulting from severe trauma or anxiety. Victims may be upbeat and confident one moment, then uncontrollably lethargic and pessimistic the next.",
     "ru": "Люди с биполярным расстройством страдают от резких перепадов настроения, иногда вызванных тяжёлой травмой или тревогой. Только что жертва была бодра и уверена в себе, а в следующий миг становится неудержимо вялой и мрачной."
    },
    {
     "en": "Kindred with this derangement are constantly on a hair trigger, never knowing when the next mood swing will strike. Whenever the vampire fails a task, the Storyteller has the option of secretly making a Willpower roll (difficulty 8) for the character. If the character fails the roll, she lapses into depression. Additionally, the vampire will go into depression whenever one of her rolls is botched, or if her blood pool ever drops below 2. The Storyteller should roll a die to determine how many scenes the character remains depressed, keeping the number a secret.",
     "ru": "Сородичи с этим психозом постоянно на взводе и никогда не знают, когда накатит следующая перемена настроения. Каждый раз, когда вампир проваливает задачу, Рассказчик может тайно сделать за персонажа бросок Силы Воли (сложность 8). При провале персонаж впадает в депрессию. Кроме того, вампир впадает в депрессию всякий раз, когда один из его бросков оборачивается катастрофическим провалом или когда его запас крови падает ниже 2. Рассказчик бросает кость, чтобы определить, сколько сцен персонаж остаётся в депрессии, и держит число в секрете."
    },
    {
     "en": "Vampires in a depressive state have their Willpower ratings halved (minimum 1). In addition, the vampire may not access her blood pool to raise Attributes. Upon emerging from the depressive state, the character is energetic, relentlessly upbeat and active (obsessively so) for a number of scenes proportionate to the time spent in depression. When a vampire is in this manic state, the difficulty of all rolls to resist frenzy is raised by one.",
     "ru": "У вампира в депрессии Сила Воли уменьшается вдвое (минимум 1). Кроме того, он не может пользоваться запасом крови, чтобы поднимать Атрибуты. Выйдя из депрессии, персонаж становится энергичным, неумолимо бодрым и деятельным (до одержимости) на число сцен, соразмерное времени, проведённому в депрессии. В этом маниакальном состоянии сложность всех бросков сопротивления Безумию повышается на один."
    }
   ]
  },
  "bulimia": {
   "name": {
    "en": "Bulimia",
    "ru": "Булимия"
   },
   "short": {
    "en": "Feeds compulsively to soothe fear, gorging until the blood pool is full.",
    "ru": "Питается навязчиво, чтобы унять страх, наедаясь до полного запаса крови."
   },
   "text": [
    {
     "en": "Individuals with bulimia assuage their guilt and insecurity by indulging in activities that comfort them — in this case, consuming food. A bulimic will eat tremendous amounts of food when subjected to stress, then empty her stomach through drastic measures so she can eat still more.",
     "ru": "Люди с булимией заглушают вину и неуверенность занятиями, которые их утешают, — в данном случае едой. В стрессе булимик съедает огромное количество пищи, а затем опустошает желудок крайними мерами, чтобы есть ещё."
    },
    {
     "en": "In the case of vampires with this derangement, the need to feed is a means of relieving the fear and anxiety endemic to the World of Darkness. A bulimic vampire may feed four or more times a night — gorging herself, burning the blood in pointless (or not so pointless) activity, then starting the cycle again.",
     "ru": "Для вампиров с этим психозом потребность питаться — способ облегчить страх и тревогу, присущие Миру Тьмы. Вампир-булимик может питаться четыре раза за ночь и больше — наедаясь, сжигая кровь в бессмысленных (или не таких уж бессмысленных) делах и начиная цикл заново."
    },
    {
     "en": "A vampire with bulimia gets hungry much more quickly than other vampires do. When feeding, a bulimic vampire must make a Conscience or Conviction roll (difficulty 7). If she fails the roll, she feeds until her blood pool is full, whether the vampire needs the extra blood or not. A vampire who is forcibly kept from feeding risks frenzy (make a frenzy roll, difficulty 6). The difficulty increases by one for every 15 minutes that she is prevented from drinking.",
     "ru": "Вампир с булимией голодает гораздо быстрее других вампиров. При питании вампир-булимик должен сделать бросок Совести или Убеждённости (сложность 7). При провале он питается, пока его запас крови не заполнится, нужна ему эта кровь или нет. Вампир, которому силой мешают питаться, рискует впасть в Безумие (бросок Безумия, сложность 6). Сложность растёт на один за каждые 15 минут, что ему не дают пить."
    }
   ]
  },
  "fugue": {
   "name": {
    "en": "Fugue",
    "ru": "Фуга"
   },
   "short": {
    "en": "Under stress, blacks out and acts on “autopilot”, remembering nothing.",
    "ru": "В стрессе отключается и действует «на автопилоте», ничего не помня."
   },
   "text": [
    {
     "en": "Victims suffering from fugue experience “blackouts” and loss of memory. When subjected to stress, the individual begins a specific, rigid set of behaviors to remove the stressful symptoms. This differs from multiple personalities, as the individual in the grip of a fugue has no separate personality, but is on a form of “autopilot” similar to sleepwalking.",
     "ru": "Жертвы фуги страдают от «провалов» и потери памяти. В стрессе человек начинает выполнять определённый жёсткий набор действий, чтобы устранить источник напряжения. Это отличается от раздвоения личности: в фуге у человека нет отдельной личности — он словно на «автопилоте», как при лунатизме."
    },
    {
     "en": "Kindred suffering from this derangement require a Willpower roll when subjected to extreme stress or pressure (difficulty 8). If the roll fails, the player must roleplay her character’s trancelike state; otherwise, control of the character passes to the Storyteller for a number of scenes determined by the roll of a die. During this period, the Storyteller may have the character act as she sees fit to remove the source of the stress. At the end of the fugue, the character “regains consciousness” with no memory of her actions.",
     "ru": "Сородич с этим психозом должен делать бросок Силы Воли, оказавшись под сильным стрессом или давлением (сложность 8). Если бросок провален, игрок должен отыгрывать транс персонажа; в противном случае управление персонажем переходит к Рассказчику на число сцен, определяемое броском кости. В это время Рассказчик может заставить персонажа действовать так, как сочтёт нужным, чтобы устранить источник стресса. В конце фуги персонаж «приходит в себя», ничего не помня о своих действиях."
    }
   ]
  },
  "hysteria": {
   "name": {
    "en": "Hysteria",
    "ru": "Истерия"
   },
   "short": {
    "en": "Cannot control her emotions; stress and botches bring on frenzy.",
    "ru": "Не владеет своими чувствами; стресс и катастрофы ведут к Безумию."
   },
   "text": [
    {
     "en": "A person in the grip of hysteria is unable to control her emotions, suffering severe mood swings and violent fits when subjected to stress or anxiety.",
     "ru": "Человек во власти истерии не может управлять своими эмоциями и страдает от резких перепадов настроения и бурных припадков под действием стресса или тревоги."
    },
    {
     "en": "Hysterical Kindred must make frenzy checks whenever subjected to stress or pressure. The difficulties of these rolls are normally 6, increasing to 8 if the stress is sudden or especially severe. Additionally, any action that results in a botch causes the vampire to frenzy automatically.",
     "ru": "Истеричные Сородичи должны делать проверку Безумия всякий раз, когда подвергаются стрессу или давлению. Сложность этих бросков обычно 6 и повышается до 8, если стресс внезапен или особенно силён. Кроме того, любое действие, закончившееся катастрофическим провалом, автоматически ввергает вампира в Безумие."
    }
   ]
  },
  "megalomania": {
   "name": {
    "en": "Megalomania",
    "ru": "Мегаломания"
   },
   "short": {
    "en": "Obsessed with power; every equal is a rival, every elder a meal.",
    "ru": "Одержим властью: любой равный — соперник, любой старейшина — добыча."
   },
   "text": [
    {
     "en": "Individuals with this derangement are obsessed with accumulating power and wealth, salving their insecurities by becoming the most potent individuals in their environment. Such individuals are invariably arrogant and supremely sure of their abilities, convinced of their own inherent superiority. The means of achieving their status can take many forms, from devious conspiracies to outright brutality. Any individual of equal or higher status than the victim is perceived to be “competition.”",
     "ru": "Люди с этим психозом одержимы накоплением власти и богатства и заглушают свою неуверенность, становясь самыми могущественными в своём окружении. Такие люди неизменно высокомерны и безмерно уверены в своих силах и в собственном врождённом превосходстве. Пути к такому положению бывают самые разные, от хитрых заговоров до откровенной жестокости. Любой, чьё положение равно положению жертвы или выше, воспринимается как «соперник»."
    },
    {
     "en": "Kindred with this derangement constantly struggle to rise to the height of power and influence, by whatever means necessary. In a megalomaniac’s view, there are only two classes of people: those who are weaker, and those who do not deserve the power they have and must be made weaker. This belief extends to everyone around the vampire, including members of her own coterie. This derangement lends an extra die to all of the victim’s Willpower rolls, due to her towering sense of superiority.",
     "ru": "Сородичи с этим психозом постоянно стремятся к вершинам власти и влияния любыми средствами. По мнению мегаломана, есть лишь два сорта людей: те, кто слабее, и те, кто не заслуживает своей власти и должен быть ослаблен. Это убеждение распространяется на всех вокруг вампира, включая членов его собственной котерии. Этот психоз даёт дополнительную кость ко всем броскам Силы Воли жертвы — так велико её чувство превосходства."
    },
    {
     "en": "If a megalomaniacal vampire is presented with a realistic chance to diablerize a more potent Kindred, she will be sorely tempted. A Willpower roll (difficulty 9) is needed for the vampire to avoid taking “what is rightfully hers.”",
     "ru": "Если мегаломану представится реальная возможность совершить диаблери над более могущественным Сородичем, искушение будет велико. Чтобы не взять то, «что принадлежит ему по праву», вампиру нужен бросок Силы Воли (сложность 9)."
    }
   ]
  },
  "multiple-personalities": {
   "name": {
    "en": "Multiple Personalities",
    "ru": "Раздвоение личности"
   },
   "short": {
    "en": "Trauma has split the mind into personas who take over in certain situations.",
    "ru": "Травма расколола разум на личности, которые берут верх в определённых ситуациях."
   },
   "text": [
    {
     "en": "The trauma that spawns this derangement fractures the victim’s personality into one or more additional personas, allowing the victim to deny her trauma or any actions the trauma causes by placing the blame on “someone else.” Each personality is created to respond to certain emotional stimuli — an abused person might develop a tough-as-nails survivor personality, create a “protector,” or even become a murderer in order to deny the abuse she is suffering. In most cases none of the personalities is aware of the others, and they come and go through the victim’s mind in response to specific situations or conditions.",
     "ru": "Травма, порождающая этот психоз, раскалывает личность жертвы на одну или несколько дополнительных, позволяя ей отрицать травму или вызванные ею поступки, сваливая вину на «кого-то другого». Каждая личность создаётся в ответ на определённые эмоциональные раздражители: жертва насилия может развить в себе несгибаемого «выживальщика», создать «защитника» или даже стать убийцей, чтобы отрицать происходящее с ней. Чаще всего ни одна из личностей не знает о других, и они приходят и уходят в ответ на определённые ситуации или условия."
    },
    {
     "en": "When a vampire suffers this derangement, the Storyteller and the player must agree upon how many and what kind of personalities develop, and the situations that trigger their dominance in the victim. Each personality should be relevant to the trauma that causes it. Not only is each personality distinct, but in the case of Kindred, the different personalities might believe themselves to be from different Clans and sires.",
     "ru": "Когда вампир страдает этим психозом, Рассказчик и игрок должны договориться, сколько и какие личности возникают и в каких ситуациях каждая из них берёт верх. Каждая личность должна быть связана с вызвавшей её травмой. Личности не только различны: у Сородича разные личности могут считать себя выходцами из разных Кланов и от разных сиров."
    },
    {
     "en": "Kindred with multiple personalities can manifest different Abilities and even Virtues for each of their personalities, but it is the Storyteller’s responsibility to determine the specific details.",
     "ru": "Сородич с раздвоением личности может проявлять разные Способности и даже Добродетели у каждой личности, но определять конкретные подробности — дело Рассказчика."
    }
   ]
  },
  "obsessive-compulsive": {
   "name": {
    "en": "Obsessive-Compulsive",
    "ru": "Обсессивно-компульсивное расстройство"
   },
   "short": {
    "en": "Must follow a rigid set of actions; being stopped means frenzy.",
    "ru": "Обязан следовать жёсткому набору действий; помеха ведёт к Безумию."
   },
   "text": [
    {
     "en": "The trauma, guilt, or inner conflict that causes this derangement forces the individual to focus nearly all of her attention and energy onto a single repetitive behavior or action. Obsession relates to an individual’s desire to control her environment — keeping clean, keeping an area quiet and peaceful, or keeping undesirable individuals from an area, for example. A compulsion is an action or set of actions that an individual is driven to perform to soothe her anxieties: for example, placing objects in an exact order, or feeding from a mortal in a precise, ritualistic fashion.",
     "ru": "Травма, вина или внутренний конфликт, вызвавшие этот психоз, заставляют человека сосредоточить почти всё внимание и силы на одном повторяющемся поведении или действии. Одержимость связана с желанием управлять своим окружением: поддерживать чистоту, тишину и покой или не допускать нежелательных людей в какое-то место. Компульсия — это действие или набор действий, которые человек вынужден выполнять, чтобы унять тревогу: например, раскладывать предметы в точном порядке или питаться от смертного строго определённым ритуальным образом."
    },
    {
     "en": "Vampires with an obsessive-compulsive derangement must determine a set of specific actions or behaviors, as described above, and follow them to the exclusion of all else. The effects of obsessive-compulsive behavior can be negated for the course of one scene by spending a temporary Willpower point. The difficulty of any attempt to coerce or Dominate a vampire into ceasing her behavior is raised by one. If a vampire is forcibly prevented from adhering to her derangement, she automatically frenzies.",
     "ru": "Вампир с этим психозом должен определить набор конкретных действий или поведения, как описано выше, и следовать им в ущерб всему остальному. Действие психоза можно отменить на одну сцену, потратив временный пункт Силы Воли. Сложность любых попыток убедить вампира прекратить своё поведение или заставить его Доминированием повышается на один. Если вампиру силой мешают следовать психозу, он автоматически впадает в Безумие."
    }
   ]
  },
  "paranoia": {
   "name": {
    "en": "Paranoia",
    "ru": "Паранойя"
   },
   "short": {
    "en": "Believes “they” are out to get her; trusts no one.",
    "ru": "Уверен, что «они» охотятся за ним; не доверяет никому."
   },
   "text": [
    {
     "en": "The victim of paranoia believes that her misery and insecurity stem from external persecution and hostility. Paranoid individuals obsess about their persecution complexes, often creating vast and intricate conspiracy theories to explain who is tormenting them and why. Anyone or anything perceived to be “one of them” is often subjected to violence.",
     "ru": "Жертва паранойи верит, что её страдания и неуверенность происходят от внешнего преследования и враждебности. Параноики одержимы манией преследования и часто выстраивают огромные запутанные теории заговора, объясняющие, кто их мучает и почему. Всякий, кого сочтут «одним из них», нередко подвергается насилию."
    },
    {
     "en": "Kindred who suffer from paranoia have difficulty with social interaction; the difficulties of all dice rolls involving interaction are increased by one. They are distrustful and suspicious of everyone, even their own blood-bound progeny. The slightest hint of suspicious behavior is enough to provoke a frenzy roll, with the difficulty relative to the degree of the behavior. This paranoia may even extend to complex and rigorous feeding practices, to keep “them” from contaminating the vampire’s food supply.",
     "ru": "Сородичам с паранойей трудно общаться: сложность всех бросков, связанных с общением, повышается на один. Они недоверчивы и подозрительны ко всем, даже к собственным потомкам, связанным с ними Узами Крови. Малейшего намёка на подозрительное поведение достаточно для броска Безумия со сложностью, зависящей от степени подозрительности. Паранойя может распространяться даже на сложные и строгие правила питания, чтобы «они» не отравили источник пищи вампира."
    }
   ]
  },
  "sanguinary-animism": {
   "name": {
    "en": "Sanguinary Animism",
    "ru": "Сангвинарный анимизм"
   },
   "short": {
    "en": "Believes she devours her victims’ souls and hears their voices after feeding.",
    "ru": "Верит, что пожирает души жертв, и слышит их голоса после питания."
   },
   "text": [
    {
     "en": "This derangement is unique to the Kindred, a response to vampires’ deep-seated guilt regarding the act of feeding on the blood of mortals. Kindred with this derangement believe that they do not merely consume victims’ blood, but their souls as well, which are then made a part of the vampire’s consciousness. In the hours after feeding, the vampire hears the voice of her victim inside her head and feels a tirade of “memories” from the victim’s mind — all created by the vampire’s subconscious. In extreme cases, this sense of possession can drive a Kindred to carry out actions on behalf of her victims. Diablerie would be particularly unwise for an animist. Whenever a vampire with this derangement feeds on a mortal, a Willpower roll is needed (difficulty 6, or 9 if she drains the mortal to the point of death). If the roll succeeds, she is tormented by the “memories” of the person whose soul she has partially consumed, but is still able to function normally. If the roll fails, then the images in her mind are so strong that it is akin to having a second personality inside her, an angry and reproachful personality that seeks to cause harm to the vampire and her associates. The player must roleplay this state as if the mind of her victim in control. During the moments just before dawn, control reverts to the vampire.",
     "ru": "Этот психоз свойственен только Сородичам: это ответ на глубоко укоренившуюся вину вампиров за то, что они пьют кровь смертных. Сородичи с этим психозом верят, что поглощают не только кровь жертв, но и их души, которые затем становятся частью сознания вампира. В часы после питания вампир слышит голос жертвы в своей голове и ощущает поток «воспоминаний» из её разума — всё это порождает подсознание вампира. В тяжёлых случаях это чувство одержимости может заставить Сородича действовать от имени своих жертв. Диаблери для анимиста было бы особенно неразумным. Всякий раз, когда вампир с этим психозом питается от смертного, нужен бросок Силы Воли (сложность 6 или 9, если он выпивает смертного до смерти). При успехе его мучают «воспоминания» человека, чью душу он частично поглотил, но он может действовать нормально. При провале образы в его разуме так сильны, что это сродни второй личности внутри — гневной и укоряющей, стремящейся навредить вампиру и его союзникам. Игрок должен отыгрывать это состояние так, будто персонажем управляет разум жертвы. В последние минуты перед рассветом управление возвращается к вампиру."
    }
   ]
  },
  "schizophrenia": {
   "name": {
    "en": "Schizophrenia",
    "ru": "Шизофрения"
   },
   "short": {
    "en": "Hallucinations, voices and violent shifts in behavior born of an unresolvable conflict.",
    "ru": "Галлюцинации, голоса и резкие перемены поведения из-за неразрешимого конфликта."
   },
   "text": [
    {
     "en": "Conflicting, unresolveable sets of feelings and impulses can cause a victim to develop schizophrenia, which manifests as a withdrawal from reality, violent changes in behavior, and hallucinations. Roleplaying this derangement requires careful thought, because the player must determine a general set of behaviors relevant to the trauma that caused the derangement. The hallucinations, bizarre behavior, and unseen voices stem from a terrible inner conflict that the individual cannot resolve. The player needs to establish a firm idea of what that conflict is and then rationalize what kind of behavior this conflict will cause.",
     "ru": "Противоречивые, непримиримые чувства и порывы могут вызвать у жертвы шизофрению, которая проявляется как уход от реальности, резкие перемены поведения и галлюцинации. Отыгрыш этого психоза требует тщательного обдумывания: игрок должен определить общий набор поведения, связанный с вызвавшей психоз травмой. Галлюцинации, странное поведение и невидимые голоса рождаются из ужасного внутреннего конфликта, который человек не может разрешить. Игроку нужно ясно представлять, что это за конфликт, а затем продумать, какое поведение он вызовет."
    },
    {
     "en": "Kindred with this derangement are unpredictable and dangerous. In situations that trigger a vampire’s inner conflict, the difficulties of all rolls to resist or direct frenzy increase by three, and the vampire loses three dice from all Willpower rolls.",
     "ru": "Сородичи с этим психозом непредсказуемы и опасны. В ситуациях, которые затрагивают внутренний конфликт вампира, сложность всех бросков, чтобы сопротивляться Безумию или управлять им, повышается на три, а вампир теряет три кости из всех бросков Силы Воли."
    }
   ]
  }
 },
 "paths": {
  "blood": {
   "name": {
    "en": "Path of Blood",
    "ru": "Путь Крови"
   },
   "nickname": {
    "en": "Dervishes",
    "ru": "Дервиши"
   },
   "virtues": {
    "en": "Conviction and Self-Control",
    "ru": "Убеждённость и Самоконтроль"
   },
   "bearingName": {
    "en": "Resolve",
    "ru": "Решимость"
   },
   "bearing": {
    "en": "Followers of the Path of Blood know the seriousness of their task and are incredibly dedicated to it. Their aura modifier affects Willpower rolls.",
    "ru": "Последователи Пути Крови понимают всю серьёзность своей задачи и невероятно ей преданы. Их модификатор осанки влияет на броски Силы Воли."
   },
   "beliefs": [
    {
     "en": "This Path is practiced almost exclusively by the assassins of Clan Assamite, although only vampires who demonstrate true loyalty to the Clan learn its harsh code. The founding principle of this Path explains that the children of Caine (or Khayyin, as the Assamites refer to him) are wicked failures, fit primarily to bring the brood of Haqim (the Assamites’ name for their own Clan founder) closer to “the One,” a state of mystical transcendence. Haqim instructs his childer to salvage or strike down Khayyin’s other childer to destroy the taint they inflict on the world.",
     "ru": "Этому Пути следуют почти исключительно убийцы Клана Ассамитов, причём его суровый кодекс узнают лишь вампиры, доказавшие подлинную верность Клану. Основной принцип Пути гласит, что дети Каина (или Хайина, как называют его Ассамиты) — порочные неудачники, годные прежде всего на то, чтобы приблизить потомство Хакима (так Ассамиты зовут основателя своего Клана) к «Единому», состоянию мистического превосхождения. Хаким наставляет своих потомков спасать или уничтожать прочих детей Хайина, чтобы истребить скверну, которой те заражают мир."
    },
    {
     "en": "Assamites on this Path follow two basic precepts. First and foremost, the Clan seeks to convince other Kindred of their flawed, cursed nature, and thus convert them to the service of those on the Path. Kindred as a whole are a blight upon the earth, and only by upholding Haqim’s righteous code can they redeem themselves. Should vampires resist attempts at conversion, the Assamites kill them. Before they were cursed, Assamites would diablerize their victims, using the blood of the fallen to lower their Generations and thus return to Haqim’s bounty. Now, unable to drink the blood of other vampires, they instead collect blood from vampires as payment, using that to follow Haqim’s directives until the night when the curse upon them can be lifted. Although they are not inherently psychotic murderers, Assamites on the Path of Blood place little value on the unlives of other Kindred, and must have good reason not to slay most vampires with whom they come in contact. Vampires on this Path pose a serious threat to other Kindred around them, and do not frequently associate with non-Assamite Kindred. Blood is blood, however, and Assamites are not so fatuous as to disregard the value of the vast web of Kindred society.",
     "ru": "Ассамиты на этом Пути следуют двум основным заповедям. Прежде всего Клан стремится убедить других Сородичей в их ущербной, проклятой природе и тем самым обратить их на службу идущим по Пути. Сородичи в целом — язва на теле земли, и лишь соблюдая праведный кодекс Хакима, они могут себя искупить. Если вампиры противятся обращению, Ассамиты их убивают. До того как на них легло проклятие, Ассамиты совершали диаблери над жертвами, используя кровь павших, чтобы понизить своё Поколение и вернуться к щедротам Хакима. Теперь, не в силах пить кровь других вампиров, они собирают её с вампиров в качестве платы и следуют наставлениям Хакима, пока проклятие не будет снято. Хотя Ассамиты на Пути Крови не являются по природе безумными убийцами, они мало ценят не-жизнь других Сородичей, и им нужна веская причина, чтобы не убить большинство встреченных вампиров. Вампиры на этом Пути представляют серьёзную угрозу для окружающих Сородичей и редко водятся с теми, кто не принадлежит к Ассамитам. Однако кровь есть кровь, и Ассамиты не настолько глупы, чтобы пренебрегать ценностью обширной сети общества Сородичей."
    },
    {
     "en": "Few young Assamites follow this Path or even know of its existence — Clan Assamite conspires to keep its beliefs secret from most other Kindred of the world. Hundreds of years ago, the Assamites’ bloodthirsty ways united all other Children of Caine against them, and they are loath to face the concerted opposition of Khayyin’s bastard brood again. As such, only the most accomplished and able Assamites learn this Path’s tenets.",
     "ru": "Мало кто из молодых Ассамитов следует этому Пути или хотя бы знает о нём: Клан Ассамитов старается держать его учение в тайне от большинства Сородичей мира. Сотни лет назад кровожадность Ассамитов объединила против них всех прочих Детей Каина, и они не желают снова столкнуться с единым отпором ублюдочного выводка Хайина. Поэтому заповеди этого Пути узнают лишь самые искусные и способные Ассамиты."
    }
   ],
   "ethics": [
    {
     "en": "Faithfully follow the teachings of Haqim.",
     "ru": "Верно следуй учению Хакима."
    },
    {
     "en": "Mortals are beneath the notice of vampires. Feed from them only when necessary.",
     "ru": "Смертные недостойны внимания вампиров. Питайся от них лишь при необходимости."
    },
    {
     "en": "Lose no opportunity to obtain Kindred blood of any Generation. The power of the Blood shall ensure the clan’s victory.",
     "ru": "Не упускай случая добыть кровь Сородича любого Поколения. Сила Крови обеспечит победу клана."
    },
    {
     "en": "Withstand the Beast’s fury — failing to master oneself results in lessened prowess.",
     "ru": "Выдерживай ярость Зверя: не овладевший собой теряет в мастерстве."
    },
    {
     "en": "Seek knowledge that may aid the Clan in its war on the cursed spawn of Khayyin.",
     "ru": "Ищи знания, которые помогут Клану в его войне с проклятым отродьем Хайина."
    },
    {
     "en": "Extend the glory of Haqim’s cause to other Kindred. Should they refuse, use them to further your own journey back to Khayyin’s grace.",
     "ru": "Неси славу дела Хакима другим Сородичам. Если они откажутся, используй их, чтобы продвинуться на своём пути назад к милости Хайина."
    }
   ],
   "history": [
    {
     "en": "The Assamites practiced an early version of this Path for hundreds of years before the formations of the Camarilla and Sabbat. Their bloodlust led them into open conflict with powerful elder Kindred, who desperately sought to stifle the marauding diablerists. The Assamites found themselves in the same situation as the Anarchs during the time of the Anarch Revolt, and the Camarilla levied a curse on the Clan, making it impossible for the Assamites to consume Kindred vitae. For centuries, the Clan have followed a debased version of the Path, crippled by its members’ inability to commit diablerie directly.",
     "ru": "Ассамиты следовали ранней версии этого Пути сотни лет до образования Камарильи и Шабаша. Жажда крови привела их к открытому противостоянию с могущественными старейшинами, которые отчаянно пытались усмирить разбойничьих диаблеристов. Ассамиты оказались в том же положении, что и Анархи во время Восстания Анархов, и Камарилья наложила на Клан проклятие, лишившее Ассамитов возможности пить витэ Сородичей. Веками Клан следовал выхолощенной версии Пути, искалеченной тем, что его члены не могут напрямую совершать диаблери."
    }
   ],
   "practices": [
    {
     "en": "The fatal nature of this Path with regard to other Kindred stands behind much of the fear and mistrust of Clan Assamite. Predominantly practiced by proven ancillae and elders of the Clan, the Path of Blood leads these beings into direct conflict with non-Assamite vampires. Kindred on the Path of Blood gracefully attempt to convince other Kindred of their “one true way,” so a few individuals from other Clans also support this Path.",
     "ru": "Смертоносная для других Сородичей природа этого Пути во многом объясняет страх и недоверие к Клану Ассамитов. Путь Крови, которому следуют в основном испытанные анциллы и старейшины Клана, ведёт их к прямому столкновению с вампирами не из числа Ассамитов. Сородичи на Пути Крови учтиво пытаются убедить других Сородичей в своём «единственно верном пути», так что этот Путь поддерживают и некоторые представители других Кланов."
    },
    {
     "en": "Practitioners of little understanding seek merely to follow the teachings of Haqim, doing so without question. However, those of greater wisdom seek to explore just what “becoming One” entails. By taking the cursed blood of the Antediluvians and their spawn, the followers of the Path hope to concentrate the curse of Khayyin in the hands of those who will use it responsibly (namely, the Assamite Clan). In such a way, according to Path doctrine, can the great endgame of Gehenna be averted. Accordingly, Assamite Ancients practice rigorous purity and meditation, and rumors of a Golconda-like state among these beings have recently trickled into the larger Kindred community.",
     "ru": "Последователи с малым пониманием стремятся лишь беспрекословно исполнять учение Хакима. Но более мудрые пытаются постичь, что именно означает «стать Единым». Забирая проклятую кровь Допотопных и их отродья, последователи Пути надеются сосредоточить проклятие Хайина в руках тех, кто распорядится им ответственно (то есть Клана Ассамитов). Согласно учению Пути, так можно предотвратить великий финал Геенны. Поэтому Древние Ассамиты практикуют строгую чистоту и медитацию, и до более широкого сообщества Сородичей недавно стали доходить слухи о состоянии, подобном Голконде, у этих существ."
    }
   ],
   "followers": [
    {
     "en": "Study, proselytism, and selective strikes against the rest of the Kindred world occupy the nights of Kindred on this Path. Fanatical in their quest, the Assassins bring Final Death to those who would get in the way of collecting the blood payments or sending a portion of those payments back to their sires and leaders in Alamut. Mostly, however, Assamites seek to convert those of high Generation, as they are farther removed from their progenitors and, thus, the taint of evil.",
     "ru": "Ночи Сородичей на этом Пути заняты учёбой, проповедью и избирательными ударами по остальному миру Сородичей. Фанатичные в своих поисках, Убийцы несут Окончательную Смерть тем, кто мешает собирать кровавую плату или отправлять её часть сирам и предводителям в Аламут. Но чаще всего Ассамиты стараются обратить вампиров высокого Поколения, поскольку те дальше от своих прародителей, а значит, и от скверны зла."
    }
   ],
   "following": [
    {
     "en": "This Path espouses the liberal practice of Kindred murder and the acquisition of blood. More enlightened Kindred on the Path of Blood also seek to uncover lore and knowledge that may lead them to a key to remove the Tremere ritual that cripples them. As such, vampires who follow the Path of Blood are not mindless monsters murdering Kindred in the streets, but would-be saviors of the entire world. All Kindred on the Path of Blood strive to attain “Oneness” with the mythical Haqim, though few who have reached this lofty goal deign to explain its nature. Most Dervishes believe that Oneness resembles Golconda, or another state wherein vampires can cast off their curse and revel in their Cainite natures.",
     "ru": "Этот Путь проповедует щедрое убийство Сородичей и добычу крови. Более просвещённые Сородичи на Пути Крови также ищут знания, которые могли бы дать им ключ к снятию калечащего их ритуала Тремеров. Поэтому вампиры, следующие Пути Крови, — не безмозглые чудовища, убивающие Сородичей на улицах, а возможные спасители всего мира. Все Сородичи на Пути Крови стремятся достичь «Единства» с мифическим Хакимом, хотя немногие достигшие этой высокой цели снисходят до объяснения её природы. Большинство Дервишей считает, что Единство подобно Голконде или иному состоянию, в котором вампиры могут сбросить своё проклятие и упиваться своей каинитской природой."
    }
   ],
   "abilities": {
    "en": "Combat and occult Abilities aid followers in their pursuit of the Path’s principles. Athletics, Brawl, Melee, Intimidation, and Occult are among the Abilities prized by Path of Blood supporters.",
    "ru": "Последователям в следовании заповедям Пути помогают боевые и оккультные Способности. Атлетика, Борьба, Ближний бой, Запугивание и Оккультные Знания — среди Способностей, которые ценят сторонники Пути Крови."
   },
   "disciplines": {
    "en": "This Path lends itself to the refinement of Quietus, Obfuscate, and Celerity. Some followers cultivate knowledge of Thaumaturgy to aid them in their quests.",
    "ru": "Этот Путь располагает к совершенствованию Смертоносности, Затемнения и Стремительности. Некоторые последователи изучают Тауматургию, чтобы она помогала им в их поисках."
   },
   "sins": [
    {
     "g": {
      "en": "Killing a mortal for sustenance",
      "ru": "Убийство смертного ради пропитания"
     },
     "r": {
      "en": "Human blood is nourishing to the body, but the murder of lessers is poison to the soul.",
      "ru": "Человеческая кровь питает тело, но убийство низших — яд для души."
     }
    },
    {
     "g": {
      "en": "Breaking a word of honor to a Clanmate",
      "ru": "Нарушение слова чести, данного соклановцу"
     },
     "r": {
      "en": "Solidarity is important to the Assamites’ holy cause.",
      "ru": "Единство важно для святого дела Ассамитов."
     }
    },
    {
     "g": {
      "en": "Refusing to offer a non-Assamite an opportunity to convert",
      "ru": "Отказ дать не-Ассамиту возможность обратиться"
     },
     "r": {
      "en": "The childer of Khayyin are accursed and must be saved.",
      "ru": "Потомки Хайина прокляты, и их нужно спасти."
     }
    },
    {
     "g": {
      "en": "Failing to destroy an unrepentant Kindred outside the Clan",
      "ru": "Отказ уничтожить нераскаявшегося Сородича вне Клана"
     },
     "r": {
      "en": "Those who do not accept Haqim’s teachings forfeit their unlives.",
      "ru": "Те, кто не принимает учение Хакима, лишаются своей не-жизни."
     }
    },
    {
     "g": {
      "en": "Succumbing to frenzy",
      "ru": "Поддаться Безумию"
     },
     "r": {
      "en": "Haqim teaches ascendance, not indulgence.",
      "ru": "Хаким учит возвышению, а не потаканию."
     }
    },
    {
     "g": {
      "en": "Failing to pursue the lore of Khayyin",
      "ru": "Пренебрежение изучением знаний о Хайине"
     },
     "r": {
      "en": "To oppose one’s enemies successfully, one must learn all about them.",
      "ru": "Чтобы успешно противостоять врагам, нужно знать о них всё."
     }
    },
    {
     "g": {
      "en": "Failing to demand blood as payment",
      "ru": "Не потребовать кровь в качестве платы"
     },
     "r": {
      "en": "Other members of the Clan may benefit from such vitae, no matter how diluted.",
      "ru": "Такая витэ может пойти на пользу другим членам Клана, как бы разбавлена она ни была."
     }
    },
    {
     "g": {
      "en": "Refusal to aid a more advanced member of the Path",
      "ru": "Отказ помочь более продвинутому последователю Пути"
     },
     "r": {
      "en": "To act selfishly is to fall into the snares of Khayyin’s pawn.",
      "ru": "Действовать эгоистично — значит попасть в силки пешки Хайина."
     }
    },
    {
     "g": {
      "en": "Failing to tithe blood",
      "ru": "Отказ платить десятину кровью"
     },
     "r": {
      "en": "Haqim has decreed this as paramount to his childer’s cause.",
      "ru": "Хаким объявил это первейшим для дела своих потомков."
     }
    },
    {
     "g": {
      "en": "Acting against another Assamite",
      "ru": "Действие против другого Ассамита"
     },
     "r": {
      "en": "This is treason to the Path and the Clan.",
      "ru": "Это измена Пути и Клану."
     }
    }
   ],
   "sidebars": [
    {
     "title": {
      "en": "Path of Blood, Post-Curse",
      "ru": "Путь Крови после проклятия"
     },
     "text": {
      "en": "If you are playing an Assamite who is not under the effects of the Tremere ritual (and thus has the Clan’s original weakness), the Path of Blood demands that the Dervish must diablerize Kindred when they have the opportunity instead of sharing their payments of blood with the Clan. As such, the 4 rating for the Hierarchy of Sin is replaced with “Failing to pursue lesser blood,” and the 2 rating is replaced with “Failing to take an opportunity to lower one’s Generation.”",
      "ru": "Если вы играете Ассамитом, на которого не действует ритуал Тремеров (и у которого поэтому изначальная слабость Клана), Путь Крови требует от Дервиша совершать диаблери над Сородичами, когда представится возможность, вместо того чтобы делиться кровавой платой с Кланом. Поэтому пункт Иерархии Грехов с оценкой 4 заменяется на «Отказ добыть более слабую кровь», а пункт с оценкой 2 — на «Упустить возможность понизить своё Поколение»."
     }
    }
   ],
   "virt": [
    "conviction",
    "self-control"
   ],
   "discIds": [
    "quietus",
    "obfuscate",
    "celerity",
    "thaumaturgy"
   ]
  },
  "bones": {
   "name": {
    "en": "Path of the Bones",
    "ru": "Путь Костей"
   },
   "nickname": {
    "en": "Gravediggers",
    "ru": "Могильщики"
   },
   "virtues": {
    "en": "Conviction and Self-Control",
    "ru": "Убеждённость и Самоконтроль"
   },
   "bearingName": {
    "en": "Silence",
    "ru": "Безмолвие"
   },
   "bearing": {
    "en": "The Gravediggers, accustomed as they are to long hours of quiet study and contemplation of the grave, radiate the stillness of death. The bearing modifier applies to rolls involving Stealth and attempts to go unnoticed.",
    "ru": "Могильщики, привыкшие к долгим часам тихой учёбы и размышлений о могиле, излучают неподвижность смерти. Модификатор осанки применяется к броскам Скрытности и попыткам остаться незамеченным."
   },
   "beliefs": [
    {
     "en": "The Path of the Bones, it is believed, grew out of a warped code upheld by the morbid vampires who sired the Giovanni: Human, Kindred, or otherwise, every being sooner or later ends up in death’s arms. The most ardent followers of this Path espouse “giving oneself over to the comprehension of life’s inevitable end.” Vampires who follow this Path seek the knowledge of precisely what death is: Is it simply the end of life? The transition of the soul to what lies after life? Is it the end of the soul’s desire to exist? These questions haunt the followers of the Path of the Bones each night.",
     "ru": "Считается, что Путь Костей вырос из извращённого кодекса, которого придерживались угрюмые вампиры, породившие Джованни: человек, Сородич или кто-то ещё — каждое существо рано или поздно оказывается в объятиях смерти. Самые ревностные последователи Пути проповедуют «отдаться постижению неизбежного конца жизни». Вампиры на этом Пути стремятся узнать, что же такое смерть: просто конец жизни? Переход души к тому, что лежит за жизнью? Конец стремления души существовать? Эти вопросы каждую ночь преследуют последователей Пути Костей."
    },
    {
     "en": "Many vampires believe that the Path of the Bones is a degenerate Path that encourages followers to participate in all manner of murder and deviance. Those who uphold the Path and those who are familiar with it, however, know that it involves itself with a pursuit of life’s — and unlife’s — meaning. Followers of the Path seek to understand death’s nature and purpose, and thus the roles individuals play in the greater scheme of the world. Mortality is inevitable, except for vampires, who have somehow managed to cheat the cycle.",
     "ru": "Многие вампиры считают Путь Костей выродившимся Путём, поощряющим своих последователей к всевозможным убийствам и извращениям. Однако те, кто следует Пути, и те, кто с ним знаком, знают, что он посвящён поиску смысла жизни — и не-жизни. Последователи Пути стремятся понять природу и назначение смерти, а значит, и роль каждого в большом замысле мира. Смертность неизбежна — кроме как для вампиров, которым каким-то образом удалось обмануть круговорот."
    },
    {
     "en": "Kindred nature, however, is generally outside the avenues this Path explores. It is truly a scholar’s code, as the Kindred who follow it forsake even their own comfort to advance their understanding of mortality’s mysteries. These Kindred are not necessarily cruel — they merely value comprehension more than human life.",
     "ru": "Однако природа Сородичей в целом лежит вне того, что исследует этот Путь. Это поистине кодекс учёного: следующие ему Сородичи жертвуют даже собственным удобством, чтобы продвинуться в понимании тайн смертности. Эти Сородичи не обязательно жестоки — просто понимание они ценят выше человеческой жизни."
    },
    {
     "en": "At its simplest, the Path of the Bones seeks to define not only what death is, but also its meaning to those who have escaped it. It is a Path of knowledge and power, and many who support it learn to wield great influence over the living and dead alike. Many among the Path become quite erudite in the ways of ghosts, but even these odd beings fail to answer many of the Gravediggers’ questions — what, for example, happens to a ghost that resolves its psychic struggle or discorporates into the void?",
     "ru": "В простейшем виде Путь Костей стремится определить не только, что такое смерть, но и что она значит для тех, кто её избежал. Это Путь знания и силы, и многие его сторонники учатся обретать огромное влияние над живыми и мёртвыми. Многие на Пути становятся весьма сведущи в делах призраков, но даже эти странные существа не отвечают на многие вопросы Могильщиков — что, например, происходит с призраком, который разрешил свою душевную борьбу или растворился в пустоте?"
    }
   ],
   "ethics": [
    {
     "en": "Study death in all its permutations.",
     "ru": "Изучай смерть во всех её видах."
    },
    {
     "en": "Determine when death occurs; define it.",
     "ru": "Определи, когда наступает смерть; дай ей определение."
    },
    {
     "en": "Search for a purpose for death and the life that prefaces it.",
     "ru": "Ищи предназначение смерти и предваряющей её жизни."
    },
    {
     "en": "Quantify the differences of death by various causes.",
     "ru": "Измеряй различия смерти от разных причин."
    },
    {
     "en": "Achieve a comfort with death and unlife — distinguish between damnation and salvation.",
     "ru": "Обрети спокойствие перед смертью и не-жизнью — различай проклятие и спасение."
    },
    {
     "en": "Hasten death’s arrival, should it seem to be unnaturally delayed.",
     "ru": "Ускоряй приход смерти, если он кажется неестественно отсроченным."
    }
   ],
   "history": [
    {
     "en": "This Path grew out of a moral code upheld by the Cappadocians, whom the Giovanni destroyed in their bid for greater power. A select few Giovanni saw more than a means to an end in their practice of Necromancy, and upheld the rituals and studies of their forebears. Although the Path is not widely practiced among the Clan, followers of its precepts pioneered most of the Giovanni’s advances in Necromancy.",
     "ru": "Этот Путь вырос из морального кодекса Каппадокийцев, которых Джованни уничтожили в своём стремлении к власти. Некоторые Джованни увидели в Некромантии нечто большее, чем средство для достижения цели, и сохранили ритуалы и исследования своих предшественников. Хотя в Клане этому Пути следуют немногие, именно его приверженцы сделали большинство открытий Джованни в Некромантии."
    }
   ],
   "practices": [
    {
     "en": "Elder members of Clan Giovanni follow this Path, as do those with a sincere interest in improving their necromantic knowledge for a purpose other than temporal power. Giovanni who uphold the Path of the Bones rarely deal with mortals, as their grim inquisitiveness often proves fatal for mortals with whom they come in contact.",
     "ru": "Этому Пути следуют старейшины Клана Джованни, а также те, кто искренне стремится углубить свои некромантические познания ради чего-то иного, чем мирская власть. Джованни, придерживающиеся Пути Костей, редко имеют дело со смертными, поскольку их мрачная любознательность часто оказывается роковой для смертных, с которыми они сталкиваются."
    }
   ],
   "followers": [
    {
     "en": "Vampires on this Path are genuinely curious, wishing to learn exactly what purpose individuals serve. Thanatology is more a science than a philosophy to Kindred on the Path of the Bones. This Path is quite introspective, and greedy Giovanni rarely follow it, preferring the more materially comfortable outlook of Humanity. Gravediggers support the Giovanni family primarily through the knowledge they bring it, rather than through advancing the political aims of the Clan.",
     "ru": "Вампиры на этом Пути искренне любопытны и хотят узнать, какой цели служит каждый человек. Для Сородичей на Пути Костей танатология — скорее наука, чем философия. Этот Путь весьма созерцателен, и жадные Джованни редко ему следуют, предпочитая более удобное в житейском смысле мировоззрение Человечности. Могильщики поддерживают семью Джованни прежде всего знаниями, которые приносят ей, а не продвижением политических целей Клана."
    }
   ],
   "following": [
    {
     "en": "Vampires who subscribe to the tenets of the Path of the Bones should be detached yet inquisitive. Although they are not cavalier about death, Gravediggers seldom aid anyone about to die, preferring to watch and learn. Less fatalistic vampires may take issue with this, and the Kindred on this Path will not act against them should they seek to aid the dying individual. Obviously, their time has not yet come.",
     "ru": "Вампиры, разделяющие заповеди Пути Костей, должны быть отстранёнными, но любознательными. Хотя они не легкомысленны в отношении смерти, Могильщики редко помогают тому, кто вот-вот умрёт, предпочитая наблюдать и учиться. Менее склонные к фатализму вампиры могут с этим не соглашаться, и Сородичи на этом Пути не станут им мешать, если те захотят помочь умирающему. Очевидно, его время ещё не пришло."
    }
   ],
   "abilities": {
    "en": "Kindred on this Path naturally specialize in those proficiencies that advance their macabre research. Knowledges are favored, particularly in the realms of Medicine, Occult, and Science.",
    "ru": "Сородичи на этом Пути, естественно, специализируются на умениях, которые продвигают их жуткие исследования. В почёте Познания, особенно Медицина, Оккультные Знания и Наука."
   },
   "disciplines": {
    "en": "Followers of this Path obviously favor Necromancy, and also refine their aptitude with Auspex. As well, certain elders of the Path are rumored to have developed unique mystic arts related to the study of death.",
    "ru": "Последователи этого Пути, конечно, отдают предпочтение Некромантии, а также оттачивают Прорицание. Кроме того, ходят слухи, что некоторые старейшины Пути развили особые мистические искусства, связанные с изучением смерти."
   },
   "sins": [
    {
     "g": {
      "en": "Showing a fear of death",
      "ru": "Проявление страха смерти"
     },
     "r": {
      "en": "Fear inhibits learning.",
      "ru": "Страх мешает учиться."
     }
    },
    {
     "g": {
      "en": "Failing to study an occurrence of death",
      "ru": "Отказ изучить случай смерти"
     },
     "r": {
      "en": "Refusal to learn indicates refusal to understand.",
      "ru": "Отказ учиться означает отказ понимать."
     }
    },
    {
     "g": {
      "en": "Accidental killing",
      "ru": "Случайное убийство"
     },
     "r": {
      "en": "There is no opportunity to gain insight.",
      "ru": "Тут нет возможности что-то постичь."
     }
    },
    {
     "g": {
      "en": "Postponing feeding when hungry",
      "ru": "Откладывать питание, когда голоден"
     },
     "r": {
      "en": "Denial of the self serves no greater purpose.",
      "ru": "Отказ себе не служит никакой высшей цели."
     }
    },
    {
     "g": {
      "en": "Succumbing to frenzy",
      "ru": "Поддаться Безумию"
     },
     "r": {
      "en": "The Beast is irrational, and emotion serves little to advance understanding.",
      "ru": "Зверь неразумен, а чувства мало помогают пониманию."
     }
    },
    {
     "g": {
      "en": "Refusing to kill when an opportunity presents itself",
      "ru": "Отказ убить, когда представилась возможность"
     },
     "r": {
      "en": "Experimentation proves theory, and without proof, there is no conclusion.",
      "ru": "Опыт доказывает теорию, а без доказательства нет вывода."
     }
    },
    {
     "g": {
      "en": "Making a decision based on emotion rather than logic",
      "ru": "Принятие решения на основе чувств, а не логики"
     },
     "r": {
      "en": "Vampires are dead; so, too, are their emotions.",
      "ru": "Вампиры мертвы, а значит, мертвы и их чувства."
     }
    },
    {
     "g": {
      "en": "Inconveniencing oneself for another’s benefit",
      "ru": "Причинить себе неудобство ради выгоды другого"
     },
     "r": {
      "en": "Death is inevitable; what meaning does easing another’s doomed discomfort have?",
      "ru": "Смерть неизбежна; какой смысл облегчать обречённому его страдания?"
     }
    },
    {
     "g": {
      "en": "Needlessly preventing a death",
      "ru": "Без нужды предотвратить смерть"
     },
     "r": {
      "en": "One must not prevent the cycle, but should learn from it.",
      "ru": "Нельзя мешать круговороту — у него надо учиться."
     }
    },
    {
     "g": {
      "en": "Actively preventing a death",
      "ru": "Активно предотвратить смерть"
     },
     "r": {
      "en": "Such emotional ties befit humans, not Kindred.",
      "ru": "Такие эмоциональные узы пристали людям, а не Сородичам."
     }
    }
   ],
   "sidebars": [
    {
     "title": {
      "en": "Path of Death and the Soul",
      "ru": "Путь Смерти и Души"
     },
     "text": {
      "en": "During the formation of the Sabbat, the Tzimisce took similar inspiration from the Cappadocians and created a variant Path called Death and the Soul. The Sabbat claim their version of the Path is distinct, but most outside observers have difficulty telling the difference between adherents of Path of the Bones and Path of Death and the Soul. As such, the mechanics for both Paths are functionally identical.",
      "ru": "Во время образования Шабаша Цимисхи, вдохновившись примером Каппадокийцев, создали родственный Путь под названием Смерть и Душа. Шабаш утверждает, что его версия Пути отличается, но большинство сторонних наблюдателей с трудом отличают приверженцев Пути Костей от приверженцев Пути Смерти и Души. Поэтому механически оба Пути одинаковы."
     }
    }
   ],
   "virt": [
    "conviction",
    "self-control"
   ],
   "discIds": [
    "necromancy",
    "auspex"
   ]
  },
  "caine": {
   "name": {
    "en": "Path of Caine",
    "ru": "Путь Каина"
   },
   "nickname": {
    "en": "Noddists",
    "ru": "Ноддисты"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Faith",
    "ru": "Вера"
   },
   "bearing": {
    "en": "The righteousness of the Cainite is apparent to all. The bearing modifier affects all rolls that rely on the vampire’s image as a devout Kindred and scholar of Caine’s teachings.",
    "ru": "Праведность Каинита видна всем. Модификатор осанки влияет на все броски, которые опираются на образ вампира как набожного Сородича и знатока учения Каина."
   },
   "beliefs": [
    {
     "en": "Scholars of nights long past, in seeking keys to the nature of vampiric existence, pursued fragments of knowledge from the Book of Nod. Drawing upon the history from that book as well as other esoteric sources, Cainite scholars concluded that only Caine, as the first vampire, is the paragon of vampiric nature. The Noddists seek to become more like Caine, in order to discover the limits and powers of the undead form. By learning from Caine’s example, the Noddists claim, one can understand the true nature of vampirism and how vampiric existence differs from one’s mortal life.",
     "ru": "Учёные давно минувших ночей в поисках ключей к природе вампирского существования собирали обрывки знаний из Книги Нода. Опираясь на изложенную в ней историю и на другие тайные источники, учёные-Каиниты пришли к выводу, что лишь Каин, первый вампир, является образцом вампирской природы. Ноддисты стремятся стать подобными Каину, чтобы познать пределы и возможности не-мёртвого тела. Ноддисты утверждают, что, учась на примере Каина, можно понять истинную природу вампиризма и то, чем вампирское существование отличается от смертной жизни."
    },
    {
     "en": "Noddists seek knowledge and history, recording the experiences of Caine, so that they may learn from his example. To them, Caine’s life reveals the mystery of the vampiric curse; by understanding the undead form, they transcend their mortal weaknesses. They prize any knowledge about the vampiric condition, but the writings and stories of the First Vampire form the core of Noddist lore. As Caine was marked and cast out from mortal society, the Noddists believe that he exemplifies most keenly the differences between vampires and humans. Therefore, this Path’s adherents cast aside their humanity as inadequate and useless, emulating Caine’s exile and seeking new rules to govern their predatory drives.",
     "ru": "Ноддисты ищут знания и историю, записывая всё, что пережил Каин, чтобы учиться на его примере. Для них жизнь Каина раскрывает тайну вампирского проклятия; поняв не-мёртвое тело, они преодолевают свои смертные слабости. Они ценят любые знания о вампирском состоянии, но ядро ноддистского учения составляют писания и предания о Первом Вампире. Поскольку Каин был отмечен и изгнан из смертного общества, Ноддисты считают, что он острее всего воплощает различия между вампирами и людьми. Поэтому приверженцы Пути отбрасывают свою человечность как негодную и бесполезную, подражая изгнанию Каина и ища новые правила, которые управляли бы их хищными порывами."
    },
    {
     "en": "The heart of the Path of Caine lies in the exemplification of vampiric nature: The questions of existence, the limits of the vampiric form and the changes wrought by the Embrace all drive the Noddists into endless speculation, debate, and research. Scholarship and historical insight are valuable, but the vampire must simultaneously develop spiritually and physically, to explore the limits of his undead form. Diablerie serves as more than a simple theft of power; it allows the practitioner to learn from the experiences of other undead, thereby developing greater understanding. Other vampires lose themselves in attempts to save lost humanity or find meaning in obscure philosophy. The Path of Caine, instead, finds meaning in the fundamentals of vampirism.",
     "ru": "Сердце Пути Каина — воплощение вампирской природы. Вопросы существования, пределы вампирского тела и изменения, вызванные Становлением, толкают Ноддистов к бесконечным размышлениям, спорам и исследованиям. Учёность и историческое понимание ценны, но вампир должен одновременно развиваться духовно и физически, исследуя пределы своего не-мёртвого тела. Диаблери — не просто кража силы: она позволяет учиться на опыте других не-мёртвых и тем самым глубже понимать. Другие вампиры теряют себя в попытках спасти утраченную человечность или найти смысл в туманной философии. Путь Каина же находит смысл в основах вампиризма."
    },
    {
     "en": "The Path of Caine is demanding and rigorous; few vampires follow its tenets in the modern nights. This Path places a high emphasis on scholarship, insight, and personal discipline. With the eternal patience attributed to Caine, say the followers of the Path, comes the opportunity to slowly refine oneself.",
     "ru": "Путь Каина требователен и суров; в современные ночи его заповедям следуют немногие вампиры. Этот Путь придаёт огромное значение учёности, проницательности и самодисциплине. Последователи Пути говорят, что вместе с вечным терпением, приписываемым Каину, приходит возможность медленно совершенствовать себя."
    }
   ],
   "ethics": [
    {
     "en": "Search for the history of Caine. Learn from his actions.",
     "ru": "Ищи историю Каина. Учись на его поступках."
    },
    {
     "en": "Develop your willpower and predatory instinct. The Beast, like the rest of the vampiric form, may be mastered.",
     "ru": "Развивай силу воли и хищный инстинкт. Зверем, как и всем вампирским телом, можно овладеть."
    },
    {
     "en": "Take the vitae of the unworthy so that you may become closer to Caine. Temper this accrual with an understanding of your own potential so that you do not take the Curse for granted.",
     "ru": "Забирай витэ недостойных, чтобы приблизиться к Каину. Умеряй это накопление пониманием собственных возможностей, чтобы не принимать Проклятие как должное."
    },
    {
     "en": "Adapt to the needs of your new condition; cast aside your lost humanity.",
     "ru": "Приспосабливайся к нуждам своего нового состояния; отбрось утраченную человечность."
    },
    {
     "en": "Study your abilities and the abilities of Caine to discover what belongs within you. Examine the limits and meanings of vampirism.",
     "ru": "Изучай свои способности и способности Каина, чтобы понять, что заложено в тебе. Исследуй пределы и смысл вампиризма."
    }
   ],
   "history": [
    {
     "en": "The Path of Caine developed in the early 16th century as vampires sought new insights into personal enlightenment during the Renaissance. Many vampires felt the need for a system of self-improvement that circumvented the limitations of humanistic beliefs, as human morality conflicted with vampiric nature. This Path gained a great following over the next 200 years, as many vampires viewed Caine as an ideal figure. Following the Enlightenment, this Path began to decline in favor of newer Paths. Few vampires maintained the discipline and studiousness necessary to uphold this Path, so it dwindled to a small but devoted following. The remaining Noddists maintained a respected place in the Sabbat and continued to recruit from the most intellectual and insightful prospects. As the modern Sabbat selects more fledglings based on their individual potential and achievement, this Path has experienced an influx of new followers.",
     "ru": "Путь Каина сложился в начале XVI века, когда вампиры в эпоху Возрождения искали новые пути к личному просветлению. Многие вампиры чувствовали потребность в системе самосовершенствования, свободной от ограничений гуманистических убеждений, поскольку человеческая мораль противоречила вампирской природе. За следующие 200 лет этот Путь обрёл множество последователей, поскольку многие вампиры видели в Каине идеал. После эпохи Просвещения Путь начал уступать место более новым Путям. Немногие вампиры сохраняли дисциплину и усердие, необходимые для этого Пути, и он сократился до небольшого, но преданного круга последователей. Оставшиеся Ноддисты сохранили уважаемое место в Шабаше и продолжали набирать последователей из самых умных и проницательных кандидатов. Поскольку современный Шабаш всё чаще отбирает птенцов по их личным задаткам и достижениям, к этому Пути пришло много новых последователей."
    }
   ],
   "practices": [
    {
     "en": "This Path appeals to some of the most introspective and reflective of vampires, but all Sabbat subscribe to parts of the theory (if not the practice) of this Path. Followers focus on personal growth, but also lead missions to garner hidden knowledge and powerful elder vitae. Additionally, many of this Path’s students often oversee and participate in rituals and plays celebrating the history of vampirism. Noddists are loath to Embrace randomly, instead choosing recruits from promising mortals. Recently, many Noddists have eschewed scholarship in favor of traveling, experiencing the world and emulating Caine’s wanderings. Many of these “adventurous” Noddists travel the globe to chase bits of information and experience the variety of vampiric existence.",
     "ru": "Этот Путь привлекает одних из самых созерцательных и вдумчивых вампиров, но все члены Шабаша разделяют часть его теории (если не практики). Последователи сосредоточены на личном росте, но также возглавляют походы за скрытым знанием и могущественной витэ старейшин. Кроме того, многие ученики этого Пути часто руководят ритуалами и представлениями, прославляющими историю вампиризма и участвуют в них. Ноддисты не любят обращать кого попало и выбирают новичков среди многообещающих смертных. В последнее время многие Ноддисты отказались от учёности в пользу странствий, познавая мир и подражая скитаниям Каина. Многие из этих «искателей приключений» путешествуют по всему свету в погоне за крупицами знаний и разнообразием вампирского существования."
    }
   ],
   "followers": [
    {
     "en": "Noddists are often reserved and educated, with a strong knowledge of history and a drive for self-awareness. Followers of the Path are not inquisitive in the sense of seeking deductive answers to problems; rather, they study traditions and historical events in hopes of finding solutions for their questions. Cainites who espouse this Path often display a great deal of self-mastery. Additionally, Noddists tend to engage in debate with other vampires, to discern how other Cainites experience the Curse. Noddists tend to assume positions of spiritual authority in the Sabbat, as Pack Priests or Bishops. Many other Cainites find followers of this Path haughty and vain.",
     "ru": "Ноддисты обычно сдержанны и образованны, хорошо знают историю и стремятся к самопознанию. Последователи Пути не любознательны в смысле поиска логических ответов на задачи — скорее они изучают традиции и исторические события в надежде найти ответы на свои вопросы. Каиниты, исповедующие этот Путь, часто проявляют большое самообладание. Кроме того, Ноддисты охотно спорят с другими вампирами, чтобы понять, как другие Каиниты переживают Проклятие. Ноддисты обычно занимают в Шабаше положения духовной власти — Священников стаи или Епископов. Многие другие Каиниты находят последователей этого Пути надменными и тщеславными."
    }
   ],
   "following": [
    {
     "en": "Sons and Daughters of Caine should always seek information regarding the vampiric condition, through experience, personal growth, and the pursuit of occult lore. Diablerie, development of Disciplines, and self-mastery are all valid means of refining the vampiric form. Noddists rarely engage in politics, choosing instead to acquire new information and experiences. They also serve as priests who lead vampires to seek awareness — and development — of their undead condition. Those on this Path lead by example, embracing their monstrous natures and striving to attune themselves to their differences from humans, then helping other vampires do the same. Noddists do not hesitate to share their insights, so that all vampires have the opportunity to become closer to Caine, though they hoard dangerous secrets to prevent misuse.",
     "ru": "Сыновья и Дочери Каина должны всегда искать знания о вампирском состоянии — через опыт, личный рост и изучение оккультных знаний. Диаблери, развитие Дисциплин и самообладание — всё это законные способы совершенствовать вампирское тело. Ноддисты редко занимаются политикой, предпочитая добывать новые знания и опыт. Они также служат священниками, которые ведут вампиров к осознанию — и развитию — своего не-мёртвого состояния. Идущие по этому Пути ведут личным примером, принимая свою чудовищную природу и стремясь настроиться на свои отличия от людей, а затем помогая другим вампирам сделать то же самое. Ноддисты охотно делятся своими прозрениями, чтобы у всех вампиров была возможность приблизиться к Каину, хотя опасные тайны они хранят, чтобы ими не злоупотребили."
    }
   ],
   "abilities": {
    "en": "Vampires who adhere to the Path of Caine are studious and philosophical. Followers primarily favor Knowledges — especially Occult — but Noddists are expected to be capable of developing the vampiric form to its greatest potential, so Survival, Melee, and Athletics are encouraged. Additionally, those who would engage in debate prefer Expression, Subterfuge, and Leadership.",
    "ru": "Вампиры, следующие Пути Каина, прилежны и склонны к философии. Последователи прежде всего предпочитают Познания — особенно Оккультные Знания, — но от Ноддистов ждут, что они разовьют вампирское тело до предела, поэтому поощряются Выживание, Ближний бой и Атлетика. Кроме того, те, кто любит спорить, предпочитают Самовыражение, Хитрость и Лидерство."
   },
   "disciplines": {
    "en": "Followers of the Path of Caine prefer those Disciplines considered “natural” to vampires, such as Auspex and Presence. Disciplines that augment the physical form — Celerity, Fortitude, and Potence — are particularly valuable. Some Noddists dislike the use of Disciplines that are not expressly noted in the Book of Nod, such as Thaumaturgy and Serpentis, claiming that these Disciplines do not conform to Caine’s development. Other followers of the Path claim that such Disciplines simply represent a heightened mastery of the vampiric condition. Most Cainites of this Path learn only the Disciplines listed by Caine in the early fragments of the Book of Nod.",
    "ru": "Последователи Пути Каина предпочитают Дисциплины, считающиеся «естественными» для вампиров, — например, Прорицание и Присутствие. Особенно ценны Дисциплины, усиливающие тело: Стремительность, Стойкость и Могущество. Некоторые Ноддисты не одобряют Дисциплины, прямо не упомянутые в Книге Нода, такие как Тауматургия и Серпентис, утверждая, что они не соответствуют развитию Каина. Другие последователи Пути считают, что такие Дисциплины просто означают более высокое мастерство вампирского состояния. Большинство Каинитов этого Пути изучает лишь Дисциплины, перечисленные Каином в ранних фрагментах Книги Нода."
   },
   "sins": [
    {
     "g": {
      "en": "Failing to engage in research or study each night, regardless of circumstances",
      "ru": "Не заниматься исследованиями или учёбой каждую ночь, при любых обстоятельствах"
     },
     "r": {
      "en": "The search for truth requires dedication.",
      "ru": "Поиск истины требует преданности."
     }
    },
    {
     "g": {
      "en": "Failing to instruct other vampires in the Path of Caine",
      "ru": "Не наставлять других вампиров в Пути Каина"
     },
     "r": {
      "en": "All vampires must have the opportunity to explore their potential.",
      "ru": "У всех вампиров должна быть возможность исследовать свои возможности."
     }
    },
    {
     "g": {
      "en": "Befriending or co-existing with mortals",
      "ru": "Дружба или сосуществование со смертными"
     },
     "r": {
      "en": "Caine was separated from mortals, as all vampires should be.",
      "ru": "Каин был отделён от смертных, и все вампиры должны быть отделены."
     }
    },
    {
     "g": {
      "en": "Showing disrespect to other students of Caine",
      "ru": "Неуважение к другим ученикам Каина"
     },
     "r": {
      "en": "All of the Children of Caine deserve the respect due their heritage, as long as they strive to understand themselves.",
      "ru": "Все Дети Каина заслуживают уважения, подобающего их наследию, пока они стремятся понять себя."
     }
    },
    {
     "g": {
      "en": "Failing to ride the wave in frenzy",
      "ru": "Не оседлать волну в Безумии"
     },
     "r": {
      "en": "Direct the Beast; do not be directed by it.",
      "ru": "Направляй Зверя; не позволяй ему направлять тебя."
     }
    },
    {
     "g": {
      "en": "Succumbing to Rötschreck",
      "ru": "Поддаться Рётшреку"
     },
     "r": {
      "en": "Master your fear. Terror is for lesser beings.",
      "ru": "Владей своим страхом. Ужас — для низших существ."
     }
    },
    {
     "g": {
      "en": "Failing to diablerize a “humane” vampire",
      "ru": "Не совершить диаблери над «человечным» вампиром"
     },
     "r": {
      "en": "Those who do not explore their potential forfeit that potential.",
      "ru": "Тот, кто не исследует свои возможности, лишается их."
     }
    },
    {
     "g": {
      "en": "Failing to regularly test the limits of abilities and Disciplines",
      "ru": "Не испытывать регулярно пределы своих способностей и Дисциплин"
     },
     "r": {
      "en": "Develop your capabilities to their limits in order to discern your true nature.",
      "ru": "Развивай свои возможности до предела, чтобы распознать свою истинную природу."
     }
    },
    {
     "g": {
      "en": "Failing to pursue lore about vampirism when the opportunity arises",
      "ru": "Упустить возможность узнать что-то о вампиризме"
     },
     "r": {
      "en": "Every scrap of knowledge adds a piece to the puzzle of undead existence.",
      "ru": "Каждая крупица знания добавляет кусочек к головоломке не-мёртвого существования."
     }
    },
    {
     "g": {
      "en": "Denying vampiric needs (by refusing to feed, showing compassion, or failing to learn about one’s vampiric abilities)",
      "ru": "Отрицание вампирских нужд (отказ питаться, проявление сострадания или нежелание узнавать о своих вампирских способностях)"
     },
     "r": {
      "en": "To be a vampire, one must satisfy a vampire’s needs.",
      "ru": "Чтобы быть вампиром, нужно удовлетворять нужды вампира."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "auspex",
    "presence",
    "celerity",
    "fortitude",
    "potence"
   ]
  },
  "cathari": {
   "name": {
    "en": "Path of Cathari",
    "ru": "Путь Катаров"
   },
   "nickname": {
    "en": "Albigensians",
    "ru": "Альбигойцы"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Seduction",
    "ru": "Соблазн"
   },
   "bearing": {
    "en": "The Cathari are temptation incarnate, and they have an uncanny knack for knowing the desires of others. The bearing modifier affects rolls to tempt and seduce others.",
    "ru": "Катары — воплощённое искушение, и у них сверхъестественное чутьё на чужие желания. Модификатор осанки влияет на броски, чтобы искушать и соблазнять других."
   },
   "beliefs": [
    {
     "en": "The Path of Cathari sprang from the Catharist heresy of the Middle Ages. A dualistic philosophy, Cathar doctrine holds that the world was created in equal parts by a good (“light”) creator responsible for virtue and spirit, and an evil (“dark”) creator who fashioned the material world and its vices. The original Cathars believed the soul to be the root of all that is pure in humanity, while the material body was a shell in the corrupt physical world. Cathars pointed to the noble aspects of the spirit — compassion, sacrifice, honesty, and the like — as proof that the only true good lay in the ephemeral. The material world, with its suffering and misery, bore obvious flaws and imperfections. After much persecution, this dualistic doctrine vanished from the mortal world, crushed by papal declarations of heresy. Over the years, the vampires who favored tenets of the philosophy adopted it as their own.",
     "ru": "Путь Катаров вырос из средневековой ереси катаров. Дуалистическое учение катаров гласит, что мир был создан в равных долях добрым («светлым») творцом, ответственным за добродетель и дух, и злым («тёмным») творцом, который сотворил материальный мир и его пороки. Первые катары считали душу корнем всего чистого в человеке, а материальное тело — оболочкой в развращённом физическом мире. Катары указывали на благородные стороны духа — сострадание, самопожертвование, честность и тому подобное — как на доказательство того, что единственное истинное добро кроется в нематериальном. Материальный мир с его страданиями и бедствиями нёс явные изъяны и несовершенства. После долгих гонений это дуалистическое учение исчезло из смертного мира, раздавленное папскими объявлениями ереси. С годами вампиры, которым пришлись по душе положения этой философии, приняли её как свою."
    },
    {
     "en": "According to the vampires who follow this Path, the undead are minions of the evil creator, given eternal existence to tempt others with the lures of the material world. Followers of the Path believe that they fulfill a destiny as creatures tied to the physical world through vampiric immortality. Because vampires have been denied the spiritual realms of death, the Albigensians reason that they must serve the vices of the physical realm. Therefore, they seek to spread evil and corruption, seeing iniquity as their natural state.",
     "ru": "По мнению вампиров на этом Пути, не-мёртвые — слуги злого творца, получившие вечное существование, чтобы искушать других соблазнами материального мира. Последователи Пути верят, что исполняют предназначение существ, привязанных к физическому миру вампирским бессмертием. Раз вампирам закрыты духовные царства смерти, рассуждают Альбигойцы, они должны служить порокам физического мира. Поэтому они стремятся распространять зло и разврат, видя в беззаконии своё естественное состояние."
    },
    {
     "en": "The Albigensians have perfected a code of evils in which to indulge, however. Theirs is not a Path of pointless amorality. Taking the beliefs of the original Cathar priests and twisting them, these vampires deliberately search for means of spreading evil. They pursue sins of greed, lust, and pride avidly. Cathars seek material wealth and comforts, and they encourage others to do the same. A vampire can serve his proper purpose only by embracing the flaws inherent to his form and to the world, and accepting his duties as a purveyor of vice. Followers of the Path of Cathari thus ironically find spirituality in depravity.",
     "ru": "Однако Альбигойцы выработали целый кодекс пороков, которым следует предаваться. Их Путь — не бессмысленная безнравственность. Взяв убеждения первых катарских священников и извратив их, эти вампиры намеренно ищут способы распространять зло. Они усердно предаются грехам алчности, похоти и гордыни. Катары стремятся к материальному богатству и удобствам и поощряют к тому же других. Вампир может служить своему истинному предназначению, лишь принимая изъяны, присущие его телу и миру, и принимая свои обязанности поставщика порока. Так последователи Пути Катаров, по иронии, находят духовность в порочности."
    }
   ],
   "ethics": [
    {
     "en": "Indulge in vice. Wealth, sensuality, and material power are hallmarks of the physical world.",
     "ru": "Предавайся пороку. Богатство, чувственность и материальная власть — отличительные черты физического мира."
    },
    {
     "en": "Lead others to temptation. It is your role to promote the depravity of the world.",
     "ru": "Вводи других в искушение. Твоя роль — способствовать порочности мира."
    },
    {
     "en": "Grant the Curse of Caine to those with great passion. Undeath is an evil curse, but those with great conviction can use it well.",
     "ru": "Передавай Проклятие Каина тем, в ком сильна страсть. Не-жизнь — злое проклятие, но те, в ком велика убеждённость, могут хорошо им распорядиться."
    },
    {
     "en": "The entire material world and its denizens are corrupt. Expect betrayal and wickedness.",
     "ru": "Весь материальный мир и его обитатели порочны. Жди предательства и злобы."
    },
    {
     "en": "Your role as a creature of evil is predestined. Accept it and fulfill your purpose.",
     "ru": "Твоя роль существа зла предопределена. Прими её и исполни своё предназначение."
    },
    {
     "en": "Death simply leads to reincarnation. Mortals return after you kill them. However, you should avoid Final Death, since you will return as a mortal if you die.",
     "ru": "Смерть ведёт лишь к перерождению. Смертные возвращаются после того, как ты их убьёшь. Однако тебе следует избегать Окончательной Смерти, ведь если ты умрёшь, то вернёшься смертным."
    }
   ],
   "history": [
    {
     "en": "The Path of Cathari grew out of the aftermath of the Albigensian Crusade in the 13th century. The Manicheanist beliefs in dualism influenced some members of the Church, leading to a 30-year war that many believe led to the creation of the mortal Inquisition. After Albigensian vampires resurfaced following the crusade, they developed this moral system out of the logical consequences of their philosophy, seeing vampires as tied to the mortal world and therefore purveyors of evil, while the spirits of humans possessed the only potential for good. Soon, many vampires took it upon themselves to fulfill their “duty” as providers of the mortal world’s corruption. Over the intervening years, the Path changed to include broader philosophies and less formal religious overtones. The Path continued to prove adaptable, keeping the core belief of vampires as traffickers in the vices of the material world. Quite a few vampires find purpose in the business of pleasure — and damnation.",
     "ru": "Путь Катаров вырос из последствий Альбигойского крестового похода XIII века. Манихейская вера в дуализм повлияла на некоторых членов Церкви, что привело к 30-летней войне, которая, по мнению многих, и породила смертную Инквизицию. Когда после крестового похода альбигойские вампиры вновь появились, они выстроили эту моральную систему как логическое следствие своей философии, видя вампиров привязанными к смертному миру, а значит, поставщиками зла, тогда как лишь души людей обладали потенциалом для добра. Вскоре многие вампиры взяли на себя «долг» нести смертному миру разврат. С годами Путь вобрал более широкие философии и утратил часть формальных религиозных черт. Путь продолжал доказывать свою гибкость, сохраняя главное убеждение: вампиры — торговцы пороками материального мира. Немало вампиров находят смысл в торговле удовольствием — и проклятием."
    }
   ],
   "practices": [
    {
     "en": "The Albigensians lead others to temptation, despoiling the purity of the spirit. Neonates and elders alike can be found among the Albigensians. Many practitioners see the fast-paced, decaying modern world as a sign of success for the forces of the evil creator, and they seek out ever more challenging converts among mortals and vampires alike.",
     "ru": "Альбигойцы вводят других в искушение, оскверняя чистоту духа. Среди Альбигойцев есть и неонаты, и старейшины. Многие последователи видят в стремительном, разлагающемся современном мире признак успеха сил злого творца и ищут всё более трудных новообращённых среди смертных и вампиров."
    }
   ],
   "followers": [
    {
     "en": "Albigensians are hedonistic and impulsive, but they believe that they serve a purpose. The followers of this Path are not lazy; rather, they undertake their duties with fanatical abandon. Each Albigensian considers it his duty to embody the vices of the material world and to share those comforts and pleasures with others. The Cathari encourage others to explore their monstrous natures and to spread hedonism among mortals.",
     "ru": "Альбигойцы гедонистичны и порывисты, но верят, что служат цели. Последователи этого Пути не ленивы: они исполняют свои обязанности с фанатичной самоотдачей. Каждый Альбигоец считает своим долгом воплощать пороки материального мира и делиться этими удобствами и удовольствиями с другими. Катары побуждают других исследовать свою чудовищную природу и распространять гедонизм среди смертных."
    }
   ],
   "following": [
    {
     "en": "Cathari are usually quite passionate, devoted to vulgarity and pleasure. They see the mortal world as a vast playground wherein they may satiate their base urges and encourage others to do likewise. Believing themselves to be agents of immorality, the followers of this Path are often highly social, befriending and using others to serve their sinful purposes.",
     "ru": "Катары обычно страстны и преданы вульгарности и наслаждениям. Смертный мир они видят огромной площадкой для игр, где можно утолять низменные желания и побуждать к тому же других. Считая себя проводниками безнравственности, последователи этого Пути часто очень общительны: они заводят друзей и используют других для своих греховных целей."
    }
   ],
   "abilities": {
    "en": "Followers of the Path of Cathari indulge freely in vices and materialism, and they seek to spread these excesses. Thus, Social Abilities like Subterfuge and Streetwise are most useful. Some Albigensians also use Finance and Bureaucracy to earn money, making their unlives more luxurious. A few of the more studious followers of the Path indulge in Occult knowledge and Academics in order to study the roots of the Path.",
    "ru": "Последователи Пути Катаров свободно предаются порокам и материализму и стремятся распространять эти излишества. Поэтому полезнее всего Социальные Способности вроде Хитрости и Знания Улиц. Некоторые Альбигойцы также пользуются Финансами и Бюрократией, чтобы зарабатывать деньги и делать свою не-жизнь роскошнее. Немногие более прилежные последователи Пути изучают Оккультные Знания и Академические знания, чтобы постичь корни Пути."
   },
   "disciplines": {
    "en": "Albigensians prefer Disciplines that allow them to fulfill their grim purpose. Dominate and Presence are most valued for the ability to coerce mortals into cooperation. They regard the Discipline of Animalism highly as well, due to its reflection in Biblical powers, from which the followers of this Path take some of their beliefs.",
    "ru": "Альбигойцы предпочитают Дисциплины, позволяющие им исполнять своё мрачное предназначение. Доминирование и Присутствие ценятся выше всего за способность принуждать смертных к сотрудничеству. Высоко ценят они и Дисциплину Анимализма за её отражение в библейских силах, из которых последователи этого Пути черпают часть своих убеждений."
   },
   "sins": [
    {
     "g": {
      "en": "Exercising restraint",
      "ru": "Проявление сдержанности"
     },
     "r": {
      "en": "One’s purpose is excess, not moderation.",
      "ru": "Твоё предназначение — излишество, а не умеренность."
     }
    },
    {
     "g": {
      "en": "Showing trust",
      "ru": "Проявление доверия"
     },
     "r": {
      "en": "Use or be used.",
      "ru": "Используй или будешь использован."
     }
    },
    {
     "g": {
      "en": "Failing to pass on the Curse to the passionately wicked or virtuous",
      "ru": "Не передать Проклятие страстно порочному или добродетельному"
     },
     "r": {
      "en": "The depraved can serve evil better as vampires; the virtuous can be overcome by the Curse.",
      "ru": "Порочные лучше служат злу вампирами; добродетельных может одолеть Проклятие."
     }
    },
    {
     "g": {
      "en": "Failing to ride the wave in frenzy",
      "ru": "Не оседлать волну в Безумии"
     },
     "r": {
      "en": "The Beast, as well as the higher self, must be indulged.",
      "ru": "Нужно потакать и Зверю, и высшему «я»."
     }
    },
    {
     "g": {
      "en": "Acting against another Albigensian",
      "ru": "Действие против другого Альбигойца"
     },
     "r": {
      "en": "Those of like purpose should fulfill that purpose, not quarrel among themselves.",
      "ru": "Те, у кого одна цель, должны исполнять её, а не ссориться между собой."
     }
    },
    {
     "g": {
      "en": "Impassioned killing",
      "ru": "Убийство в порыве страсти"
     },
     "r": {
      "en": "Murder achieves no greater end; dead men cannot sully their souls.",
      "ru": "Убийство не достигает высшей цели; мёртвые не могут осквернить свои души."
     }
    },
    {
     "g": {
      "en": "Sacrificing gratification for someone else’s convenience",
      "ru": "Пожертвовать удовольствием ради чужого удобства"
     },
     "r": {
      "en": "Promote physical pleasures, not altruistic achievements.",
      "ru": "Поощряй телесные наслаждения, а не бескорыстные свершения."
     }
    },
    {
     "g": {
      "en": "Refraining from indulgence",
      "ru": "Воздержание от удовольствий"
     },
     "r": {
      "en": "The material world is a place for the gratification of the flesh.",
      "ru": "Материальный мир — место для услады плоти."
     }
    },
    {
     "g": {
      "en": "Arbitrary killing",
      "ru": "Произвольное убийство"
     },
     "r": {
      "en": "Killing a mortal prevents his bringing about his own damnation.",
      "ru": "Убийство смертного мешает ему самому навлечь на себя проклятие."
     }
    },
    {
     "g": {
      "en": "Encouraging others to exercise restraint",
      "ru": "Призывать других к сдержанности"
     },
     "r": {
      "en": "Vampires are creatures of evil; the vampire’s purpose is to corrupt, not save.",
      "ru": "Вампиры — создания зла; предназначение вампира — развращать, а не спасать."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "dominate",
    "presence",
    "animalism"
   ]
  },
  "feral-heart": {
   "name": {
    "en": "Path of the Feral Heart",
    "ru": "Путь Дикого Сердца"
   },
   "nickname": {
    "en": "Beasts",
    "ru": "Звери"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Menace",
    "ru": "Угроза"
   },
   "bearing": {
    "en": "Those in the presence of a Beast know that she is a true hunter, just as deer do when confronting a wolf. The bearing modifier applies to rolls aimed at terrifying or cowing an opponent.",
    "ru": "Те, кто оказался рядом со Зверем, знают, что перед ними настоящий охотник, — как знает олень при встрече с волком. Модификатор осанки применяется к броскам, цель которых — напугать или подавить противника."
   },
   "beliefs": [
    {
     "en": "Vampires are the ultimate hunters — immortal and invulnerable. The Beast Within is merely the expression of the predator’s instinct. To deny one’s atavistic impulses is to go against the dictates of nature, or so this Path’s followers believe. A vampire can only survive by adhering to her inner character and accepting the monstrous drives that accompany the unliving state. Though the Beasts do not revel in their predations, neither do they avoid them. By learning to accept the role of hunter, thereby acknowledging the proper role of the unliving, a vampire becomes like an animal: feral, predatory, but ultimately in her proper place.",
     "ru": "Вампиры — совершенные охотники, бессмертные и неуязвимые. Внутренний Зверь — лишь выражение инстинкта хищника. Отрицать свои атавистические порывы — значит идти против велений природы, или так считают последователи этого Пути. Вампир может выжить, лишь придерживаясь своей внутренней сути и принимая чудовищные влечения, сопутствующие не-жизни. Звери не упиваются своей охотой, но и не избегают её. Научившись принимать роль охотника и тем самым признав истинное место не-мёртвых, вампир становится подобен животному: диким, хищным, но в конечном счёте находящимся на своём месте."
    },
    {
     "en": "A follower of this Path feels that the Beast is a natural part of being a vampire and that its needs must be satiated. Still, the vampire is intelligent, and a cunning hunter is a more effective one. Therefore, it is important to strike a balance between Beast and Man — the feral cunning and vicious instincts of the vampire are excellent survival tools, tempered by the reasoning and insight of the mind. By satiating the Beast’s urges from time to time, the vampire ironically gains a greater degree of personal control.",
     "ru": "Последователь этого Пути считает Зверя естественной частью вампира, чьи потребности нужно утолять. И всё же вампир разумен, а хитрый охотник действует успешнее. Поэтому важно соблюдать равновесие между Зверем и Человеком: дикая хитрость и свирепые инстинкты вампира — превосходные орудия выживания, если их умеряют рассудок и проницательность разума. По иронии, время от времени утоляя порывы Зверя, вампир обретает большую власть над собой."
    },
    {
     "en": "Vampires on the Path of the Feral Heart (sometimes called the Path of the Beast) have little use for the trappings of civilization or education. Modern transportation and weaponry is unnecessary, for the unliving form provides the necessary tools to stalk and kill. Subterfuge and politics are trivial concerns; politicking does not bring blood to one’s throat. Vampires are made to hunt and kill, and the followers of this Path excel at both.",
     "ru": "Вампирам на Пути Дикого Сердца (его иногда называют Путём Зверя) мало проку от атрибутов цивилизации или образования. Современный транспорт и оружие не нужны: не-мёртвое тело даёт все необходимые орудия, чтобы выслеживать и убивать. Хитрости и политика — пустяки: политиканство не приносит крови к горлу. Вампиры созданы, чтобы охотиться и убивать, и последователи этого Пути превосходны и в том и в другом."
    }
   ],
   "ethics": [
    {
     "en": "Survival is your first concern.",
     "ru": "Выживание — твоя первая забота."
    },
    {
     "en": "Politics or technology simply get in the way of the hunt.",
     "ru": "Политика и технологии лишь мешают охоте."
    },
    {
     "en": "Learn to strike a balance with your Beast. Engage in the brutal actions necessary to survive, but retain your intelligence and cunning.",
     "ru": "Научись соблюдать равновесие со своим Зверем. Совершай жестокие поступки, необходимые для выживания, но сохраняй разум и хитрость."
    },
    {
     "en": "The “natural world” is an illusion. All things must live according to their forms, and even civilization is natural because it is the form of humanity.",
     "ru": "«Природный мир» — иллюзия. Всё должно жить согласно своей форме, и даже цивилизация естественна, потому что это форма человечества."
    },
    {
     "en": "Although fire can kill you, you must master your fear so that you can kill those who would use it against you.",
     "ru": "Огонь может убить тебя, но ты должен овладеть своим страхом, чтобы убивать тех, кто применит его против тебя."
    },
    {
     "en": "Whether running alone or with a pack, your loyalties must be absolute. You have no time for shifting allegiances.",
     "ru": "Охотишься ли ты в одиночку или со стаей, твоя верность должна быть абсолютной. У тебя нет времени на переменчивые союзы."
    }
   ],
   "history": [
    {
     "en": "The Path of the Feral Heart seems to have grown out of ancient codes by which vampiric berserkers accepted their animalistic nature. Espoused originally by the Gangrel, the Path spread to a few other vampires who learned to elevate their predatory ways. This Path was never a popular one, but its constituency remained constant throughout the ages. The Path has changed relatively little over the years. Beasts see no real need to “adapt” the Path to a more modern age.",
     "ru": "Похоже, Путь Дикого Сердца вырос из древних кодексов, по которым вампиры-берсерки принимали свою звериную природу. Изначально его исповедовали Гангрелы, затем Путь распространился среди немногих других вампиров, научившихся возвышать свои хищные повадки. Этот Путь никогда не был популярен, но число его сторонников оставалось неизменным на протяжении веков. За годы Путь почти не изменился: Звери не видят настоящей нужды «приспосабливать» Путь к современности."
    }
   ],
   "practices": [
    {
     "en": "Beasts have no real organization, and they rarely engage in any sort of concerted rituals or traditions. Some few nomads, though, exist as wandering hunters. When Beasts meet, they often indulge in the Gangrel practice of sharing stories or indulging in a little practice combat. Beasts also serve as frighteningly effective assassins; their loyalty, once given, is unquestionable. Beasts who feel that a particular individual is a threat to themselves or their pack are relentless in hunting and destroying the opposition.",
     "ru": "У Зверей нет настоящей организации, и они редко проводят какие-либо совместные ритуалы или следуют традициям. Однако некоторые немногие кочевники существуют как странствующие охотники. При встрече Звери часто следуют обычаю Гангрелов делиться историями или устраивают небольшой учебный поединок. Звери также служат пугающе умелыми убийцами; их верность, однажды отданная, несомненна. Звери, решившие, что кто-то угрожает им самим или их стае, неумолимо выслеживают и уничтожают противника."
    }
   ],
   "followers": [
    {
     "en": "Most Beasts care little for fashion or attire, instead choosing functional clothing that serves well while hunting. Some Beasts even disdain ornamentation and clothing completely, though these are rare. Followers of this Path often have a great attunement to their senses, and such individuals are often noted carefully listening to and watching their surroundings at all times, or even staying in constant slow motion and sniffing at the air so as to avoid hidden adversaries. Many Gangrel follow this Path, and they invariably have animalistic features that they do not bother to conceal.",
     "ru": "Большинству Зверей мало дела до моды и нарядов: они выбирают практичную одежду, удобную на охоте. Некоторые Звери даже совсем пренебрегают украшениями и одеждой, хотя таких немного. Последователи этого Пути часто очень чутки к своим ощущениям: их нередко замечают за тем, как они всё время внимательно прислушиваются и присматриваются к окружению или даже постоянно двигаются медленно и принюхиваются, чтобы не пропустить скрытых противников. Этому Пути следуют многие Гангрелы, и у них неизменно есть звериные черты, которые они не трудятся скрывать."
    }
   ],
   "following": [
    {
     "en": "Beasts must always recognize and indulge in their predatory natures. Followers of this Path therefore strive to develop their prowess as hunters. A Beast has little desire to use the trappings of technology, believing that the vampiric form provides him with all of the powers necessary to survive. Indulgence in politics is frowned upon, as there are more important matters to handle; force is a simpler and often more effective tool. Mercy and compassion have no place in the predator’s heart, and enemies must be harshly destroyed while allies and packmates are protected, as they in turn protect the individual. Beasts do not kill whimsically, but when killing is necessary, there must be no hesitation.",
     "ru": "Звери должны всегда признавать свою хищную природу и потакать ей. Поэтому последователи этого Пути стремятся развивать охотничье мастерство. Зверю мало хочется пользоваться благами технологий: он верит, что вампирское тело даёт ему все силы, необходимые для выживания. Увлечение политикой не одобряется — есть дела поважнее; сила — более простое и часто более действенное орудие. Милосердию и состраданию нет места в сердце хищника: врагов нужно безжалостно уничтожать, а союзников и собратьев по стае защищать, ведь они, в свою очередь, защищают его. Звери не убивают по прихоти, но когда убийство необходимо, медлить нельзя."
    }
   ],
   "abilities": {
    "en": "Not surprisingly, most Beasts are highly skilled trackers and hunters. Survival is paramount among these vampires, as well as Brawl and Athletics. Animal Ken is common, though a Beast is just as likely to feed upon an animal as to emulate it. Because they are in touch with their inner natures, many followers of this Path develop a great deal of Empathy — not that they feel any pity for their prey, but rather they intuitively understand the motives of their victims. Intimidation is also fairly common, for the simmering fury just below the surface of the Beast’s outward calm is truly terrifying.",
    "ru": "Неудивительно, что большинство Зверей — весьма умелые следопыты и охотники. Главное для этих вампиров — Выживание, а также Борьба и Атлетика. Часто встречается Знание Животных, хотя Зверь с равной вероятностью и питается животным, и подражает ему. Поскольку они в ладу со своей внутренней природой, многие последователи этого Пути развивают сильную Эмпатию — не потому, что жалеют добычу, а потому, что интуитивно понимают побуждения своих жертв. Довольно распространено и Запугивание: кипящая под внешним спокойствием Зверя ярость поистине ужасает."
   },
   "disciplines": {
    "en": "Disciplines are a matter of survival for followers of this Path. Animalism is useful in learning from lesser predators and for feeding. Fortitude is valued, as Beasts must be rugged enough to survive any conditions. The natural weapons and hunting benefits of Protean are likewise considered valuable, and some Beasts learn Obfuscate or Celerity to become faster and cagier hunters.",
    "ru": "Для последователей этого Пути Дисциплины — вопрос выживания. Анимализм полезен, чтобы учиться у меньших хищников и питаться. Ценится Стойкость: Звери должны быть достаточно выносливы, чтобы выжить в любых условиях. Столь же ценны естественное оружие и охотничьи преимущества Превращения, а некоторые Звери изучают Затемнение или Стремительность, чтобы стать более быстрыми и хитрыми охотниками."
   },
   "sins": [
    {
     "g": {
      "en": "Hunting with means other than your own vampiric powers",
      "ru": "Охота любыми средствами, кроме собственных вампирских сил"
     },
     "r": {
      "en": "The perfect hunter needs no tools.",
      "ru": "Совершенному охотнику не нужны орудия."
     }
    },
    {
     "g": {
      "en": "Engaging in politics",
      "ru": "Участие в политике"
     },
     "r": {
      "en": "Political struggles do not yield sustenance.",
      "ru": "Политическая борьба не даёт пропитания."
     }
    },
    {
     "g": {
      "en": "Remaining in the presence of fire or sunlight, except to kill an enemy",
      "ru": "Оставаться рядом с огнём или солнечным светом, кроме как чтобы убить врага"
     },
     "r": {
      "en": "There is no sense in courting Final Death.",
      "ru": "Нет смысла заигрывать с Окончательной Смертью."
     }
    },
    {
     "g": {
      "en": "Acting in an overly cruel manner",
      "ru": "Чрезмерно жестокое поведение"
     },
     "r": {
      "en": "Death is natural; feeding is natural. Torture and cruelty are not.",
      "ru": "Смерть естественна; питание естественно. Пытки и жестокость — нет."
     }
    },
    {
     "g": {
      "en": "Failing to hunt when hungry",
      "ru": "Не охотиться, когда голоден"
     },
     "r": {
      "en": "The vampire’s purpose is to feed.",
      "ru": "Предназначение вампира — питаться."
     }
    },
    {
     "g": {
      "en": "Failing to support your pack or allies",
      "ru": "Не поддержать свою стаю или союзников"
     },
     "r": {
      "en": "Support your family, and it will support you.",
      "ru": "Поддерживай свою семью, и она поддержит тебя."
     }
    },
    {
     "g": {
      "en": "Killing without need",
      "ru": "Убийство без нужды"
     },
     "r": {
      "en": "A dead vessel may not be fed from in the future.",
      "ru": "От мёртвого сосуда больше не напиться."
     }
    },
    {
     "g": {
      "en": "Failing to follow one’s instincts",
      "ru": "Не следовать своим инстинктам"
     },
     "r": {
      "en": "Instinct is the basis of predatory nature.",
      "ru": "Инстинкт — основа хищной природы."
     }
    },
    {
     "g": {
      "en": "Killing a creature other than for survival",
      "ru": "Убийство существа не ради выживания"
     },
     "r": {
      "en": "A kill’s purpose is sustenance.",
      "ru": "Цель убийства — пропитание."
     }
    },
    {
     "g": {
      "en": "Refusing to kill to survive",
      "ru": "Отказ убить ради выживания"
     },
     "r": {
      "en": "Vampires are hunters; everyone else is the hunted.",
      "ru": "Вампиры — охотники; все остальные — добыча."
     }
    }
   ],
   "sidebars": [
    {
     "title": {
      "en": "The Path of Harmony",
      "ru": "Путь Гармонии"
     },
     "text": {
      "en": "In past nights, the Path of the Feral Heart was known as the Path of Harmony, espousing a strong connection to nature and to the predatory characteristics of individual vampires. Although a Harmonist feels no remorse for doing what he must do by nature (hunting, feeding, and killing) he tempers these actions with an understanding of his place in the natural world. As a result, Harmonists espouse the virtues of Conscience, rather than Conviction.",
      "ru": "В прошлые ночи Путь Дикого Сердца был известен как Путь Гармонии и проповедовал крепкую связь с природой и с хищными чертами каждого вампира. Хотя Гармонист не чувствует угрызений за то, что должен делать по природе (охотиться, питаться и убивать), он умеряет эти поступки пониманием своего места в мире природы. Поэтому Гармонисты исповедуют Добродетель Совести, а не Убеждённости."
     }
    }
   ],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "animalism",
    "fortitude",
    "protean",
    "obfuscate",
    "celerity"
   ]
  },
  "honorable-accord": {
   "name": {
    "en": "Path of Honorable Accord",
    "ru": "Путь Почётного Соглашения"
   },
   "nickname": {
    "en": "Knights",
    "ru": "Рыцари"
   },
   "virtues": {
    "en": "Conscience and Self-Control",
    "ru": "Совесть и Самоконтроль"
   },
   "bearingName": {
    "en": "Devotion",
    "ru": "Преданность"
   },
   "bearing": {
    "en": "The Knights keep their word, and are very difficult to sway from their duty. The bearing modifier affects rolls to resist attempts to manipulate or force them to go against their given purpose.",
    "ru": "Рыцари держат слово, и их очень трудно отвратить от долга. Модификатор осанки влияет на броски сопротивления попыткам манипулировать ими или заставить их пойти против своего назначения."
   },
   "beliefs": [
    {
     "en": "In a world rife with corruption, malevolence, and insanity, some vampires find direction through a firm and unyielding code of personal conduct. These vampires do not delve into philosophical questions of existence or wanton indulgence of their monstrous sides. Instead, they focus upon one singular principle: honor. Order, fairness, and duty are the watchwords of these undead, and though still monstrous, they abide by standards of conduct that are rigidly understandable.",
     "ru": "В мире, полном разврата, злобы и безумия, некоторые вампиры находят направление в твёрдом и непреклонном кодексе личного поведения. Эти вампиры не углубляются в философские вопросы существования и не предаются бездумно своей чудовищной стороне. Вместо этого они сосредоточены на одном-единственном принципе — чести. Порядок, справедливость и долг — девиз этих не-мёртвых, и хотя они по-прежнему чудовища, они соблюдают нормы поведения, понятные до жёсткости."
    },
    {
     "en": "To a follower of this Path, unlife must be given direction and purpose. These vampires choose honor as their guiding hand. By focusing on firm rules and personal boundaries, the Knights keep the rage of the Beast at bay. Accepting a duty and fulfilling its obligations provides the Knights with goals to achieve. Bound by their codes of honor, these vampires uphold causes with the utmost devotion, even to the ends of their unlives.",
     "ru": "Для последователя этого Пути не-жизни нужно дать направление и цель. Своей путеводной рукой эти вампиры избирают честь. Сосредоточившись на твёрдых правилах и личных границах, Рыцари держат ярость Зверя в узде. Принятый долг и исполнение его обязательств дают Рыцарям цели, которых нужно достичь. Связанные кодексами чести, эти вампиры с величайшей преданностью отстаивают своё дело — до конца своей не-жизни."
    },
    {
     "en": "Make no mistake; the vampires who follow this Path are not compassionate or humane in any sense. Indeed, they see humans as little more than chattel or food, and undeserving of the considerations of honor that are bestowed upon other vampires. Even so, a Knight will never willingly break his given word or renege on an agreement, as doing so would be a disgrace to personal honor. The subject of commitment matters little to a follower of this Path. It is the strength of the commitment and the unyielding determination that is important.",
     "ru": "Не заблуждайтесь: вампиры на этом Пути ни в каком смысле не сострадательны и не человечны. Людей они видят немногим лучше скота или пищи, недостойными тех соображений чести, которыми удостаивают других вампиров. И всё же Рыцарь никогда по своей воле не нарушит данного слова и не отступится от соглашения — это было бы позором для его личной чести. Предмет обязательства для последователя этого Пути мало важен. Важны сила обязательства и непоколебимая решимость."
    },
    {
     "en": "Many of the beliefs of the followers of this Path mirror the feudal codes of chivalry or the bushido of the samurai. Knights gladly suffer Final Death before showing cowardice or betraying their allies. Similarly, this Path’s soldiers uphold the policies of their Sects and organizations with fanatical zeal. Pitted against an unyielding or recalcitrant foe, a solitary Knight is a fatalistic and deadly warrior.",
     "ru": "Многие убеждения последователей этого Пути отражают феодальные кодексы рыцарства или бусидо самураев. Рыцари охотно принимают Окончательную Смерть, лишь бы не проявить трусость и не предать союзников. Точно так же воины этого Пути с фанатичным рвением отстаивают политику своих Сект и организаций. Против непреклонного или упорного врага одинокий Рыцарь — фаталистичный и смертоносный воин."
    }
   ],
   "ethics": [
    {
     "en": "Always keep your word and honor your agreements.",
     "ru": "Всегда держи слово и соблюдай соглашения."
    },
    {
     "en": "Never show cowardice. Overcome your fears.",
     "ru": "Никогда не проявляй трусости. Преодолевай свои страхи."
    },
    {
     "en": "Duty comes before personal matters.",
     "ru": "Долг прежде личных дел."
    },
    {
     "en": "Treat your equals and betters fairly and equitably. The dishonorable are beneath your contempt.",
     "ru": "Обращайся с равными и вышестоящими честно и справедливо. Бесчестные недостойны даже твоего презрения."
    },
    {
     "en": "Always repay your debts.",
     "ru": "Всегда возвращай долги."
    },
    {
     "en": "Support your comrades-at-arms in all things, except where they counsel treachery.",
     "ru": "Поддерживай соратников во всём, кроме тех случаев, когда они склоняют к предательству."
    }
   ],
   "history": [
    {
     "en": "The Path of Honorable Accord grew out of bygone nights, as vampires of the Dark Ages grappled with the problems of human morality by finding a harsh and unyielding code of conduct to replace the ethics of mankind. Sabbat followers of the Path turned their loyalty to the idealism of the Sect and the letter of the Code of Milan, in the process acquiring the moniker “followers of the Code.” There are also some Camarilla Archons and Alastors who follow the Path, loyal agents reserved for the most dangerous or difficult missions. A rare few Camarilla elders, primarily Ventrue, hold on to the precepts of this Path from their nights of vampiric, medieval chivalry.",
     "ru": "Путь Почётного Соглашения родился в давно минувшие ночи, когда вампиры Тёмных веков, бившиеся над вопросами человеческой морали, нашли суровый и непреклонный кодекс поведения на замену этике людей. Последователи Пути в Шабаше обратили свою верность к идеалам Секты и к букве Миланского Кодекса и в результате получили прозвище «последователи Кодекса». Есть и Архонты и Аластора Камарильи, следующие Пути, — верные агенты, которых берегут для самых опасных или трудных заданий. Редкие старейшины Камарильи, в основном Вентру, сохраняют заповеди этого Пути со времён вампирского средневекового рыцарства."
    },
    {
     "en": "Bound by loyalty to the ideals of their Sects, combined with a strong sense of duty and honor, the Knights fought to uphold the unity of both the Camarilla and the Sabbat over the centuries. Now, the Path of Honorable Accord forms the backbone of the Sabbat. The dedicated Knights are the core of the Sect, serving the ideals of the Sabbat with inhuman devotion.",
     "ru": "Связанные верностью идеалам своих Сект и сильным чувством долга и чести, Рыцари веками боролись за единство и Камарильи, и Шабаша. Ныне Путь Почётного Соглашения — становой хребет Шабаша. Преданные Рыцари составляют ядро Секты и служат идеалам Шабаша с нечеловеческой преданностью."
    }
   ],
   "practices": [
    {
     "en": "Followers of the Path of Honorable Accord have always placed a high value on ritual and ceremony. As a whole, the followers of the Path seek to knit together disparate factions under the common banner of loyalty to a cause. Although alternately ignored or derided by followers of other Paths, the Knights are a stern example of the best qualities of any vampire, and they cannot be faulted by their brethren. Knights do not often take leadership positions (as they find the political duplicity appalling), though they are at the forefront of many battles, showing courage and discipline unmatched by any other soldiers among the undead.",
     "ru": "Последователи Пути Почётного Соглашения всегда высоко ценили ритуал и церемонию. В целом последователи Пути стремятся сплотить разрозненные фракции под общим знаменем верности делу. Хотя последователи других Путей то не замечают, то высмеивают Рыцарей, те являют суровый пример лучших качеств любого вампира, и собратьям не в чем их упрекнуть. Рыцари нечасто занимают руководящие посты (политическое двуличие им отвратительно), но они в первых рядах многих сражений и проявляют храбрость и дисциплину, которым нет равных среди других воинов не-мёртвых."
    }
   ],
   "followers": [
    {
     "en": "Knights are by turns cold and aloof, yet honorable and trustworthy. A Knight never goes back on his word and always honors his agreements. He does not shirk his duty or flee from battle. Still, he is far from humane: The Knight sees humans as a resource, just as another warrior might see a fine warhorse as admirable but far from an equitable associate. Many of this Path’s followers display a grim and taciturn image, but the Knights are capable of humor and joviality — they simply find that duty outweighs personal gratification.",
     "ru": "Рыцари бывают то холодны и отстранённы, то благородны и надёжны. Рыцарь никогда не отступает от слова и всегда соблюдает соглашения. Он не уклоняется от долга и не бежит с поля боя. И всё же он далёк от человечности: людей Рыцарь видит ресурсом, как другой воин видит в прекрасном боевом коне нечто достойное восхищения, но вовсе не равного товарища. Многие последователи этого Пути держатся мрачно и немногословно, но Рыцари способны и на юмор и веселье — просто долг для них важнее личного удовольствия."
    }
   ],
   "following": [
    {
     "en": "A follower of the Path of Honorable Accord must always keep honor foremost in his mind. A Knight cannot act rashly or in haste; he must always be aware of the nature and consequences of his actions. The devout student of this Path must hold onto courage and discipline at all times while he seeks to dispense justice and fairness. The true Knight fights and dies for his cause.",
     "ru": "Последователь Пути Почётного Соглашения должен всегда ставить честь на первое место. Рыцарь не может действовать опрометчиво или поспешно; он должен всегда сознавать природу и последствия своих поступков. Ревностный ученик этого Пути должен неизменно хранить храбрость и дисциплину, стремясь вершить правосудие и справедливость. Истинный Рыцарь сражается и умирает за своё дело."
    }
   ],
   "abilities": {
    "en": "Knights study Melee, Brawl, and Athletics. Leadership and Expression are valued assets, as the Knight is often called upon to mediate disputes fairly. Similarly, Investigation and Law can help to discern truth and justice.",
    "ru": "Рыцари изучают Ближний бой, Борьбу и Атлетику. Ценятся Лидерство и Самовыражение, поскольку Рыцаря часто зовут справедливо разрешать споры. Точно так же Расследование и Право помогают установить истину и справедливость."
   },
   "disciplines": {
    "en": "Fortitude and Presence are considered the epitome of the Knightly way; these vampires are stalwart in defense and eloquent in discourse. Since so many Knights follow a martial destiny in the turbulent modern nights, Potence is fairly common as well. The Salubri antitribu of the Sabbat also develop the puissant abilities of Valeren.",
    "ru": "Стойкость и Присутствие считаются воплощением рыцарского пути: эти вампиры стойки в обороне и красноречивы в беседе. Поскольку многие Рыцари в бурные современные ночи избирают воинскую судьбу, довольно распространено и Могущество. Салюбри-антитрибу из Шабаша развивают также могучие способности Валерена."
   },
   "sins": [
    {
     "g": {
      "en": "Failing to uphold all the precepts of your group",
      "ru": "Не соблюдать все заповеди своей группы"
     },
     "r": {
      "en": "True duty to a cause requires sterling character.",
      "ru": "Истинный долг перед делом требует безупречного характера."
     }
    },
    {
     "g": {
      "en": "Failing to show hospitality to your allies",
      "ru": "Не проявить гостеприимства к союзникам"
     },
     "r": {
      "en": "Hospitality and generosity are the wealth of the soul.",
      "ru": "Гостеприимство и щедрость — богатство души."
     }
    },
    {
     "g": {
      "en": "Associating with the dishonorable",
      "ru": "Водиться с бесчестными"
     },
     "r": {
      "en": "Serve as an example, but do not be dragged into pettiness.",
      "ru": "Служи примером, но не позволяй втянуть себя в мелочность."
     }
    },
    {
     "g": {
      "en": "Failing to participate in your group’s rituals",
      "ru": "Не участвовать в ритуалах своей группы"
     },
     "r": {
      "en": "Tradition and ritual are important parts of heritage.",
      "ru": "Традиция и ритуал — важная часть наследия."
     }
    },
    {
     "g": {
      "en": "Disobeying your leader",
      "ru": "Неповиновение своему предводителю"
     },
     "r": {
      "en": "Loyalty is the keystone of hierarchy.",
      "ru": "Верность — краеугольный камень иерархии."
     }
    },
    {
     "g": {
      "en": "Failing to protect your allies",
      "ru": "Не защитить своих союзников"
     },
     "r": {
      "en": "Defend those who are worthy of your esteem.",
      "ru": "Защищай тех, кто достоин твоего уважения."
     }
    },
    {
     "g": {
      "en": "Placing personal concerns over duty",
      "ru": "Поставить личные заботы выше долга"
     },
     "r": {
      "en": "Duty is the vampire’s purpose.",
      "ru": "Долг — предназначение вампира."
     }
    },
    {
     "g": {
      "en": "Showing cowardice",
      "ru": "Проявление трусости"
     },
     "r": {
      "en": "Honor lies in fighting for a cause, not in fleeing it.",
      "ru": "Честь в том, чтобы сражаться за дело, а не бежать от него."
     }
    },
    {
     "g": {
      "en": "Killing without reason",
      "ru": "Убийство без причины"
     },
     "r": {
      "en": "Life and death are God’s to decree.",
      "ru": "Жизнь и смерть решает Бог."
     }
    },
    {
     "g": {
      "en": "Breaking your word or oath; failing to honor an agreement",
      "ru": "Нарушить слово или клятву; не соблюсти соглашение"
     },
     "r": {
      "en": "To break one’s oath is to be without the honor that defines existence.",
      "ru": "Нарушить клятву — значит лишиться чести, которая определяет существование."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conscience",
    "self-control"
   ],
   "discIds": [
    "fortitude",
    "presence",
    "potence",
    "valeren"
   ]
  },
  "lilith": {
   "name": {
    "en": "Path of Lilith",
    "ru": "Путь Лилит"
   },
   "nickname": {
    "en": "Bahari, Lilins",
    "ru": "Бахари, Лилины"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Tribulation",
    "ru": "Страдание"
   },
   "bearing": {
    "en": "The Bahari see enlightenment through pain and conflict, and they learn to turn pain to their advantage. The bearing modifier affects rolls impacted by their own wound penalties.",
    "ru": "Бахари видят просветление через боль и борьбу и учатся обращать боль себе на пользу. Модификатор осанки влияет на броски, на которые действуют их собственные штрафы за раны."
   },
   "beliefs": [
    {
     "en": "Considered heretical by most Cainites of the Sabbat, the fragments of Lilith’s teachings — sometimes erroneously referred to as the Lilith Cycle — showcase an elaborate history and an alternate tale of Creation itself. Cast out from the first garden for the crimes of elevating herself with the Fruits of Knowledge and Life, and for seeking to be equal to both man and God, Lilith wandered the unformed and barren world, becoming a power of creation equaling the deities of old. Through tribulation and pain she discovered the ways of survival; by fire and thorn she created her own garden, a mirror of the suffering and enlightenment that she endured. The architect of Caine’s power, the creator of magick, and the mother to gods, Lilith watered the seeds of wisdom with her own blood, which empowered anyone to walk through the fire and swim through the frost to come to the revelation of ultimate freedom and self-empowerment.",
     "ru": "Большинство Каинитов Шабаша считает еретическими обрывки учения Лилит — иногда ошибочно называемые Циклом Лилит, — в которых изложены подробная история и иное сказание о самом Сотворении. Изгнанная из первого сада за преступление — за то, что возвысила себя Плодами Знания и Жизни и стремилась сравняться и с мужчиной, и с Богом, — Лилит скиталась по неоформленному и бесплодному миру и стала силой творения, равной древним божествам. Через страдание и боль она открыла пути выживания; огнём и шипом она создала собственный сад — отражение страданий и просветления, которые она перенесла. Создательница силы Каина, творец магии и мать богов, Лилит поливала семена мудрости собственной кровью, и это давало каждому силу пройти сквозь огонь и проплыть сквозь лёд, чтобы прийти к откровению высшей свободы и власти над собой."
    },
    {
     "en": "Claiming followers among vampires and other denizens of the hidden world, the Bahari practice the ancient ways handed down by Lilith. By following the image of the mother-goddess, they raise themselves from the status of children. Like a parent disciplining an errant child, Lilith passes on a legacy of pain that teaches, and so the Bahari seek to overcome the weaknesses of their blind, helpless births, ascending to understanding and power. By walking in fire, impaling themselves on thorns and blades, suffering deprivation, and plunging into icy water, the Bahari excite their bodies and minds to true sensation, and open their consciousness to the entirety of the world. From the dizzying heights of comprehension, at the needlepoint of pain, they learn the true measure of creation, that they may take the formless stuff of the world and cast it in a new image.",
     "ru": "Бахари, у которых есть последователи среди вампиров и других обитателей скрытого мира, следуют древним путям, переданным Лилит. Следуя образу богини-матери, они поднимаются из состояния детей. Как родитель, наказывающий заблудшее дитя, Лилит передаёт наследие боли, которая учит, и Бахари стремятся преодолеть слабости своего слепого, беспомощного рождения, восходя к пониманию и силе. Ходя по огню, пронзая себя шипами и клинками, терпя лишения и погружаясь в ледяную воду, Бахари пробуждают тело и разум к подлинному ощущению и открывают сознание целостности мира. С головокружительных высот постижения, на острие боли, они узнают истинную меру творения, чтобы взять бесформенную материю мира и отлить её в новый образ."
    },
    {
     "en": "Make no mistake, the Bahari have little room for compassion or conscience. They fully believe that one must grasp the blade of enlightenment — and suffer its lacerations — before rising to the truth. Those who do not have the will or the insight to learn through suffering are chaff, cast aside sadly but unhesitatingly. No time or resource is wasted on those who do not have the overpowering need to suffer, change, and grow. The Hierophants, the vampire-priests of Lilith, choose those who have heard Lilith’s song and punish, flagellate, and excoriate them until they arrive on the cusp of seething awareness. Only then are the tears brushed away with lover’s care, the wounds comforted, and the supplicants brought into the fullness of Lilith’s glorious Path.",
     "ru": "Не заблуждайтесь: у Бахари мало места для сострадания или совести. Они твёрдо верят, что прежде чем подняться к истине, нужно схватиться за клинок просветления — и вытерпеть его порезы. Те, у кого нет воли или проницательности учиться через страдание, — мякина, которую отбрасывают с сожалением, но без колебаний. Ни времени, ни сил не тратят на тех, у кого нет всепоглощающей потребности страдать, меняться и расти. Иерофанты, вампиры-жрецы Лилит, выбирают тех, кто услышал песнь Лилит, и наказывают, бичуют и истязают их, пока те не окажутся на пороге кипящего осознания. Лишь тогда слёзы утирают с нежностью любовника, раны утешают, а просителей вводят в полноту славного Пути Лилит."
    }
   ],
   "ethics": [
    {
     "en": "Only through pain are we elevated.",
     "ru": "Лишь через боль мы возвышаемся."
    },
    {
     "en": "Be teacher, torturer, and lover to any who seek enlightenment.",
     "ru": "Будь учителем, мучителем и любовником каждому, кто ищет просветления."
    },
    {
     "en": "Practice what you learn. Wisdom is meaningless unless it accompanies action.",
     "ru": "Применяй то, чему научился. Мудрость ничего не значит без действия."
    },
    {
     "en": "Cultivate a garden, that you may show the power of your own creation.",
     "ru": "Возделывай сад, чтобы показать силу собственного творения."
    },
    {
     "en": "Seek out those on the border of awareness and initiate them.",
     "ru": "Ищи тех, кто на пороге осознания, и посвящай их."
    },
    {
     "en": "Gather with your brothers and sisters to share your learning and anguish.",
     "ru": "Собирайся с братьями и сёстрами, чтобы делиться знанием и мукой."
    }
   ],
   "history": [
    {
     "en": "According to apocryphal tales, the cult of Lilith started when a vampire Methuselah, searching for ancient artifacts in Africa some millennia ago, discovered strange writings purported to tell of the Dark Mother. Although this Cainite could not acquire the artifacts, he carried with him the knowledge of what he had seen. Soundly defeated by the mortal and demonic guardians of the writings, he retreated to gather others to him with the knowledge and insight to delve into the mysteries pieced together from the fragments. Over the years, followers of the Path of Lilith slowly spread their archaic knowledge, drawing in small numbers of erudite and mystically curious vampires. The Path eventually took on aspects of religion as it absorbed the rituals and ceremonies of its followers’ native lands.",
     "ru": "Согласно апокрифическим преданиям, культ Лилит возник, когда вампир-Мафусаил, тысячи лет назад искавший в Африке древние артефакты, обнаружил странные писания, якобы повествующие о Тёмной Матери. Этот Каинит не смог завладеть артефактами, но унёс с собой знание об увиденном. Наголову разбитый смертными и демоническими стражами писаний, он отступил, чтобы собрать вокруг себя тех, у кого были знания и проницательность, чтобы проникнуть в тайны, сложенные из обрывков. Годами последователи Пути Лилит медленно распространяли своё архаичное знание, привлекая небольшое число учёных и мистически любопытных вампиров. Со временем Путь приобрёл черты религии, впитав ритуалы и обряды родных земель своих последователей."
    },
    {
     "en": "The Path of Lilith never had very much of a following in the Sabbat, where the antithetical Path of Caine took sway, but enough followers existed to ensure that the Path survived. Indeed, even some elders of the Camarilla came to follow the Path. As rumors of Gehenna grow, more vampires are drawn to the apocryphal teachings of this Path. The visions of Caine as a blundering fool, cursed with incredible power that he refuses to understand, draw together vampires who seek an alternate means to survive the End Times. Through the auspices of the Dark Mother, they hope to rise above their Cainite nature and become untouchable to the Antediluvians.",
     "ru": "У Пути Лилит никогда не было большого числа последователей в Шабаше, где властвовал противоположный ему Путь Каина, но их хватило, чтобы Путь выжил. Более того, этому Пути стали следовать даже некоторые старейшины Камарильи. По мере того как множатся слухи о Геенне, всё больше вампиров привлекает апокрифическое учение этого Пути. Видение Каина как неуклюжего глупца, проклятого невероятной силой, которую он не желает понять, объединяет вампиров, ищущих иного способа пережить Последние Времена. Под покровительством Тёмной Матери они надеются подняться над своей каинитской природой и стать недосягаемыми для Допотопных."
    }
   ],
   "practices": [
    {
     "en": "Modern Bahari inherit many of the traditions of their ancient forebears. The followers of this Path rarely discard rituals or beliefs, for only true understanding of all of the world’s mysteries can unlock the door to enlightenment. As such, the Bahari employ many and varied rites of worship. They often cultivate the hidden knowledge of alien cultures, and they are quick to absorb and adapt new and different occult practices. Because of this openness, Bahari engage in a loose network of vampires who trade lore and mystical knowledge, even dealing with wizards, ghosts, and other keepers of ancient secrets. Bahari often practice rituals that are bizarre even by the standards of the Sabbat, and though they are loyal as long as they may continue to practice their rites, the final loyalty of all Bahari is ultimately to themselves.",
     "ru": "Современные Бахари унаследовали многие традиции древних предшественников. Последователи этого Пути редко отказываются от ритуалов или верований, ведь лишь подлинное понимание всех тайн мира может отпереть дверь к просветлению. Поэтому Бахари используют множество разнообразных обрядов поклонения. Они часто осваивают скрытое знание чуждых культур и быстро перенимают и приспосабливают новые и необычные оккультные практики. Благодаря этой открытости Бахари поддерживают свободную сеть вампиров, обменивающихся преданиями и мистическим знанием, и даже имеют дело с волшебниками, призраками и другими хранителями древних тайн. Бахари часто проводят ритуалы, странные даже по меркам Шабаша, и хотя они верны, пока могут продолжать свои обряды, в конечном счёте каждый Бахари верен лишь себе."
    }
   ],
   "followers": [
    {
     "en": "Bahari live fast-paced, hectic unlives, constantly striving for the next change and the next learning experience. Anything that shocks or outrages the sensibilities of others is fair game, since there is always the hope of pushing someone beyond the boundaries of the banal. Bahari cherish the development of personal understanding, so followers of this Path can be found equally among the squalid and the wealthy. When moving among mortals, Bahari are flamboyant and mysterious. In their ceremonies, they often wear flowing, open cloaks and ceremonial masks of wood or bone.",
     "ru": "Бахари живут стремительной, суматошной не-жизнью, постоянно стремясь к следующей перемене и следующему уроку. Всё, что шокирует или оскорбляет чувства других, — законная добыча, ведь всегда есть надежда вытолкнуть кого-то за пределы обыденности. Бахари дорожат развитием личного понимания, поэтому последователей этого Пути можно встретить одинаково и среди нищих, и среди богачей. Среди смертных Бахари держатся броско и таинственно. В своих обрядах они часто носят развевающиеся открытые плащи и церемониальные маски из дерева или кости."
    },
    {
     "en": "Contrary to some beliefs, this Path is not exclusively followed by women, although they do make up a majority of its practitioners. Anyone who throws away the caul of childish ignorance for painful maturity is welcome in the circle of Lilith.",
     "ru": "Вопреки некоторым мнениям, этому Пути следуют не только женщины, хотя они и составляют большинство его приверженцев. Каждый, кто сбрасывает покров детского неведения ради болезненной зрелости, желанен в круге Лилит."
    }
   ],
   "following": [
    {
     "en": "A Lilin breaks with convention, flouting “accepted society” in order to force others to re-evaluate their views of the world. With the branding-iron and the scourge, the Cainite brings painful lessons that, if survived, make the postulant stronger. Those who hover on the edge of awareness are watched carefully for the final soul-wrenching revelation that brings them strength. To visit pain and even death is the greatest gift that can be given, for through these trials the individual comes to understand herself. Each must discover her own inward seeds of Knowledge and Life, so as to become a universe unto herself and an architect of creation. The garden, the symbol of life shaped and cultivated with care, is the manifestation of the Bahari’s devotion to expressing what she has created and learned.",
     "ru": "Лилин порывает с условностями, пренебрегая «приличным обществом», чтобы заставить других пересмотреть свои взгляды на мир. Клеймом и плетью Каинит преподаёт болезненные уроки, которые, если их пережить, делают ученика сильнее. За теми, кто колеблется на грани осознания, внимательно следят, ожидая последнего душераздирающего откровения, которое даст им силу. Причинить боль и даже смерть — величайший дар, который можно преподнести, ведь через эти испытания человек приходит к пониманию себя. Каждый должен открыть в себе собственные семена Знания и Жизни, чтобы стать вселенной в себе и зодчим творения. Сад, символ жизни, бережно выращенной и возделанной, — проявление преданности Бахари выражению того, что она сотворила и узнала."
    }
   ],
   "abilities": {
    "en": "Medicine, an understanding of the body in order to dispense pain without killing, is first and foremost among a Lilin’s skills. As mystics of the ancient secrets, Occult is crucial. Academics and Science are also valuable tools in the search for truth.",
    "ru": "Медицина — понимание тела, позволяющее причинять боль, не убивая, — первейшее из умений Лилина. Для мистиков древних тайн крайне важны Оккультные Знания. Ценными орудиями в поисках истины служат также Академические знания и Наука."
   },
   "disciplines": {
    "en": "Lilith is said to have invoked various powers in herself as she walked the unformed earth, powers that aided in her survival. Bahari often emulate these powers, focusing upon the Disciplines of Animalism, Celerity, Fortitude, and Obfuscate.",
    "ru": "Говорят, Лилит пробудила в себе разные силы, когда шла по неоформленной земле, и эти силы помогли ей выжить. Бахари часто подражают этим силам, сосредотачиваясь на Дисциплинах Анимализма, Стремительности, Стойкости и Затемнения."
   },
   "sins": [
    {
     "g": {
      "en": "Feeding immediately when hungry",
      "ru": "Питаться сразу, как только голоден"
     },
     "r": {
      "en": "Deprivation and hunger taught Lilith to survive.",
      "ru": "Лишения и голод научили Лилит выживать."
     }
    },
    {
     "g": {
      "en": "Pursuing temporal wealth or power",
      "ru": "Стремление к мирскому богатству или власти"
     },
     "r": {
      "en": "True wealth comes from inside, not from money or influence.",
      "ru": "Истинное богатство приходит изнутри, а не от денег или влияния."
     }
    },
    {
     "g": {
      "en": "Not correcting the errors of others regarding Caine and Lilith",
      "ru": "Не исправлять заблуждений других насчёт Каина и Лилит"
     },
     "r": {
      "en": "Caine was a murderer, traitor, and fool who deserves no reverence.",
      "ru": "Каин был убийцей, предателем и глупцом и не заслуживает почитания."
     }
    },
    {
     "g": {
      "en": "Feeling remorse for bringing pain to someone",
      "ru": "Чувствовать раскаяние, причинив кому-то боль"
     },
     "r": {
      "en": "Pain and suffering help others to learn and grow.",
      "ru": "Боль и страдание помогают другим учиться и расти."
     }
    },
    {
     "g": {
      "en": "Failing to participate in a Bahari ritual",
      "ru": "Не участвовать в ритуале Бахари"
     },
     "r": {
      "en": "The rituals handed down through time contain clues to awakening.",
      "ru": "Ритуалы, переданные сквозь время, хранят ключи к пробуждению."
     }
    },
    {
     "g": {
      "en": "Fearing death",
      "ru": "Страх смерти"
     },
     "r": {
      "en": "Death is simply an inevitable change to a new form of existence.",
      "ru": "Смерть — лишь неизбежный переход к новой форме существования."
     }
    },
    {
     "g": {
      "en": "Killing a living or unliving being",
      "ru": "Убийство живого или не-мёртвого существа"
     },
     "r": {
      "en": "Death denies one the chance to transcend.",
      "ru": "Смерть лишает возможности превзойти себя."
     }
    },
    {
     "g": {
      "en": "Not seeking out the teachings of Lilith",
      "ru": "Не искать учения Лилит"
     },
     "r": {
      "en": "Lilith hid her works in many places; they must be found.",
      "ru": "Лилит спрятала свои труды во многих местах; их нужно найти."
     }
    },
    {
     "g": {
      "en": "Failing to dispense pain and anguish",
      "ru": "Не причинять боль и муку"
     },
     "r": {
      "en": "Be a teacher through the pain.",
      "ru": "Будь учителем через боль."
     }
    },
    {
     "g": {
      "en": "Shunning pain",
      "ru": "Избегать боли"
     },
     "r": {
      "en": "Only through pain are we reborn. To shun pain is to embrace ignorance.",
      "ru": "Лишь через боль мы перерождаемся. Избегать боли — значит принять невежество."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "animalism",
    "celerity",
    "fortitude",
    "obfuscate"
   ]
  },
  "metamorphosis": {
   "name": {
    "en": "Path of Metamorphosis",
    "ru": "Путь Метаморфозы"
   },
   "nickname": {
    "en": "Metamorphosists",
    "ru": "Метаморфисты"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Inhumanity",
    "ru": "Бесчеловечность"
   },
   "bearing": {
    "en": "Metamorphosists work steadily to become something other than human. Bearing modifiers apply to Intimidation, as well as any Manipulation rolls that can be positively affected by frightening the target.",
    "ru": "Метаморфисты неуклонно стремятся стать чем-то иным, нежели человек. Модификатор осанки применяется к Запугиванию, а также к любым броскам Манипулирования, которым может помочь испуг цели."
   },
   "beliefs": [
    {
     "en": "The world is made up of evolutionary chains. Animals are below humans, who are below the Kindred. The metaphysical, arcane members of Clan Tzimisce follow this Path, which focuses on defining and attaining the state of being beyond the curse of vampirism. Citing their transformative use of Vicissitude, the Tzimisce believe they have the potential to transcend the constraints of the flesh. Hearing Metamorphosist Fiends speak, however, reveals the true monstrosity of their philosophy. They believe that the next step is a state akin to apotheosis, and they will do anything — anything — to achieve it.",
     "ru": "Мир состоит из эволюционных цепочек. Животные ниже людей, которые ниже Сородичей. Этому Пути, сосредоточенному на том, чтобы определить и достичь состояния бытия за пределами проклятия вампиризма, следуют склонные к метафизике и тайным искусствам члены Клана Цимисхи. Ссылаясь на преображающее действие Вицисситуда, Цимисхи верят, что способны превзойти ограничения плоти. Однако стоит послушать Извергов-Метаморфистов, и становится видна вся чудовищность их философии. Они верят, что следующий шаг — состояние, подобное апофеозу, и готовы на всё — на что угодно, — чтобы его достичь."
    },
    {
     "en": "The Tzimisce are characteristically thorough in their study of this Path’s ideals. By coordinating their experiments on living, dead, and undead subjects (as well as other curiosities they may come across, like werewolves or the errant faerie), the Fiends have formed complex theories as to precisely what the next step in vampiric transcendence is. The solitary and suspicious Tzimisce rarely compare notes, however, and the Path’s development suffers as each follower spends much of her unlife learning the rudiments that other Kindred have already deciphered.",
     "ru": "Цимисхи с присущей им тщательностью изучают идеалы этого Пути. Ставя опыты над живыми, мёртвыми и не-мёртвыми (а также над прочими попавшимися им диковинами вроде оборотней или заблудших фей), Изверги выстроили сложные теории о том, каким именно должен быть следующий шаг вампирского превосхождения. Однако одинокие и подозрительные Цимисхи редко сверяют записи, и развитие Пути страдает: каждый последователь тратит значительную часть не-жизни на изучение азов, которые другие Сородичи уже разгадали."
    }
   ],
   "ethics": [
    {
     "en": "Learn the characteristics of all stages of life and death.",
     "ru": "Познавай свойства всех стадий жизни и смерти."
    },
    {
     "en": "One should not concern oneself overly with mortals — they are a step below the Kindred, not above them.",
     "ru": "Не стоит слишком заботиться о смертных — они ступенью ниже Сородичей, а не выше."
    },
    {
     "en": "Do not share knowledge with others, as it is too valuable to trust to flawed creatures.",
     "ru": "Не делись знанием с другими: оно слишком ценно, чтобы доверять его несовершенным созданиям."
    },
    {
     "en": "Indulge the Beast and deny it; true comprehension of unlife requires a broad range of experience.",
     "ru": "Потакай Зверю и отказывай ему: истинное понимание не-жизни требует широкого опыта."
    },
    {
     "en": "One should alter and augment one’s body — changing the flesh may pave the way toward changing the soul.",
     "ru": "Изменяй и улучшай своё тело — изменение плоти может проложить путь к изменению души."
    },
    {
     "en": "Do not heed the needs or desires of others, as their lack of introspection may distract even the keenest intellect.",
     "ru": "Не обращай внимания на нужды и желания других: их неспособность к самопознанию может отвлечь даже самый острый ум."
    }
   ],
   "history": [
    {
     "en": "The Tzimisce have researched this Path in their solitary way for literally thousands of years. They have always been creatures of tremendous mystical potential; the followers of this Path seek to realize that potential. Followers of this Path relate very little to the world outside themselves, and many relate this fact to the inexorable decline of the Clan itself.",
     "ru": "Цимисхи в своей одинокой манере исследуют этот Путь буквально тысячи лет. Они всегда были созданиями с огромным мистическим потенциалом, и последователи этого Пути стремятся его реализовать. Последователи Пути очень мало связаны с миром за пределами себя самих, и многие связывают с этим неотвратимый упадок самого Клана."
    }
   ],
   "practices": [
    {
     "en": "Most Metamorphosists claim membership in the Sabbat but pay it little more than lip service, involved as they are in more esoteric pursuits. In truth, this Path predates any Sect, and Kindred committing themselves to it subscribe to beliefs and creeds far older than petty notions of Kindred politics.",
     "ru": "Большинство Метаморфистов называют себя членами Шабаша, но отдают ему лишь дань на словах, поглощённые более сокровенными занятиями. На самом деле этот Путь древнее любой Секты, и Сородичи, посвятившие себя ему, разделяют верования и учения гораздо более старые, чем мелочные понятия политики Сородичей."
    }
   ],
   "followers": [
    {
     "en": "Followers of the Path of Metamorphosis are truly some of the most alien creatures any Kindred could meet. Metamorphosists are cold, utterly inhuman, and exactingly scientific. Their concerns are metaphysical rather than ethical, and it is precisely this frame of mind that leads many to believe that the Metamorphosists have literally begun their transformation into something else. Some take this a step further by altering their flesh in various means until they no longer have a recognizable gender or look even remotely human.",
     "ru": "Последователи Пути Метаморфозы — поистине одни из самых чуждых созданий, каких может встретить Сородич. Метаморфисты холодны, совершенно бесчеловечны и скрупулёзно научны. Их заботы скорее метафизические, чем этические, и именно этот склад ума заставляет многих верить, что Метаморфисты в буквальном смысле начали превращаться во что-то иное. Некоторые идут ещё дальше и изменяют свою плоть разными способами, пока у них не останется узнаваемого пола и они не перестанут хоть отдалённо походить на людей."
    }
   ],
   "following": [
    {
     "en": "Metamorphosists conduct all manner of bizarre experiments, most of which take place far from others’ eyes. It is a distant, lonely philosophy, removed from any needs other than the matter of sustenance. Followers should be heedless of others around them, existing only to satisfy their personal concerns.",
     "ru": "Метаморфисты ставят самые странные опыты, по большей части вдали от чужих глаз. Это отстранённая, одинокая философия, далёкая от любых нужд, кроме вопроса пропитания. Последователи должны не обращать внимания на окружающих и существовать лишь ради собственных забот."
    }
   ],
   "abilities": {
    "en": "This Path concerns itself almost exclusively with Knowledges, particularly those of Occult, Medicine, and Science. Many Metamorphosists also specialize Academics in areas such as philosophy and theology in hopes of uncovering secrets unexplored in larger fields of study.",
    "ru": "Этот Путь почти целиком посвящён Познаниям, особенно Оккультным Знаниям, Медицине и Науке. Многие Метаморфисты также специализируют Академические знания в таких областях, как философия и богословие, надеясь раскрыть тайны, не исследованные в более широких областях знания."
   },
   "disciplines": {
    "en": "The Tzimisce Metamorphosists favor attention to their unique powers of Vicissitude. Thaumaturgy and Auspex are also highly prized.",
    "ru": "Цимисхи-Метаморфисты уделяют внимание своим уникальным силам Вицисситуда. Высоко ценятся также Тауматургия и Прорицание."
   },
   "sins": [
    {
     "g": {
      "en": "Postponing feeding when hungry",
      "ru": "Откладывать питание, когда голоден"
     },
     "r": {
      "en": "Hunger causes distraction.",
      "ru": "Голод отвлекает."
     }
    },
    {
     "g": {
      "en": "Indulging in pleasure",
      "ru": "Предаваться удовольствиям"
     },
     "r": {
      "en": "Hedonism deters one from greater ends.",
      "ru": "Гедонизм уводит от высших целей."
     }
    },
    {
     "g": {
      "en": "Asking another for knowledge",
      "ru": "Просить знания у другого"
     },
     "r": {
      "en": "The lessons of Metamorphosis are secrets that must be uncovered, not copied.",
      "ru": "Уроки Метаморфозы — тайны, которые нужно раскрыть, а не списать."
     }
    },
    {
     "g": {
      "en": "Sharing knowledge with another",
      "ru": "Делиться знанием с другим"
     },
     "r": {
      "en": "Knowledge must be learned, not simply illustrated.",
      "ru": "Знание нужно постичь, а не просто получить в объяснении."
     }
    },
    {
     "g": {
      "en": "Refusing to kill when knowledge may be gained from it",
      "ru": "Отказ убить, когда это может дать знание"
     },
     "r": {
      "en": "Before transcending death, the Metamorphosist must understand it.",
      "ru": "Прежде чем превзойти смерть, Метаморфист должен её понять."
     }
    },
    {
     "g": {
      "en": "Failing to ride out a frenzy",
      "ru": "Не пережить Безумие до конца"
     },
     "r": {
      "en": "A Kindred must know the Beast to transcend it.",
      "ru": "Сородич должен знать Зверя, чтобы превзойти его."
     }
    },
    {
     "g": {
      "en": "Considering the needs of others",
      "ru": "Принимать во внимание нужды других"
     },
     "r": {
      "en": "Those who cannot be bothered to attain Metamorphosis are beneath one’s attention.",
      "ru": "Те, кто не утруждает себя стремлением к Метаморфозе, недостойны внимания."
     }
    },
    {
     "g": {
      "en": "Failure to experiment, even at risk to oneself",
      "ru": "Не ставить опыты, даже с риском для себя"
     },
     "r": {
      "en": "The Path can be understood only through empirical research.",
      "ru": "Путь можно понять только через опыт."
     }
    },
    {
     "g": {
      "en": "Neglecting to alter one’s own body",
      "ru": "Пренебрегать изменением собственного тела"
     },
     "r": {
      "en": "Physical change must be attained before any more significant metamorphosis.",
      "ru": "Прежде любой более значимой метаморфозы нужно достичь телесной перемены."
     }
    },
    {
     "g": {
      "en": "Exhibiting compassion for others",
      "ru": "Проявлять сострадание к другим"
     },
     "r": {
      "en": "The fates of others drag one into devolution, not transcendence.",
      "ru": "Судьбы других тянут к вырождению, а не к превосхождению."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "vicissitude",
    "thaumaturgy",
    "auspex"
   ]
  },
  "night": {
   "name": {
    "en": "Path of Night",
    "ru": "Путь Ночи"
   },
   "nickname": {
    "en": "Nihilists",
    "ru": "Нигилисты"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Darkness",
    "ru": "Тьма"
   },
   "bearing": {
    "en": "Nihilists give off a faint air of inner darkness, inspiring those around them to dwell on their darkest fears and thoughts. Their bearing modifier applies to any attempts to bring out a victim’s inner darkness, such as eliciting dirty secrets from a well-respected politician or convincing a saint to break her vow of chastity.",
    "ru": "От Нигилистов исходит слабое веяние внутренней тьмы, побуждающее окружающих погружаться в свои самые мрачные страхи и мысли. Их модификатор осанки применяется к любым попыткам пробудить внутреннюю тьму жертвы — например, выведать грязные тайны у уважаемого политика или убедить святую нарушить обет целомудрия."
   },
   "beliefs": [
    {
     "en": "Those vampires who follow the Path of Night wholly accept their damnation; indeed, they believe that, as vampires, it is their preordained role to act as agents of damnation. Unlife is nothing without pain, and misery enjoys company. This Path is practiced largely by young Kindred of Clan Lasombra, who gladly mortify their own souls in the interests of bringing atrocity to the world.",
     "ru": "Вампиры, следующие Пути Ночи, полностью принимают своё проклятие; более того, они верят, что как вампиры предназначены быть орудиями проклятия. Не-жизнь — ничто без боли, а беда любит компанию. Этому Пути следуют в основном молодые Сородичи Клана Ласомбра, которые с радостью умерщвляют собственные души ради того, чтобы нести в мир злодеяния."
    },
    {
     "en": "The Path of Night borrows heavily from Catholic dogma, though it concerns itself more with abandonment and damnation than redemption. The vampire’s purpose in unlife, according to this Path, is to scourge the Earth, to act as an agent of evil and, thus, ultimately to do the bidding of the greater powers that dictate good and evil alike. No one lives without original sin, and those who follow this Path are beholden to expose and exacerbate that sin. Life and unlife are varying states of damnation; those who fail to realize their full potential are lost sheep, suitable only for slaughter.",
     "ru": "Путь Ночи многое заимствует из католической догматики, хотя занимается скорее оставленностью и проклятием, чем искуплением. Согласно этому Пути, цель вампира в не-жизни — быть бичом Земли, орудием зла и тем самым, в конечном счёте, исполнять волю высших сил, которые определяют и добро, и зло. Никто не живёт без первородного греха, и следующие этому Пути обязаны обнажать и усугублять этот грех. Жизнь и не-жизнь — разные степени проклятия; те, кто не раскрывает свой потенциал полностью, — заблудшие овцы, годные лишь на заклание."
    },
    {
     "en": "This is one of the most terrible Paths in existence, as it concerns itself with the outright and intentional persecution of others. Its followers are more than mere bullies or sadists, however. One who receives the curse of Caine is bound by fate and duty to wreak vengeance upon the Children of Seth. In so doing, vampires on this Path hope that, by fulfilling the roles meant for them, they can transcend those roles and find ultimate peace. This final goal aside, though, the Path of Night is a Path of hostility and antagonism, and the company of those who follow it is extremely hard to abide.",
     "ru": "Это один из самых страшных Путей, поскольку он посвящён открытому и намеренному преследованию других. Однако его последователи — не просто задиры или садисты. Тот, на кого легло проклятие Каина, связан судьбой и долгом мстить Детям Сифа. Делая это, вампиры на этом Пути надеются, что, исполнив предназначенные им роли, они смогут превзойти их и обрести высший покой. Но если оставить в стороне эту конечную цель, Путь Ночи — Путь вражды и противостояния, и общество его последователей крайне трудно вынести."
    }
   ],
   "ethics": [
    {
     "en": "Leave no being untouched by your taint.",
     "ru": "Не оставляй ни одного существа не тронутым твоей скверной."
    },
    {
     "en": "Tempt and horrify those around you; the weak will fall, while the strong will be tempered by your testing of them.",
     "ru": "Искушай и ужасай окружающих: слабые падут, а сильные закалятся твоими испытаниями."
    },
    {
     "en": "Inspire others to accept their inner darkness.",
     "ru": "Побуждай других принять свою внутреннюю тьму."
    },
    {
     "en": "Experience every sensation imaginable, and then some.",
     "ru": "Испытай все мыслимые ощущения — и ещё сверх того."
    },
    {
     "en": "Death is a means, not an end.",
     "ru": "Смерть — средство, а не цель."
    },
    {
     "en": "Kindred, as souls damned by God, fulfill their purpose by preying upon mortals.",
     "ru": "Сородичи, как души, проклятые Богом, исполняют своё предназначение, охотясь на смертных."
    }
   ],
   "history": [
    {
     "en": "Few, if any, have certifiably chronicled this Path’s inception or evolution. By varying accounts the outgrowth of medieval death cults, Satanic cabals, debased Methuselahs, or the practices upheld by Adam’s first wife Lilith and her children, the Path of Night has been forsaken by most Kindred with any sense of Humanity at all. Some suspect a coterie of Lasombra known as the Black Angels foment dissension among the Clan, turning impressionable Keeper neonates down the Path’s unwholesome trail.",
     "ru": "Мало кто, если вообще кто-либо, достоверно описал зарождение или развитие этого Пути. По разным рассказам он вырос из средневековых культов смерти, сатанинских тайных обществ, выродившихся Мафусаилов или практик, которых держались первая жена Адама Лилит и её дети. Путь Ночи отвергнут большинством Сородичей, у которых осталась хоть какая-то Человечность. Некоторые подозревают, что котерия Ласомбра, известная как Чёрные Ангелы, сеет раздор в Клане, сбивая впечатлительных неонатов-Хранителей на нечистую тропу этого Пути."
    }
   ],
   "practices": [
    {
     "en": "No sin is too vile for a follower of this Path to indulge, and no trust is too sacred to break. Kindred on the Path of Night tie their fates very closely to mortals, who bear the brunt of their depredations. As harbingers of damnation, the Nihilists cull the secret fears and sorrows of humans around them, inflicting these terrors upon the kine as the whim takes them.",
     "ru": "Нет греха слишком мерзкого, чтобы последователь этого Пути не предался ему, и нет доверия слишком священного, чтобы его не нарушить. Сородичи на Пути Ночи тесно связывают свою судьбу со смертными, на которых обрушиваются их бесчинства. Как вестники проклятия, Нигилисты выведывают тайные страхи и печали окружающих людей и обрушивают эти ужасы на скот, когда им заблагорассудится."
    },
    {
     "en": "Ironically, vampires on this Path often have great reverence for those whom they perceive as truly “good” or “blessed.” Indeed, one infamous Keeper, who plagued a family of witch-hunters down three generations and was finally destroyed by a scion of the line, is rumored to have praised his destroyer for her resolve.",
     "ru": "По иронии, вампиры на этом Пути часто глубоко почитают тех, кого считают по-настоящему «добрыми» или «благословенными». Говорят, один печально известный Хранитель, преследовавший семью охотников на ведьм три поколения и в конце концов уничтоженный потомком этого рода, восхвалял свою убийцу за её решимость."
    }
   ],
   "followers": [
    {
     "en": "This Path is upheld almost exclusively by Lasombra, though the Keepers find occasional converts among other Clans. Lasombra who follow this Path are held in low regard by many other Keepers, as there is no room for nobility on this Path. While most Lasombra maintain other codes of morality drawn from the Sabbat, the ones who follow this Path are true fiends.",
     "ru": "Этому Пути следуют почти исключительно Ласомбра, хотя Хранители порой находят новообращённых и в других Кланах. Многие другие Хранители невысоко ставят Ласомбра на этом Пути: на нём нет места благородству. Большинство Ласомбра придерживается иных моральных кодексов, взятых из Шабаша, а следующие этому Пути — настоящие изверги."
    }
   ],
   "following": [
    {
     "en": "Vampires on the Path of Night terrorize their victims, a term which may apply to anyone to whom the Nihilist is drawn. Kindred on this Path are loath to kill — that removes potential targets, though they are not above doing so if the death may cause great grief to others or if preventing it would inconvenience their own existence. To some degree, the Nihilists shepherd the kine, showing them what may await them if they are unrepentant. However, no follower of this Path would openly admit such a thing. In their own minds, they are devils, pure and simple.",
     "ru": "Вампиры на Пути Ночи терроризируют своих жертв — а жертвой может стать любой, к кому тянется Нигилист. Сородичам на этом Пути не по душе убивать: это лишает их возможных целей, хотя они не гнушаются убийства, если смерть может причинить большое горе другим или если её предотвращение было бы неудобно для их собственного существования. В какой-то мере Нигилисты пасут скот, показывая ему, что может ждать нераскаявшихся. Однако ни один последователь этого Пути открыто в этом не признается. В собственных глазах они — дьяволы, ни больше ни меньше."
    }
   ],
   "abilities": {
    "en": "Kindred on this Path specialize in Abilities that allow them to torment others. Brawl, Intimidation, Melee, and Medicine (for physiological knowledge) all have their value.",
    "ru": "Сородичи на этом Пути специализируются на Способностях, позволяющих мучить других. Свою ценность имеют Борьба, Запугивание, Ближний бой и Медицина (ради знания физиологии)."
   },
   "disciplines": {
    "en": "Followers of this Path cultivate Obtenebration for the sheer terror it inspires, as well as Potence for the pain it allows one to inflict.",
    "ru": "Последователи этого Пути развивают Власть над Тенью ради внушаемого ею чистого ужаса, а также Могущество ради боли, которую оно позволяет причинять."
   },
   "sins": [
    {
     "g": {
      "en": "Killing a mortal for food",
      "ru": "Убийство смертного ради пищи"
     },
     "r": {
      "en": "Dead mortals feel no dread.",
      "ru": "Мёртвые смертные не чувствуют страха."
     }
    },
    {
     "g": {
      "en": "Acting in the interests of another",
      "ru": "Действовать в интересах другого"
     },
     "r": {
      "en": "There is no time to fulfill petty agendas.",
      "ru": "Нет времени исполнять мелочные чужие замыслы."
     }
    },
    {
     "g": {
      "en": "Failing to be innovative in one’s depredations",
      "ru": "Не изобретать новых бесчинств"
     },
     "r": {
      "en": "Familiarity for one’s vile acts breeds contempt for them in others, and they may soon fail to shock.",
      "ru": "Привычность мерзких поступков порождает к ним презрение, и вскоре они перестают шокировать."
     }
    },
    {
     "g": {
      "en": "Asking aid of another",
      "ru": "Просить помощи у другого"
     },
     "r": {
      "en": "Those who cannot provide for themselves fulfill their ends poorly.",
      "ru": "Те, кто не может обеспечить себя сам, плохо исполняют своё предназначение."
     }
    },
    {
     "g": {
      "en": "Accidental killing",
      "ru": "Случайное убийство"
     },
     "r": {
      "en": "God has made Kindred horrors, not murderers.",
      "ru": "Бог создал Сородичей ужасами, а не убийцами."
     }
    },
    {
     "g": {
      "en": "Bowing to another Kindred’s will",
      "ru": "Подчиниться воле другого Сородича"
     },
     "r": {
      "en": "The games of the Jyhad are diversions from the Damned’s true purpose.",
      "ru": "Игры Джихада отвлекают Проклятых от их истинного предназначения."
     }
    },
    {
     "g": {
      "en": "Intentional or impassioned killing",
      "ru": "Намеренное убийство или убийство в порыве страсти"
     },
     "r": {
      "en": "Death serves no one; it merely deprives one of a victim.",
      "ru": "Смерть никому не служит; она лишь лишает жертвы."
     }
    },
    {
     "g": {
      "en": "Aiding another",
      "ru": "Помощь другому"
     },
     "r": {
      "en": "Compassion has no place in a vampire’s undead heart.",
      "ru": "Состраданию нет места в не-мёртвом сердце вампира."
     }
    },
    {
     "g": {
      "en": "Accepting another’s claim to superiority",
      "ru": "Признать чьё-то превосходство"
     },
     "r": {
      "en": "All Kindred are equal under God’s plan.",
      "ru": "Все Сородичи равны в замысле Божьем."
     }
    },
    {
     "g": {
      "en": "Repenting one’s behavior",
      "ru": "Раскаяться в своём поведении"
     },
     "r": {
      "en": "The Kindred’s purpose is to cause repentance, not to practice it.",
      "ru": "Предназначение Сородича — вызывать раскаяние, а не раскаиваться."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "obtenebration",
    "potence"
   ]
  },
  "paradox": {
   "name": {
    "en": "Path of Paradox",
    "ru": "Путь Парадокса"
   },
   "nickname": {
    "en": "Shilmulo (a Romani word for vampire)",
    "ru": "Шилмуло (цыганское слово «вампир»)"
   },
   "virtues": {
    "en": "Conviction and Self-Control",
    "ru": "Убеждённость и Самоконтроль"
   },
   "bearingName": {
    "en": "Confidence",
    "ru": "Уверенность"
   },
   "bearing": {
    "en": "The Shilmulo believe that they are in the exact place and time they are meant to be, doing what they are meant to do — and it shows. The bearing modifier applies to attempts to manipulate or lead others.",
    "ru": "Шилмуло верят, что находятся точно в том месте и в то время, где должны быть, и делают то, что им предназначено, — и это заметно. Модификатор осанки применяется к попыткам манипулировать другими или вести их за собой."
   },
   "beliefs": [
    {
     "en": "Inspired by Hinduism and upheld predominantly by vampires of the Ravnos Clan, the Path of Paradox concerns itself with the vampires’ karmic duty to continue the grand cycle of ages. According to the Path of Paradox, Kindred are locked perpetually outside the illusory cycle of the universe (maya). Whereas most beings are reincarnated through samsara, a continual “entanglement” in the cycle of rebirth, Kindred have eluded that cycle. Every individual has his own purpose, or svadharma, according to the Path of Paradox, although vampires, excluded from the cycle, have lost theirs. In place of the dharma they once followed, each Kindred must now try to advance maya, hopefully understanding it in the process and finally penetrating the great illusions that shroud Ultimate Truth from their eyes.",
     "ru": "Путь Парадокса, вдохновлённый индуизмом и исповедуемый в основном вампирами Клана Равнос, посвящён кармическому долгу вампиров продолжать великий круговорот эпох. Согласно Пути Парадокса, Сородичи навечно заперты вне иллюзорного круговорота вселенной (майи). Тогда как большинство существ перерождается через сансару, непрерывное «запутывание» в круге перерождений, Сородичи этого круга избежали. Согласно Пути Парадокса, у каждого есть своё предназначение, или свадхарма, но вампиры, исключённые из круговорота, свою утратили. Вместо дхармы, которой они когда-то следовали, каждый Сородич теперь должен пытаться продвигать майю, надеясь в процессе понять её и наконец проникнуть сквозь великие иллюзии, скрывающие от их глаз Высшую Истину."
    },
    {
     "en": "The means by which the Ravnos undertake this cyclical advancement, however, is by selective deception. Other vampires look upon the Ravnos as untrustworthy, and can hardly be expected to take the advice of the Deceivers. As such, the Ravnos have had to resort to elaborate ruses in order to get other vampires — or, indeed, anyone with whom they come in contact at all — to undertake a course of action. Ravnos vampires see their undead state as a curse, like many other Kindred do. However, the Ravnos believe this is due to their failure to understand maya. Other Kindred, also removed from the karmic wheel, often fail to realize the necessity of their return to the cycle. Shilmulo understand this — and expedite their return by destroying them.",
     "ru": "Однако средство, которым Равнос осуществляют это циклическое продвижение, — избирательный обман. Другие вампиры видят в Равнос ненадёжных, и вряд ли можно ожидать, что они последуют совету Обманщиков. Поэтому Равнос приходится прибегать к изощрённым уловкам, чтобы заставить других вампиров — да и вообще любого, с кем они сталкиваются, — совершить нужное действие. Вампиры Равнос, как и многие другие Сородичи, видят в своём не-мёртвом состоянии проклятие. Однако Равнос верят, что причина в их непонимании майи. Другие Сородичи, тоже выпавшие из колеса кармы, часто не осознают необходимости вернуться в круговорот. Шилмуло это понимают — и ускоряют их возвращение, уничтожая их."
    }
   ],
   "ethics": [
    {
     "en": "Embrace only if absolutely necessary, and then only from the jati (family line).",
     "ru": "Обращай лишь при крайней необходимости и только из джати (семейной линии)."
    },
    {
     "en": "Interpret the svadharma of others and aid them in their fulfillment of it.",
     "ru": "Толкуй свадхарму других и помогай им её исполнить."
    },
    {
     "en": "Destroy other Kindred, for they are unnatural to maya.",
     "ru": "Уничтожай других Сородичей, ибо они противоестественны для майи."
    },
    {
     "en": "Erase karmic debt, dispel maya’s illusions and return to the samsara.",
     "ru": "Стирай кармический долг, развеивай иллюзии майи и возвращайся в сансару."
    },
    {
     "en": "Use deception to achieve your ends, as others bear the fault of distrust.",
     "ru": "Используй обман для достижения своих целей: вина за недоверие лежит на других."
    },
    {
     "en": "Confuse the Antediluvians by returning their childer to the cycle.",
     "ru": "Сбивай с толку Допотопных, возвращая их потомков в круговорот."
    }
   ],
   "history": [
    {
     "en": "This Path arose among the Ravnos during the latter nights of the Roman Empire. The deceit the Ravnos command is even believed by some to have played a major role in the collapse of the empire. The Path, according to many Ravnos, had become debased shortly after Rome’s collapse and had remained so for hundreds of years until a stirring (and secret) event contrived to encourage the Ravnos to rethink their ways.",
     "ru": "Этот Путь возник у Равнос в последние ночи Римской империи. Некоторые даже считают, что обман, которым владеют Равнос, сыграл важную роль в падении империи. По словам многих Равнос, вскоре после падения Рима Путь выродился и оставался таким сотни лет, пока одно волнующее (и тайное) событие не побудило Равнос переосмыслить свои пути."
    }
   ],
   "practices": [
    {
     "en": "It is too simple a conceit to say that the Ravnos destroy vampires and burn karma. In fact, the Path of Paradox is arduous and demanding. Many of the Ravnos’ deceptions are, in reality, complicated tests designed to cause the subject to reveal hidden aspects of herself. Thus, the Ravnos travel the world, ousted by ignorant Kindred who fail to realize the necessity of the Shilmulo’s duties.",
     "ru": "Сказать, что Равнос уничтожают вампиров и сжигают карму, — слишком упрощённо. На деле Путь Парадокса труден и требователен. Многие обманы Равнос на самом деле — сложные испытания, задуманные так, чтобы испытуемый раскрыл скрытые стороны себя. Поэтому Равнос странствуют по миру, изгоняемые невежественными Сородичами, которые не понимают необходимости обязанностей Шилмуло."
    }
   ],
   "followers": [
    {
     "en": "Most followers of this Path are Ravnos, though small numbers of Malkavians and Gangrel adhere to the Path. Increasingly cosmopolitan Kindred have surfaced among the Ravnos Clan, indicating that either the Ravnos pay little heed to their code or that jati are more extended than one might think.",
     "ru": "Большинство последователей этого Пути — Равнос, хотя ему следует и небольшое число Малкавианов и Гангрелов. Среди Клана Равнос появляется всё больше космополитичных Сородичей, что говорит либо о том, что Равнос мало прислушиваются к своему кодексу, либо о том, что джати шире, чем можно подумать."
    }
   ],
   "following": [
    {
     "en": "Kindred on the Path of Paradox commonly hold other vampires in contempt, believing that they ignorantly or arrogantly refuse to seek their reintroduction to the cycle. As such, the Ravnos have taken the responsibility upon their shoulders to do it for them. This may require concocting complex webs of deception in order to ascertain what a given person’s svadharma is, or simply destroying a vampire and placing her back in the cycle, where a new svadharma awaits.",
     "ru": "Сородичи на Пути Парадокса обычно презирают других вампиров, считая, что те по невежеству или высокомерию отказываются искать возвращения в круговорот. Поэтому Равнос взяли на себя ответственность сделать это за них. Для этого может понадобиться сплести сложную паутину обмана, чтобы выяснить свадхарму того или иного человека, — или просто уничтожить вампира и вернуть его в круговорот, где его ждёт новая свадхарма."
    }
   ],
   "abilities": {
    "en": "Kindred on this Path focus on Abilities that allow them to gain advantage over others, such as Alertness, Empathy, Subterfuge, Stealth, and Investigation.",
    "ru": "Сородичи на этом Пути сосредоточены на Способностях, дающих преимущество над другими: Внимательности, Эмпатии, Хитрости, Скрытности и Расследовании."
   },
   "disciplines": {
    "en": "Followers of this Path practice Chimerstry in order to dupe their subjects and as a means of manipulating the illusions intrinsic to maya. Shilmulo favor Fortitude as well, to protect themselves from their subjects’ ire. Many also master Auspex, with which they may better divine hidden secrets.",
    "ru": "Последователи этого Пути практикуют Химерию, чтобы обманывать своих подопечных и управлять иллюзиями, присущими майе. Шилмуло также ценят Стойкость, чтобы защититься от гнева подопечных. Многие также осваивают Прорицание, с которым легче разгадывать скрытые тайны."
   },
   "sins": [
    {
     "g": {
      "en": "Embracing a woman",
      "ru": "Обратить женщину"
     },
     "r": {
      "en": "Women should be bearers of life, not death.",
      "ru": "Женщины должны давать жизнь, а не смерть."
     }
    },
    {
     "g": {
      "en": "Embracing outside the jati",
      "ru": "Обратить кого-то вне джати"
     },
     "r": {
      "en": "Most others fail to comprehend the depth of the Paradox philosophy.",
      "ru": "Большинство других не постигает глубины философии Парадокса."
     }
    },
    {
     "g": {
      "en": "Destroying another Shilmulo",
      "ru": "Уничтожить другого Шилмуло"
     },
     "r": {
      "en": "Charity does not, as is widely believed, begin at home.",
      "ru": "Милосердие не начинается, как принято считать, с ближних."
     }
    },
    {
     "g": {
      "en": "Killing a mortal for sustenance",
      "ru": "Убийство смертного ради пропитания"
     },
     "r": {
      "en": "Death robs a person of the ability to fulfill their svadharma.",
      "ru": "Смерть лишает человека возможности исполнить свою свадхарму."
     }
    },
    {
     "g": {
      "en": "Failing to destroy a vampire on another Path",
      "ru": "Не уничтожить вампира на другом Пути"
     },
     "r": {
      "en": "Those who cannot see the true way should be returned to a productive role in the cycle.",
      "ru": "Тех, кто не видит истинного пути, следует вернуть к полезной роли в круговороте."
     }
    },
    {
     "g": {
      "en": "Killing a mortal for reasons other than survival",
      "ru": "Убийство смертного не ради выживания"
     },
     "r": {
      "en": "A person may not have achieved her svadharma, and preventing such is anathema.",
      "ru": "Человек мог не исполнить свою свадхарму, а мешать этому — кощунство."
     }
    },
    {
     "g": {
      "en": "Failure to aid another’s svadharma",
      "ru": "Не помочь чужой свадхарме"
     },
     "r": {
      "en": "The gods have set this as the Shilmulo’s purpose.",
      "ru": "Боги определили это предназначением Шилмуло."
     }
    },
    {
     "g": {
      "en": "Allowing one’s Sect affairs to take precedence over one’s dharma",
      "ru": "Поставить дела своей Секты выше своей дхармы"
     },
     "r": {
      "en": "One’s allegiance should be to the gods, not one’s companions.",
      "ru": "Верность принадлежит богам, а не товарищам."
     }
    },
    {
     "g": {
      "en": "Becoming blood bound",
      "ru": "Оказаться связанным Узами Крови"
     },
     "r": {
      "en": "One may never destroy one’s regnant, which is the whole purpose of this Path.",
      "ru": "Нельзя уничтожить своего регната, а в этом и есть вся цель Пути."
     }
    },
    {
     "g": {
      "en": "Embracing needlessly or out of personal desire",
      "ru": "Обратить без нужды или по личному желанию"
     },
     "r": {
      "en": "One must return others to the cycle, not extract them from it.",
      "ru": "Нужно возвращать других в круговорот, а не извлекать их из него."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "self-control"
   ],
   "discIds": [
    "chimerstry",
    "fortitude",
    "auspex"
   ]
  },
  "power-and-the-inner-voice": {
   "name": {
    "en": "Path of Power and the Inner Voice",
    "ru": "Путь Власти и Внутреннего Голоса"
   },
   "nickname": {
    "en": "Unifiers",
    "ru": "Объединители"
   },
   "virtues": {
    "en": "Conviction and Instinct",
    "ru": "Убеждённость и Инстинкт"
   },
   "bearingName": {
    "en": "Command",
    "ru": "Властность"
   },
   "bearing": {
    "en": "Unifiers are destined for power, and they know it. Those around them can feel their commanding presence. Their bearing modifier affects rolls to command or lead others.",
    "ru": "Объединителям предначертана власть, и они это знают. Окружающие ощущают их повелительное присутствие. Их модификатор осанки влияет на броски, чтобы командовать другими или вести их."
   },
   "beliefs": [
    {
     "en": "When given eternal life, incredible power, and inhuman thirsts, the only true existence is as an undying overlord. There is no use in pining for lost humanity or in secreting oneself away to study arcane lore; vampires are without honor or compassion. The role of a vampire is the role of a master.",
     "ru": "Когда даны вечная жизнь, невероятная сила и нечеловеческая жажда, единственное подлинное существование — бессмертный властелин. Нет смысла тосковать по утраченной человечности или прятаться за изучением тайных знаний; у вампиров нет ни чести, ни сострадания. Роль вампира — роль господина."
    },
    {
     "en": "The followers of this Path see the exercise of power and control as the best reason for vampiric existence. Control of the self and of the external world is the only goal worth pursuing. To this end, a vampire must develop her abilities, extend her influence and play her pawns. By bending the world to her will, the vampire creates order and stability. Every form of power, influence, or control can be used to further some end. Therefore, Unifiers seek all forms of power, whether political, material, or spiritual.",
     "ru": "Последователи этого Пути видят в применении власти и контроля лучший смысл вампирского существования. Власть над собой и над внешним миром — единственная цель, достойная стремления. Для этого вампир должен развивать свои способности, расширять влияние и двигать своих пешек. Подчиняя мир своей воле, вампир создаёт порядок и устойчивость. Любую форму власти, влияния или контроля можно использовать ради какой-то цели. Поэтому Объединители стремятся ко всем формам власти — политической, материальной и духовной."
    },
    {
     "en": "Unifiers follow their own insight when exercising their authority. Although this Path is highly concerned with temporal power, it is also quite spiritual; Unifiers are avid pursuers of wisdom and enlightenment. Of course, all such knowledge ultimately turns to the pursuit of personal power. By understanding oneself, it is possible to begin to describe the motivations of others. True understanding, therefore, allows the vampire to unlock the secrets of enemies and allies alike, to carefully dissect any situation and discern the most proper course of action. From such judgments, the vampire decides upon the most favorable means of taking or keeping control.",
     "ru": "Объединители, осуществляя власть, следуют собственному чутью. Хотя этот Путь очень озабочен мирской властью, он также весьма духовен: Объединители — пылкие искатели мудрости и просветления. Разумеется, всякое такое знание в конечном счёте обращается к поиску личной власти. Поняв себя, можно начать понимать побуждения других. Поэтому подлинное понимание позволяет вампиру раскрыть тайны врагов и союзников, тщательно разобрать любую ситуацию и определить самый верный образ действий. Исходя из таких суждений, вампир выбирает самый выгодный способ захватить или удержать контроль."
    },
    {
     "en": "The followers of this Path are rightly feared and respected. No adherent to this Path tolerates weakness or failure; punishment is swift and often fatal. Indeed, punishment serves not only to remonstrate the offender, but as an example to others. Thus, Unifiers have no mercy or compassion. Sabbat packs with Unifier Ducti are Darwinian in the extreme.",
     "ru": "Последователей этого Пути по праву боятся и уважают. Ни один приверженец Пути не терпит слабости или неудачи; наказание быстро и часто смертельно. Более того, наказание служит не только упрёком провинившемуся, но и примером для других. Поэтому у Объединителей нет ни милосердия, ни сострадания. Стаи Шабаша с Дукторами-Объединителями предельно дарвинистичны."
    },
    {
     "en": "Unifiers are consummate politicians and strategists. Although blood bonds and emotional ties can motivate followers, the pragmatic students of this philosophy recognize that such measures can be fought and compromised. Thus, vampires of this Path believe that control should only be woven through methods that cannot be subverted: Pain, rage, desire, and depravity are key among their tools. A recruit who serves out of loyalty can be bought; a follower who serves out of duty can be blackmailed; an adherent who serves out of love can be disillusioned. Therefore, fear and respect for power, anger, and hate directed towards one’s enemies, the fulfillment of lust and the lessons of pain make the most persuasive directives.",
     "ru": "Объединители — непревзойдённые политики и стратеги. Хотя Узы Крови и эмоциональные привязанности могут побуждать последователей, прагматичные ученики этой философии понимают, что с такими средствами можно бороться и их можно подорвать. Поэтому вампиры этого Пути считают, что контроль следует плести лишь методами, которые невозможно подорвать: боль, ярость, желание и порок — главные из их орудий. Новобранца, служащего из верности, можно перекупить; последователя, служащего из долга, можно шантажировать; приверженца, служащего из любви, можно разочаровать. Поэтому страх и уважение к силе, гнев и ненависть, направленные на врагов, утоление похоти и уроки боли — самые убедительные побуждения."
    }
   ],
   "ethics": [
    {
     "en": "Do not tolerate failure — including your own. Punish it visibly and harshly.",
     "ru": "Не терпи неудач — в том числе своих. Наказывай их наглядно и сурово."
    },
    {
     "en": "Be sporadic in your rewards. Drive your followers to excel, but never let them assume that reward follows excellence.",
     "ru": "Будь непостоянен в наградах. Заставляй последователей стремиться к превосходству, но никогда не давай им думать, что за превосходством следует награда."
    },
    {
     "en": "Strive for control by any means. Dominate the world around you and bend it to your will.",
     "ru": "Стремись к контролю любыми средствами. Властвуй над окружающим миром и подчиняй его своей воле."
    },
    {
     "en": "Use the most effective tool for any undertaking. Hate, fear, and anger are key among these tools, but feign benevolence.",
     "ru": "Используй самое действенное орудие для любого дела. Ненависть, страх и гнев — главные из этих орудий, но изображай благосклонность."
    },
    {
     "en": "Show respect to those in authority, but replace them when they falter.",
     "ru": "Проявляй уважение к тем, кто у власти, но заменяй их, когда они оступаются."
    },
    {
     "en": "Deal from a position of power. Do not show weakness.",
     "ru": "Действуй с позиции силы. Не показывай слабости."
    }
   ],
   "history": [
    {
     "en": "The Path of Power and the Inner Voice supposedly started with a Lasombra by the name of Lord Marcus, in the early 16th century. The Path’s constant push to develop power and influence led to many followers who devoutly supported the Sabbat in its early nights, and as such, many of the Path’s adherents assumed positions of authority during the formation of the Sabbat. Even tonight, the Path is well-respected within the Sabbat, and some of its precepts have even started to gain grudging acceptance among the power-hungry and jaded elders of the Camarilla.",
     "ru": "Считается, что Путь Власти и Внутреннего Голоса начался с Ласомбра по имени лорд Маркус в начале XVI века. Постоянное стремление Пути к развитию власти и влияния привело к нему многих последователей, которые преданно поддерживали Шабаш в его первые ночи, и потому многие приверженцы Пути заняли руководящие посты при образовании Шабаша. Даже сегодня Путь пользуется большим уважением в Шабаше, а некоторые его заповеди даже начали находить неохотное признание среди властолюбивых и пресыщенных старейшин Камарильи."
    },
    {
     "en": "Modern nights have seen an explosion of membership in this Path. Though always popular, the Path has attracted many new followers from the expanding ranks of the Sabbat. The sheer ruthlessness and shrewdness of many of these recruits is responsible for the slow evolution of the Path from a respectable but dictatorial philosophy into a Path of iron-fisted, Machiavellian social tyranny.",
     "ru": "В современные ночи число последователей этого Пути резко выросло. Путь всегда был популярен, но привлёк много новых последователей из растущих рядов Шабаша. Именно беспощадность и расчётливость многих из этих новичков стоят за медленным превращением Пути из уважаемой, хоть и диктаторской философии в Путь железной макиавеллиевской общественной тирании."
    }
   ],
   "practices": [
    {
     "en": "Followers of the Path of Power and the Inner Voice do not have an organized association, but they do engage in many similar practices. All Unifiers participate in War Parties and blood hunts, often assuming roles of leadership. Various displays of willpower are a means to demonstrate power and self-mastery, so Unifiers participate in many such rituals or opportunities as well.",
     "ru": "У последователей Пути Власти и Внутреннего Голоса нет организованного объединения, но у них много сходных практик. Все Объединители участвуют в Военных Походах и кровавых охотах, часто занимая руководящие роли. Различные проявления силы воли служат способом показать власть и самообладание, поэтому Объединители участвуют и во многих подобных ритуалах и испытаниях."
    }
   ],
   "followers": [
    {
     "en": "Unifiers are driven, confident, and even megalomaniacal. The need for control combined with introspection makes followers of this Path into corrupt and brutish tyrants. Some followers of the Path espouse dictatorship, but the truly enlightened use martial philosophy and an understanding of psychology to incite their followers. The typical Unifier accepts no excuses, drives himself and his subjects mercilessly, and shows no pity or compassion for failure.",
     "ru": "Объединители целеустремлённы, уверены в себе и даже страдают манией величия. Жажда контроля в сочетании с самоанализом превращает последователей этого Пути в развращённых и грубых тиранов. Некоторые последователи Пути проповедуют диктатуру, но по-настоящему просвещённые используют военную философию и знание психологии, чтобы воодушевлять своих последователей. Типичный Объединитель не принимает оправданий, беспощадно гонит себя и подчинённых и не знает ни жалости, ни сострадания к неудаче."
    }
   ],
   "following": [
    {
     "en": "A Unifier accepts no defeat. The appearance of benevolence is useful, but all failure must be punished eventually. The follower of the Path must always strive to control the situations around him and heed his own judgment. Respect should be given to those in positions of authority, but those who falter must be cast down and replaced. Followers of this Path seek wealth, influence, and support. Rule should be achieved by any means necessary — when alliances or honor are useful, they are used, but otherwise, fear and hate are more appropriate. The Unifier constantly seeks out means of developing his own capabilities and furthering his own agenda.",
     "ru": "Объединитель не признаёт поражений. Видимость благосклонности полезна, но всякая неудача рано или поздно должна быть наказана. Последователь Пути должен всегда стремиться управлять окружающими обстоятельствами и следовать собственному суждению. Тем, кто у власти, следует оказывать уважение, но оступившихся нужно свергать и заменять. Последователи этого Пути ищут богатства, влияния и поддержки. Власти нужно добиваться любыми средствами: когда полезны союзы или честь, ими пользуются, а в остальных случаях уместнее страх и ненависть. Объединитель постоянно ищет способы развить свои возможности и продвинуть свои замыслы."
    }
   ],
   "abilities": {
    "en": "Leadership, Intimidation, Politics, Subterfuge, and similar Abilities are highly appropriate to followers of this Path. Unifiers often make a study of some sort of combat prowess, be it Brawl or Melee, in order to back up their authority. Empathy can also highlight the way to inner awareness.",
    "ru": "Последователям этого Пути очень подходят Лидерство, Запугивание, Политика, Хитрость и подобные Способности. Объединители часто изучают какое-нибудь боевое искусство — Борьбу или Ближний бой, — чтобы подкреплять свою власть. Эмпатия тоже может указать путь к внутреннему осознанию."
   },
   "disciplines": {
    "en": "Dominate and Presence are most valued among the Unifiers for their ability to exert direct control. Unifiers place emphasis on other Disciplines according to their own means of gathering power. All Unifiers invariably seek to develop their natural Disciplines to their fullest potential.",
    "ru": "Доминирование и Присутствие ценятся у Объединителей выше всего за способность напрямую подчинять. Другим Дисциплинам Объединители уделяют внимание в зависимости от своих способов набирать власть. Все Объединители неизменно стремятся развить свои природные Дисциплины до предела."
   },
   "sins": [
    {
     "g": {
      "en": "Denying responsibility for your actions",
      "ru": "Отрицать ответственность за свои поступки"
     },
     "r": {
      "en": "Dereliction of responsibility is a failure to lead properly.",
      "ru": "Уклонение от ответственности — провал предводителя."
     }
    },
    {
     "g": {
      "en": "Treating your underlings poorly",
      "ru": "Плохо обращаться с подчинёнными"
     },
     "r": {
      "en": "Reward competence as an incentive, but do so sparingly.",
      "ru": "Поощряй умелость, но скупо."
     }
    },
    {
     "g": {
      "en": "Failing to respect your superiors",
      "ru": "Не уважать вышестоящих"
     },
     "r": {
      "en": "Give the respect that is due, that you might learn something in turn.",
      "ru": "Оказывай должное уважение — может, и сам чему-то научишься."
     }
    },
    {
     "g": {
      "en": "Helping others when it is not to your advantage",
      "ru": "Помогать другим, когда это тебе невыгодно"
     },
     "r": {
      "en": "Always gain something from your actions.",
      "ru": "Всегда извлекай что-то из своих поступков."
     }
    },
    {
     "g": {
      "en": "Accepting defeat",
      "ru": "Признать поражение"
     },
     "r": {
      "en": "Succeed, or die.",
      "ru": "Победи или умри."
     }
    },
    {
     "g": {
      "en": "Failing to kill when it’s in your interests",
      "ru": "Не убить, когда это в твоих интересах"
     },
     "r": {
      "en": "Do not hesitate to eliminate those who would stand against you.",
      "ru": "Не колеблясь устраняй тех, кто встанет против тебя."
     }
    },
    {
     "g": {
      "en": "Submitting to the error of others",
      "ru": "Подчиниться чужой ошибке"
     },
     "r": {
      "en": "Be right and you will be vindicated. Follow a fool and you will suffer for it.",
      "ru": "Будь прав — и будешь оправдан. Последуешь за глупцом — пострадаешь."
     }
    },
    {
     "g": {
      "en": "Not using the most effective tools for control",
      "ru": "Не использовать самые действенные орудия контроля"
     },
     "r": {
      "en": "Power must be seized. Be iron-fisted and resolute.",
      "ru": "Власть нужно захватывать. Будь твёрд и непреклонен."
     }
    },
    {
     "g": {
      "en": "Not punishing failure",
      "ru": "Не наказать неудачу"
     },
     "r": {
      "en": "Failure is instructive only when used as a negative example.",
      "ru": "Неудача поучительна лишь как отрицательный пример."
     }
    },
    {
     "g": {
      "en": "Turning down the opportunity for power",
      "ru": "Отказаться от возможности получить власть"
     },
     "r": {
      "en": "Personal power is the means to all ends.",
      "ru": "Личная власть — средство для любых целей."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "instinct"
   ],
   "discIds": [
    "dominate",
    "presence"
   ]
  },
  "typhon": {
   "name": {
    "en": "Path of Typhon",
    "ru": "Путь Тифона"
   },
   "nickname": {
    "en": "Theophidians (only among themselves; the outside world knows them as Corrupters or by the Followers of Set nickname, Serpents)",
    "ru": "Теофидиане (только между собой; внешний мир знает их как Развратителей или по прозвищу Последователей Сета — Змеи)"
   },
   "virtues": {
    "en": "Conviction and Self-Control",
    "ru": "Убеждённость и Самоконтроль"
   },
   "bearingName": {
    "en": "Devotion",
    "ru": "Преданность"
   },
   "bearing": {
    "en": "The Theophidians do everything with an eye to how they might best serve Set. The bearing modifier aids in attempts to win converts and in rolls to resist powers based on other faiths (such as True Faith).",
    "ru": "Теофидиане делают всё, думая о том, как лучше послужить Сету. Модификатор осанки помогает при попытках обращать новых последователей и в бросках сопротивления силам, основанным на иной вере (например, Истинной Вере)."
   },
   "beliefs": [
    {
     "en": "Vampires who follow the Path of Typhon have a truly sinister purpose in mind. Theophidians seek the resurrection of their patron and father, Set. Though most vampires view Set simply as a mythical member of the Third Generation, Theophidian doctrine teaches that Set was, in fact, a divine being even before his Embrace. Indeed, Theophidians view Caine as a lesser being than Set, and claim that Set in fact allowed Caine to Embrace him so that he might use the descendants of Caine to strike at his divine counterparts, such as the mythical Gaia and Lilith. In this manner Set and the Setites fulfill their place in the universe, acting as agents of entropy and breaking down the old so that the new may blossom.",
     "ru": "У вампиров, следующих Пути Тифона, поистине зловещая цель. Теофидиане стремятся воскресить своего покровителя и отца — Сета. Большинство вампиров видит в Сете лишь мифического члена Третьего Поколения, но учение Теофидиан гласит, что Сет был божественным существом ещё до своего Становления. Более того, Теофидиане считают Каина существом ниже Сета и утверждают, что Сет сам позволил Каину обратить себя, чтобы использовать потомков Каина для ударов по своим божественным соперникам, таким как мифические Гея и Лилит. Так Сет и Сетиты занимают своё место во вселенной: как силы распада, разрушающие старое, чтобы расцвело новое."
    },
    {
     "en": "Accordingly, this Path preaches the importance of influence and control. Many Setites on the surface appear to be little more than pimps, pushers, and fixers; in truth, they are much more. Setites commonly view other individuals as tools or resources to be used. By gaining control over others, the Setites may exploit them to fulfill their own ends. Thus, rather than owing those who provide them with information or services, the Setites reverse the role, and instead have their marks come to them first.",
     "ru": "Поэтому этот Путь проповедует важность влияния и контроля. Многие Сетиты внешне кажутся не более чем сутенёрами, торговцами наркотиками и решалами, но на деле они гораздо больше. Сетиты обычно видят в других орудия или ресурсы, которые нужно использовать. Получая власть над другими, Сетиты могут использовать их ради собственных целей. Поэтому вместо того чтобы быть в долгу у тех, кто даёт им сведения или услуги, Сетиты меняют роли, и их жертвы сами приходят к ним первыми."
    },
    {
     "en": "Followers of this Path revere Set as something more than a vampire — Set is attributed a deified status, almost a literal translation of the Egyptian god of the Underworld. Ways to achieve this reincarnation differ, and for this reason, the Followers of Set extend their influence in hopes of finding information wherever it resides.",
     "ru": "Последователи этого Пути почитают Сета как нечто большее, чем вампира: Сету приписывают божественный статус, почти буквальное воплощение египетского бога Подземного мира. Пути к его воскрешению различаются, и потому Последователи Сета расширяют своё влияние в надежде найти сведения, где бы те ни скрывались."
    }
   ],
   "ethics": [
    {
     "en": "Gather information, secret or otherwise, and learn how it applies to the resurrection of Set.",
     "ru": "Собирай сведения, тайные или нет, и узнавай, как они относятся к воскрешению Сета."
    },
    {
     "en": "Contribute to the Clan’s greater goal of reviving its slumbering master.",
     "ru": "Вноси вклад в великую цель Клана — пробудить спящего господина."
    },
    {
     "en": "Bring others under your sway, increasing your influence and capability.",
     "ru": "Подчиняй других своей власти, умножая своё влияние и возможности."
    },
    {
     "en": "Subjugate the Beast, as its reckless wiles serve only itself.",
     "ru": "Подавляй Зверя: его безрассудные уловки служат лишь ему самому."
    },
    {
     "en": "Maintain a veil of secrecy, for others look poorly upon this Path’s methods.",
     "ru": "Храни покров тайны: другие дурно смотрят на методы этого Пути."
    },
    {
     "en": "Look for Set’s hidden signs and act upon them.",
     "ru": "Ищи тайные знаки Сета и действуй по ним."
    }
   ],
   "history": [
    {
     "en": "Theophidians claim a history dating back to nights before the First City. Whether or not this is true is a matter of much debate, especially among detractors. Nevertheless, the widespread presence of human myths that mimic the relationship between Set and Osiris lends credence to its longevity. For millennia, the Theophidians have plied their degenerate trade from back alleys to holy temples and everywhere in between. Many leaders among the Kindred and kine alike owe their acquisition of power to the followers of this Path, though the prices they have paid are high.",
     "ru": "Теофидиане утверждают, что их история восходит к ночам до Первого Города. Правда ли это — предмет долгих споров, особенно среди хулителей. Тем не менее широкое распространение человеческих мифов, повторяющих отношения Сета и Осириса, говорит в пользу его древности. Тысячелетиями Теофидиане вели свой развратный промысел от глухих переулков до святых храмов и везде, где только можно. Многие предводители и Сородичей, и скота обязаны своей властью последователям этого Пути, хотя заплатили за неё высокую цену."
    }
   ],
   "practices": [
    {
     "en": "Theophidians support no Sect other than their own Clan, though some Setites have forsaken the resurrection of Set and actually oppose his quest from the ranks of the Sabbat. Many followers of this Path cultivate blood cults of devout followers and indenture legions of desperate individuals to themselves. While the Theophidians are not averse to doing “dirty work” themselves — quite the contrary — they reason that, with others serving their purposes, they can accomplish much more. Thus, followers of this Path play many roles: seekers, fixers, scholars, courtesans, and harvesters of souls.",
     "ru": "Теофидиане не поддерживают никакой Секты, кроме собственного Клана, хотя некоторые Сетиты отказались от воскрешения Сета и даже противостоят его замыслу из рядов Шабаша. Многие последователи этого Пути взращивают кровавые культы преданных приверженцев и закабаляют легионы отчаявшихся. Хотя Теофидиане не чураются «грязной работы» сами — совсем наоборот, — они рассуждают, что, когда их целям служат другие, они могут добиться гораздо большего. Поэтому последователи этого Пути играют множество ролей: искателей, решал, учёных, куртизанок и жнецов душ."
    }
   ],
   "followers": [
    {
     "en": "The Theophidians are frequently social chameleons, given their need to move through many different circles. They are smooth, ingratiating, and wholly inspired by their greater cause. Followers of this Path rarely ask favors of others; they prefer to help satisfy the desires of others and then call in favors. It is this side that non-Setite Kindred see most frequently and despise; they publicly decry the vice-peddling and corruption of the Followers of Set as breaches of the Masquerade or the puppetry of the Ancients. The Setites know the truth, however: Other Kindred are loath to acknowledge the desires that a canny Theophidian can satisfy. Clever Setites have even managed to convince non-Setite Kindred to follow this Path after long periods of corruption, dependency, and debasement.",
     "ru": "Теофидиане часто — светские хамелеоны, ведь им приходится вращаться во многих кругах. Они обходительны, вкрадчивы и целиком вдохновлены своим великим делом. Последователи этого Пути редко просят одолжений; они предпочитают помогать другим утолять желания, а затем требовать ответных услуг. Именно эту сторону чаще всего видят и презирают Сородичи не из числа Сетитов: они публично осуждают торговлю пороками и разврат Последователей Сета как нарушения Маскарада или кукольные игры Древних. Однако Сетиты знают правду: другие Сородичи не хотят признавать желаний, которые может утолить ловкий Теофидианин. Ловким Сетитам удавалось даже убедить Сородичей не из своего Клана последовать этому Пути после долгих лет разврата, зависимости и падения."
    }
   ],
   "following": [
    {
     "en": "Followers of the Path of Typhon are first and foremost seekers of arcane lore, though their keen social graces also make them silver-tongued diplomats. These Kindred are also insidious, working their way into existing vampire societies with serpentine façades of false identities and cadres of loyal followers. The eldest Theophidian in a given locale often erects a temple to Set in some out-of-the-way place to better serve the slumbering god.",
     "ru": "Последователи Пути Тифона прежде всего искатели тайного знания, хотя их тонкие светские манеры делают их и сладкоречивыми дипломатами. Эти Сородичи также коварны: они проникают в существующие вампирские общества под змеиными масками ложных личностей, окружённые кадрами верных последователей. Старейший Теофидианин в той или иной местности часто возводит храм Сету в каком-нибудь укромном месте, чтобы лучше служить спящему богу."
    }
   ],
   "abilities": {
    "en": "Any Ability that helps the Kindred achieve her end is prized by the followers of this Path. As such, the Theophidians have very diverse and capable members. Abilities of particular favor among the Setites include Empathy, Intimidation, Streetwise, Subterfuge, Performance, Academics, Investigation, and Politics.",
    "ru": "Последователи этого Пути ценят любую Способность, которая помогает Сородичу достичь цели. Поэтому Теофидиане — очень разносторонние и умелые члены Клана. Особенно в почёте у Сетитов Эмпатия, Запугивание, Знание Улиц, Хитрость, Исполнение, Академические знания, Расследование и Политика."
   },
   "disciplines": {
    "en": "Theophidians are masters of the reptilian Discipline of Serpentis, though their dealings with others inspire them to pursue the Setite Clan Disciplines of Presence and Obfuscate.",
    "ru": "Теофидиане — мастера змеиной Дисциплины Серпентис, хотя общение с другими побуждает их развивать и клановые Дисциплины Сетитов — Присутствие и Затемнение."
   },
   "sins": [
    {
     "g": {
      "en": "Pursuing one’s own indulgences instead of another’s",
      "ru": "Предаваться собственным удовольствиям вместо чужих"
     },
     "r": {
      "en": "The slide into vice is a tool, not a recreation.",
      "ru": "Падение в порок — орудие, а не развлечение."
     }
    },
    {
     "g": {
      "en": "Refusing to aid another follower of the Path",
      "ru": "Отказ помочь другому последователю Пути"
     },
     "r": {
      "en": "Teams work more efficiently than individuals to raise Set.",
      "ru": "Чтобы поднять Сета, команды работают успешнее одиночек."
     }
    },
    {
     "g": {
      "en": "Failing to destroy a vampire in Golconda",
      "ru": "Не уничтожить вампира в Голконде"
     },
     "r": {
      "en": "Those who have transcended their desires cannot brought under sway.",
      "ru": "Тех, кто превзошёл свои желания, нельзя подчинить."
     }
    },
    {
     "g": {
      "en": "Failing to observe Setite religious ritual",
      "ru": "Не соблюдать религиозный обряд Сетитов"
     },
     "r": {
      "en": "You must not deny Set his due.",
      "ru": "Нельзя отказывать Сету в положенном."
     }
    },
    {
     "g": {
      "en": "Failing to undermine the current social order in favor of the Setites",
      "ru": "Не подрывать существующий общественный порядок в пользу Сетитов"
     },
     "r": {
      "en": "Other Kindred are purposeless or misled, and this indolence delays Set’s revival.",
      "ru": "Другие Сородичи бесцельны или заблуждаются, и их праздность отсрочивает возрождение Сета."
     }
    },
    {
     "g": {
      "en": "Failing to do whatever is necessary to corrupt another",
      "ru": "Не сделать всего необходимого, чтобы развратить другого"
     },
     "r": {
      "en": "The more individuals in the Setites’ debt, the better.",
      "ru": "Чем больше должников у Сетитов, тем лучше."
     }
    },
    {
     "g": {
      "en": "Failing to pursue arcane knowledge",
      "ru": "Не стремиться к тайному знанию"
     },
     "r": {
      "en": "The mysteries of Set’s resurrection may be hidden anywhere.",
      "ru": "Тайны воскрешения Сета могут быть скрыты где угодно."
     }
    },
    {
     "g": {
      "en": "Obstructing another Setite’s efforts",
      "ru": "Мешать усилиям другого Сетита"
     },
     "r": {
      "en": "The ranks of the righteous are no place for petty power plays.",
      "ru": "В рядах праведных не место мелкой борьбе за власть."
     }
    },
    {
     "g": {
      "en": "Failing to take advantage of another’s weakness",
      "ru": "Не воспользоваться чужой слабостью"
     },
     "r": {
      "en": "Compassion has no place in Set’s greater plans.",
      "ru": "Состраданию нет места в великих замыслах Сета."
     }
    },
    {
     "g": {
      "en": "Refusing to aid in Set’s resurrection",
      "ru": "Отказ помочь воскрешению Сета"
     },
     "r": {
      "en": "This is the purview of unbelievers.",
      "ru": "Это удел неверующих."
     }
    }
   ],
   "sidebars": [],
   "virt": [
    "conviction",
    "self-control"
   ],
   "discIds": [
    "serpentis",
    "presence",
    "obfuscate"
   ]
  }
 },
 "meritCats": {
  "physical": {
   "name": {
    "en": "Physical",
    "ru": "Физические"
   },
   "text": {
    "en": "Merits and Flaws that deal with a character’s physical makeup or abilities.",
    "ru": "Достоинства и Недостатки, связанные с телом и физическими способностями персонажа."
   }
  },
  "mental": {
   "name": {
    "en": "Mental",
    "ru": "Ментальные"
   },
   "text": {
    "en": "Intellectual abilities and patterns of behavior.",
    "ru": "Умственные способности и склад поведения."
   }
  },
  "social": {
   "name": {
    "en": "Social",
    "ru": "Социальные"
   },
   "text": {
    "en": "Relationships and status in Kindred or mortal society.",
    "ru": "Связи и положение в обществе Сородичей или смертных."
   }
  },
  "supernatural": {
   "name": {
    "en": "Supernatural",
    "ru": "Сверхъестественные"
   },
   "text": {
    "en": "The paranormal abilities of vampires and the way they interact with the physical world.",
    "ru": "Паранормальные способности вампиров и то, как они взаимодействуют с физическим миром."
   }
  }
 },
 "merits": {
  "acute-sense": {
   "name": {
    "en": "Acute Sense",
    "ru": "Обострённое чувство"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "One sense is exceptionally sharp: −2 difficulty on rolls that use it.",
    "ru": "Одно из чувств необычайно острое: −2 к сложности бросков с его использованием."
   },
   "text": [
    {
     "en": "One of your senses is exceptionally sharp, be it sight, hearing, smell, touch, or taste. The difficulties for all tasks involving the use of this particular sense are reduced by two. This Merit can be combined with the Discipline of Auspex to produce superhuman sensory acuity.",
     "ru": "Одно из ваших чувств необычайно обострено — зрение, слух, обоняние, осязание или вкус. Сложность всех действий, где используется это чувство, снижается на два. Это Достоинство можно сочетать с Дисциплиной Прорицание, получая сверхчеловеческую остроту чувств."
    }
   ]
  },
  "ambidextrous": {
   "name": {
    "en": "Ambidextrous",
    "ru": "Амбидекстр"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "No off-hand penalty, even with two weapons.",
    "ru": "Никакого штрафа за «неудобную» руку, даже с двумя оружиями."
   },
   "text": [
    {
     "en": "You have a high degree of off-hand dexterity and can perform tasks with the “wrong” hand at no penalty. The rules for taking multiple actions still apply, but you do not suffer a difficulty penalty if you use two weapons or are forced to use your off hand.",
     "ru": "Вы одинаково ловко владеете обеими руками и выполняете действия «не той» рукой без штрафа. Правила множественных действий по-прежнему действуют, но вы не получаете повышения сложности, если сражаетесь двумя оружиями или вынуждены действовать неосновной рукой."
    }
   ]
  },
  "bruiser": {
   "name": {
    "en": "Bruiser",
    "ru": "Громила"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "Thuggish look: −1 difficulty on Intimidation against those who haven’t proven stronger.",
    "ru": "Бандитский вид: −1 к сложности Запугивания против тех, кто не доказал, что сильнее вас."
   },
   "text": [
    {
     "en": "Your appearance is sufficiently thug-like to inspire fear (or at least disquiet) in those who see you. While you’re not necessarily ugly, you do radiate a quiet menace, to the point where people cross the street to avoid passing near you. All Intimidation rolls against those who have not demonstrated their physical superiority to you are at -1 difficulty.",
     "ru": "Вы выглядите настолько по-бандитски, что внушаете страх (или хотя бы беспокойство) всем, кто вас видит. Вы не обязательно уродливы, но от вас исходит тихая угроза, и люди переходят на другую сторону улицы, лишь бы не проходить рядом. Все броски Запугивания против тех, кто ещё не доказал своё физическое превосходство над вами, получают −1 к сложности."
    }
   ]
  },
  "catlike-balance": {
   "name": {
    "en": "Catlike Balance",
    "ru": "Кошачье равновесие"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "−2 difficulty on balance rolls.",
    "ru": "−2 к сложности бросков на равновесие."
   },
   "text": [
    {
     "en": "You possess an innately perfect sense of balance. Characters with this Merit reduce difficulties of all balance-related rolls (e.g., Dexterity + Athletics to walk along a narrow ledge) by two.",
     "ru": "У вас врождённое безупречное чувство равновесия. Персонажи с этим Достоинством снижают на два сложность всех бросков, связанных с равновесием (например, Ловкость + Атлетика, чтобы пройти по узкому карнизу)."
    }
   ]
  },
  "early-riser": {
   "name": {
    "en": "Early Riser",
    "ru": "Ранняя пташка"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "Rise as if your Humanity or Path were 10. Not with Deep Sleeper.",
    "ru": "Пробуждаетесь так, будто ваша Человечность или Путь равны 10. Несовместимо с Крепким сном."
   },
   "text": [
    {
     "en": "No one can explain it, but you seem to have the ability to work on less rest than your fellow vampires. You always seem to be the first to rise and the last to go to bed even if you’ve been out until dawn. Your Humanity or Path score is considered to be 10 for purposes of deciding when you rise each evening. Vampires with this Merit cannot take the <a href=\"#merits/deep-sleeper\">Deep Sleeper</a> Flaw.",
     "ru": "Никто не может этого объяснить, но вам, похоже, нужно меньше отдыха, чем другим вампирам. Вы всегда встаёте первым и ложитесь последним, даже если гуляли до самого рассвета. При определении того, когда вы просыпаетесь каждый вечер, ваша Человечность или Путь считаются равными 10. Вампиры с этим Достоинством не могут взять Недостаток <a href=\"#merits/deep-sleeper\">Крепкий сон</a>."
    }
   ],
   "req": {
    "excludes": [
     "deep-sleeper"
    ]
   }
  },
  "eat-food": {
   "name": {
    "en": "Eat Food",
    "ru": "Поедание пищи"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "Can eat and taste food (but must bring it up later).",
    "ru": "Можете есть и чувствовать вкус пищи (но позже придётся её извергнуть)."
   },
   "text": [
    {
     "en": "You have the capacity to eat food and even savor its taste. While you cannot derive any nourishment from eating regular foods, this ability will serve you well in pretending to be human. Of course, you can’t digest what you eat, and there will be some point during the evening when you have to heave it back up.",
     "ru": "Вы способны есть пищу и даже наслаждаться её вкусом. Обычная еда не даёт вам никакого питания, но эта способность очень помогает выдавать себя за человека. Конечно, переварить съеденное вы не можете, и в какой-то момент вечера вам придётся всё это из себя исторгнуть."
    }
   ]
  },
  "friendly-face": {
   "name": {
    "en": "Friendly Face",
    "ru": "Знакомое лицо"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "Strangers think they know you: −1 difficulty on fitting Social rolls at a first meeting.",
    "ru": "Незнакомцам кажется, что они вас знают: −1 к сложности подходящих Социальных бросков при первой встрече."
   },
   "text": [
    {
     "en": "You have a face that reminds everyone of someone, to the point where strangers are inclined to be well-inclined toward you because of it. The effect doesn’t fade even if you explain the “mistake,” leaving you at -1 difficulty on all appropriate Social-based rolls (yes for Seduction, no for Intimidation, for example) when a stranger is involved. This Merit only functions on a first meeting.",
     "ru": "Ваше лицо каждому кого-то напоминает, и незнакомцы из-за этого заранее к вам расположены. Эффект не проходит, даже если вы объясните «ошибку»: при общении с незнакомцем вы получаете −1 к сложности всех подходящих Социальных бросков (например, для Обольщения — да, для Запугивания — нет). Это Достоинство действует только при первой встрече."
    }
   ]
  },
  "blush-of-health": {
   "name": {
    "en": "Blush of Health",
    "ru": "Румянец здоровья"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "Look and feel almost alive; pass among mortals more easily.",
    "ru": "Выглядите почти живым и легче сливаетесь со смертными."
   },
   "text": [
    {
     "en": "You look more hale and healthy in appearance than other vampires, allowing you to blend with human society much more easily. You still retain the color of a living mortal, and your skin feels only slightly cool to the touch.",
     "ru": "Вы выглядите куда бодрее и здоровее других вампиров и поэтому гораздо легче сливаетесь с человеческим обществом. У вас сохранился цвет лица живого смертного, а кожа на ощупь лишь слегка прохладна."
    }
   ]
  },
  "enchanting-voice": {
   "name": {
    "en": "Enchanting Voice",
    "ru": "Чарующий голос"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "−2 difficulty on rolls that use the voice to persuade, charm or command.",
    "ru": "−2 к сложности бросков, где голосом убеждают, очаровывают или приказывают."
   },
   "text": [
    {
     "en": "There is something about your voice that others cannot ignore. When you command, they are cowed. When you seduce, they swoon. Whether thundering, soothing, persuading, or simply talking, your voice commands attention. The difficulties of all rolls involving the use of the voice to persuade, charm, or command are reduced by two.",
     "ru": "В вашем голосе есть что-то, что невозможно не замечать. Когда вы приказываете, другие робеют. Когда соблазняете — тают. Гремит ли он, успокаивает, убеждает или просто звучит в разговоре, ваш голос приковывает внимание. Сложность всех бросков, где голос используется, чтобы убедить, очаровать или приказать, снижается на два."
    }
   ]
  },
  "daredevil": {
   "name": {
    "en": "Daredevil",
    "ru": "Сорвиголова"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "+3 dice and one botch die cancelled on very risky non-combat actions.",
    "ru": "+3 кубика и отмена одной кости провала при очень рискованных действиях вне боя."
   },
   "text": [
    {
     "en": "You are good at taking risks, and even better at surviving them. When attempting exceptionally risky non-combat actions (such as leaping from one moving car to another), characters with this Merit add an additional three dice to their rolls, and negate a single botch die that may result from such a roll. Generally, such actions must be at least difficulty 8 and have the potential to inflict at least three health levels of damage if failed.",
     "ru": "Вы умеете рисковать и ещё лучше умеете оставаться после этого в живых. Пытаясь совершить исключительно рискованное действие вне боя (например, перепрыгнуть с одной движущейся машины на другую), персонаж с этим Достоинством добавляет к броску три кубика и отменяет одну кость провала, если она выпадет. Как правило, такие действия должны иметь сложность не ниже 8 и при неудаче грозить уроном не меньше чем в три уровня здоровья."
    }
   ]
  },
  "efficient-digestion": {
   "name": {
    "en": "Efficient Digestion",
    "ru": "Хорошее усвоение"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "+1 blood point for every two drunk (up to your maximum).",
    "ru": "+1 пункт крови за каждые два выпитых (не выше максимума)."
   },
   "text": [
    {
     "en": "You are able to draw more than the usual amount of nourishment from blood. When feeding, you gain an additional point to your blood pool for every two points of blood you consume. This does not allow you to exceed your blood pool maximum.",
     "ru": "Вы получаете из крови больше питания, чем обычно. Во время питания за каждые два выпитых пункта крови ваш запас крови пополняется на один дополнительный пункт. Это не позволяет превысить максимум запаса крови."
    }
   ]
  },
  "huge-size": {
   "name": {
    "en": "Huge Size",
    "ru": "Огромный рост"
   },
   "kind": "merit",
   "cat": "physical",
   "cost": [
    4
   ],
   "short": {
    "en": "Over 2 meters tall: one extra Bruised health level.",
    "ru": "Выше 2 метров: один дополнительный уровень здоровья «Задет»."
   },
   "text": [
    {
     "en": "You are abnormally large in size, at least 2.1 meters tall and 135 kilograms in weight. Aside from making you extremely noticeable in public, this extra mass bestows an additional Bruised health level. Characters with this Merit may also gain bonuses to push objects, open barred doors, avoid being knocked down, etc.",
     "ru": "Вы необычайно крупны: не ниже 2,1 метра ростом и не легче 135 килограммов. Помимо того, что на людях вас невозможно не заметить, эта масса даёт вам дополнительный уровень здоровья «Задет». Персонаж с этим Достоинством может также получать бонусы, когда толкает предметы, вышибает запертые двери, удерживается на ногах и так далее."
    }
   ]
  },
  "hard-of-hearing": {
   "name": {
    "en": "Hard of Hearing",
    "ru": "Тугоухость"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "+2 difficulty on hearing rolls.",
    "ru": "+2 к сложности бросков на слух."
   },
   "text": [
    {
     "en": "Your hearing is defective. The difficulties of any rolls involving the use of hearing are increased by two.",
     "ru": "У вас плохой слух. Сложность любых бросков, где нужно слышать, повышается на два."
    }
   ]
  },
  "short": {
   "name": {
    "en": "Short",
    "ru": "Низкорослость"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "1.4 meters or less: half running speed, trouble with adult-sized things.",
    "ru": "1,4 метра или ниже: бежите вдвое медленнее, с трудом управляетесь со «взрослыми» вещами."
   },
   "text": [
    {
     "en": "You are well below average height — 1.4 meters tall or less. You have difficulty reaching or manipulating objects designed for normal adult size, and your running speed is one-half that of an average human.",
     "ru": "Вы гораздо ниже среднего роста — 1,4 метра или меньше. Вам трудно дотянуться до предметов, рассчитанных на взрослого человека, и управляться с ними, а бегаете вы вдвое медленнее обычного человека."
    }
   ]
  },
  "smell-of-the-grave": {
   "name": {
    "en": "Smell of the Grave",
    "ru": "Запах могилы"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "Smell of damp earth: +1 difficulty on Social rolls with mortals.",
    "ru": "Пахнете сырой землёй: +1 к сложности Социальных бросков со смертными."
   },
   "text": [
    {
     "en": "You exude an odor of dampness and newly turned earth, which no amount of scents or perfumes will cover. Mortals in your immediate presence become uncomfortable, so the difficulties of all Social rolls to affect mortals increase by one.",
     "ru": "От вас исходит запах сырости и свежевскопанной земли, который не перебить никакими духами и ароматами. Смертным рядом с вами становится не по себе, поэтому сложность всех Социальных бросков, направленных на смертных, повышается на один."
    }
   ]
  },
  "tic-twitch": {
   "name": {
    "en": "Tic/Twitch",
    "ru": "Тик"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    1
   ],
   "short": {
    "en": "A telltale habit under stress; one Willpower point to suppress it.",
    "ru": "Выдающая вас привычка в минуты напряжения; один пункт Силы Воли, чтобы сдержаться."
   },
   "text": [
    {
     "en": "You have some sort of repetitive motion that you make in times of stress, and it’s a dead giveaway as to your identity. Examples include a nervous cough, constantly wringing your hands, cracking your knuckles, and so on. It costs one Willpower to refrain from engaging in your tic.",
     "ru": "В минуты напряжения вы повторяете какое-то движение, и оно безошибочно вас выдаёт. Это может быть нервный кашель, постоянное заламывание рук, хруст костяшками и тому подобное. Чтобы удержаться от тика, нужно потратить один пункт Силы Воли."
    }
   ]
  },
  "bad-sight": {
   "name": {
    "en": "Bad Sight",
    "ru": "Плохое зрение"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    1,
    3
   ],
   "short": {
    "en": "+2 difficulty on sight rolls; 1 point if glasses help, 3 if nothing does.",
    "ru": "+2 к сложности бросков на зрение; 1 очко, если помогают очки, 3 — если не помогает ничто."
   },
   "text": [
    {
     "en": "Your sight is defective. The difficulties of any die rolls involving the use of your eyesight are increased by two. As a one-point Flaw, this condition can be corrected with glasses or contacts; as a three-point Flaw, the condition is too severe to be corrected.",
     "ru": "У вас плохое зрение. Сложность любых бросков, где нужно зрение, повышается на два. Как Недостаток в одно очко это состояние исправляется очками или контактными линзами; как Недостаток в три очка оно слишком тяжело, чтобы его исправить."
    }
   ]
  },
  "fourteenth-generation": {
   "name": {
    "en": "Fourteenth Generation",
    "ru": "Четырнадцатое поколение"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "Only 8 of 10 blood points usable; Disciplines 4 at most; no Generation or Status.",
    "ru": "Доступны только 8 из 10 пунктов крови; Дисциплины не выше 4; без Поколения и Статуса."
   },
   "text": [
    {
     "en": "You were created five or fewer years ago by a member of the Thirteenth Generation. Though you have 10 blood points in your body, only eight of them may be used to heal wounds, power Disciplines, raise Attributes, etc. You can still use the final two blood points for other purposes, though. The blood point costs of nightly rising, creating and sustaining ghouls, and creating blood bonds remains the same as for other vampires. You cannot raise any Discipline above four dots.",
     "ru": "Вас создал не более пяти лет назад вампир Тринадцатого поколения. В вашем теле 10 пунктов крови, но лишь восемь из них можно тратить на исцеление ран, Дисциплины, усиление Атрибутов и так далее. Последние два пункта можно использовать для других целей. Стоимость в крови ночного пробуждения, создания и поддержания гулей и создания Уз Крови для вас та же, что и для других вампиров. Вы не можете поднять ни одну Дисциплину выше четырёх точек."
    },
    {
     "en": "Taking this Flaw precludes you from taking the <a href=\"#backgrounds/generation\">Generation</a> Background, and you may not start with <a href=\"#backgrounds/status\">Status</a>, either. You are likely a Clanless Caitiff, for your blood is probably too thin to pass down the distinguishing characteristics of a Clan. Most Fourteenth-Generation vampires should also take the <a href=\"#merits/thin-blood\">Thin Blood</a> Flaw.",
     "ru": "Взяв этот Недостаток, вы не можете взять Предысторию <a href=\"#backgrounds/generation\">Поколение</a> и не можете начинать игру со <a href=\"#backgrounds/status\">Статусом</a>. Скорее всего, вы бесклановый Каитифф: ваша кровь, вероятно, слишком жидка, чтобы передать отличительные черты Клана. Большинству вампиров Четырнадцатого поколения стоит взять и Недостаток <a href=\"#merits/thin-blood\">Жидкая кровь</a>."
    }
   ],
   "req": {
    "noBgs": [
     "generation",
     "status"
    ],
    "discMax": 4,
    "excludes": [
     "fifteenth-generation"
    ]
   },
   "suggest": [
    "thin-blood"
   ]
  },
  "fifteenth-generation": {
   "name": {
    "en": "Fifteenth Generation",
    "ru": "Пятнадцатое поколение"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    4
   ],
   "short": {
    "en": "Only 6 of 10 blood points usable, at double cost; Disciplines 3 at most.",
    "ru": "Доступны только 6 из 10 пунктов крови, и по двойной цене; Дисциплины не выше 3."
   },
   "text": [
    {
     "en": "Your vitae is so weak that only six of your 10 blood points can be used for Disciplines, healing or raising Attributes. For these functions, you must expend two blood points to obtain the effect a normal vampire would achieve with one. (The cost for nightly rising remains a single blood point.) What’s more, you cannot create or sustain ghouls, create a blood bond, or sire a vampiric childe. You can use the remaining four blood points to survive through the day and wake up each night, nothing more.",
     "ru": "Ваша витэ так слаба, что лишь шесть из 10 пунктов крови можно тратить на Дисциплины, исцеление или усиление Атрибутов. Для этого вам приходится тратить два пункта крови там, где обычному вампиру хватает одного. (Ночное пробуждение по-прежнему стоит один пункт крови.) Более того, вы не можете создавать и поддерживать гулей, создавать Узы Крови или обращать потомков. Оставшиеся четыре пункта крови годятся лишь на то, чтобы пережить день и проснуться ночью, не более."
    },
    {
     "en": "You cannot raise any Discipline above three dots.",
     "ru": "Вы не можете поднять ни одну Дисциплину выше трёх точек."
    },
    {
     "en": "The weakening of the Curse of Caine has compensations, though (which distinguish this Flaw from the <a href=\"#merits/thin-blood\">Thin Blood</a> Flaw itself). Sunlight does lethal damage to you, instead of aggravated damage as it does to other vampires. You can hold down mortal food and drink for an hour or so; other vampires vomit immediately if they try (unless they have the <a href=\"#merits/eat-food\">Eat Food</a> Merit). Strangest of all, once in a while you might actually have a child the normal, human way... though it will hardly be a normal, human child.",
     "ru": "Но ослабленное Проклятие Каина даёт и кое-какое возмещение (этим Недостаток и отличается от самого Недостатка <a href=\"#merits/thin-blood\">Жидкая кровь</a>). Солнечный свет наносит вам летальный урон, а не аггравированный, как другим вампирам. Вы можете удерживать в себе обычную еду и питьё около часа; других вампиров при такой попытке сразу же выворачивает (если у них нет Достоинства <a href=\"#merits/eat-food\">Поедание пищи</a>). А страннее всего то, что изредка у вас может даже появиться ребёнок обычным, человеческим путём… хотя вряд ли это будет обычный человеческий ребёнок."
    }
   ],
   "req": {
    "noBgs": [
     "generation"
    ],
    "discMax": 3,
    "excludes": [
     "fourteenth-generation"
    ]
   }
  },
  "disfigured": {
   "name": {
    "en": "Disfigured",
    "ru": "Обезображенность"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "+2 difficulty on social rolls; Appearance 2 at most.",
    "ru": "+2 к сложности бросков общения; Внешность не выше 2."
   },
   "text": [
    {
     "en": "A hideous disfigurement makes your appearance disturbing and memorable. The difficulties of all die rolls relating to social interaction are increased by two. You may not have an Appearance rating greater than 2.",
     "ru": "Отвратительное уродство делает вашу внешность тревожащей и запоминающейся. Сложность всех бросков, связанных с общением, повышается на два. Ваша Внешность не может быть выше 2."
    }
   ],
   "req": {
    "max": {
     "attr:appearance": 2
    }
   }
  },
  "dulled-bite": {
   "name": {
    "en": "Dulled Bite",
    "ru": "Тупые клыки"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "Fangs barely work: double successes needed to bite.",
    "ru": "Клыки почти не работают: для укуса нужно вдвое больше успехов."
   },
   "text": [
    {
     "en": "For some reason your fangs never developed fully, or they may not have manifested at all. When feeding, you need to find some other method of making the blood flow. Failing that, you must achieve double the normal number of successes in order to make your bite penetrate properly. A number of Caitiff and high-Generation vampires often manifest this Flaw.",
     "ru": "По какой-то причине ваши клыки так и не развились полностью, а может, и вовсе не появились. Чтобы напиться, вам нужен иной способ пустить кровь. Иначе, чтобы ваш укус как следует прокусил кожу, нужно вдвое больше успехов, чем обычно. Этот Недостаток нередко встречается у Каитиффов и вампиров высоких поколений."
    }
   ]
  },
  "infectious-bite": {
   "name": {
    "en": "Infectious Bite",
    "ru": "Заразный укус"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "Can’t lick bites closed; one in five gets infected.",
    "ru": "Не можете зализывать укусы; каждый пятый воспаляется."
   },
   "text": [
    {
     "en": "You may not automatically lick the wounds of your feeding closed. In fact, your bites have a one in five chance of becoming infected and causing mortal victims to become seriously ill. The precise nature of the infection is determined by the Storyteller.",
     "ru": "Вы не можете просто зализать раны, оставшиеся после кормления. Более того, с вероятностью один к пяти ваш укус воспаляется, и смертная жертва тяжело заболевает. Природу инфекции определяет Рассказчик."
    }
   ]
  },
  "one-eye": {
   "name": {
    "en": "One Eye",
    "ru": "Одноглазость"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "+2 difficulty on sight-based Perception, +1 when depth matters (ranged combat too).",
    "ru": "+2 к сложности Восприятия на зрение, +1, когда важна глубина (и в стрельбе)."
   },
   "text": [
    {
     "en": "You have only one eye — which eye is missing is up to you. The difficulties of all Perception rolls involving eyesight are increased by two, and the difficulties of all die rolls requiring depth perception are increased by one (this includes ranged combat).",
     "ru": "У вас только один глаз — какого нет, решаете вы. Сложность всех бросков Восприятия, связанных со зрением, повышается на два, а сложность всех бросков, где нужно чувство глубины, — на один (это касается и дальнего боя)."
    }
   ]
  },
  "vulnerability-to-silver": {
   "name": {
    "en": "Vulnerability to Silver",
    "ru": "Уязвимость к серебру"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2
   ],
   "short": {
    "en": "Silver weapons do aggravated damage.",
    "ru": "Серебряное оружие наносит аггравированный урон."
   },
   "text": [
    {
     "en": "To you, silver is as painful and as deadly as the rays of the sun. You suffer aggravated wounds from any silver weapons (bullets, knives, etc.), and the mere touch of silver objects discomfits you.",
     "ru": "Для вас серебро так же мучительно и смертоносно, как солнечные лучи. Любое серебряное оружие (пули, ножи и прочее) наносит вам аггравированные раны, и даже простое прикосновение серебряных предметов вам неприятно."
    }
   ]
  },
  "open-wound": {
   "name": {
    "en": "Open Wound",
    "ru": "Открытая рана"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    2,
    4
   ],
   "short": {
    "en": "Lose an extra blood point a night; +1 Social difficulty if visible.",
    "ru": "Теряете лишний пункт крови за ночь; +1 к Социальным броскам, если рану видно."
   },
   "text": [
    {
     "en": "You have one or more wounds that refuse to heal, and which constantly drip blood. This slow leakage costs you an extra blood point per evening (marked off just before dawn), in addition to drawing attention to you. If the wound is visible, you are at +1 difficulty for all Social-based rolls. For two points, the Flaw is simply unsightly and has the basic effect mentioned above; for four points the seeping wound is serious or disfiguring and includes the effects of the Flaw <a href=\"#merits/permanent-wound\">Permanent Wound</a>.",
     "ru": "У вас есть одна или несколько ран, которые никак не заживают и постоянно кровоточат. Эта медленная утечка стоит вам лишнего пункта крови за вечер (его вычёркивают перед самым рассветом) и к тому же привлекает к вам внимание. Если рану видно, все Социальные броски получают +1 к сложности. За два очка Недостаток просто неприятен на вид и даёт только описанный эффект; за четыре очка сочащаяся рана серьёзна или уродлива и включает эффекты Недостатка <a href=\"#merits/permanent-wound\">Незаживающая рана</a>."
    }
   ]
  },
  "addiction": {
   "name": {
    "en": "Addiction",
    "ru": "Зависимость"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "The blood you drink must carry your substance, or you frenzy.",
    "ru": "В выпитой крови должно быть ваше вещество, иначе — Безумие."
   },
   "text": [
    {
     "en": "You suffer from an addiction to a substance, which must now be present in the blood you drink (or you automatically frenzy, as per the <a href=\"#merits/prey-exclusion\">Prey Exclusion</a> Flaw). This can be alcohol, nicotine, hard drugs, or simply adrenaline. This substance always impairs you in some fashion (see “Poisons and Drugs” in Chapter Six for particulars).",
     "ru": "Вы зависимы от какого-то вещества, и теперь оно должно быть в крови, которую вы пьёте (иначе вы автоматически впадаете в Безумие, как при Недостатке <a href=\"#merits/prey-exclusion\">Запретная добыча</a>). Это может быть алкоголь, никотин, тяжёлые наркотики или просто адреналин. Это вещество всегда так или иначе на вас действует (подробнее см. «Яды и наркотики» в Главе шестой)."
    }
   ]
  },
  "child": {
   "name": {
    "en": "Child",
    "ru": "Ребёнок"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "Embraced at 5–10: Strength and Stamina 2 at most; +2 difficulty to lead adults.",
    "ru": "Обращены в 5–10 лет: Сила и Выносливость не выше 2; +2 к сложности, чтобы руководить взрослыми."
   },
   "text": [
    {
     "en": "You were a small child (between five and 10 years old) at the time of your Embrace, leaving your Physical Attributes underdeveloped and making it difficult to interact with some aspects of mortal society. You may not have more than two dots in Strength or Stamina at character creation, except when raising Physical Attributes with blood points, and the difficulties of all die rolls when attempting to direct or lead mortal adults are increased by two. Characters with this Flaw should also take the <a href=\"#merits/short\">Short</a> Flaw.",
     "ru": "В момент Становления вы были маленьким ребёнком (от пяти до 10 лет), поэтому ваши Физические Атрибуты недоразвиты, а с некоторыми сторонами смертного общества вам трудно иметь дело. При создании персонажа у вас не может быть больше двух точек в Силе или Выносливости (кроме усиления Физических Атрибутов кровью), а сложность всех бросков, когда вы пытаетесь направлять взрослых смертных или руководить ими, повышается на два. Персонажам с этим Недостатком стоит взять и Недостаток <a href=\"#merits/short\">Низкорослость</a>."
    }
   ],
   "req": {
    "maxStart": {
     "attr:strength": 2,
     "attr:stamina": 2
    }
   },
   "suggest": [
    "short"
   ]
  },
  "deformity": {
   "name": {
    "en": "Deformity",
    "ru": "Уродство"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "A misshapen body; the Storyteller sets the penalties.",
    "ru": "Изувеченное тело; штрафы определяет Рассказчик."
   },
   "text": [
    {
     "en": "You have some kind of deformity — a misshapen limb, hunchback, or clubfoot, for example — which affects your physical abilities and interactions with others. A hunchback, for instance, would lower a character’s Dexterity by two dots and increase the difficulty of die rolls relating to social skills by one. It is the responsibility of the Storyteller to determine the specific effects of the deformity chosen.",
     "ru": "У вас какое-то уродство — например, искривлённая конечность, горб или косолапость, — которое мешает вашим физическим действиям и общению с другими. Горб, например, снизил бы Ловкость персонажа на две точки и повысил бы на один сложность бросков, связанных с социальными навыками. Конкретные последствия выбранного уродства определяет Рассказчик."
    }
   ]
  },
  "glowing-eyes": {
   "name": {
    "en": "Glowing Eyes",
    "ru": "Светящиеся глаза"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "−1 Intimidation difficulty with mortals, but +1 on sight rolls and +2 on Stealth in the dark.",
    "ru": "−1 к сложности Запугивания смертных, но +1 к броскам на зрение и +2 к Скрытности в темноте."
   },
   "text": [
    {
     "en": "You have the stereotypical glowing eyes of vampire legend, which gives you a -1 difficulty on Intimidation rolls when you’re dealing with mortals. However, the tradeoffs are many; you must constantly disguise your condition (no, contacts don’t cut it); the glow impairs your vision and puts you at +1 difficulty on all sight-based rolls (including the use of ranged weapons); and the radiance emanating from your eye sockets makes it difficult to hide (+2 difficulty to Stealth rolls) in the dark.",
     "ru": "У вас светящиеся глаза вампира из легенд, и это даёт −1 к сложности бросков Запугивания, когда вы имеете дело со смертными. Но платить за это приходится много: вам постоянно нужно скрывать своё состояние (нет, контактные линзы не помогут); свечение мешает видеть и даёт +1 к сложности всех бросков на зрение (включая дальнобойное оружие); а исходящее из глазниц сияние мешает прятаться в темноте (+2 к сложности бросков Скрытности)."
    }
   ]
  },
  "lame": {
   "name": {
    "en": "Lame",
    "ru": "Хромота"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "A quarter of normal walking speed; cannot run.",
    "ru": "Ходите вчетверо медленнее обычного; бегать не можете."
   },
   "text": [
    {
     "en": "Your legs are damaged, which prevents you from running or walking easily. You are forced to walk with a cane or possibly leg braces, and you have a pronounced limp to your stride. Your walking speed is one-quarter that of a normal human, and running is impossible.",
     "ru": "Ваши ноги повреждены, и вам трудно бегать или даже ходить. Приходится ходить с тростью, а то и с ортезами, и вы заметно хромаете. Вы ходите вчетверо медленнее обычного человека, а бегать не можете вовсе."
    }
   ]
  },
  "lazy": {
   "name": {
    "en": "Lazy",
    "ru": "Лень"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "+1 difficulty on spontaneous Physical actions.",
    "ru": "+1 к сложности спонтанных Физических действий."
   },
   "text": [
    {
     "en": "You are simply lazy, avoiding anything that requires effort on your part. Preferring to let others do the hard work, you lounge around. For any action that requires preparation, there’s a good chance you didn’t properly prepare. Difficulty rolls for spontaneous Physical actions (including combat, unless it’s part of a planned offensive) increase by one.",
     "ru": "Вы просто ленивы и избегаете всего, что требует усилий. Предпочитаете, чтобы тяжёлую работу делали другие, а сами бездельничаете. Для любого действия, требующего подготовки, велика вероятность, что вы подготовились плохо. Сложность бросков спонтанных Физических действий (включая бой, если это не заранее спланированное нападение) повышается на один."
    }
   ]
  },
  "monstrous": {
   "name": {
    "en": "Monstrous",
    "ru": "Чудовищность"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "A savage, bestial form: Appearance 0.",
    "ru": "Дикий, звериный облик: Внешность 0."
   },
   "text": [
    {
     "en": "Your physical form was twisted during the Embrace, and now reflects the Beast that rages inside you. Characters with this Flaw appear to be savage monsters and have Appearance ratings of zero. Nosferatu and other bloodlines whose weaknesses cause them to start off with Appearance zero cannot take this Flaw.",
     "ru": "При Становлении ваше тело исказилось и теперь отражает Зверя, бушующего внутри. Персонажи с этим Недостатком выглядят как дикие чудовища, и их Внешность равна нулю. Носферату и другие линии крови, у которых из-за слабости Внешность с самого начала равна нулю, не могут взять этот Недостаток."
    }
   ],
   "req": {
    "notAppearance0": true
   }
  },
  "permanent-fangs": {
   "name": {
    "en": "Permanent Fangs",
    "ru": "Неубирающиеся клыки"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "Fangs never retract; Appearance 3 at most.",
    "ru": "Клыки никогда не втягиваются; Внешность не выше 3."
   },
   "text": [
    {
     "en": "Your fangs do not retract, making it impossible for you to hide your true nature. While some mortals may think you’ve had your teeth filed or are wearing prosthetics, sooner or later you’re going to run into someone who knows what you truly are. You are also limited to a maximum Appearance rating of 3.",
     "ru": "Ваши клыки не втягиваются, и скрыть свою истинную природу невозможно. Кто-то из смертных может решить, что вы подпилили зубы или носите протезы, но рано или поздно вам попадётся тот, кто знает, кто вы на самом деле. Кроме того, ваша Внешность не может быть выше 3."
    }
   ],
   "req": {
    "max": {
     "attr:appearance": 3
    }
   }
  },
  "permanent-wound": {
   "name": {
    "en": "Permanent Wound",
    "ru": "Незаживающая рана"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "Wake each night at Wounded.",
    "ru": "Каждую ночь просыпаетесь на уровне «Изранен»."
   },
   "text": [
    {
     "en": "You suffered injuries during your Embrace which your transformation somehow failed to repair. At the beginning of each night, you rise from sleep at the Wounded health level, though this may be healed by spending blood points.",
     "ru": "При Становлении вы получили раны, которые превращение почему-то не исцелило. В начале каждой ночи вы просыпаетесь на уровне здоровья «Изранен», хотя эти раны можно исцелить, потратив пункты крови."
    }
   ]
  },
  "slow-healing": {
   "name": {
    "en": "Slow Healing",
    "ru": "Медленное исцеление"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    3
   ],
   "short": {
    "en": "Two blood points per bashing or lethal level; aggravated damage heals every five days.",
    "ru": "Два пункта крови на уровень ударного или летального урона; аггравированный урон — раз в пять дней."
   },
   "text": [
    {
     "en": "You have difficulty healing wounds. It requires two blood points to heal one health level of bashing or lethal damage, and you heal one health level of aggravated damage every five days (plus the usual five blood points and Willpower expenditure).",
     "ru": "Ваши раны заживают с трудом. Чтобы исцелить один уровень здоровья ударного или летального урона, нужно два пункта крови, а аггравированный урон исцеляется по одному уровню раз в пять дней (плюс обычные пять пунктов крови и трата Силы Воли)."
    }
   ]
  },
  "disease-carrier": {
   "name": {
    "en": "Disease Carrier",
    "ru": "Носитель болезни"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    4
   ],
   "short": {
    "en": "Your blood carries a deadly disease; spend an extra blood point each night.",
    "ru": "В вашей крови смертельная болезнь; каждую ночь тратите лишний пункт крови."
   },
   "text": [
    {
     "en": "Your blood carries a lethal and highly contagious disease. The disease can be anything from rabies to HIV, and Kindred who drink your blood have a 10% chance of becoming a carrier as well. You must spend an extra blood point each night on awakening, or you will begin manifesting symptoms of the disease (increased chance to frenzy for rabies, reduced soak rolls for HIV, etc.).",
     "ru": "Ваша кровь несёт смертельную и очень заразную болезнь — от бешенства до ВИЧ. Сородичи, пьющие вашу кровь, с вероятностью 10% тоже становятся носителями. Каждую ночь при пробуждении вы должны тратить лишний пункт крови, иначе у вас проявятся симптомы болезни (повышенный риск Безумия при бешенстве, ослабленные броски поглощения урона при ВИЧ и т. п.)."
    }
   ]
  },
  "deaf": {
   "name": {
    "en": "Deaf",
    "ru": "Глухота"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    4
   ],
   "short": {
    "en": "Cannot hear; +3 difficulty on many Perception rolls.",
    "ru": "Вы ничего не слышите; +3 к сложности многих бросков Восприятия."
   },
   "text": [
    {
     "en": "You cannot hear. While you may be more resistant to some applications of Dominate, you also may not listen to electronic or vocal media, and the difficulties of many Perception rolls are increased by three.",
     "ru": "Вы не слышите. Возможно, вы устойчивее к некоторым применениям Доминирования, но не можете слушать электронные и голосовые средства, а сложность многих бросков Восприятия повышается на три."
    }
   ]
  },
  "mute": {
   "name": {
    "en": "Mute",
    "ru": "Немота"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    4
   ],
   "short": {
    "en": "Cannot speak.",
    "ru": "Вы не можете говорить."
   },
   "text": [
    {
     "en": "You cannot speak. You may communicate with the Storyteller and describe your actions, but cannot talk to player or Storyteller characters unless everyone concerned purchases a commonly understood sign language (via the <a href=\"#merits/language\">Language</a> Merit) or you write down what you wish to say.",
     "ru": "Вы не можете говорить. Вы можете общаться с Рассказчиком и описывать свои действия, но не можете разговаривать с персонажами игроков и Рассказчика, если все участники не владеют общим языком жестов (через Достоинство <a href=\"#merits/language\">Язык</a>) или если вы не напишете то, что хотите сказать."
    }
   ]
  },
  "thin-blood": {
   "name": {
    "en": "Thin Blood",
    "ru": "Жидкая кровь"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    4
   ],
   "short": {
    "en": "All blood costs doubled; no blood bonds; siring works one time in five.",
    "ru": "Все траты крови удвоены; никаких Уз Крови; обращение удаётся один раз из пяти."
   },
   "text": [
    {
     "en": "Your blood is thin, weak, and does not sustain you well. All blood point costs are doubled (e.g., using blood-related Disciplines or healing damage), although you only lose one blood upon rising in the evening. Furthermore, you are unable to create a blood bond, and efforts to sire other vampires succeed only one in five times.",
     "ru": "Ваша кровь жидкая и слабая и плохо вас поддерживает. Все траты пунктов крови удваиваются (например, на Дисциплины, основанные на крови, или на исцеление урона), хотя при вечернем пробуждении вы теряете только один пункт. Кроме того, вы не можете создавать Узы Крови, а попытки обратить других вампиров удаются лишь один раз из пяти."
    }
   ]
  },
  "flesh-of-the-corpse": {
   "name": {
    "en": "Flesh of the Corpse",
    "ru": "Плоть мертвеца"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    5
   ],
   "short": {
    "en": "Wounds heal but leave their marks; Appearance may fall.",
    "ru": "Раны заживают, но оставляют следы; Внешность может снижаться."
   },
   "text": [
    {
     "en": "Your flesh does not fully regenerate itself once it is damaged. While you are able to heal yourself to the point of regaining full functionality, your skin still retains the cuts, tears, bullet holes, and other visible damage that you have incurred. Depending on the nature of the damage, this Flaw will make social dealings exceedingly difficult, and may decrease your Appearance dots over time (even to 0).",
     "ru": "Ваша плоть после повреждений не восстанавливается полностью. Вы можете исцелиться настолько, чтобы тело снова полноценно работало, но на коже остаются порезы, разрывы, пулевые отверстия и прочие видимые следы полученных ран. В зависимости от характера повреждений этот Недостаток может сильно затруднять общение и со временем снижать вашу Внешность (вплоть до 0)."
    }
   ]
  },
  "infertile-vitae": {
   "name": {
    "en": "Infertile Vitae",
    "ru": "Бесплодная витэ"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    5
   ],
   "short": {
    "en": "Cannot Embrace: all your childer die.",
    "ru": "Вы не можете обращать: все ваши потомки умирают."
   },
   "text": [
    {
     "en": "During your Embrace, something went horribly wrong, causing your blood to mutate under the stress of dying and rising again. All those you try to Embrace die. No matter what you do, you may not create any childer. However, your blood can still be used in blood rituals like Thaumaturgy and the Vaulderie, or for any other vampiric needs like making ghouls.",
     "ru": "При вашем Становлении что-то пошло ужасно не так, и под напряжением смерти и восстания из мёртвых ваша кровь мутировала. Все, кого вы пытаетесь обратить, умирают. Что бы вы ни делали, у вас не может быть потомков. Однако вашу кровь по-прежнему можно использовать в кровавых ритуалах вроде Тауматургии и Валдери и для прочих вампирских нужд, например для создания гулей."
    }
   ]
  },
  "blind": {
   "name": {
    "en": "Blind",
    "ru": "Слепота"
   },
   "kind": "flaw",
   "cat": "physical",
   "cost": [
    6
   ],
   "short": {
    "en": "Cannot see: +2 difficulty on all Dexterity rolls.",
    "ru": "Вы не видите: +2 к сложности всех бросков Ловкости."
   },
   "text": [
    {
     "en": "You cannot see. Characters can compensate for the loss of vision by becoming more attuned to other sensory input, but visual cues and images are lost to them. Difficulties of all Dexterity-based rolls are increased by two. Oddly, vampires with Aura Perception (Auspex 2) are still able to use this ability, though the information is interpreted via the other senses. On the other hand, vampires who need make eye contact to enact powers like Dominate against you are only at a penalty to do so.",
     "ru": "Вы не видите. Персонажи могут возмещать потерю зрения, обостряя другие чувства, но зрительные сигналы и образы для них потеряны. Сложность всех бросков, основанных на Ловкости, повышается на два. Как ни странно, вампиры с Восприятием ауры (Прорицание 2) всё же могут пользоваться этой способностью, хотя сведения воспринимаются через другие чувства. С другой стороны, вампиры, которым для сил вроде Доминирования нужен зрительный контакт, могут применить их против вас, лишь получив штраф."
    }
   ]
  },
  "coldly-logical": {
   "name": {
    "en": "Coldly Logical",
    "ru": "Холодная логика"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "−1 difficulty to tell facts from feelings.",
    "ru": "−1 к сложности, чтобы отделить факты от чувств."
   },
   "text": [
    {
     "en": "While some might refer to you as a “cold fish,” you have a knack for separating factual reporting from emotional or hysterical coloration. You may or may not be emotional yourself, but you can see clearly when others are clouding the facts with their feelings (-1 difficulty on all related rolls).",
     "ru": "Пусть кто-то и называет вас «холодной рыбой», зато вы умеете отделять факты от эмоциональной или истеричной окраски. Сами вы можете быть эмоциональны, а можете и нет, но ясно видите, когда другие затуманивают факты своими чувствами (−1 к сложности всех связанных бросков)."
    }
   ]
  },
  "common-sense": {
   "name": {
    "en": "Common Sense",
    "ru": "Здравый смысл"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "The Storyteller warns you before you act against common sense.",
    "ru": "Рассказчик предупреждает вас, прежде чем вы поступите вопреки здравому смыслу."
   },
   "text": [
    {
     "en": "You have a significant amount of practical, everyday wisdom. Whenever you are about to act in a way contrary to common sense, the Storyteller can make suggestions or warnings about the implications of said action. This is a very useful Merit for beginning players unfamiliar with the game.",
     "ru": "У вас немало практической, житейской мудрости. Всякий раз, когда вы собираетесь поступить вопреки здравому смыслу, Рассказчик может подсказать вам или предупредить о последствиях. Это очень полезное Достоинство для новичков, ещё не знакомых с игрой."
    }
   ]
  },
  "concentration": {
   "name": {
    "en": "Concentration",
    "ru": "Сосредоточенность"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Ignore penalties from distractions.",
    "ru": "Отвлекающие обстоятельства не дают штрафов."
   },
   "text": [
    {
     "en": "You have the ability to focus your mind and shut out any distractions or annoyances. Characters with this Merit are unaffected by any penalties stemming from distracting circumstances (e.g., loud noises, strobe lights, or hanging upside down).",
     "ru": "Вы умеете сосредоточиться и отрешиться от любых помех и раздражителей. На персонажей с этим Достоинством не действуют никакие штрафы от отвлекающих обстоятельств (например, громкого шума, стробоскопа или висения вниз головой)."
    }
   ]
  },
  "introspection": {
   "name": {
    "en": "Introspection",
    "ru": "Самоанализ"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "+2 Perception dice against someone with your Nature or Demeanor.",
    "ru": "+2 кубика к Восприятию против того, у кого та же Натура или Маска."
   },
   "text": [
    {
     "en": "You have keen insight into the ulterior motives of all your actions. Through this nightly exercise, you also have incredible insight into the underlying motives of others’ actions. Add two dice to your Perception dice pool when you must take an action against someone with the same Nature or Demeanor as you.",
     "ru": "Вы прекрасно понимаете скрытые мотивы всех своих поступков. Благодаря этому еженощному упражнению вы так же глубоко понимаете и истинные мотивы чужих поступков. Добавьте два кубика к пулу Восприятия, когда действуете против того, у кого та же Натура или Маска, что и у вас."
    }
   ]
  },
  "language": {
   "name": {
    "en": "Language",
    "ru": "Язык"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "One more language (can be taken several times).",
    "ru": "Ещё один язык (можно брать несколько раз)."
   },
   "text": [
    {
     "en": "You know a language in addition to your native one. You can take this Merit multiple times, each reflecting a different language.",
     "ru": "Кроме родного, вы знаете ещё один язык. Это Достоинство можно брать несколько раз, каждый раз за новый язык."
    }
   ],
   "multi": true
  },
  "time-sense": {
   "name": {
    "en": "Time Sense",
    "ru": "Чувство времени"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Always know how much time has passed.",
    "ru": "Вы всегда знаете, сколько прошло времени."
   },
   "text": [
    {
     "en": "You have an innate sense of time and are able to estimate the passage of time accurately without using a watch or other mechanical device.",
     "ru": "У вас врождённое чувство времени: вы точно определяете, сколько прошло времени, без часов и других приборов."
    }
   ]
  },
  "useful-knowledge": {
   "name": {
    "en": "Useful Knowledge",
    "ru": "Полезные знания"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Expertise that keeps an elder interested, like a 1-dot Mentor.",
    "ru": "Знания, которые интересны старейшине, — как Наставник в 1 точку."
   },
   "text": [
    {
     "en": "You have expertise in a specific field that makes your conversation intriguing to an older Kindred. So long as your knowledge holds the other vampire’s attention, he has a vested interest in keeping you around. Then again, once he’s pumped you for every iota of information you possess, that patronage may suddenly vanish. (Note: This Merit should be played like a 1-dot <a href=\"#backgrounds/mentor\">Mentor</a> with a specific interest. However, unlike a Mentor, Useful Knowledge does not imply a permanent relationship.)",
     "ru": "Вы разбираетесь в какой-то области настолько, что беседы с вами интересны старшему Сородичу. Пока ваши знания занимают другого вампира, он заинтересован держать вас при себе. С другой стороны, как только он выжмет из вас всё до последней крупицы, его покровительство может внезапно закончиться. (Примечание: это Достоинство следует отыгрывать как <a href=\"#backgrounds/mentor\">Наставника</a> в 1 точку с особым интересом. Но, в отличие от Наставника, Полезные знания не подразумевают постоянных отношений.)"
    }
   ]
  },
  "code-of-honor": {
   "name": {
    "en": "Code of Honor",
    "ru": "Кодекс чести"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "+2 dice on Willpower and Virtue rolls when keeping your code.",
    "ru": "+2 кубика к броскам Силы Воли и Добродетелей, когда вы следуете своему кодексу."
   },
   "text": [
    {
     "en": "You have a personal code of ethics to which you adhere. The specifics of this code must be worked out with the Storyteller prior to play, and the character must follow it strictly. Characters with this Merit gain two additional dice to all Willpower or Virtue rolls when acting in accordance with their code (e.g., defending the helpless) or when attempting to avoid situations that might force them to violate their code.",
     "ru": "У вас есть личный этический кодекс, которого вы придерживаетесь. Его подробности нужно обговорить с Рассказчиком до начала игры, и персонаж должен строго его соблюдать. Персонажи с этим Достоинством получают два дополнительных кубика ко всем броскам Силы Воли и Добродетелей, когда действуют согласно своему кодексу (например, защищая беззащитных) или пытаются избежать ситуаций, которые могут вынудить их его нарушить."
    }
   ]
  },
  "computer-aptitude": {
   "name": {
    "en": "Computer Aptitude",
    "ru": "Компьютерный талант"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "−2 difficulty on computer rolls.",
    "ru": "−2 к сложности бросков с компьютерами."
   },
   "text": [
    {
     "en": "You are familiar with and talented in the uses of computer equipment. Other Kindred may not understand computers, but to you they are intuitive. All rolls involving computers are at -2 difficulty for you.",
     "ru": "Вы хорошо знаете компьютерную технику и талантливо с ней обращаетесь. Другие Сородичи могут не понимать компьютеров, но вам они интуитивно понятны. Все ваши броски, связанные с компьютерами, получают −2 к сложности."
    }
   ]
  },
  "eidetic-memory": {
   "name": {
    "en": "Eidetic Memory",
    "ru": "Эйдетическая память"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "Perfect recall of what you see and hear.",
    "ru": "Вы в точности помните всё, что видели и слышали."
   },
   "text": [
    {
     "en": "You remember, with perfect detail, things you see and hear. Documents, photographs, conversations, etc., can be committed to memory with only minor concentration. Under stressful conditions involving numerous distractions, you must make a Perception + Alertness roll (difficulty 6) to summon enough concentration to absorb what your senses detect.",
     "ru": "Вы во всех подробностях помните то, что видите и слышите. Документы, фотографии, разговоры и прочее можно запомнить почти без усилий. В напряжённой обстановке со множеством помех нужно сделать бросок Восприятие + Внимательность (сложность 6), чтобы собраться и запомнить то, что улавливают ваши чувства."
    }
   ]
  },
  "light-sleeper": {
   "name": {
    "en": "Light Sleeper",
    "ru": "Чуткий сон"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "Wake instantly; no daytime dice limit from Humanity or Path.",
    "ru": "Просыпаетесь мгновенно; Человечность или Путь не ограничивают кубики днём."
   },
   "text": [
    {
     "en": "You can awaken instantly at any sign of trouble or danger, and do so without any sleepiness or hesitation. You may ignore rules regarding how Humanity or your morality Path restricts the number of dice available during the day.",
     "ru": "При малейшем признаке беды или опасности вы мгновенно просыпаетесь — без сонливости и промедления. Вы можете не учитывать правила о том, как Человечность или ваш Путь ограничивают число кубиков, доступных днём."
    }
   ]
  },
  "natural-linguist": {
   "name": {
    "en": "Natural Linguist",
    "ru": "Прирождённый лингвист"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "+3 dice on language rolls; each Language Merit gives two languages.",
    "ru": "+3 кубика к броскам на языки; каждое Достоинство «Язык» даёт два языка."
   },
   "text": [
    {
     "en": "You have a flair for languages. You may add three dice to any dice pool involving written or spoken languages, and each purchase of the <a href=\"#merits/language\">Language</a> Merit gives you two languages instead of just one.",
     "ru": "У вас талант к языкам. Вы добавляете три кубика к любому пулу, связанному с письменной или устной речью, а каждое приобретение Достоинства <a href=\"#merits/language\">Язык</a> даёт вам не один язык, а два."
    }
   ],
   "suggest": [
    "language"
   ]
  },
  "calm-heart": {
   "name": {
    "en": "Calm Heart",
    "ru": "Спокойное сердце"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    3
   ],
   "short": {
    "en": "+2 dice to resist frenzy. Not for Brujah.",
    "ru": "+2 кубика к сопротивлению Безумию. Не для Бруха."
   },
   "text": [
    {
     "en": "You are naturally calm and do not easily fly off the handle. You receive two extra dice when attempting to resist a frenzy. Brujah may not take this Merit.",
     "ru": "Вы спокойны от природы, и вывести вас из себя непросто. Пытаясь сопротивляться Безумию, вы получаете два дополнительных кубика. Бруха не могут взять это Достоинство."
    }
   ],
   "req": {
    "notClans": [
     "brujah",
     "brujah-antitribu"
    ]
   }
  },
  "iron-will": {
   "name": {
    "en": "Iron Will",
    "ru": "Железная воля"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    3
   ],
   "short": {
    "en": "+3 difficulty for mind-altering powers against you. Needs Willpower 8.",
    "ru": "+3 к сложности сил, меняющих разум, против вас. Нужна Сила Воли 8."
   },
   "text": [
    {
     "en": "When you are determined and your mind is set, nothing can thwart you from your goals. Characters using Dementation, Dominate, or any other mind-altering magic, spell, or Thaumaturgy path against your character are at +3 difficulty.",
     "ru": "Когда вы на что-то решились, ничто не собьёт вас с пути. Персонажи, применяющие против вас Помешательство, Доминирование или любую другую магию, заклинание или путь Тауматургии, изменяющие разум, получают +3 к сложности."
    },
    {
     "en": "Elder levels of powers like Dementation and Dominate may overwhelm even this resistance. Against Level Six powers, the expenditure of a Willpower point through Iron Will only raises the difficulty of the Discipline roll by two. Against Level Seven powers, the difficulty is increased by only one. Level Eight and higher powers cannot be resisted with Iron Will.",
     "ru": "Силы уровня старейшин, такие как высшие ступени Помешательства и Доминирования, могут сломить даже это сопротивление. Против сил шестого уровня трата пункта Силы Воли через Железную волю повышает сложность броска Дисциплины лишь на два. Против сил седьмого уровня сложность повышается только на один. Силам восьмого уровня и выше Железная воля противостоять не может."
    },
    {
     "en": "This Merit does not affect Presence or other powers dealing with the emotions. Characters with Willpower scores below 8 cannot take this Merit.",
     "ru": "Это Достоинство не действует против Присутствия и других сил, влияющих на эмоции. Персонажи с Силой Воли ниже 8 не могут взять это Достоинство."
    }
   ],
   "req": {
    "min": {
     "wp": 8
    }
   }
  },
  "precocious": {
   "name": {
    "en": "Precocious",
    "ru": "Способный ученик"
   },
   "kind": "merit",
   "cat": "mental",
   "cost": [
    3
   ],
   "short": {
    "en": "Learn Abilities in half the time and for half the experience.",
    "ru": "Учите Способности вдвое быстрее и вдвое дешевле по опыту."
   },
   "text": [
    {
     "en": "You learn quickly. The time for you to pick up a particular Ability (or Abilities, at Storyteller discretion) is cut in half, as is the experience cost.",
     "ru": "Вы быстро учитесь. Время на освоение определённой Способности (или Способностей, на усмотрение Рассказчика) сокращается вдвое, как и стоимость в опыте."
    }
   ]
  },
  "deep-sleeper": {
   "name": {
    "en": "Deep Sleeper",
    "ru": "Крепкий сон"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "+2 difficulty to wake during the day.",
    "ru": "+2 к сложности, чтобы проснуться днём."
   },
   "text": [
    {
     "en": "When you sleep, it is very difficult for you to awaken. The difficulty of any roll to awaken during the day is increased by two.",
     "ru": "Когда вы спите, разбудить вас очень трудно. Сложность любого броска, чтобы проснуться днём, повышается на два."
    }
   ],
   "req": {
    "excludes": [
     "early-riser"
    ]
   }
  },
  "impatient": {
   "name": {
    "en": "Impatient",
    "ru": "Нетерпеливость"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Self-Control roll whenever you are made to wait.",
    "ru": "Бросок Самоконтроля всякий раз, когда приходится ждать."
   },
   "text": [
    {
     "en": "You have no patience for standing around and waiting. You want to do things now — fuck those slowpokes trying to hold you back. Every time you are forced to wait around instead of acting, a Self-Control roll is required to see if you go tearing off on your own instead.",
     "ru": "Вы терпеть не можете стоять и ждать. Вам надо делать всё сейчас, а те копуши, что вас тормозят, пусть катятся к чёрту. Всякий раз, когда вам приходится ждать вместо того, чтобы действовать, нужен бросок Самоконтроля, чтобы узнать, не сорвётесь ли вы действовать в одиночку."
    }
   ]
  },
  "nightmares": {
   "name": {
    "en": "Nightmares",
    "ru": "Кошмары"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Willpower roll on waking, or −1 die all night.",
    "ru": "Бросок Силы Воли при пробуждении, иначе −1 кубик всю ночь."
   },
   "text": [
    {
     "en": "You experience horrendous nightmares every time you sleep, and memories of them haunt you during your waking hours. Upon awakening, you must make a Willpower roll (difficulty 7) or lose a die on all actions for that night. A botched Willpower roll indicates that, even when awake, you still believe that you are locked in a nightmare.",
     "ru": "Каждый раз во сне вас мучают жуткие кошмары, и воспоминания о них преследуют вас и наяву. Проснувшись, вы должны сделать бросок Силы Воли (сложность 7), иначе всю эту ночь теряете один кубик на все действия. Провал этого броска означает, что даже проснувшись вы всё ещё верите, что заперты в кошмаре."
    }
   ]
  },
  "prey-exclusion": {
   "name": {
    "en": "Prey Exclusion",
    "ru": "Запретная добыча"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Feeding on a certain kind of prey sends you into frenzy. Not for Ventrue.",
    "ru": "Питание определённой добычей ввергает вас в Безумие. Не для Вентру."
   },
   "text": [
    {
     "en": "You refuse to hunt a certain class of prey. You might refuse to feed on drug dealers, policemen, accountants, or rich people — if you accidentally feed upon such an individual, you automatically frenzy and must make a roll to prevent Humanity or Path loss (difficulty 7). Witnessing other Kindred feeding on the object of your exclusion might also provoke a frenzy, at the Storyteller’s discretion. Ventrue, owing to the limitations already imposed on their feeding by their Clan weakness, may not take this Flaw.",
     "ru": "Вы отказываетесь охотиться на определённую добычу. Например, не пьёте кровь наркоторговцев, полицейских, бухгалтеров или богачей; если вы случайно напьётесь крови такого человека, то автоматически впадаете в Безумие и должны сделать бросок, чтобы не потерять Человечность или Путь (сложность 7). Вид того, как другие Сородичи питаются запретной для вас добычей, тоже может вызвать Безумие — на усмотрение Рассказчика. Вентру не могут взять этот Недостаток, потому что слабость Клана и так ограничивает их питание."
    }
   ],
   "req": {
    "notClans": [
     "ventrue",
     "ventrue-antitribu"
    ]
   }
  },
  "shy": {
   "name": {
    "en": "Shy",
    "ru": "Застенчивость"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "+2 difficulty on social rolls with strangers, +3 in the spotlight.",
    "ru": "+2 к сложности бросков общения с незнакомцами, +3 в центре внимания."
   },
   "text": [
    {
     "en": "You are distinctly ill at ease when dealing with people and try to avoid social situations whenever possible. Difficulties for all rolls involving social interaction with strangers are increased by two. If the character becomes the center of attention in a large group, difficulties are increased by three.",
     "ru": "Вам заметно не по себе в обществе людей, и вы по возможности избегаете общения. Сложность всех бросков общения с незнакомцами повышается на два. Если персонаж оказывается в центре внимания большой компании, сложность повышается на три."
    }
   ]
  },
  "soft-hearted": {
   "name": {
    "en": "Soft-Hearted",
    "ru": "Мягкосердечие"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "Willpower roll (difficulty 8) to cause suffering. Needs Humanity 7.",
    "ru": "Бросок Силы Воли (сложность 8), чтобы причинить страдание. Нужна Человечность 7."
   },
   "text": [
    {
     "en": "You cannot stand to watch others suffer. You avoid any situation that involves causing someone physical or emotional pain, unless you make a Willpower roll (difficulty 8). You must have a Humanity rating of 7 or above to take this Flaw — vampires on Paths of Enlightenment can only take this Flaw with Storyteller approval.",
     "ru": "Вы не выносите вида чужих страданий. Вы избегаете любых ситуаций, где нужно причинить кому-то физическую или душевную боль, если не сделаете бросок Силы Воли (сложность 8). Чтобы взять этот Недостаток, ваша Человечность должна быть не ниже 7 — вампиры на Путях Просвещения могут взять его только с одобрения Рассказчика."
    }
   ],
   "req": {
    "min": {
     "hum": 7
    },
    "askPath": true
   }
  },
  "speech-impediment": {
   "name": {
    "en": "Speech Impediment",
    "ru": "Дефект речи"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "+2 difficulty on rolls that involve speech.",
    "ru": "+2 к сложности бросков, связанных с речью."
   },
   "text": [
    {
     "en": "You have a stammer or other speech impediment that hampers verbal communication. The difficulties of all die rolls involving verbal communication are increased by two. This Flaw must be roleplayed whenever possible.",
     "ru": "Вы заикаетесь или у вас другой дефект речи, который мешает устному общению. Сложность всех бросков, связанных с устной речью, повышается на два. Этот Недостаток нужно отыгрывать при любой возможности."
    }
   ]
  },
  "unconvinced": {
   "name": {
    "en": "Unconvinced",
    "ru": "Неубеждённый"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    1
   ],
   "short": {
    "en": "You openly doubt your Sect’s or Clan’s ideals.",
    "ru": "Вы открыто сомневаетесь в идеалах своей Секты или Клана."
   },
   "text": [
    {
     "en": "You fail to see the need for the core ideologies of your Sect or Clan, and have gone on record as saying so. Taking your stand has made you suspect in the eyes of your superiors, and may have attracted the attention of your enemies as well.",
     "ru": "Вы не видите смысла в главных идеях своей Секты или Клана и открыто об этом заявили. Ваша позиция сделала вас подозрительным в глазах начальства и, возможно, привлекла внимание врагов."
    }
   ]
  },
  "amnesia": {
   "name": {
    "en": "Amnesia",
    "ru": "Амнезия"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "You remember nothing of your past.",
    "ru": "Вы ничего не помните о своём прошлом."
   },
   "text": [
    {
     "en": "You are unable to remember anything about your past, yourself, or your family (whether mortal or vampiric), though your past might well come back to haunt you. Your origins and the circumstances behind your amnesia are for the Storyteller to determine, and she is encouraged to make it as interesting as possible.",
     "ru": "Вы ничего не помните о своём прошлом, о себе и о своей семье (смертной или вампирской), хотя прошлое вполне может вернуться и начать вас преследовать. Ваше происхождение и обстоятельства амнезии определяет Рассказчик, и ему стоит сделать их как можно интереснее."
    }
   ]
  },
  "lunacy": {
   "name": {
    "en": "Lunacy",
    "ru": "Власть луны"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "The moon raises frenzy difficulties by 1 to 3.",
    "ru": "Луна повышает сложность сопротивления Безумию на 1–3."
   },
   "text": [
    {
     "en": "You are affected by the phases of the moon, increasing your chances to frenzy. Under the crescent moon, difficulties to avoid frenzy increase by one. Under the half or gibbous moon, difficulties rise by two. When the moon is full, difficulties increase by three.",
     "ru": "На вас действуют фазы луны, повышая риск Безумия. При растущем или убывающем серпе сложность сопротивления Безумию повышается на один. При половине луны или почти полной луне — на два. В полнолуние сложность повышается на три."
    }
   ]
  },
  "phobia": {
   "name": {
    "en": "Phobia",
    "ru": "Фобия"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "Courage roll near the thing you fear, or retreat.",
    "ru": "Бросок Смелости рядом с предметом страха, иначе отступаете."
   },
   "text": [
    {
     "en": "You have an overpowering fear of something. Spiders, snakes, crowds, and heights are examples of common phobias. You must make a Courage roll every time you encounter the object of your fear. The difficulty of the roll is determined by the Storyteller. If you fail the roll, you must retreat from the object.",
     "ru": "Вас охватывает непреодолимый страх перед чем-то. Пауки, змеи, толпа и высота — примеры распространённых фобий. Каждый раз, сталкиваясь с предметом своего страха, вы должны сделать бросок Смелости. Его сложность определяет Рассказчик. При неудаче вы должны отступить от предмета страха."
    }
   ]
  },
  "short-fuse": {
   "name": {
    "en": "Short Fuse",
    "ru": "Вспыльчивость"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "+2 difficulty to avoid frenzy. Not for Brujah.",
    "ru": "+2 к сложности сопротивления Безумию. Не для Бруха."
   },
   "text": [
    {
     "en": "You are easily angered. Difficulties to avoid frenzy are two greater. Brujah vampires cannot take this Flaw, as they already suffer from a similar weakness.",
     "ru": "Вас легко разозлить. Сложность сопротивления Безумию повышается на два. Бруха не могут взять этот Недостаток, потому что у них уже есть похожая слабость."
    }
   ],
   "req": {
    "notClans": [
     "brujah",
     "brujah-antitribu"
    ]
   }
  },
  "stereotype": {
   "name": {
    "en": "Stereotype",
    "ru": "Стереотип"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "You act like a movie vampire: +2 Social difficulty with other Kindred.",
    "ru": "Ведёте себя как вампир из кино: +2 к сложности Социальных бросков с другими Сородичами."
   },
   "text": [
    {
     "en": "You buy heavily into all of the vampire stories you’ve read and heard. You wear a cape or body glitter, speak with an accent, and otherwise act in a cartoonish fashion. Such behavior is embarrassing in the extreme to other Kindred, who are likely to ostracize or mock you (+2 difficulty to Social rolls with other vampires who don’t share your habits). You also stand out to hunters.",
     "ru": "Вы свято верите во все вампирские истории, которые читали и слышали. Вы носите плащ или блёстки на коже, говорите с акцентом и вообще ведёте себя как персонаж мультфильма. Такое поведение крайне неловко для других Сородичей, которые скорее всего будут вас сторониться или высмеивать (+2 к сложности Социальных бросков с вампирами, не разделяющими ваших привычек). Кроме того, вы бросаетесь в глаза охотникам."
    }
   ]
  },
  "territorial": {
   "name": {
    "en": "Territorial",
    "ru": "Территориальность"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "Frenzy roll when a vampire enters your territory.",
    "ru": "Бросок на Безумие, когда на вашу территорию заходит вампир."
   },
   "text": [
    {
     "en": "You are extremely territorial, staking out a particular area as your hunting ground and reacting aggressively to trespassers. If another vampire enters your territory uninvited, you must make a frenzy roll. If you fail, you immediately attack the interloper and continue attacking until the intruder is dead or has left your hunting grounds. You are reluctant to leave your territory except in desperate circumstances.",
     "ru": "Вы крайне ревниво относитесь к своей территории: объявляете определённый район своими охотничьими угодьями и агрессивно встречаете нарушителей. Если другой вампир без приглашения заходит на вашу территорию, вы должны сделать бросок на Безумие. При неудаче вы тут же нападаете на чужака и продолжаете нападать, пока он не погибнет или не покинет ваши угодья. Вы неохотно покидаете свою территорию, разве что в отчаянных обстоятельствах."
    }
   ]
  },
  "thirst-for-innocence": {
   "name": {
    "en": "Thirst for Innocence",
    "ru": "Жажда невинности"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "The sight of innocence calls for a Self-Control or Instinct roll, or frenzy.",
    "ru": "Вид невинности требует броска Самоконтроля или Инстинкта, иначе — Безумие."
   },
   "text": [
    {
     "en": "The sight of innocence — of any sort — arouses in you a terrible bloodlust. Roll Self-Control or Instincts, or else frenzy and attack the source of your hunger.",
     "ru": "Вид невинности — любой — пробуждает в вас ужасную жажду крови. Сделайте бросок Самоконтроля или Инстинкта, иначе вы впадаете в Безумие и набрасываетесь на источник своего голода."
    }
   ]
  },
  "vengeful": {
   "name": {
    "en": "Vengeful",
    "ru": "Мстительность"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "Revenge comes first; a Willpower point holds it back for a while.",
    "ru": "Месть прежде всего; пункт Силы Воли сдерживает её на время."
   },
   "text": [
    {
     "en": "You have a score to settle, incurred either during your mortal days or after the Embrace. You are obsessed with taking your revenge on an individual or group, and it is your overriding priority in any situation where you encounter the object of your revenge. You may temporarily resist your need for vengeance by spending a Willpower point.",
     "ru": "У вас есть счёт, который нужно свести, — со смертных времён или уже после Становления. Вы одержимы местью человеку или группе, и всякий раз, когда вы сталкиваетесь с объектом мести, она для вас превыше всего. Вы можете на время сдержать жажду мести, потратив пункт Силы Воли."
    }
   ]
  },
  "victim-of-the-masquerade": {
   "name": {
    "en": "Victim of the Masquerade",
    "ru": "Жертва Маскарада"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    2
   ],
   "short": {
    "en": "You refuse to believe you are a vampire.",
    "ru": "Вы отказываетесь верить, что вы вампир."
   },
   "text": [
    {
     "en": "The Camarilla’s propaganda machine did too good a job on you. Even after your Embrace you refused to believe you were a vampire. You remain convinced that there is some logical explanation for your condition, and spend as much time as you can searching for it. You also have problems feeding, and may insist on trying to eat regular food. None of these habits makes you particularly pleasant company for other Kindred. This Flaw must be roleplayed at all times, and is generally taken by Camarilla vampires.",
     "ru": "Пропагандистская машина Камарильи слишком хорошо на вас сработала. Даже после Становления вы отказывались верить, что стали вампиром. Вы по-прежнему убеждены, что вашему состоянию есть логичное объяснение, и тратите на его поиски столько времени, сколько можете. Кроме того, у вас трудности с питанием, и вы можете упорно пытаться есть обычную пищу. Ни одна из этих привычек не делает вас приятной компанией для других Сородичей. Этот Недостаток нужно отыгрывать всегда; обычно его берут вампиры Камарильи."
    }
   ]
  },
  "weak-willed": {
   "name": {
    "en": "Weak-Willed",
    "ru": "Слабоволие"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    3
   ],
   "short": {
    "en": "Dominate works almost automatically; +2 to resist Social pressure; Willpower 4 at most.",
    "ru": "Доминирование действует почти автоматически; +2 к сопротивлению Социальному давлению; Сила Воли не выше 4."
   },
   "text": [
    {
     "en": "You are highly susceptible to Dominate and intimidation by others; Dominate attempts automatically affect you unless the Discipline wielder is of higher Generation, and your difficulties to resist Social abilities such as Intimidation or Leadership, as well as mind-altering spells or magic, are increased by two. Your Willpower Trait may never rise above 4.",
     "ru": "Вы очень подвержены Доминированию и запугиванию: попытки Доминирования действуют на вас автоматически, если только применяющий не принадлежит к более высокому поколению, а сложность сопротивления Социальным способностям вроде Запугивания или Лидерства, а также заклинаниям и магии, изменяющим разум, повышается на два. Ваша Сила Воли никогда не может подняться выше 4."
    }
   ],
   "req": {
    "max": {
     "wp": 4
    }
   }
  },
  "conspicuous-consumption": {
   "name": {
    "en": "Conspicuous Consumption",
    "ru": "Пожиратель плоти"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    4
   ],
   "short": {
    "en": "You must eat your victims’ organs as well as their blood.",
    "ru": "Вы должны съедать органы жертв, а не только пить их кровь."
   },
   "text": [
    {
     "en": "It is not enough for you to draw nourishment from the blood of mortals — you believe you must also consume your victim’s heart, liver, and other blood-rich tissue. Of course, this will necessitate the deaths of all of your victims (unless you are extremely creative), which might lead to numerous problems with maintaining Humanity (and a low profile). Characters with this Flaw should additionally purchase the <a href=\"#merits/eat-food\">Eat Food</a> Merit.",
     "ru": "Вам мало питаться кровью смертных — вы уверены, что должны съедать также сердце, печень и другие богатые кровью ткани жертвы. Разумеется, это означает смерть всех ваших жертв (если только вы не очень изобретательны), что может вызвать множество трудностей с сохранением Человечности (и незаметности). Персонажам с этим Недостатком стоит также купить Достоинство <a href=\"#merits/eat-food\">Поедание пищи</a>."
    }
   ],
   "suggest": [
    "eat-food"
   ]
  },
  "guilt-wracked": {
   "name": {
    "en": "Guilt-Wracked",
    "ru": "Муки совести"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    4
   ],
   "short": {
    "en": "Conscience roll or frenzy each time you feed. Not with Conviction.",
    "ru": "Бросок Совести или Безумие при каждом кормлении. Несовместимо с Убеждённостью."
   },
   "text": [
    {
     "en": "You simply cannot come to grips with the fact that you must drink blood to survive. You suffer horrible guilt over each time you feed (roll Conscience, difficulty 7, or else frenzy every time you feed — characters with the <a href=\"#paths/conviction\">Conviction</a> Virtue cannot take this Flaw) and try to avoid doing so as much as possible. This means that you rarely have much blood in your system, leaving you vulnerable to both attacks and hunger-based frenzies.",
     "ru": "Вы никак не можете смириться с тем, что для выживания вам нужно пить кровь. Каждое кормление вызывает у вас жуткое чувство вины (бросок Совести, сложность 7, иначе при каждом кормлении — Безумие; персонажи с Добродетелью <a href=\"#paths/conviction\">Убеждённость</a> не могут взять этот Недостаток), и вы стараетесь питаться как можно реже. Поэтому крови в вас обычно мало, и вы уязвимы и для нападений, и для Безумия от голода."
    }
   ],
   "req": {
    "notVirtue": "conviction"
   }
  },
  "flashbacks": {
   "name": {
    "en": "Flashbacks",
    "ru": "Вспышки прошлого"
   },
   "kind": "flaw",
   "cat": "mental",
   "cost": [
    6
   ],
   "short": {
    "en": "Willpower roll each story, or your Willpower counts as 1.",
    "ru": "Бросок Силы Воли каждую историю, иначе ваша Сила Воли считается равной 1."
   },
   "text": [
    {
     "en": "You managed to make it through the <a href=\"#ritae/creation-rites\">Creation Rites</a> or other similarly traumatic experience, but not wholly intact. The most insignificant thing can throw you into a different mood or state of mind, and as such your behavior is extremely unpredictable. Because of your precarious emotional state, your Willpower fluctuates. At the beginning of each story, make a Willpower roll (you may not spend Willpower for an automatic success). If you succeed, you may participate in the story as normal. If you fail, however, your Willpower score is considered to be 1 for the duration of that session, and you only have one Willpower point to spend. You may roll again at the beginning of the next session to see if you regain your Willpower.",
     "ru": "Вы пережили <a href=\"#ritae/creation-rites\">Обряды Творения</a> или другое подобное потрясение, но не без последствий. Любая мелочь может резко изменить ваше настроение или состояние духа, поэтому ваше поведение крайне непредсказуемо. Из-за шаткого душевного состояния ваша Сила Воли колеблется. В начале каждой истории сделайте бросок Силы Воли (тратить Силу Воли на автоматический успех нельзя). При успехе вы участвуете в истории как обычно. При неудаче ваша Сила Воли до конца этой игровой встречи считается равной 1, и у вас есть только один пункт Силы Воли. В начале следующей встречи можно бросить снова, чтобы узнать, вернулась ли к вам Сила Воли."
    }
   ]
  },
  "elysium-regular": {
   "name": {
    "en": "Elysium Regular",
    "ru": "Завсегдатай Элизиума"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "All the movers and shakers of Elysium know you.",
    "ru": "Все влиятельные лица Элизиума вас знают."
   },
   "text": [
    {
     "en": "You spend an unusual amount of time in Elysium. You see and are seen to such an extent that all of the movers and shakers of Elysium at least know who you are. Extended time spent in Elysium also gives you extended opportunities to interact with the Harpies and other Kindred of that stature — and they’ll know your name when you approach them. This Merit is generally taken by vampires that respect and attend Elysium on a regular basis.",
     "ru": "Вы проводите в Элизиуме необычно много времени. Вы видите всех и все видят вас — настолько, что все влиятельные лица Элизиума хотя бы знают, кто вы такой. Долгие часы в Элизиуме дают вам и больше возможностей общаться с Гарпиями и другими Сородичами того же веса — и, когда вы к ним подойдёте, они будут знать ваше имя. Обычно это Достоинство берут вампиры, которые уважают Элизиум и регулярно его посещают."
    }
   ]
  },
  "former-ghoul": {
   "name": {
    "en": "Former Ghoul",
    "ru": "Бывший гуль"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "−1 difficulty on Social rolls among neonates and on vampire-lore rolls.",
    "ru": "−1 к сложности Социальных бросков среди неонатов и бросков на знание о вампирах."
   },
   "text": [
    {
     "en": "You were introduced to the Blood long before you were made Kindred. Your long experience as a ghoul gives you insight into and comfort with vampiric society. You are at -1 difficulty on all Social rolls when in the presence of other neonates (particularly those who haven’t been educated by their sires), and have a -1 difficulty on all rolls relating to vampiric knowledge.",
     "ru": "Вы узнали Кровь задолго до того, как стали Сородичем. Долгий опыт жизни гулем помогает вам понимать вампирское общество и чувствовать себя в нём уверенно. Вы получаете −1 к сложности всех Социальных бросков в присутствии других неонатов (особенно тех, кого сиры ничему не научили) и −1 к сложности всех бросков, связанных со знаниями о вампирах."
    }
   ]
  },
  "harmless": {
   "name": {
    "en": "Harmless",
    "ru": "Безобидный"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Nobody thinks you worth the trouble of killing.",
    "ru": "Никто не считает, что вас стоит убивать."
   },
   "text": [
    {
     "en": "Everyone in the city knows you, and knows that you’re no threat to their plans. While that sort of estimation may seem insulting, it’s also what’s kept you from being killed. No one considers you worth their time to deal with, and that low opinion keeps you safe. If you start acting in a way that demonstrates that you are no longer harmless, others’ reactions to you will likely change as a result.",
     "ru": "Все в городе знают вас и знают, что вы не угроза их планам. Такая оценка может показаться обидной, но именно она до сих пор спасала вас от смерти. Никто не считает, что на вас стоит тратить время, и это пренебрежение хранит вас. Если вы начнёте вести себя так, что станет ясно — вы больше не безобидны, отношение к вам, скорее всего, изменится."
    }
   ]
  },
  "natural-leader": {
   "name": {
    "en": "Natural Leader",
    "ru": "Прирождённый лидер"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "+2 dice on Leadership rolls. Needs Charisma 3.",
    "ru": "+2 кубика к броскам Лидерства. Нужна Харизма 3."
   },
   "text": [
    {
     "en": "You are gifted with a certain magnetism to which others naturally defer. You receive two extra dice when making Leadership rolls. You must have a Charisma rating of 3 or greater to purchase this Merit.",
     "ru": "Вы наделены особым обаянием, которому другие охотно подчиняются. При бросках Лидерства вы получаете два дополнительных кубика. Чтобы купить это Достоинство, ваша Харизма должна быть не ниже 3."
    }
   ],
   "req": {
    "min": {
     "attr:charisma": 3
    }
   }
  },
  "prestigious-sire": {
   "name": {
    "en": "Prestigious Sire",
    "ru": "Знатный сир"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Your sire’s high status reflects on you.",
    "ru": "Высокое положение вашего сира отражается и на вас."
   },
   "text": [
    {
     "en": "Your sire has or had great status in her Sect or Clan, and this has accorded you a certain amount of prestige. Though your sire may no longer have any dealings with you, the simple fact of your ancestry has marked you forever. This prestige might aid you greatly in dealings with other vampires, or it might engender jealousy or contempt.",
     "ru": "У вашего сира высокое (или когда-то высокое) положение в Секте или Клане, и это принесло вам определённый престиж. Пусть сир больше и не имеет с вами дел, сам факт вашего происхождения отметил вас навсегда. Этот престиж может сильно помочь в делах с другими вампирами — а может вызвать зависть или презрение."
    }
   ]
  },
  "protege": {
   "name": {
    "en": "Protégé",
    "ru": "Протеже"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "−1 difficulty on Social rolls with those your sire praised you to.",
    "ru": "−1 к сложности Социальных бросков с теми, кому сир вас хвалил."
   },
   "text": [
    {
     "en": "Your sire watched you for some time before Embracing you, and spoke glowingly of you to acquaintances. These vampires may be inclined to look favorably on you by dint of your sire’s recommendation; you are at -1 difficulty on Social rolls with all those who’ve heard good things about you.",
     "ru": "Ваш сир долго наблюдал за вами до Становления и восторженно отзывался о вас перед знакомыми. Эти вампиры могут относиться к вам благосклонно по рекомендации вашего сира; вы получаете −1 к сложности Социальных бросков со всеми, кто слышал о вас хорошее."
    }
   ]
  },
  "rep": {
   "name": {
    "en": "Rep",
    "ru": "Репутация"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Everyone knows your name, for better or worse.",
    "ru": "Ваше имя знают все — к добру или к худу."
   },
   "text": [
    {
     "en": "Your fame has exceeded the bounds of your Sect. Everyone knows who you are, what you’ve done and what you’re supposed to have done (which might not be the same thing). The publicity can be good or bad; what matters is that everybody knows your name. Whether individuals outside of your immediate social circle know enough to match your face to your name is a different matter.",
     "ru": "Ваша слава вышла за пределы вашей Секты. Все знают, кто вы, что вы сделали и что вы будто бы сделали (а это не всегда одно и то же). Слава может быть доброй или дурной; важно, что ваше имя знают все. Знают ли люди за пределами вашего ближнего круга достаточно, чтобы связать ваше лицо с именем, — это уже другой вопрос."
    }
   ]
  },
  "sabbat-survivor": {
   "name": {
    "en": "Sabbat Survivor",
    "ru": "Переживший Шабаш"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "−1 difficulty on Perception rolls about the Sabbat.",
    "ru": "−1 к сложности бросков Восприятия, связанных с Шабашем."
   },
   "text": [
    {
     "en": "You’ve lived through at least one Sabbat attack or attempted recruitment. Your experience helps you anticipate situations where you might potentially be endangered by the Sabbat once again. You are at -1 difficulty on all Perception rolls when it comes to Sabbat-based matters. This Merit is generally taken by groups in conflict with the Sabbat, and comes into play most frequently as a means of avoiding ambushes.",
     "ru": "Вы пережили хотя бы одно нападение Шабаша или попытку вербовки. Опыт помогает вам предвидеть ситуации, где Шабаш может снова вам угрожать. Вы получаете −1 к сложности всех бросков Восприятия, когда дело касается Шабаша. Обычно это Достоинство берут те, кто воюет с Шабашем, и чаще всего оно помогает избежать засады."
    }
   ]
  },
  "boon": {
   "name": {
    "en": "Boon",
    "ru": "Услуга"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "short": {
    "en": "Someone owes you a favor; the cost depends on who.",
    "ru": "Кто-то должен вам услугу; цена зависит от того, кто именно."
   },
   "text": [
    {
     "en": "Someone owes you a favor. The vampire in your debt might be the lowliest neonate in the city or might be the Prince herself; it all depends on how many points the Merit costs. You only have that single favor owed you (unless you take the Merit multiple times), so using it properly is of paramount importance. Depending on status and other factors, the vampire who owes you a favor may well resent his debt, and might go out of his way to “settle” it early — even going so far as to create situations from which he must “rescue” you and thus clear the slate.",
     "ru": "Кто-то должен вам услугу. Ваш должник может быть самым ничтожным неонатом в городе, а может быть и самим Князем — всё зависит от того, сколько очков стоит Достоинство. Вам должны лишь одну услугу (если только вы не возьмёте Достоинство несколько раз), поэтому очень важно распорядиться ею правильно. В зависимости от положения и других обстоятельств ваш должник вполне может тяготиться долгом и постараться «вернуть» его пораньше — вплоть до того, чтобы самому устроить ситуацию, из которой ему придётся вас «спасти» и тем самым сравнять счёт."
    }
   ],
   "multi": true
  },
  "bullyboy": {
   "name": {
    "en": "Bullyboy",
    "ru": "Вышибала"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "Part of the Sheriff’s or Bishop’s muscle.",
    "ru": "Вы в числе тех, кого Шериф или Епископ зовёт, когда нужна сила."
   },
   "text": [
    {
     "en": "You’re part of the brute squad the local Sheriff or Bishop calls on when he needs some muscle. As a result, you get in on action that others miss entirely, score points with those in power, and occasionally get a chance to act outside of the law. How far outside the law you can go depends on circumstance and how much the vampire you report to likes you.",
     "ru": "Вы в бригаде громил, которую местный Шериф или Епископ зовёт, когда ему нужна грубая сила. Поэтому вы участвуете в делах, о которых другие даже не знают, зарабатываете очки у власть имущих и порой получаете возможность действовать вне закона. Насколько далеко вне закона — зависит от обстоятельств и от того, насколько вы нравитесь вампиру, которому подчиняетесь."
    }
   ]
  },
  "old-pal": {
   "name": {
    "en": "Old Pal",
    "ru": "Старый приятель"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "A friend from your mortal days, Embraced with you: a loyal Ally.",
    "ru": "Друг со смертных времён, обращённый вместе с вами: верный Союзник."
   },
   "text": [
    {
     "en": "An acquaintance from your breathing days was Embraced at the same time you were. Fortunately, your friendship has endured even death and unlife, and you find a constant source of support and aid in your old friend. She expects the same of you, which isn’t always convenient, but at least you each have someone to hang onto who remembers the good old nights — and days. The Storyteller should play the Old Pal as a very loyal <a href=\"#backgrounds/allies\">Ally</a>.",
     "ru": "Ваш знакомый со времён, когда вы ещё дышали, был обращён одновременно с вами. К счастью, ваша дружба пережила даже смерть и не-жизнь, и старый друг — постоянный источник поддержки и помощи. Она ждёт того же от вас, что не всегда удобно, но у каждого из вас есть кто-то, за кого можно держаться и кто помнит старые добрые ночи — и дни. Рассказчику стоит отыгрывать Старого приятеля как очень верного <a href=\"#backgrounds/allies\">Союзника</a>."
    }
   ]
  },
  "lawmans-friend": {
   "name": {
    "en": "Lawman’s Friend",
    "ru": "Друг стража порядка"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "The Sheriff or Bishop likes you and overlooks small trespasses.",
    "ru": "Шериф или Епископ вас любит и не замечает мелких проступков."
   },
   "text": [
    {
     "en": "For whatever reason (maybe your winning smile or perhaps just your superb groveling technique), the local Sheriff or Bishop in charge of discipline likes you. He’s inclined to overlook your minor trespasses and let you in on things you’re not supposed to know about. He even gives you warnings about occasional crackdowns and times when the higher-ups aren’t feeling generous. Of course, abusing this connection might well turn a friendly vampire into an enemy — and the change might not be apparent until it’s too late.",
     "ru": "По какой-то причине (может, из-за обаятельной улыбки, а может, просто из-за превосходного умения пресмыкаться) вы нравитесь местному Шерифу или Епископу, следящему за порядком. Он склонен закрывать глаза на ваши мелкие проступки и посвящать вас в то, чего вам знать не положено. Он даже предупреждает вас о предстоящих облавах и о том, когда начальство не в духе. Конечно, злоупотребление этой связью может превратить дружелюбного вампира во врага — и перемену можно заметить, когда будет уже слишком поздно."
    }
   ]
  },
  "open-road": {
   "name": {
    "en": "Open Road",
    "ru": "Открытая дорога"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "You travel safely between cities and have havens in many places.",
    "ru": "Вы безопасно путешествуете между городами и имеете убежища во многих местах."
   },
   "text": [
    {
     "en": "Unlike many Kindred, you like to travel. You have a solid knowledge of safe travel routes and methodologies, not to mention haven space available in any number of destinations. Unless someone out there knows your exact route and is specifically looking for you, you can move between cities unimpeded by random encounters with Lupines, overzealous state troopers, and the like.",
     "ru": "В отличие от многих Сородичей, вы любите путешествовать. Вы хорошо знаете безопасные маршруты и способы передвижения, не говоря уже об убежищах в самых разных местах. Если только кто-то не знает ваш точный маршрут и не ищет именно вас, вы перемещаетесь между городами, не нарываясь случайно на Люпинов, ретивых дорожных полицейских и тому подобных."
    }
   ]
  },
  "sanctity": {
   "name": {
    "en": "Sanctity",
    "ru": "Святость"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "Everyone thinks you pure and trustworthy.",
    "ru": "Все считают вас чистым и надёжным."
   },
   "text": [
    {
     "en": "This Merit is sometimes called the halo effect; everyone considers you pure and innocent, though not necessarily naïve. You have a saint-like quality that is hard to pinpoint but cannot be denied. You are trusted, even if you are not trustworthy. At the Storyteller’s discretion, you tend to receive lesser punishments for wrongdoing, and you are liked by most.",
     "ru": "Это Достоинство иногда называют эффектом нимба: все считают вас чистым и невинным, хотя и не обязательно наивным. В вас есть что-то святое, что трудно определить, но невозможно отрицать. Вам доверяют, даже если вы того не заслуживаете. На усмотрение Рассказчика вас обычно мягче наказывают за проступки, и большинство вас любит."
    }
   ]
  },
  "scholar-of-enemies": {
   "name": {
    "en": "Scholar of Enemies",
    "ru": "Знаток врагов"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "−2 difficulty on non-combat rolls about one enemy of your Sect.",
    "ru": "−2 к сложности бросков вне боя, касающихся одного врага вашей Секты."
   },
   "text": [
    {
     "en": "You have taken the time to learn about and specialize in one particular enemy of your Sect. You are aware of at least some of the group’s customs, strategies, abilities, and long-term goals, and can put that knowledge to good use. This Merit is worth a -2 difficulty for all non-combat rolls pertaining specifically to the subject of your specialization. On the other hand, you are at a +1 difficulty when it comes to dealing with other enemies, simply because you’re so thoroughly focused on your field.",
     "ru": "Вы потратили время, чтобы изучить одного определённого врага своей Секты и специализироваться на нём. Вы знаете хотя бы часть обычаев, стратегий, способностей и долгосрочных целей этой группы и умеете обратить эти знания на пользу. Это Достоинство даёт −2 к сложности всех бросков вне боя, которые касаются именно предмета вашей специализации. С другой стороны, имея дело с другими врагами, вы получаете +1 к сложности, потому что слишком сосредоточены на своей области."
    }
   ]
  },
  "scholar-of-others": {
   "name": {
    "en": "Scholar of Others",
    "ru": "Знаток чужаков"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "As Scholar of Enemies, for a group that isn’t hostile.",
    "ru": "Как Знаток врагов, но для группы, не враждебной вашей Секте."
   },
   "text": [
    {
     "en": "This Merit functions identically to <a href=\"#merits/scholar-of-enemies\">Scholar of Enemies</a>, except that it applies to a group that is not necessarily inimical to your Sect.",
     "ru": "Это Достоинство действует так же, как <a href=\"#merits/scholar-of-enemies\">Знаток врагов</a>, но касается группы, которая не обязательно враждебна вашей Секте."
    }
   ]
  },
  "friend-of-the-underground": {
   "name": {
    "en": "Friend of the Underground",
    "ru": "Друг подземелий"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "Welcome underground: −1 difficulty on rolls there. Not for Nosferatu.",
    "ru": "Вас терпят под землёй: −1 к сложности бросков там. Не для Носферату."
   },
   "text": [
    {
     "en": "While you’re not a Nosferatu, you know your way around the sewers, tunnels, ducts, subway tubes, and other subterranean passages of your hometown. The local Nosferatu (and any other creatures dwelling down in the muck) may not actually like you, but they’re not inclined to kill you on sight when they see you in their territory. You are at -1 difficulty on any rolls involving the subterranean world (sneaking from place to place underground, finding routes into sub-basements, and so on). Nosferatu cannot purchase this Merit.",
     "ru": "Хоть вы и не Носферату, вы знаете все ходы канализации, туннелей, вентиляционных шахт, тоннелей метро и прочих подземных путей родного города. Местные Носферату (и прочие создания, живущие в грязи) могут вас и не любить, но не станут убивать на месте, увидев на своей территории. Вы получаете −1 к сложности любых бросков, связанных с подземным миром (прокрасться под землёй из одного места в другое, найти путь в подвалы и тому подобное). Носферату не могут купить это Достоинство."
    }
   ],
   "req": {
    "notClans": [
     "nosferatu",
     "nosferatu-antitribu"
    ]
   }
  },
  "mole": {
   "name": {
    "en": "Mole",
    "ru": "Крот"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "An informer inside an enemy organization.",
    "ru": "Осведомитель внутри вражеской организации."
   },
   "text": [
    {
     "en": "You have an informer buried in one of your Sect’s enemy organizations who funnels you all sorts of information as to what her peers are up to. What you do with the information is up to you, but abusing the knowledge might be a good way to get your informer killed. The other side has spies too….",
     "ru": "В одной из враждебных вашей Секте организаций у вас есть внедрённый осведомитель, который сообщает вам всевозможные сведения о том, чем заняты её товарищи. Как распорядиться этими сведениями, решать вам, но злоупотребление ими — верный способ погубить осведомителя. У другой стороны тоже есть шпионы…"
    }
   ]
  },
  "rising-star": {
   "name": {
    "en": "Rising Star",
    "ru": "Восходящая звезда"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "−1 difficulty on Social rolls with the vampires of your Sect.",
    "ru": "−1 к сложности Социальных бросков с вампирами вашей Секты."
   },
   "text": [
    {
     "en": "You’re one of the up-and-comers in the city, a rising star in your Sect. Everyone wants to know you and be your friend, even as those in power groom you for positions of greater responsibility. You are at -1 difficulty on all Social rolls against any vampires in your Sect who aren’t actively opposing your ascent.",
     "ru": "Вы один из подающих надежды в городе, восходящая звезда своей Секты. Все хотят знать вас и дружить с вами, а власть имущие готовят вас к более ответственным постам. Вы получаете −1 к сложности всех Социальных бросков против вампиров своей Секты, которые не противятся открыто вашему возвышению."
    }
   ]
  },
  "broken-bond": {
   "name": {
    "en": "Broken Bond",
    "ru": "Разорванные Узы"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "Secretly free of a blood bond. Not for Sabbat.",
    "ru": "Вы тайно освободились от Уз Крови. Не для Шабаша."
   },
   "text": [
    {
     "en": "You were once blood-bound but have secretly slipped the leash, and you are free to act as you will once more. Your regnant has no idea that you are not in fact bound, and continues to treat you as if you were. At Storyteller discretion, the experience of having been bound once may render you immune to ever being enthralled again. Sabbat vampires cannot take this Merit.",
     "ru": "Когда-то вы были связаны Узами Крови, но тайно сорвались с привязи и снова свободны поступать по своей воле. Ваш регнант понятия не имеет, что вы больше не связаны, и обращается с вами так, будто вы по-прежнему под Узами. На усмотрение Рассказчика опыт пережитых Уз может навсегда сделать вас невосприимчивым к ним. Вампиры Шабаша не могут взять это Достоинство."
    }
   ],
   "req": {
    "notSects": [
     "sabbat"
    ]
   }
  },
  "clan-friendship": {
   "name": {
    "en": "Clan Friendship",
    "ru": "Дружба Клана"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "−2 difficulty on friendly Social rolls with one other Clan.",
    "ru": "−2 к сложности дружеских Социальных бросков с одним чужим Кланом."
   },
   "text": [
    {
     "en": "One particular Clan (not your own) has a special liking for you. You might have done the Clan as a whole a favor at some point, or perhaps you’re just a loud voice in support of their aims. Whatever the case, you’re at -2 difficulty on all friendly Social rolls involving members of the Clan in question. Of course, the reaction your cozy relationship with another Clan is likely to draw from your own Clan leaders is an entirely different can of worms.",
     "ru": "Один определённый Клан (не ваш) питает к вам особую симпатию. Может, когда-то вы оказали услугу всему Клану, а может, вы просто громко поддерживаете его цели. Как бы то ни было, вы получаете −2 к сложности всех дружеских Социальных бросков с членами этого Клана. Конечно, как на ваши тёплые отношения с другим Кланом посмотрят старшие вашего собственного Клана — это совсем другая история."
    }
   ]
  },
  "primogen-bishop-friendship": {
   "name": {
    "en": "Primogen/Bishop Friendship",
    "ru": "Дружба Примогена или Епископа"
   },
   "kind": "merit",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "The rulers of the city ask your advice.",
    "ru": "Правители города спрашивают вашего совета."
   },
   "text": [
    {
     "en": "The ruling vampires of the city value you and your opinions. You are called in to consult on decisions, and your recommendations carry great weight. Your position may not be an official one, but it’s powerful nonetheless.",
     "ru": "Правящие вампиры города ценят вас и ваше мнение. С вами советуются при принятии решений, и ваши рекомендации имеют большой вес. Ваше положение может быть и неофициальным, но оно всё равно даёт немалую власть."
    }
   ]
  },
  "botched-presentation": {
   "name": {
    "en": "Botched Presentation",
    "ru": "Провальное представление"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Willpower roll to face the Prince. Camarilla only.",
    "ru": "Бросок Силы Воли, чтобы предстать перед Князем. Только Камарилья."
   },
   "text": [
    {
     "en": "When your sire presented you to the Prince of the city, you flubbed it. Now you’re convinced His Majesty hates you (whether he does or not). You need to succeed on a Willpower roll (difficulty 7) just to stand in front of the Prince or one of his duly authorized representatives without running, blubbering, or otherwise making a fool of yourself. This Flaw can only be taken by Camarilla vampires.",
     "ru": "Когда сир представлял вас Князю города, вы всё испортили. Теперь вы уверены, что Его Величество вас ненавидит (так это или нет). Вам нужен успешный бросок Силы Воли (сложность 7), чтобы просто стоять перед Князем или одним из его полномочных представителей, не убегая, не мямля и не выставляя себя дураком иным способом. Этот Недостаток могут взять только вампиры Камарильи."
    }
   ],
   "req": {
    "sects": [
     "camarilla"
    ]
   }
  },
  "dark-secret": {
   "name": {
    "en": "Dark Secret",
    "ru": "Тёмная тайна"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "A secret that would make you a pariah.",
    "ru": "Тайна, раскрытие которой сделает вас изгоем."
   },
   "text": [
    {
     "en": "You have some sort of secret that, if uncovered, would be of immense embarrassment to you and would make you a pariah in the local Kindred community. This could be anything from having murdered an elder to being a member of the Anarchs.",
     "ru": "У вас есть тайна, раскрытие которой страшно вас опозорит и сделает изгоем среди местных Сородичей. Это может быть что угодно — от убийства старейшины до членства в Анархах."
    }
   ]
  },
  "expendable": {
   "name": {
    "en": "Expendable",
    "ru": "Расходный материал"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Someone in power sends you into danger.",
    "ru": "Кто-то из власть имущих посылает вас на опасные дела."
   },
   "text": [
    {
     "en": "Someone in power doesn’t want you around. Maybe she wants territory you possess, or is jealous of the attention you’re getting from a prize mortal retainer — the details are irrelevant. What does matter is that she has the power to maneuver you into dangerous situations “for the good of the Sect,” and has no compunctions about doing so.",
     "ru": "Кто-то из власть имущих хочет от вас избавиться. Может, ей нужна ваша территория, а может, она завидует вниманию, которое вам оказывает ценный смертный слуга, — подробности неважны. Важно то, что у неё есть власть отправлять вас в опасные ситуации «на благо Секты», и она без колебаний этим пользуется."
    }
   ]
  },
  "incomplete-understanding": {
   "name": {
    "en": "Incomplete Understanding",
    "ru": "Неполное понимание"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "You don’t quite know how your Sect works.",
    "ru": "Вы не до конца понимаете, как устроена ваша Секта."
   },
   "text": [
    {
     "en": "The whole matter has been explained to you, but you’re still not quite sure how things in your Sect work. Your imperfect understanding of the rules and regulations of your new existence means that sooner or later, you’re going to make a mistake. It’s only a matter of time….",
     "ru": "Вам всё объяснили, но вы так и не уверены, как в вашей Секте всё устроено. Из-за того, что вы плохо понимаете правила и порядки своего нового существования, рано или поздно вы совершите ошибку. Это лишь вопрос времени…"
    }
   ]
  },
  "infamous-sire": {
   "name": {
    "en": "Infamous Sire",
    "ru": "Дурная слава сира"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Your sire is distrusted, and so are you.",
    "ru": "Вашему сиру не доверяют, а значит, и вам."
   },
   "text": [
    {
     "en": "Your sire was, and perhaps still is, distrusted and disliked by many of the city’s Kindred. As a result, you are distrusted and disliked as well.",
     "ru": "Многие Сородичи города не доверяли вашему сиру и не любили его, а может, и до сих пор не доверяют и не любят. Поэтому не доверяют и не любят и вас."
    }
   ]
  },
  "mistaken-identity": {
   "name": {
    "en": "Mistaken Identity",
    "ru": "Обознались"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "People mistake you for another Kindred.",
    "ru": "Вас принимают за другого Сородича."
   },
   "text": [
    {
     "en": "You look similar to descriptions of another Kindred, which cause cases of mistaken identity. This can prompt numerous awkward or even dangerous situations, especially if your “twin” has a terrible reputation or is wanted for some crime.",
     "ru": "Вы похожи на описание другого Сородича, и вас с ним путают. Это может приводить к множеству неловких и даже опасных ситуаций, особенно если у вашего «двойника» ужасная репутация или его разыскивают за какое-то преступление."
    }
   ]
  },
  "new-arrival": {
   "name": {
    "en": "New Arrival",
    "ru": "Новоприбывший"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "New in the city; you know no one.",
    "ru": "Вы новичок в городе и никого не знаете."
   },
   "text": [
    {
     "en": "You’ve just arrived in your new city of residence, and don’t know anyone in the place. Existing factions may try to recruit or eliminate you, while vampires in positions of authority size you up and take your measure. Meanwhile, your ignorance of the city’s current events, history, and politics (not to mention the personality quirks of the vampires already in place) may cause you to make a serious blunder.",
     "ru": "Вы только что прибыли в новый город и никого здесь не знаете. Местные группировки могут попытаться завербовать или устранить вас, а вампиры у власти присматриваются к вам и оценивают. Тем временем незнание текущих событий, истории и политики города (не говоря уже о причудах тех вампиров, что уже здесь обосновались) может привести вас к серьёзному промаху."
    }
   ]
  },
  "new-kid": {
   "name": {
    "en": "New Kid",
    "ru": "Новенький"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "The lowest of the low: +1 Social difficulty with other neonates.",
    "ru": "Ниже всех: +1 к сложности Социальных бросков с другими неонатами."
   },
   "text": [
    {
     "en": "You’re the latest in the city to be Embraced or have yet to prove yourself to your Sect, and everyone knows it. That automatically puts you at the bottom of the social totem pole. Other neonates take every opportunity to demonstrate your inferiority, or rival packs constantly test your worthiness to the Sabbat. Even if someone else is added to the ranks of the unliving, you’re still regarded as something of a geek by your peers — a distinction that can have dangerous consequences if bullets start flying. All Social-related rolls are at +1 difficulty when you are dealing with other neonates. (Ancillae and elders lump you in with all the other neonates under their general disdain.)",
     "ru": "Вы последний обращённый в городе или ещё не проявили себя перед Сектой, и все это знают. Это автоматически ставит вас на самую нижнюю ступень. Другие неонаты пользуются любой возможностью показать, что вы хуже них, или соперничающие стаи постоянно проверяют, достойны ли вы Шабаша. Даже если в ряды не-мёртвых примут кого-то ещё, сверстники всё равно будут считать вас недотёпой — а это может плохо кончиться, когда начнут свистеть пули. Все Социальные броски при общении с другими неонатами получают +1 к сложности. (Анциллы и старейшины относятся к вам с тем же общим пренебрежением, что и ко всем неонатам.)"
    }
   ]
  },
  "recruitment-target": {
   "name": {
    "en": "Recruitment Target",
    "ru": "Цель вербовки"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "An enemy organization wants you, willing or not.",
    "ru": "Вражеская организация хочет заполучить вас — по доброй воле или нет."
   },
   "text": [
    {
     "en": "Someone in one of your Sect’s enemy organizations wants you, and they want you bad. Every effort is being made to recruit you, willing or no, and the press gangs usually show up at the worst possible time.",
     "ru": "Кто-то в одной из враждебных вашей Секте организаций очень хочет вас заполучить. Вас всеми силами пытаются завербовать — хотите вы того или нет, — и вербовщики обычно являются в самый неподходящий момент."
    }
   ]
  },
  "sires-resentment": {
   "name": {
    "en": "Sire’s Resentment",
    "ru": "Неприязнь сира"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "Your sire wishes you ill.",
    "ru": "Ваш сир желает вам зла."
   },
   "text": [
    {
     "en": "Your sire dislikes you and wishes you ill. Given the smallest opportunity, she will actively seek to do you harm. Your sire’s allies also work against you, and many elders may resent you.",
     "ru": "Ваш сир вас не любит и желает вам зла. При малейшей возможности она постарается вам навредить. Союзники вашего сира тоже работают против вас, и многие старейшины могут вас недолюбливать."
    }
   ]
  },
  "special-responsibility": {
   "name": {
    "en": "Special Responsibility",
    "ru": "Особая обязанность"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "A duty you volunteered for and can’t drop.",
    "ru": "Обязанность, которую вы сами на себя взяли и не можете бросить."
   },
   "text": [
    {
     "en": "Shortly after your Embrace, you volunteered for some task in order to gain respect and approval from the vampires around you. Now, you wish you had never opened your damn mouth! While you are not given any special credit for performing this duty, you would lose a lot of respect if you were to stop. The nature and the details of your duty should be worked out with the Storyteller in advance. Ideas can range from lending money to other Kindred to acting as a messenger or possibly gathering victims for <a href=\"#ritae\">ritae</a> (such as <a href=\"#ritae/blood-feast\">Blood Feasts</a>).",
     "ru": "Вскоре после Становления вы вызвались выполнять какое-то дело, чтобы заслужить уважение и одобрение окружающих вампиров. Теперь вы жалеете, что вообще открыли рот! За выполнение этой обязанности вам никаких особых заслуг не полагается, но если вы её бросите, то потеряете немало уважения. Суть и подробности обязанности нужно заранее обговорить с Рассказчиком. Это может быть что угодно — от одалживания денег другим Сородичам до работы посыльным или сбора жертв для <a href=\"#ritae\">ритаэ</a> (например, для <a href=\"#ritae/blood-feast\">Кровавых Пиров</a>)."
    }
   ]
  },
  "sympathizer": {
   "name": {
    "en": "Sympathizer",
    "ru": "Сочувствующий"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1
   ],
   "short": {
    "en": "You openly sympathize with your Sect’s enemies.",
    "ru": "Вы открыто сочувствуете врагам своей Секты."
   },
   "text": [
    {
     "en": "You have publicly expressed sympathy for some of the goals and policies of the enemies of your Sect. Your outspoken views on the subject have made you suspect in the eyes of the city’s hierarchy, and you may be suspected of (or arrested for) treason.",
     "ru": "Вы публично выразили сочувствие некоторым целям и политике врагов своей Секты. Из-за ваших откровенных взглядов городская иерархия считает вас подозрительным, и вас могут заподозрить в измене (или арестовать за неё)."
    }
   ]
  },
  "enemy": {
   "name": {
    "en": "Enemy",
    "ru": "Враг"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    1,
    2,
    3,
    4,
    5
   ],
   "short": {
    "en": "Someone wants to harm you; the cost depends on how powerful they are.",
    "ru": "Кто-то хочет вам навредить; цена зависит от его силы."
   },
   "text": [
    {
     "en": "You have an enemy, or perhaps a group of enemies, who seek to harm you. The power of the enemy depends upon how many points the player wishes to spend (five points indicate the wrath of a Methuselah or other potent supernatural foe).",
     "ru": "У вас есть враг или, возможно, группа врагов, стремящихся вам навредить. Сила врага зависит от того, сколько очков игрок готов потратить (пять очков означают гнев Мафусаила или другого могущественного сверхъестественного противника)."
    }
   ]
  },
  "bound": {
   "name": {
    "en": "Bound",
    "ru": "Под Узами"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "Blood bound to another vampire. Not for Sabbat.",
    "ru": "Вы связаны Узами Крови с другим вампиром. Не для Шабаша."
   },
   "text": [
    {
     "en": "You are blood bound to another vampire. Your regnant may not necessarily treat you badly, but the fact remains that your will is not entirely your own. The knowledge gnaws at you, even as you find yourself lost in devotion to your vampiric master. Sabbat vampires cannot take this Flaw.",
     "ru": "Вы связаны Узами Крови с другим вампиром. Ваш регнант не обязательно обращается с вами плохо, но факт остаётся фактом: ваша воля принадлежит вам не целиком. Это знание гложет вас, даже когда вы теряете себя в преданности своему вампирскому господину. Вампиры Шабаша не могут взять этот Недостаток."
    }
   ],
   "req": {
    "notSects": [
     "sabbat"
    ]
   }
  },
  "catspaw": {
   "name": {
    "en": "Catspaw",
    "ru": "Марионетка"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "You did dirty work for someone powerful who now wants you gone.",
    "ru": "Вы делали грязную работу для того, кто теперь хочет от вас избавиться."
   },
   "text": [
    {
     "en": "You’ve done dirty work for someone high up in the city’s hierarchy in the past — the Sheriff, the Bishop, or even someone higher. However, instead of granting you favor, your deeds have made you an embarrassment or a liability. For the moment, your former employer’s concern is to keep you quiet. In the long term, it’s to get rid of you.",
     "ru": "В прошлом вы выполняли грязную работу для кого-то высоко в городской иерархии — Шерифа, Епископа или кого-то ещё выше. Но вместо благосклонности ваши дела сделали вас обузой и источником опасности. Пока что ваш бывший наниматель заботится о том, чтобы вы молчали. А в долгосрочной перспективе — о том, чтобы от вас избавиться."
    }
   ]
  },
  "escaped-target": {
   "name": {
    "en": "Escaped Target",
    "ru": "Упущенная добыча"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "Someone else Embraced the mortal you chose: +2 to avoid frenzy around them.",
    "ru": "Выбранного вами смертного обратил кто-то другой: +2 к сопротивлению Безумию рядом с ним."
   },
   "text": [
    {
     "en": "You had targeted a mortal for the Embrace, but someone else got there first. You cannot stand the humiliation of being cheated of your prize, and fly into a rage (+2 difficulty to avoid frenzy) whenever you see the one who got away. This hatred may lead you into other irrational behaviors, like Embracing enemies of the neonate, creating unauthorized childer, or even trying to kill your rival. Furthermore, your petty and irrational behavior is well-known and quite noticeable, and as a result you are at +1 difficulty on all Charisma rolls until the situation is resolved.",
     "ru": "Вы присмотрели смертного для Становления, но кто-то другой успел первым. Вы не можете вынести унижения от того, что у вас отняли добычу, и приходите в ярость (+2 к сложности сопротивления Безумию) всякий раз, когда видите упущенного. Эта ненависть может толкнуть вас и на другие безрассудства — например, обращать врагов этого неоната, создавать потомков без разрешения или даже пытаться убить соперника. Кроме того, ваше мелочное и безрассудное поведение всем известно и бросается в глаза, поэтому вы получаете +1 к сложности всех бросков Харизмы, пока ситуация не разрешится."
    }
   ]
  },
  "failure": {
   "name": {
    "en": "Failure",
    "ru": "Неудачник"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "You failed badly in a city title.",
    "ru": "Вы с позором провалились на городской должности."
   },
   "text": [
    {
     "en": "You once held a title in the city, but failed catastrophically in your duties. Now you are branded incompetent, excluded from circles of power and responsibility, and generally ostracized by those on their way up. Your exclusion may make you a target for recruitment by the Sect’s enemies (or so the whispers run, making you even more distrusted). Conversely, the consequences of your error might come back to haunt you.",
     "ru": "Когда-то у вас был титул в городе, но вы с треском провалили свои обязанности. Теперь на вас клеймо некомпетентности, вас не пускают в круги власти и ответственности, и те, кто идёт вверх, вас сторонятся. Из-за этой опалы вы можете стать целью вербовки для врагов Секты (по крайней мере, так шепчут, отчего вам доверяют ещё меньше). А последствия вашей ошибки могут ещё вернуться и аукнуться."
    }
   ]
  },
  "masquerade-breaker": {
   "name": {
    "en": "Masquerade Breaker",
    "ru": "Нарушитель Маскарада"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "Someone covered your Masquerade breach and holds it over you.",
    "ru": "Кто-то скрыл ваше нарушение Маскарада и держит вас этим на крючке."
   },
   "text": [
    {
     "en": "In your first nights as a vampire, you accidentally broke the Masquerade — and were spotted doing so. Someone else covered for your mistake, but holds the favor over you. Now you exist in fear that your error will be revealed. In the meantime, your “savior” takes pitiless advantage of you. This Flaw can only be taken by vampires in Sects or Clans that respect the Masquerade.",
     "ru": "В первые ночи вампирского существования вы случайно нарушили Маскарад — и вас на этом заметили. Кто-то другой прикрыл вашу ошибку, но теперь держит вас этой услугой на крючке. Вы живёте в страхе, что ваш промах раскроется. А тем временем ваш «спаситель» беспощадно вами пользуется. Этот Недостаток могут взять только вампиры из Сект или Кланов, соблюдающих Маскарад."
    }
   ]
  },
  "hunted": {
   "name": {
    "en": "Hunted",
    "ru": "Преследуемый"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "A fanatical witch-hunter pursues you.",
    "ru": "Вас преследует фанатичный охотник на ведьм."
   },
   "text": [
    {
     "en": "You are pursued by a fanatical witch-hunter who believes (perhaps correctly) that you are a danger to humanity. All those with whom you associate, be they mortal or Kindred, may be hunted as well.",
     "ru": "Вас преследует фанатичный охотник на ведьм, который верит (возможно, справедливо), что вы опасны для человечества. Все, с кем вы общаетесь, смертные или Сородичи, тоже могут оказаться под ударом."
    }
   ]
  },
  "old-flame": {
   "name": {
    "en": "Old Flame",
    "ru": "Старая любовь"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "A lost love now works for the enemy.",
    "ru": "Тот, кого вы любили, теперь на стороне врага."
   },
   "text": [
    {
     "en": "Someone you once cared deeply for is now with the enemy. He still attempts to play on your sympathies “for old times’ sake” while working against you. Unless you succeed on a contested Manipulation + Expression roll against your former friend, you cannot act against him unless the situation becomes life-threatening.",
     "ru": "Тот, кто когда-то был вам очень дорог, теперь на стороне врага. Он по-прежнему пытается играть на ваших чувствах «по старой памяти», работая против вас. Если вы не выиграете противопоставленный бросок Манипулирование + Самовыражение против бывшего друга, вы не можете действовать против него, пока ситуация не станет угрожать жизни."
    }
   ]
  },
  "rival-sires": {
   "name": {
    "en": "Rival Sires",
    "ru": "Соперничество сиров"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "The vampire who failed to Embrace you hates you.",
    "ru": "Вампир, которому не удалось вас обратить, вас ненавидит."
   },
   "text": [
    {
     "en": "The flip side of <a href=\"#merits/escaped-target\">Escaped Target</a>, two vampires wanted to gift you with the Embrace. One succeeded, one failed — and she’s not happy about that failure. You, your actual sire, or both of you have become the target of the failed suitor’s ire. Regardless, your persecutor is at +2 difficulty to refrain from frenzy in your presence. In addition, she may well be working actively to discredit or destroy you.",
     "ru": "Это обратная сторона <a href=\"#merits/escaped-target\">Упущенной добычи</a>: два вампира хотели одарить вас Становлением. Одному это удалось, другому — нет, и неудачница этим очень недовольна. Её гнев обрушился на вас, на вашего настоящего сира или на вас обоих. В любом случае ваша преследовательница получает +2 к сложности, чтобы удержаться от Безумия в вашем присутствии. Кроме того, она вполне может активно стараться опорочить или уничтожить вас."
    }
   ]
  },
  "uppity": {
   "name": {
    "en": "Uppity",
    "ru": "Выскочка"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    2
   ],
   "short": {
    "en": "Your bragging made enemies: +2 Social difficulty with them.",
    "ru": "Хвастовство нажило вам врагов: +2 к сложности Социальных бросков с ними."
   },
   "text": [
    {
     "en": "You are proud of your new status in the Sect — so proud that you’ve shot your mouth off to other Kindred and made some enemies. Wiser vampires laugh at you and chalk your rudeness up to youth, but others find you arrogant and insulting. These enemies will take action to embarrass or harm you. Furthermore, you are at +2 difficulty on all Social rolls against any vampires you have alienated through your yammering — and you may not know who they are.",
     "ru": "Вы гордитесь своим новым положением в Секте — так гордитесь, что наговорили лишнего другим Сородичам и нажили врагов. Вампиры помудрее смеются над вами и списывают грубость на молодость, но другие считают вас наглым и оскорбительным. Эти враги будут стараться опозорить вас или навредить. Кроме того, вы получаете +2 к сложности всех Социальных бросков против вампиров, которых оттолкнули своей болтовнёй, — и можете даже не знать, кто они."
    },
    {
     "en": "At Storyteller discretion, you may also be required to make a Willpower roll (difficulty 6) to keep your mouth shut any time the opportunity presents itself for you to brag about your pack, your Clan, or your status.",
     "ru": "На усмотрение Рассказчика вам также может понадобиться бросок Силы Воли (сложность 6), чтобы держать язык за зубами всякий раз, когда подворачивается случай похвастаться своей стаей, Кланом или положением."
    }
   ]
  },
  "disgrace-to-the-blood": {
   "name": {
    "en": "Disgrace to the Blood",
    "ru": "Позор крови"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "Your sire calls your Embrace a mistake, in public.",
    "ru": "Ваш сир публично называет ваше Становление ошибкой."
   },
   "text": [
    {
     "en": "Your sire regards the fact that he Embraced you to be a titanic mistake, and has let everyone know it. You are mocked at gatherings, taunted by your peers, and actively despised by the one who should be giving you guidance. Any request or petition you make is likely to be looked down upon by friends of your sire, and your achievements are likely to be discounted.",
     "ru": "Ваш сир считает ваше Становление колоссальной ошибкой и всем дал это понять. Над вами смеются на собраниях, сверстники вас дразнят, а тот, кто должен был вас наставлять, открыто вас презирает. Друзья вашего сира, скорее всего, будут свысока смотреть на любые ваши просьбы и прошения, а ваши достижения — преуменьшать."
    }
   ]
  },
  "former-prince": {
   "name": {
    "en": "Former Prince",
    "ru": "Бывший Князь"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "A deposed Prince, watched warily. Camarilla only.",
    "ru": "Свергнутый Князь, за которым настороженно следят. Только Камарилья."
   },
   "text": [
    {
     "en": "Once, you held near-absolute power in a city, but those nights are gone now. Perhaps you stepped down, perhaps you were deposed, or perhaps your city fell to the Sabbat; it matters little in your reduced state. What does matter is that the Prince in the city where you now dwell is aware of your prior employment, and has concerns that you might be trying to make a comeback. The machinery of the Camarilla in the city where you now make your home is subtly stacked against you, and if the Prince sees an opportunity to get rid of you he just might take it. This Flaw can only be taken by Camarilla vampires.",
     "ru": "Когда-то у вас была почти абсолютная власть над городом, но те ночи прошли. Может, вы ушли сами, может, вас свергли, а может, ваш город пал перед Шабашем — в вашем нынешнем положении это мало что значит. Важно то, что Князь города, где вы теперь живёте, знает о вашем прошлом и опасается, что вы попытаетесь вернуться к власти. Механизм Камарильи в вашем новом городе исподволь настроен против вас, и если Князь увидит возможность от вас избавиться, он вполне может ею воспользоваться. Этот Недостаток могут взять только вампиры Камарильи."
    }
   ],
   "req": {
    "sects": [
     "camarilla"
    ]
   }
  },
  "hunted-like-a-dog": {
   "name": {
    "en": "Hunted Like a Dog",
    "ru": "Затравленный"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "Another Sect or group wants you exterminated.",
    "ru": "Другая Секта или группа хочет вас уничтожить."
   },
   "text": [
    {
     "en": "Another Sect or group of vampires has decided that you’re a target for extermination, and pursues you relentlessly. On the bright side, the enemies of your enemy may well wish to help you out, potentially garnering you allies.",
     "ru": "Другая Секта или группа вампиров решила вас истребить и неотступно вас преследует. С другой стороны, враги вашего врага вполне могут захотеть вам помочь и стать вашими союзниками."
    }
   ]
  },
  "narc": {
   "name": {
    "en": "Narc",
    "ru": "Стукач"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "Known as an informer: +1 Social difficulty with those who disagree with you.",
    "ru": "Известный доносчик: +1 к сложности Социальных бросков с теми, кто не согласен с вами."
   },
   "text": [
    {
     "en": "You are known to be a snitch, an informer firmly planted in the pocket of the vampires in charge. Those on whom you might yet inform loathe you as a result, feeding you misinformation when they can in an attempt to discredit you. Given the opportunity, they might do you mischief. Regardless, your reputation as a weasel precedes you, putting you at +1 difficulty on all Social rolls against those who don’t agree with your politics.",
     "ru": "Все знают, что вы стукач, доносчик, который прочно сидит в кармане у вампиров, стоящих у власти. Те, на кого вы ещё можете донести, ненавидят вас и при случае подсовывают ложные сведения, чтобы вас опорочить. Дай им возможность — они и навредить вам могут. Как бы то ни было, репутация пройдохи бежит впереди вас и даёт +1 к сложности всех Социальных бросков против тех, кто не разделяет ваших политических взглядов."
    }
   ]
  },
  "sleeping-with-the-enemy": {
   "name": {
    "en": "Sleeping With the Enemy",
    "ru": "В постели с врагом"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    3
   ],
   "short": {
    "en": "An intimate tie with someone on the other side.",
    "ru": "Близкая связь с кем-то по другую сторону."
   },
   "text": [
    {
     "en": "You have some sort of intimate connection with a member of an opposing Sect or inimical Clan. You may have a lover, a childe, a friend, or a contact working the other side of the fence, but regardless of politics you retain a friendly (or more than friendly) relationship with your putative foe. Your close ties to someone on the other side would be regarded as treason by your superiors within the Sect, and if you are discovered, the penalty will surely be death.",
     "ru": "У вас близкая связь с членом враждебной Секты или Клана. Это может быть возлюбленный, потомок, друг или связной по ту сторону баррикад, но, несмотря на политику, вы сохраняете дружеские (или более чем дружеские) отношения со своим мнимым врагом. Начальство в Секте сочтёт ваши близкие связи с кем-то с другой стороны изменой, и если вас раскроют, наказанием наверняка будет смерть."
    }
   ]
  },
  "clan-enmity": {
   "name": {
    "en": "Clan Enmity",
    "ru": "Вражда Клана"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "One Clan wants you dead: +2 Social difficulty with them.",
    "ru": "Один Клан хочет вашей смерти: +2 к сложности Социальных бросков с ним."
   },
   "text": [
    {
     "en": "One Clan in particular wants you dead. You have offended the entire Clan, from elders to neonates, and as a result every member of that bloodline wants your head on a plate. The effects of the Flaw may manifest as anything from very public snubs and insults to actual attempts on your unlife. You are also at +2 difficulty on all Social rolls relating to members of the Clan in question.",
     "ru": "Один определённый Клан хочет вашей смерти. Вы оскорбили весь Клан, от старейшин до неонатов, и теперь каждый его член жаждет получить вашу голову на блюде. Последствия этого Недостатка могут быть любыми — от громких публичных унижений и оскорблений до настоящих покушений на вашу не-жизнь. Кроме того, вы получаете +2 к сложности всех Социальных бросков, связанных с членами этого Клана."
    }
   ]
  },
  "loathsome-regnant": {
   "name": {
    "en": "Loathsome Regnant",
    "ru": "Жестокий регнант"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "Blood bound to a cruel master. Not for Sabbat.",
    "ru": "Вы под Узами жестокого господина. Не для Шабаша."
   },
   "text": [
    {
     "en": "Not only are you blood bound, but you are also in thrall to a vampire who mistreats you hideously. Perhaps you are publicly abused or humiliated; perhaps your master forces you to commit unspeakable acts for him. In any case, existence under the bond is a never-ending nightmare, with your regnant serving to conduct the symphony of malice. Sabbat vampires cannot take this Flaw.",
     "ru": "Вы не просто связаны Узами Крови — вы в рабстве у вампира, который чудовищно с вами обращается. Может, он прилюдно издевается над вами и унижает; может, заставляет совершать ради него немыслимые поступки. В любом случае существование под Узами — нескончаемый кошмар, и ваш регнант дирижирует этой симфонией злобы. Вампиры Шабаша не могут взять этот Недостаток."
    }
   ],
   "req": {
    "notSects": [
     "sabbat"
    ]
   }
  },
  "overextended": {
   "name": {
    "en": "Overextended",
    "ru": "Не по силам"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "Too many retainers or too much influence; rivals cut you back.",
    "ru": "Слишком много слуг или влияния; соперники вас урезают."
   },
   "text": [
    {
     "en": "You’ve got your fingers in too many pies, and people are starting to notice. You have too many ghouls, too many retainers, or too much influence, which means that a lot of people have a vested interest in trimming back your operations. These enemies take every opportunity to reduce your power and influence, and if that means lying, cheating, or killing, so be it. Furthermore, your enemies block every attempt you make to move into new areas of control. You’re boxed in, and the box is getting smaller.",
     "ru": "Вы запустили руки в слишком много дел, и люди начинают это замечать. У вас слишком много гулей, слишком много слуг или слишком много влияния, а значит, многие заинтересованы в том, чтобы урезать ваши дела. Эти враги пользуются любой возможностью уменьшить вашу власть и влияние, и если для этого нужно лгать, жульничать или убивать — так тому и быть. Кроме того, враги пресекают любые ваши попытки влезть в новые сферы. Вас загнали в угол, и угол становится всё теснее."
    }
   ]
  },
  "probationary-sect-member": {
   "name": {
    "en": "Probationary Sect Member",
    "ru": "На испытательном сроке"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    4
   ],
   "short": {
    "en": "A defector who still has much to prove.",
    "ru": "Перебежчик, которому ещё многое нужно доказать."
   },
   "text": [
    {
     "en": "You are a defector. You turned traitor to the Camarilla, Sabbat, or other Sect, and you still have much to prove before you are accepted by the Kindred you have defected to. Other vampires treat you with distrust and even hostility, and your reputation might even sully those whom you regularly associate with.",
     "ru": "Вы перебежчик. Вы предали Камарилью, Шабаш или другую Секту, и вам ещё многое нужно доказать, прежде чем Сородичи, к которым вы перешли, примут вас. Другие вампиры относятся к вам с недоверием и даже враждебностью, а ваша репутация может бросать тень и на тех, с кем вы часто общаетесь."
    }
   ]
  },
  "blood-hunted": {
   "name": {
    "en": "Blood Hunted",
    "ru": "Под Охотой Крови"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    4,
    6
   ],
   "short": {
    "en": "Under a blood hunt: your city (4) or the whole Camarilla (6). Camarilla only.",
    "ru": "На вас объявлена Охота Крови: в вашем городе (4) или по всей Камарилье (6). Только Камарилья."
   },
   "text": [
    {
     "en": "You have been made the target of a blood hunt, and for you to return to your home city is death. For four points, this Flaw means that only your home city is off-limits to you. For six, it means that the entire Camarilla is howling for your vitae. This Flaw can only be taken by Camarilla vampires.",
     "ru": "На вас объявлена Охота Крови, и возвращение в родной город для вас — смерть. За четыре очка этот Недостаток означает, что для вас закрыт только родной город. За шесть — что всей Камарилье не терпится заполучить вашу витэ. Этот Недостаток могут взять только вампиры Камарильи."
    }
   ],
   "req": {
    "sects": [
     "camarilla"
    ]
   }
  },
  "laughingstock": {
   "name": {
    "en": "Laughingstock",
    "ru": "Посмешище"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    5
   ],
   "short": {
    "en": "The Harpies’ favorite target. Camarilla only.",
    "ru": "Любимая мишень Гарпий. Только Камарилья."
   },
   "text": [
    {
     "en": "Somehow you’ve drawn the scorn of the local Harpies, who make you their favorite target. You are at a +2 difficulty on all Social rolls in Elysium and a +1 anywhere else in the city. In addition, you are at +2 difficulty to use Intimidation or any Dominate powers on anyone who has heard the stories mocking you. This Flaw can only be taken by Camarilla vampires.",
     "ru": "Вы каким-то образом навлекли на себя презрение местных Гарпий, и они сделали вас любимой мишенью. Вы получаете +2 к сложности всех Социальных бросков в Элизиуме и +1 в любом другом месте города. Кроме того, вы получаете +2 к сложности Запугивания и любых сил Доминирования против всех, кто слышал насмешливые истории о вас. Этот Недостаток могут взять только вампиры Камарильи."
    }
   ],
   "req": {
    "sects": [
     "camarilla"
    ]
   }
  },
  "red-list": {
   "name": {
    "en": "Red List",
    "ru": "Красный Список"
   },
   "kind": "flaw",
   "cat": "social",
   "cost": [
    7
   ],
   "short": {
    "en": "On (or close to) the Camarilla’s Red List.",
    "ru": "Вы в Красном Списке Камарильи (или вот-вот там окажетесь)."
   },
   "text": [
    {
     "en": "You are either being considered for or are already on the dreaded Red List, the registry of those vampires the Camarilla most wants extinguished. Any Camarilla vampire will either attack you on sight or, more likely, call in for a great deal of help.",
     "ru": "Вас либо рассматривают для внесения в страшный Красный Список — перечень вампиров, которых Камарилья больше всего хочет уничтожить, — либо уже туда внесли. Любой вампир Камарильи либо нападёт на вас на месте, либо, что вероятнее, позовёт на подмогу как можно больше союзников."
    }
   ]
  },
  "deceptive-aura": {
   "name": {
    "en": "Deceptive Aura",
    "ru": "Обманчивая аура"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "Your aura reads as mortal.",
    "ru": "Ваша аура выглядит как аура смертного."
   },
   "text": [
    {
     "en": "Your aura is unnaturally bright and colorful for a vampire. You register as a mortal on all attempts to read your aura.",
     "ru": "Ваша аура необычно яркая и красочная для вампира. При любых попытках прочесть вашу ауру вы выглядите как смертный."
    }
   ]
  },
  "healing-touch": {
   "name": {
    "en": "Healing Touch",
    "ru": "Исцеляющее касание"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "Close bite wounds with a touch.",
    "ru": "Закрываете следы укуса одним прикосновением."
   },
   "text": [
    {
     "en": "Normally vampires can only seal the wounds they inflict from feeding by licking them. With but a touch, you can achieve the same effect, closing the puncture wounds left by drinking blood.",
     "ru": "Обычно вампиры могут закрыть раны, оставленные при кормлении, только зализав их. Вам для этого достаточно прикосновения: одним касанием вы закрываете проколы, оставшиеся после того, как вы пили кровь."
    }
   ]
  },
  "inoffensive-to-animals": {
   "name": {
    "en": "Inoffensive to Animals",
    "ru": "Друг животных"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "Animals don’t flee from you.",
    "ru": "Животные не бегут от вас."
   },
   "text": [
    {
     "en": "With rare exceptions, animals usually despise the Kindred. Some flee, others attack, but all dislike being in the presence of a vampire. You have no such problem. Animals may not enjoy being in your company, but they don’t actively flee from you.",
     "ru": "За редкими исключениями животные терпеть не могут Сородичей. Одни убегают, другие нападают, но всем им неприятно находиться рядом с вампиром. У вас такой проблемы нет. Животным может и не нравиться ваше общество, но они не стремятся от вас сбежать."
    }
   ]
  },
  "medium": {
   "name": {
    "en": "Medium",
    "ru": "Медиум"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    2
   ],
   "short": {
    "en": "Sense and speak with ghosts; −2 difficulty on Awareness rolls about spirits.",
    "ru": "Чувствуете призраков и говорите с ними; −2 к сложности Восприимчивости с духами."
   },
   "text": [
    {
     "en": "You possess the natural affinity to sense and hear spirits, ghosts, and shades. Though you cannot see them, you can sense them, speak to them and, through pleading or cajoling, draw them to your presence. You may call upon them for aid or advice, but there will always be a price. Also, your difficulty is reduced by two for all Awareness rolls involving the spirits of the dead.",
     "ru": "У вас природная способность чувствовать и слышать духов, призраков и тени. Вы не видите их, но можете ощущать их, говорить с ними и мольбами или уговорами притягивать к себе. Вы можете просить у них помощи или совета, но за это всегда придётся платить. Кроме того, сложность всех бросков Восприимчивости, связанных с духами мёртвых, для вас снижается на два."
    }
   ]
  },
  "magic-resistance": {
   "name": {
    "en": "Magic Resistance",
    "ru": "Сопротивление магии"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    2
   ],
   "short": {
    "en": "+2 difficulty for magic aimed at you; you can never learn magical Disciplines.",
    "ru": "+2 к сложности магии против вас; вы никогда не освоите магические Дисциплины."
   },
   "text": [
    {
     "en": "You have an inherent resistance to the rituals of the Tremere and the spells of the mages of other Clans. The difficulty of all such magic, both malicious and beneficent, is two higher when directed at you. You may never learn magical Disciplines such as Thaumaturgy and Necromancy.",
     "ru": "У вас врождённая устойчивость к ритуалам Тремеров и заклинаниям магов других Кланов. Сложность любой такой магии, и вредоносной, и благотворной, направленной на вас, повышается на два. Вы никогда не сможете изучить магические Дисциплины, такие как Тауматургия и Некромантия."
    }
   ],
   "req": {
    "noDiscs": [
     "thaumaturgy",
     "necromancy",
     "assamite_sorcery",
     "koldunic_sorcery"
    ]
   }
  },
  "hidden-diablerie": {
   "name": {
    "en": "Hidden Diablerie",
    "ru": "Скрытая диаблери"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "Diablerie leaves no black streaks in your aura.",
    "ru": "Диаблери не оставляет чёрных прожилок в вашей ауре."
   },
   "text": [
    {
     "en": "The tell-tale black streaks of diablerie do not manifest in your aura.",
     "ru": "Предательские чёрные прожилки диаблери не появляются в вашей ауре."
    }
   ]
  },
  "lucky": {
   "name": {
    "en": "Lucky",
    "ru": "Везунчик"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "Repeat three failed rolls per story.",
    "ru": "Перебрасываете три проваленных броска за историю."
   },
   "text": [
    {
     "en": "You were born lucky — or else the Devil looks after his own. Either way, you may repeat any three failed rolls per story, including botches, but you may try only once per failed roll.",
     "ru": "Вы родились в рубашке — или же дьявол присматривает за своими. Так или иначе, за историю вы можете перебросить любые три неудачных броска, включая провалы, но каждый неудачный бросок можно перебросить только один раз."
    }
   ]
  },
  "oracular-ability": {
   "name": {
    "en": "Oracular Ability",
    "ru": "Дар прорицания"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "Read omens: Perception + Awareness to see them, Intelligence + Occult to interpret.",
    "ru": "Читаете знамения: Восприятие + Восприимчивость, чтобы увидеть, Интеллект + Оккультные Знания, чтобы истолковать."
   },
   "text": [
    {
     "en": "You can see and interpret signs and omens. You are able to draw advice from these omens, for they provide hints of the future and warnings of the present. When the Storyteller feels that you are in position to see an omen, you will be required to make a Perception + Awareness roll, with the difficulty relative to how well the omen is concealed. If successful, you may then roll Intelligence + Occult to interpret what you have seen; the difficulty is again relative to the complexity of the omen.",
     "ru": "Вы умеете видеть и толковать знаки и знамения. Вы можете извлекать из них советы: они дают намёки на будущее и предостерегают о настоящем. Когда Рассказчик решит, что вы можете заметить знамение, вам нужно сделать бросок Восприятие + Восприимчивость; сложность зависит от того, насколько знамение скрыто. При успехе можно бросить Интеллект + Оккультные Знания, чтобы истолковать увиденное; сложность снова зависит от того, насколько знамение запутано."
    }
   ]
  },
  "spirit-mentor": {
   "name": {
    "en": "Spirit Mentor",
    "ru": "Дух-наставник"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "A ghostly guide who helps in need.",
    "ru": "Призрачный проводник, который помогает в трудную минуту."
   },
   "text": [
    {
     "en": "You have a ghostly companion and guide. The identity and exact powers of this spirit are up to the Storyteller, but it can be called upon in difficult situations for help and guidance.",
     "ru": "У вас есть призрачный спутник и проводник. Кто этот дух и каковы его силы, решает Рассказчик, но в трудных ситуациях к нему можно обратиться за помощью и советом."
    }
   ]
  },
  "true-love": {
   "name": {
    "en": "True Love",
    "ru": "Истинная любовь"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    4
   ],
   "short": {
    "en": "A mortal love: one automatic success on Willpower rolls.",
    "ru": "Любимый смертный: один автоматический успех в бросках Силы Воли."
   },
   "text": [
    {
     "en": "You have discovered, perhaps too late, a true love. He or she is mortal, but is the center of your existence, and inspires you to keep going in a world of darkness and despair. Whenever you suffer, the thought of your true love gives you the strength to persevere. This Merit grants you one automatic success on all Willpower rolls, which can be negated only by a botch die. This can be a great gift but also a hindrance, for your true love may require protection and occasionally rescue.",
     "ru": "Вы нашли — возможно, слишком поздно — истинную любовь. Он или она смертен, но стал центром вашего существования и даёт вам силы жить дальше в мире тьмы и отчаяния. Когда вы страдаете, мысль о любимом даёт вам силы выстоять. Это Достоинство даёт один автоматический успех во всех бросках Силы Воли, который может отменить только кость провала. Это может быть великим даром, но и помехой: вашего любимого может понадобиться защищать, а то и спасать."
    }
   ]
  },
  "additional-discipline": {
   "name": {
    "en": "Additional Discipline",
    "ru": "Дополнительная Дисциплина"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    5
   ],
   "short": {
    "en": "One more Discipline counts as a Clan Discipline. Not for Caitiff.",
    "ru": "Ещё одна Дисциплина считается клановой. Не для Каитиффов."
   },
   "text": [
    {
     "en": "You can take one additional Discipline (Storyteller discretion) as if it were a Clan Discipline. All costs to learn that Discipline are paid out as if it were native to your Clan. A character cannot take this Merit more than once, and Caitiff vampires cannot take this Merit.",
     "ru": "Вы можете взять одну дополнительную Дисциплину (на усмотрение Рассказчика), как если бы она была клановой. Все затраты на её изучение оплачиваются так, будто она родная для вашего Клана. Персонаж не может взять это Достоинство больше одного раза, и Каитиффы не могут его взять."
    }
   ],
   "req": {
    "noAnyClan": true,
    "pickDisc": true
   }
  },
  "unbondable": {
   "name": {
    "en": "Unbondable",
    "ru": "Неподвластный Узам"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    5
   ],
   "short": {
    "en": "Immune to the blood bond. Not for Tremere.",
    "ru": "Узы Крови на вас не действуют. Не для Тремеров."
   },
   "text": [
    {
     "en": "You are immune to being blood bound. Tremere cannot take this Merit.",
     "ru": "Вас невозможно связать Узами Крови. Тремеры не могут взять это Достоинство."
    }
   ],
   "req": {
    "notClans": [
     "tremere",
     "tremere-antitribu",
     "telyavelic-tremere"
    ]
   }
  },
  "nine-lives": {
   "name": {
    "en": "Nine Lives",
    "ru": "Девять жизней"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    6
   ],
   "short": {
    "en": "Reroll a roll that would kill you, up to nine times.",
    "ru": "Перебрасываете бросок, который убил бы вас, до девяти раз."
   },
   "text": [
    {
     "en": "Fate has granted you the opportunity to come as close to Final Death as anyone can get and still survive. When a roll occurs that would result in your death, the roll is made again. If the next roll succeeds, then you live — and one of your nine lives is used up. If that subsequent roll fails, then another reroll is made, until either a successful roll occurs or your nine lives are used up. The Storyteller should keep careful count of how many lives the character has remaining.",
     "ru": "Судьба позволила вам подойти к Окончательной Смерти так близко, как только возможно, и всё же выжить. Когда выпадает бросок, который привёл бы к вашей гибели, его повторяют. Если следующий бросок успешен, вы живы — и одна из девяти жизней потрачена. Если и он неудачен, бросают снова, пока не будет успеха или пока не закончатся все девять жизней. Рассказчику стоит внимательно считать, сколько жизней у персонажа осталось."
    }
   ]
  },
  "true-faith": {
   "name": {
    "en": "True Faith",
    "ru": "Истинная Вера"
   },
   "kind": "merit",
   "cat": "supernatural",
   "cost": [
    7
   ],
   "short": {
    "en": "One point of True Faith. Needs Humanity 9.",
    "ru": "Один пункт Истинной Веры. Нужна Человечность 9."
   },
   "text": [
    {
     "en": "You have a deep-seated faith in and love for God, or whatever name you choose to call the Almighty. You begin the game with one point of True Faith; this Trait adds one die per point to all Willpower and Virtue rolls. You must have a Humanity of 9 or higher to choose this Merit, and if you lose even a single point, all your Faith points are lost and may be regained only when the lost Humanity is recovered. Individuals with True Faith are capable of performing magical acts akin to miracles, but the exact nature of those acts are up to the Storyteller.",
     "ru": "Вы глубоко веруете в Бога и любите Его, как бы вы ни называли Всевышнего. Вы начинаете игру с одним пунктом Истинной Веры; за каждый пункт эта Характеристика добавляет один кубик ко всем броскам Силы Воли и Добродетелей. Чтобы выбрать это Достоинство, ваша Человечность должна быть не ниже 9, и если вы потеряете хотя бы один пункт, то лишитесь всех пунктов Веры и сможете вернуть их, лишь восстановив утраченную Человечность. Обладающие Истинной Верой способны творить магию, подобную чудесам, но какую именно — решает Рассказчик."
    }
   ],
   "req": {
    "min": {
     "hum": 9
    },
    "humanity": true
   }
  },
  "cast-no-reflection": {
   "name": {
    "en": "Cast No Reflection",
    "ru": "Нет отражения"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "No reflection in mirrors (as with the Lasombra).",
    "ru": "Вы не отражаетесь в зеркалах (как Ласомбра)."
   },
   "text": [
    {
     "en": "You actually cast no reflection, just like the vampires of legend. This can have a detrimental effect when trying to pass as a human. Vampires of Clan Lasombra automatically have this Flaw (and you may be mistaken for one of them if you possess this).",
     "ru": "Вы действительно не отбрасываете отражения, как вампиры из легенд. Это может сильно мешать, когда вы пытаетесь сойти за человека. У вампиров Клана Ласомбра этот Недостаток есть автоматически (и, обладая им, вы можете сойти за одного из них)."
    }
   ],
   "req": {
    "clanHas": [
     "lasombra",
     "lasombra-antitribu"
    ]
   }
  },
  "cold-breeze": {
   "name": {
    "en": "Cold Breeze",
    "ru": "Холодный ветер"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "A chill wind follows you: +1 Social difficulty with mortals.",
    "ru": "За вами следует холодный ветер: +1 к сложности Социальных бросков со смертными."
   },
   "text": [
    {
     "en": "A chill wind follows you everywhere you go. While it may make for dramatic entrances, this effect also discomfits mortals (+1 difficulty on all appropriate Social rolls) and marks you as obviously supernatural. Cold winds sweeping through executive offices or crowded nightclubs can raise all sorts of questions.",
     "ru": "Куда бы вы ни шли, за вами следует холодный ветер. Он может обеспечить эффектное появление, но и смущает смертных (+1 к сложности всех подходящих Социальных бросков), и явно выдаёт в вас сверхъестественное существо. Холодные порывы, проносящиеся по кабинетам руководства или переполненным ночным клубам, вызывают массу вопросов."
    }
   ]
  },
  "repulsed-by-garlic": {
   "name": {
    "en": "Repulsed by Garlic",
    "ru": "Отвращение к чесноку"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "Willpower roll to stay near garlic.",
    "ru": "Бросок Силы Воли, чтобы оставаться рядом с чесноком."
   },
   "text": [
    {
     "en": "You cannot abide garlic, and the smallest whiff of its scent will drive you from a room unless you make a successful Willpower roll (difficulty based on the strength of the odor).",
     "ru": "Вы не выносите чеснока, и малейший его запах выгонит вас из комнаты, если вы не преуспеете в броске Силы Воли (сложность зависит от силы запаха)."
    }
   ]
  },
  "touch-of-frost": {
   "name": {
    "en": "Touch of Frost",
    "ru": "Касание инея"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    1
   ],
   "short": {
    "en": "Plants wither near you; your touch is icy.",
    "ru": "Растения вянут рядом с вами; ваше прикосновение ледяное."
   },
   "text": [
    {
     "en": "Plants wither as you approach and die at your touch. Your touch leeches heat from living beings, as though you were made of ice.",
     "ru": "Растения вянут при вашем приближении и гибнут от вашего прикосновения. Ваше прикосновение вытягивает тепло из живых существ, словно вы сделаны изо льда."
    }
   ]
  },
  "cursed": {
   "name": {
    "en": "Cursed",
    "ru": "Проклятие"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    1,
    2,
    3,
    4,
    5
   ],
   "short": {
    "en": "A supernatural curse; the cost depends on its strength.",
    "ru": "Сверхъестественное проклятие; цена зависит от его силы."
   },
   "text": [
    {
     "en": "You are the recipient of a supernatural curse. The strength and pervasiveness of the curse depend upon how many points you wish to incur. Examples follow:",
     "ru": "На вас лежит сверхъестественное проклятие. Его сила и размах зависят от того, сколько очков вы готовы взять. Примеры:"
    }
   ],
   "list": [
    {
     "en": "If you pass on a secret you were entrusted with, your betrayal will come back to harm you in some way. (1 pt.)",
     "ru": "Если вы выдадите доверенную вам тайну, предательство так или иначе обернётся против вас. (1 очко)"
    },
    {
     "en": "You stutter uncontrollably when you try to describe what you have seen or heard. (2 pts.)",
     "ru": "Вы неудержимо заикаетесь, пытаясь описать то, что видели или слышали. (2 очка)"
    },
    {
     "en": "Tools break or malfunction when you try to use them. (3 pts.)",
     "ru": "Инструменты ломаются или отказывают, когда вы пытаетесь ими пользоваться. (3 очка)"
    },
    {
     "en": "You are doomed to make enemies of those whom you most love or admire. (4 pts.)",
     "ru": "Вам суждено наживать врагов среди тех, кого вы больше всего любите или кем восхищаетесь. (4 очка)"
    },
    {
     "en": "Every one of your accomplishments or triumphs will eventually become soiled or fail in some way. (5 pts.)",
     "ru": "Каждое ваше достижение или победа в конце концов будет запятнано или обернётся неудачей. (5 очков)"
    }
   ]
  },
  "beacon-of-the-unholy": {
   "name": {
    "en": "Beacon of the Unholy",
    "ru": "Печать нечестивости"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    2
   ],
   "short": {
    "en": "Clergy and the devout sense your evil.",
    "ru": "Священники и верующие чувствуют ваше зло."
   },
   "text": [
    {
     "en": "You radiate palpable evil. Clergy and devout mortals know instinctively that there is something horribly wrong with you, and react accordingly.",
     "ru": "От вас исходит ощутимое зло. Священники и набожные смертные инстинктивно чувствуют, что с вами что-то ужасно не так, и ведут себя соответственно."
    }
   ]
  },
  "deathsight": {
   "name": {
    "en": "Deathsight",
    "ru": "Взгляд смерти"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    2
   ],
   "short": {
    "en": "You see the world as rotting: +2 Perception difficulty, +1 Social difficulty.",
    "ru": "Мир кажется вам гниющим: +2 к сложности Восприятия, +1 к Социальным броскам."
   },
   "text": [
    {
     "en": "Everything appears rotted and decayed to you. The world appears to you as a corpse; mortals look diseased or skeletal, buildings seem decrepit, and your fellow Kindred seem to be walking, moldering cadavers. You are at -2 difficulty to resist all rolls based on Appearance, but by the same token you are at +2 difficulty on all Perception-based rolls. In addition, you find social interaction difficult and are at +1 difficulty on all Social-based rolls.",
     "ru": "Всё вокруг кажется вам сгнившим и разложившимся. Мир предстаёт трупом: смертные выглядят больными или похожими на скелеты, здания — ветхими, а другие Сородичи — ходячими гниющими мертвецами. Вы получаете −2 к сложности сопротивления всем броскам, основанным на Внешности, но зато +2 к сложности всех бросков, основанных на Восприятии. Кроме того, общение даётся вам с трудом, и вы получаете +1 к сложности всех Социальных бросков."
    }
   ]
  },
  "eerie-presence": {
   "name": {
    "en": "Eerie Presence",
    "ru": "Жуткое присутствие"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    2
   ],
   "short": {
    "en": "Mortals feel uneasy around you: +2 social difficulty with them.",
    "ru": "Смертным рядом с вами не по себе: +2 к сложности бросков общения с ними."
   },
   "text": [
    {
     "en": "Mortals have an unconscious awareness of your undead nature, which makes them anxious and ill at ease in your presence. Because of this, difficulties of all rolls relating to social interaction with mortals are increased by two.",
     "ru": "Смертные бессознательно ощущают вашу не-мёртвую природу, и рядом с вами им тревожно и не по себе. Поэтому сложность всех бросков, связанных с общением со смертными, повышается на два."
    }
   ]
  },
  "lord-of-the-flies": {
   "name": {
    "en": "Lord of the Flies",
    "ru": "Повелитель мух"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    2
   ],
   "short": {
    "en": "Flies swarm around you: +2 Stealth difficulty.",
    "ru": "Вокруг вас вьются мухи: +2 к сложности Скрытности."
   },
   "text": [
    {
     "en": "Buzzing harbingers of decay swirl around you everywhere. Their constant presence makes it difficult for you to interact socially (+1 difficulty when appropriate) and nearly impossible to sneak up on someone or hide effectively. The buzzing of the flies inevitably gives you away — all Stealth rolls are at +2 difficulty.",
     "ru": "Повсюду вокруг вас вьются жужжащие вестники разложения. Их постоянное присутствие мешает общению (+1 к сложности, где уместно) и почти не даёт подкрасться к кому-то или как следует спрятаться. Жужжание мух неизбежно вас выдаёт — все броски Скрытности получают +2 к сложности."
    }
   ]
  },
  "cant-cross-running-water": {
   "name": {
    "en": "Can’t Cross Running Water",
    "ru": "Проточная вода"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "You cannot cross running water unless 15 meters above it.",
    "ru": "Не можете пересечь проточную воду, если вы не в 15 метрах над ней."
   },
   "text": [
    {
     "en": "You believe in the old folklore, and cannot cross running water unless you are at least 15 meters above it. Running water is considered to be any body of water at least half a meter wide in any direction and not completely stagnant.",
     "ru": "Вы верите старым поверьям и не можете пересечь проточную воду, если не находитесь хотя бы в 15 метрах над ней. Проточной водой считается любой водоём шириной хотя бы полметра в любом направлении, если вода в нём не совсем стоячая."
    }
   ]
  },
  "haunted": {
   "name": {
    "en": "Haunted",
    "ru": "Преследуемый призраком"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "An angry spirit torments you.",
    "ru": "Вас мучает злой дух."
   },
   "text": [
    {
     "en": "You are haunted by an angry and tormented spirit, most likely one of your first victims. This spirit actively attempts to hinder you, especially when feeding, and does its utmost to vent its anguish upon you and anyone in your presence. The Storyteller determines the exact nature of the spirit, its powers, and whether or not it can eventually be laid to rest.",
     "ru": "Вас преследует злой и измученный дух — скорее всего, одной из ваших первых жертв. Этот дух всячески старается вам мешать, особенно во время кормления, и изо всех сил вымещает свою муку на вас и на всех, кто рядом. Природу духа, его силы и то, можно ли его в конце концов упокоить, определяет Рассказчик."
    }
   ]
  },
  "repelled-by-crosses": {
   "name": {
    "en": "Repelled by Crosses",
    "ru": "Страх перед крестом"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    3
   ],
   "short": {
    "en": "Willpower roll (difficulty 9) or flee from a cross.",
    "ru": "Бросок Силы Воли (сложность 9), иначе бежите от креста."
   },
   "text": [
    {
     "en": "You are repelled by the sight of ordinary crosses, believing them to be symbols of holy might. When confronted by a cross, you must make a Willpower roll (difficulty 9) or flee from the symbol for the duration of the scene. If you botch the roll, not only must you attempt to flee, but the touch of the cross can cause aggravated damage (one health level of damage per turn that the cross touches your skin). This damage cannot be soaked, even if the vampire possesses Fortitude.",
     "ru": "Вид обычного креста отталкивает вас: вы верите, что это символ святой силы. Столкнувшись с крестом, вы должны сделать бросок Силы Воли (сложность 9), иначе до конца сцены бежите от этого символа. При провале броска вы не только пытаетесь бежать — прикосновение креста может нанести вам аггравированный урон (один уровень здоровья за каждый ход, пока крест касается вашей кожи). Этот урон нельзя поглотить, даже если у вампира есть Стойкость."
    }
   ]
  },
  "grip-of-the-damned": {
   "name": {
    "en": "Grip of the Damned",
    "ru": "Хватка проклятых"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    4
   ],
   "short": {
    "en": "Your victims struggle and scream. Not for Giovanni.",
    "ru": "Ваши жертвы бьются и кричат. Не для Джованни."
   },
   "text": [
    {
     "en": "There is no ecstasy in your Embrace — only terror and pain. Mortals upon whom you feed struggle and shriek while you attempt to feed, requiring you to grapple with them for as long as you wish to take their blood. For vampires with high Humanity, this experience may require a Humanity roll, at the discretion of the Storyteller. Giovanni cannot take this Flaw.",
     "ru": "В вашем Поцелуе нет экстаза — только ужас и боль. Смертные, из которых вы пьёте, бьются и кричат, и вам приходится удерживать их в захвате всё время, пока вы пьёте их кровь. Вампирам с высокой Человечностью такое переживание может стоить броска Человечности — на усмотрение Рассказчика. Джованни не могут взять этот Недостаток."
    }
   ],
   "req": {
    "notClans": [
     "giovanni"
    ]
   }
  },
  "dark-fate": {
   "name": {
    "en": "Dark Fate",
    "ru": "Тёмный рок"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    5
   ],
   "short": {
    "en": "Doomed to a terrible end, and you have visions of it.",
    "ru": "Вам суждено страшное будущее, и вы видите его в видениях."
   },
   "text": [
    {
     "en": "You are doomed to experience Final Death or, worse, suffer eternal agony. No matter what you do, you cannot avoid this terrible fate. At some point during the chronicle, your Dark Fate will come upon you. Even more ghastly is the fact that you occasionally have visions of this fate, and the malaise these images inspire requires an expenditure of a temporary Willpower point to avoid, or else you lose a die from all of your actions for the remainder of the night. It is up to the Storyteller to determine the exact nature of this fate, and when it will occur. This is a difficult Flaw to roleplay; ironically, though it may seem as though it removes all free will, the knowledge of one’s death can be quite liberating.",
     "ru": "Вам суждено встретить Окончательную Смерть или, хуже того, вечные муки. Что бы вы ни делали, вам не избежать этой страшной судьбы. В какой-то момент хроники ваш Тёмный рок вас настигнет. Ещё ужаснее то, что время от времени вы видите эту судьбу в видениях, и чтобы стряхнуть навеянную ими тоску, нужно потратить временный пункт Силы Воли — иначе до конца ночи вы теряете один кубик на все действия. Какова эта судьба и когда она наступит, решает Рассказчик. Этот Недостаток трудно отыгрывать; как ни странно, хотя может показаться, что он лишает свободы воли, знание о собственной смерти может по-настоящему освобождать."
    }
   ]
  },
  "light-sensitive": {
   "name": {
    "en": "Light-Sensitive",
    "ru": "Светочувствительность"
   },
   "kind": "flaw",
   "cat": "supernatural",
   "cost": [
    5
   ],
   "short": {
    "en": "Sunlight does double damage and moonlight hurts. Not for Followers of Set.",
    "ru": "Солнце наносит двойной урон, а лунный свет ранит. Не для Последователей Сета."
   },
   "text": [
    {
     "en": "You are even more sensitive to sunlight than other vampires are. Sunlight causes double normal damage, and the light of the moon can cause lethal damage in a manner similar to the sun, though it must shine directly upon you. Even bright lights hurt your eyes, requiring the use of sunglasses. Followers of Set and related bloodlines cannot take this Flaw, as they already have a worse version of it.",
     "ru": "Вы ещё чувствительнее к солнечному свету, чем другие вампиры. Солнечный свет наносит вам двойной урон, а лунный может наносить летальный урон так же, как солнце, если светит прямо на вас. Даже яркий свет режет вам глаза, поэтому приходится носить тёмные очки. Последователи Сета и родственные им линии крови не могут взять этот Недостаток, потому что у них уже есть его более тяжёлый вариант."
    }
   ],
   "req": {
    "notClans": [
     "followers-of-set",
     "serpents-of-the-light",
     "warrior-setites",
     "tlacique"
    ]
   }
  }
 },
 "ghouls": {
  "intro": [
   {
    "en": "A vampire’s blood has great power — power that can be passed on. Long ago, the Kindred discovered that mortals who drank vampiric blood would become possessed of supernatural abilities and dark appetites. Soon it became common practice for vampires to keep certain favored servants, fattening them on vitae, and blood bonding them in the process. In doing so, they created undying, hellishly loyal servitors — ghouls.",
    "ru": "Кровь вампира обладает огромной силой — и этой силой можно поделиться. Давным-давно Сородичи обнаружили, что смертные, выпившие вампирской крови, обретают сверхъестественные способности и тёмные желания. Вскоре у вампиров вошло в обычай держать при себе избранных слуг, откармливая их витэ и попутно связывая Узами Крови. Так они создали бессмертных, адски преданных прислужников — гулей."
   },
   {
    "en": "Most ghouls exist at the whim of their domitors (masters), serving loyally in exchange for vitae. As they are as susceptible to the blood bond as anyone, ghouls are almost without exception unfailingly devoted to their masters — and if the domitor has more than one ghoul servant, the result may be a jealous struggle between them for the domitor’s favor. A ghoul’s emotions run to extremes with the heady drug of vitae in his veins — such a creature often falls prey to great rages and disturbing cravings. The name “ghouls” was not chosen at random.",
    "ru": "Большинство гулей существует по прихоти своих домиторов (хозяев) и верно служит им в обмен на витэ. Гули так же подвержены Узам Крови, как и все прочие, поэтому почти без исключения беззаветно преданы хозяевам — а если у домитора несколько слуг-гулей, между ними может разгореться ревнивая борьба за его благосклонность. Когда в жилах гуля бурлит пьянящий наркотик витэ, его чувства доходят до крайностей — такое создание часто впадает в страшную ярость и испытывает тревожащие желания. Имя «гули» выбрали не случайно."
   }
  ],
  "typesTitle": {
   "en": "Types of Ghouls",
   "ru": "Виды гулей"
  },
  "types": {
   "vassals": {
    "name": {
     "en": "Vassals",
     "ru": "Вассалы"
    },
    "quote": {
     "en": "“No, you listen to me. I don’t care who you are or who you’re with; the lady asked not to be disturbed. And she isn’t going to be. Capisce?”",
     "ru": "«Нет, это ты меня послушай. Мне плевать, кто ты такой и с кем ты пришёл: дама просила её не беспокоить. И никто её не побеспокоит. Капише?»"
    },
    "text": [
     {
      "en": "When most vampires think of ghouls, they picture the vassal. Many Cainites find it inconceivable to create ghouls for any other purpose; indeed, to most Kindred, any ghouls other than vassals are blasphemies. By and large, vassals are the “normal people” among ghouls. Most of them didn’t ask for their new power or immortality, although few complain too much once the blood bond takes effect. Scant few of them know even a quarter what a neonate does about Kindred society. Somewhere along the line, they were just singled out by something old and powerful, something that wanted another pair of hands. Although a vassal’s supply of vitae is pretty much assured, that’s really all she has to look forward to. In fact, she’d better be on her very best behavior if she wants to keep her liquid strength coming regularly. She also has to come to terms with the fact that she’s in love — truly, passionately, in a way she didn’t think she’d ever feel again after her first love left — with a person who treats her with passing kindness at best and draconian cruelty at worst.",
      "ru": "Когда большинство вампиров думает о гулях, они представляют себе вассала. Многим Каинитам и в голову не приходит создавать гулей для чего-то другого; более того, для большинства Сородичей любые гули, кроме вассалов, — кощунство. В целом вассалы — «нормальные люди» среди гулей. Большинство из них не просили ни новой силы, ни бессмертия, хотя мало кто сильно жалуется, когда начинают действовать Узы Крови. Лишь единицы знают об обществе Сородичей хотя бы четверть того, что знает неонат. Просто однажды их выбрало нечто древнее и могущественное, нечто, чему понадобилась ещё одна пара рук. Витэ вассалу почти гарантирована, но, по правде, больше ему ждать нечего. Более того, ему лучше вести себя безупречно, если он хочет и дальше регулярно получать свою жидкую силу. А ещё ему приходится смириться с тем, что он влюблён — по-настоящему, страстно, так, как думал уже никогда не полюбит после ухода первой любви, — в того, кто в лучшем случае обращается с ним с мимолётной добротой, а в худшем — с драконовской жестокостью."
     },
     {
      "en": "The sad thing is that the great majority of vassals really have no idea what’s going on. They don’t know why they feel the way they do; they don’t know what’s in that miracle drink their new friend gives them. But they’re loyal, if for no other reason than they don’t want the magic to stop. They don’t want to go back to the monochromatic, tasteless lives they knew before. And you know what? Those are the lucky ones. Because once a ghoul’s been dragged to the other side of that mystery, once the Masquerade’s been broken, she exists entirely at the sufferance of her domitor.",
      "ru": "Печальнее всего то, что подавляющее большинство вассалов понятия не имеют, что происходит. Они не знают, почему чувствуют то, что чувствуют, и не знают, что намешано в чудесном напитке, которым их угощает новый друг. Но они преданы — хотя бы потому, что не хотят, чтобы волшебство закончилось. Они не хотят возвращаться к прежней серой, безвкусной жизни. И знаете что? Это ещё счастливчики. Потому что когда гуля протащат на другую сторону этой тайны, когда Маскарад будет нарушен, он существует целиком по милости своего домитора."
     }
    ]
   },
   "independents": {
    "name": {
     "en": "Independents",
     "ru": "Независимые"
    },
    "quote": {
     "en": "“You know just as well as I do that you can’t do everything yourself, or have you forgotten that you’re exclusively nocturnal? Trust me, I’m reliable help, and my price isn’t hard to pay at all.”",
     "ru": "«Ты не хуже меня знаешь, что всё сам не сделаешь. Или ты забыл, что выходишь только по ночам? Поверь, на меня можно положиться, а цену мою заплатить совсем нетрудно»."
    },
    "text": [
     {
      "en": "You think being a junkie is rough? Try doing it when the dealers want to shoot you on sight. An independent’s road is a hard one. Kindred view these masterless ghouls as dangerous and uncontrollable, and a vampire very much mistrusts what he doesn’t control. Usually, the only recourse is to kidnap and kill vampires in order to gain their blood. Others serve vampires as freelance “help,” taking care of particularly nasty daylight problems.",
      "ru": "Думаете, быть наркоманом тяжело? Попробуйте, когда дилеры готовы пристрелить вас на месте. Путь независимого гуля труден. Сородичи считают гулей без хозяина опасными и неуправляемыми, а вампир очень не доверяет тому, чем не управляет. Обычно единственный выход для такого гуля — похищать и убивать вампиров ради их крови. Другие служат вампирам «помощниками» по найму и решают особенно мерзкие дневные проблемы."
     },
     {
      "en": "Independent ghouls come from all places, but they put a bit of distance between themselves and ordinary people. They aren’t pawns; they do what they do deliberately. Usually, they’re orphans: A domitor dies, and his enemies are careless enough to let a servant or two get away. Sometimes the orphan’s been a ghoul for so long that he knows he’ll wither away to old age in a month if he doesn’t get some vitae. Desperation gets a lot of independents started down this road.",
      "ru": "Независимые гули приходят откуда угодно, но держатся несколько в стороне от обычных людей. Они не пешки; они делают то, что делают, сознательно. Обычно это сироты: домитор погибает, а его враги по небрежности упускают одного-двух слуг. Иногда сирота пробыл гулем так долго, что знает: без витэ он за месяц иссохнет от старости. С отчаяния многие независимые и встают на этот путь."
     },
     {
      "en": "Of course, some independents have more complicated stories. Some may have stumbled across Cainite society accidentally, and eventually discovered the power that vitae contains. Others may have been cultists who discovered that there was a variety of blood that worked much better in rituals. Some few might even have been cannibalistic killers who picked an unusually strong victim, and learned the source of that strength. But even without the blood bond, the addiction remains, and only a handful of those who’ve tasted vitae never try to taste it again.",
      "ru": "Конечно, у некоторых независимых история сложнее. Одни могли случайно наткнуться на общество Каинитов и в конце концов открыть, какую силу таит витэ. Другие, возможно, были сектантами, обнаружившими, что есть кровь, которая гораздо лучше действует в ритуалах. А некоторые даже были каннибалами-убийцами, выбравшими необычно сильную жертву и узнавшими, откуда эта сила. Но даже без Уз Крови зависимость остаётся, и лишь горстка тех, кто попробовал витэ, больше никогда не пытается вкусить её снова."
     }
    ]
   },
   "revenants": {
    "name": {
     "en": "Revenants",
     "ru": "Ревенанты"
    },
    "quote": {
     "en": "“What? What’s wrong? You look… disconcerted. Please, don’t be. Come inside. I want you to meet the family. I think they’ll like you.”",
     "ru": "«Что? Что случилось? У вас такой… растерянный вид. Не стоит. Проходите. Я хочу познакомить вас с семьёй. Думаю, вы им понравитесь»."
    },
    "text": [
     {
      "en": "Revenants are ghouls for whom the condition has become hereditary, and who are capable of generating vitae within their own veins. These long-lived, decadent ghouls are almost always found in service to the Sabbat, but there are exceptions. All the perverse urges and dark drives that boil up in the average ghoul are magnified in the revenant. Revenants hold curious family revels, typically of the sort that involve debauchery, drugs, or victims (or all three). They see themselves as superior to humanity, and therefore exempt from society’s mores. Some worship vampires as virtual gods, while others aspire to vampirism themselves. Humanity, on the other hand, receives nothing but contempt from loyal revenant scions.",
      "ru": "Ревенанты — гули, у которых это состояние стало наследственным и которые способны вырабатывать витэ в собственных жилах. Этих долгоживущих, развращённых гулей почти всегда можно встретить на службе у Шабаша, хотя бывают исключения. Все извращённые желания и тёмные порывы, что бурлят в обычном гуле, в ревенанте многократно усилены. Ревенанты устраивают любопытные семейные празднества — обычно с разгулом, наркотиками или жертвами (или всем сразу). Они считают себя выше человечества и потому свободными от общественной морали. Одни поклоняются вампирам как богам, другие сами мечтают стать вампирами. Человечество же не получает от верных отпрысков ревенантских семей ничего, кроме презрения."
     },
     {
      "en": "Revenants are a clannish, insular lot, and different families are unlikely to trust one another very much. In particular, the Grimaldis and Zantosas have feuded too often to consider each other friends. Although revenants work with ghouls from rival families when necessary, they rarely like it.",
      "ru": "Ревенанты — замкнутый народ, держащийся своих, и разные семьи вряд ли станут сильно доверять друг другу. В частности, Гримальди и Зантоса слишком часто враждовали, чтобы считать друг друга друзьями. При необходимости ревенанты работают с гулями из соперничающих семей, но редко этому рады."
     }
    ]
   }
  },
  "creatingTitle": {
   "en": "Creating a Ghoul",
   "ru": "Создание гуля"
  },
  "step1Title": {
   "en": "Step One: Character Concept",
   "ru": "Шаг первый: концепция персонажа"
  },
  "step1": [
   {
    "en": "Character concepts for ghouls can be just as broad as those for Kindred. A ghoul can be anybody, and people have been ghouled for just about any reason. If a Toreador catches sight of a pretty face in a crowd, ghouling said darling is far less risky than giving her the Embrace. When the vampire grows tired of her, no one will complain when she turns up on a milk carton. A childe is forever — a ghoul is only for as long as it suits you. Since the standards for ghouldom are less exacting, your basic concept could range anywhere from a world-renowned linguist to “that quiet guy next door.”",
    "ru": "Концепции гулей могут быть не менее разнообразны, чем концепции Сородичей. Гулем может стать кто угодно, и людей делали гулями по самым разным причинам. Если Тореадор заметит в толпе хорошенькое личико, сделать красавицу гулем куда менее рискованно, чем даровать ей Становление. Когда она вампиру надоест, никто не станет возражать, если её фото появится на пакете молока среди пропавших. Потомок — это навсегда, а гуль — лишь пока вам это удобно. Требования к гулям не такие строгие, поэтому ваша концепция может быть любой — от всемирно известного лингвиста до «того тихого парня по соседству»."
   },
   {
    "en": "Your concept includes your basic identity, Nature, and Demeanor. It also defines your role in the chronicle. Generally speaking, your character begins the game either as a vassal under the blood bond to a domitor, as a member of a revenant family, or as an independent with alternate means of obtaining vitae to preserve her powers. Whichever disposition you pick, consider the following questions to flesh out your character.",
    "ru": "Концепция включает в себя основу личности, Натуру и Маску. Она также определяет вашу роль в хронике. Как правило, ваш персонаж начинает игру либо вассалом, связанным Узами Крови с домитором, либо членом семьи ревенантов, либо независимым гулем, у которого есть иные способы добывать витэ, чтобы сохранить свои силы. Какой бы вариант вы ни выбрали, подумайте над следующими вопросами, чтобы проработать персонажа."
   }
  ],
  "questions": [
   {
    "en": "How did you first find out you were twice as strong as before, and what did you do with your newfound power? What’s your day job? Do you have trouble there these days? Have you ever been driven into a frenzy, and how? Do you know you’re an addict, or do you fool even yourself? How do you rationalize your habit? Do you hate anybody enough that you now feel like doing something about it — or have you done it already? How would you describe the Blood? What metaphors best sum up that incredible rush? Would you let a loved one become a ghoul, or would you try to stop her?",
    "ru": "Как вы впервые узнали, что стали вдвое сильнее, и что вы сделали со своей новой силой? Кем вы работаете днём? Бывают ли у вас сейчас там неприятности? Впадали ли вы когда-нибудь в Безумие, и как это было? Знаете ли вы, что вы наркоман, или обманываете даже самого себя? Как вы оправдываете свою привычку? Ненавидите ли вы кого-нибудь настолько, что готовы что-то с этим сделать, — или уже сделали? Как бы вы описали Кровь? Какие метафоры лучше всего передают этот невероятный прилив? Позволили бы вы близкому человеку стать гулем или попытались бы его остановить?"
   },
   {
    "en": "For vassals, what sort of person were you before you became a ghoul? Do you define yourself mainly by your relationship to your master? Why were you chosen; what do you have to offer your domitor? Were you tricked into becoming a ghoul, or did you go willingly? Are you treated fairly, or is your liege abusive? What’s your master’s Clan, and what do you know about her role among the city’s Kindred? Have you ever felt anything as powerful as the blood bond?",
    "ru": "Если вы вассал: каким человеком вы были, пока не стали гулем? Определяете ли вы себя прежде всего через отношения с хозяином? Почему выбрали именно вас; что вы можете предложить домитору? Вас обманом сделали гулем или вы пошли на это добровольно? С вами обращаются справедливо или ваш господин жесток? Какого Клана ваш хозяин и что вы знаете о его роли среди Сородичей города? Чувствовали ли вы когда-нибудь что-то столь же сильное, как Узы Крови?"
   },
   {
    "en": "If you were born a revenant, what family do you belong to? How strong are those family ties? How did your extremely prolonged childhood affect you? Were you abused by your family? Do you have any sibling rivalries? Have you run into trouble with the ghoul-hating members of your Sect? Why are you away from home? Will you ever go back, and if so, how will you be received?",
    "ru": "Если вы родились ревенантом: к какой семье вы принадлежите? Насколько крепки семейные узы? Как на вас повлияло ваше невероятно долгое детство? Издевались ли над вами в семье? Соперничаете ли вы с братьями и сёстрами? Были ли у вас неприятности с членами вашей Секты, ненавидящими гулей? Почему вы не дома? Вернётесь ли вы когда-нибудь, и если да, как вас встретят?"
   },
   {
    "en": "As an independent, how did you receive your first taste of vitae? How do you maintain your all-important supply of the Blood? Do you interact with Kindred on their own terms, or do you deliberately avoid becoming entangled in their politics? Are you an escaped vassal? If so, what was your role: paramour, soldier, aide? Do you know about any other denizens of the World of Darkness? Do you want to?",
    "ru": "Если вы независимый: как вы впервые попробовали витэ? Как вы обеспечиваете себе жизненно важный запас Крови? Общаетесь ли вы с Сородичами на их условиях или намеренно избегаете впутываться в их политику? Вы сбежавший вассал? Если да, кем вы были: любовником, бойцом, помощником? Знаете ли вы о других обитателях Мира Тьмы? А хотите знать?"
   }
  ],
  "processTitle": {
   "en": "Character Creation Process",
   "ru": "Порядок создания персонажа"
  },
  "process": [
   {
    "b": {
     "en": "Step One: Character Concept",
     "ru": "Шаг первый: концепция персонажа"
    },
    "t": {
     "en": "Choose concept, Nature, and Demeanor, then Vassal, Independent, or Revenant.",
     "ru": "Выберите концепцию, Натуру и Маску, затем — вассал, независимый или ревенант."
    }
   },
   {
    "b": {
     "en": "Step Two: Select Attributes",
     "ru": "Шаг второй: Атрибуты"
    },
    "t": {
     "en": "Prioritize the three categories: Physical, Social, Mental (6/4/3). Your character automatically has one dot in each Attribute. Rate Physical Traits: Strength, Dexterity, Stamina. Rate Social Traits: Charisma, Manipulation, Appearance. Rate Mental Traits: Perception, Intelligence, Wits.",
     "ru": "Расставьте приоритеты трёх категорий: Физические, Социальные, Ментальные (6/4/3). У персонажа автоматически есть одна точка в каждом Атрибуте. Распределите Физические: Сила, Ловкость, Выносливость. Социальные: Харизма, Манипулирование, Внешность. Ментальные: Восприятие, Интеллект, Сообразительность."
    }
   },
   {
    "b": {
     "en": "Step Three: Select Abilities",
     "ru": "Шаг третий: Способности"
    },
    "t": {
     "en": "Prioritize the three categories: Talents, Skills, Knowledges (11/7/4). Choose Talents, Skills, Knowledges. No Ability higher than 3 at this stage.",
     "ru": "Расставьте приоритеты трёх категорий: Таланты, Навыки, Познания (11/7/4). Выберите Таланты, Навыки, Познания. На этом этапе ни одна Способность не выше 3."
    }
   },
   {
    "b": {
     "en": "Step Four: Select Advantages",
     "ru": "Шаг четвёртый: Преимущества"
    },
    "t": {
     "en": "Choose Disciplines (1, plus Potence 1), Backgrounds (5), and rate Virtues (5 for revenants and Sabbat ghouls, 7 for all others). Your character automatically has one dot in each Virtue.",
     "ru": "Выберите Дисциплины (1 плюс Могущество 1), Предыстории (5) и распределите Добродетели (5 для ревенантов и гулей Шабаша, 7 для всех остальных). У персонажа автоматически есть одна точка в каждой Добродетели."
    }
   },
   {
    "b": {
     "en": "Step Five: Finishing Touches",
     "ru": "Шаг пятый: последние штрихи"
    },
    "t": {
     "en": "Record Humanity (equal to Conscience + Self-Control), Willpower (equal to Courage), and Blood Pool (1). Ghouls cannot take a Path of Enlightenment. Spend freebie points (21). Optional: Choose Merits and Flaws (max. 7 points).",
     "ru": "Запишите Человечность (равна Совести + Самоконтроль), Силу Воли (равна Смелости) и запас крови (1). Гули не могут следовать Пути Просвещения. Потратьте свободные очки (21). По желанию: выберите Достоинства и Недостатки (не более 7 очков)."
    }
   }
  ],
  "step2Title": {
   "en": "Step Two: Select Attributes",
   "ru": "Шаг второй: Атрибуты"
  },
  "step2": [
   {
    "en": "A ghoul has fewer dots to divide among her Attributes, as her starting capabilities are more mundane than a vampire’s. However, you’ll get a bit more flexibility with freebie points in Step Four. You begin play with one free dot in each Attribute. After prioritizing Attribute categories, spend six dots among primary Attributes, four among secondary, and three among tertiary.",
    "ru": "У гуля меньше точек на Атрибуты, потому что его начальные возможности обыденнее, чем у вампира. Зато позже свободные очки дадут вам чуть больше гибкости. Вы начинаете игру с одной бесплатной точкой в каждом Атрибуте. Расставив приоритеты категорий, распределите шесть точек среди первичных Атрибутов, четыре — среди вторичных и три — среди третичных."
   }
  ],
  "step3Title": {
   "en": "Step Three: Select Abilities",
   "ru": "Шаг третий: Способности"
  },
  "step3": [
   {
    "en": "Select primary, secondary, and tertiary groups for Abilities. The primary group receives 11 dots, the secondary group gets seven, and the tertiary group receives four. Unlike Attributes, characters do not begin the game with automatic dots in any Ability. No Ability may be purchased above three dots during this stage of character creation. You may raise Abilities higher with freebie points in Step Four.",
    "ru": "Выберите первичную, вторичную и третичную группы Способностей. Первичная группа получает 11 точек, вторичная — семь, третичная — четыре. В отличие от Атрибутов, бесплатных точек в Способностях у персонажа нет. На этом этапе создания ни одну Способность нельзя купить выше трёх точек. Поднять Способности выше можно свободными очками."
   }
  ],
  "step4Title": {
   "en": "Step Four: Select Advantages",
   "ru": "Шаг четвёртый: Преимущества"
  },
  "step4": [
   {
    "en": "Although weaker than Cainites, ghouls still have an edge over ordinary men and women. All ghouls begin play with one dot of Potence, which they learn instinctively and immediately. Each ghoul also has one dot in another Discipline, which should be chosen according to your character concept. The exceptions to this rule are Protean, Thaumaturgy, and other Clan-exclusive Disciplines. These highly specific Disciplines are available only to vassals of the appropriate Clan.",
    "ru": "Гули слабее Каинитов, но всё же имеют преимущество перед обычными людьми. Все гули начинают игру с одной точкой Могущества, которое осваивают инстинктивно и сразу. Кроме того, у каждого гуля есть одна точка в другой Дисциплине, которую следует выбрать согласно концепции персонажа. Исключения — Превращение, Тауматургия и другие Дисциплины, присущие только определённым Кланам. Эти особые Дисциплины доступны лишь вассалам соответствующего Клана."
   },
   {
    "en": "If you’re playing a vassal, you must pick a Discipline that your domitor knows. Check with your Storyteller; your domitor’s Clan will usually be a guide.",
    "ru": "Если вы играете вассалом, нужно выбрать Дисциплину, которую знает ваш домитор. Посоветуйтесь с Рассказчиком; обычно ориентиром служит Клан домитора."
   },
   {
    "en": "If you’re playing a revenant, you should choose your second Discipline from your family’s traditional Disciplines.",
    "ru": "Если вы играете ревенантом, вторую Дисциплину стоит выбрать из традиционных Дисциплин вашей семьи."
   },
   {
    "en": "Independent ghouls have no Clan restrictions, but if you are creating an independent character, the Storyteller may require you to choose your second dot from among the innate physical Disciplines (Celerity, Fortitude, and Potence).",
    "ru": "У независимых гулей нет клановых ограничений, но если вы создаёте независимого персонажа, Рассказчик может потребовать, чтобы вторая точка была в одной из врождённых физических Дисциплин (Стремительность, Стойкость и Могущество)."
   },
   {
    "en": "Ghouls and revenants are typically limited to learning only the first level of any Discipline. Their borrowed vitae simply isn’t potent enough to bestow more powerful abilities. However, they can exceed this limit by consuming blood from more powerful vampires. The potency of said blood is directly connected to the donor’s Generation — the closer the vitae to Caine, the more powerful the Disciplines a ghoul may learn. The ghoul must drink this potent blood for a considerable period of time (generally, long enough to gain the requisite experience points to buy such advanced Disciplines).",
    "ru": "Как правило, гули и ревенанты могут освоить лишь первый уровень любой Дисциплины. Их заёмная витэ просто недостаточно сильна, чтобы дать более мощные способности. Однако они могут преодолеть этот предел, если пьют кровь более могущественных вампиров. Сила такой крови напрямую зависит от поколения донора — чем ближе витэ к Каину, тем более мощные Дисциплины может освоить гуль. Пить эту сильную кровь гулю нужно довольно долго (как правило, столько, сколько нужно, чтобы набрать опыт на покупку таких высоких уровней Дисциплин)."
   },
   {
    "en": "The chart below gives a suggested correlation between a donor’s Generation and the level of Disciplines a ghoul may attain.",
    "ru": "В таблице ниже приведено примерное соответствие между поколением донора и уровнем Дисциплин, которого может достичь гуль."
   }
  ],
  "genCols": [
   {
    "en": "Donor’s Generation",
    "ru": "Поколение донора"
   },
   {
    "en": "Maximum Discipline Level",
    "ru": "Наибольший уровень Дисциплины"
   }
  ],
  "genRows": [
   [
    {
     "en": "13th–8th",
     "ru": "13-е–8-е"
    },
    {
     "en": "1",
     "ru": "1"
    }
   ],
   [
    {
     "en": "7th",
     "ru": "7-е"
    },
    {
     "en": "2",
     "ru": "2"
    }
   ],
   [
    {
     "en": "6th",
     "ru": "6-е"
    },
    {
     "en": "3",
     "ru": "3"
    }
   ],
   [
    {
     "en": "5th",
     "ru": "5-е"
    },
    {
     "en": "4",
     "ru": "4"
    }
   ],
   [
    {
     "en": "4th",
     "ru": "4-е"
    },
    {
     "en": "5",
     "ru": "5"
    }
   ]
  ],
  "step5Title": {
   "en": "Step Five: Finishing Touches",
   "ru": "Шаг пятый: последние штрихи"
  },
  "step5": [
   {
    "en": "The finishing touches are pretty much the same for ghoul and vampire characters (ghouls start with one blood point, and have a blood pool of 2 or more, depending on age — see <a href=\"#ghouls/aging\">Aging</a>). Ghouls receive 21 freebie points, more than starting vampire characters. This reflects their mortal flexibility, as well as the traits that initially made them attractive or useful to vampires.",
    "ru": "Последние штрихи у гулей почти такие же, как у вампиров (гули начинают с одним пунктом крови, а их запас крови — 2 или больше, в зависимости от возраста; см. <a href=\"#ghouls/aging\">Старение</a>). Гули получают 21 свободное очко, больше, чем начинающие вампиры. Это отражает гибкость смертных, а также те качества, которыми они изначально привлекли вампиров или оказались им полезны."
   }
  ],
  "freebieTitle": {
   "en": "Freebie Points",
   "ru": "Свободные очки"
  },
  "costCols": [
   {
    "en": "Trait",
    "ru": "Характеристика"
   },
   {
    "en": "Cost",
    "ru": "Стоимость"
   }
  ],
  "freebieRows": [
   [
    {
     "en": "Attribute",
     "ru": "Атрибут"
    },
    {
     "en": "5 per dot",
     "ru": "5 за точку"
    }
   ],
   [
    {
     "en": "Ability",
     "ru": "Способность"
    },
    {
     "en": "2 per dot",
     "ru": "2 за точку"
    }
   ],
   [
    {
     "en": "Discipline",
     "ru": "Дисциплина"
    },
    {
     "en": "10 per dot",
     "ru": "10 за точку"
    }
   ],
   [
    {
     "en": "Background",
     "ru": "Предыстория"
    },
    {
     "en": "1 per dot",
     "ru": "1 за точку"
    }
   ],
   [
    {
     "en": "Virtue",
     "ru": "Добродетель"
    },
    {
     "en": "2 per dot",
     "ru": "2 за точку"
    }
   ],
   [
    {
     "en": "Humanity",
     "ru": "Человечность"
    },
    {
     "en": "1 per dot",
     "ru": "1 за точку"
    }
   ],
   [
    {
     "en": "Willpower",
     "ru": "Сила Воли"
    },
    {
     "en": "1 per dot",
     "ru": "1 за точку"
    }
   ]
  ],
  "xpTitle": {
   "en": "Experience Costs",
   "ru": "Стоимость в опыте"
  },
  "xpRows": [
   [
    {
     "en": "New Ability",
     "ru": "Новая Способность"
    },
    {
     "en": "3",
     "ru": "3"
    }
   ],
   [
    {
     "en": "New Discipline",
     "ru": "Новая Дисциплина"
    },
    {
     "en": "20",
     "ru": "20"
    }
   ],
   [
    {
     "en": "New Path (Necromancy or Thaumaturgy; Clan ghouls only)",
     "ru": "Новый путь (Некромантия или Тауматургия; только клановые гули)"
    },
    {
     "en": "20",
     "ru": "20"
    }
   ],
   [
    {
     "en": "Attribute",
     "ru": "Атрибут"
    },
    {
     "en": "current rating × 4",
     "ru": "текущая оценка × 4"
    }
   ],
   [
    {
     "en": "Ability",
     "ru": "Способность"
    },
    {
     "en": "current rating × 2",
     "ru": "текущая оценка × 2"
    }
   ],
   [
    {
     "en": "Clan or family Discipline",
     "ru": "Клановая или семейная Дисциплина"
    },
    {
     "en": "current level × 15*",
     "ru": "текущий уровень × 15*"
    }
   ],
   [
    {
     "en": "Other Discipline",
     "ru": "Другая Дисциплина"
    },
    {
     "en": "current level × 25*",
     "ru": "текущий уровень × 25*"
    }
   ],
   [
    {
     "en": "Secondary Path (Necromancy or Thaumaturgy; Clan ghouls only)",
     "ru": "Вторичный путь (Некромантия или Тауматургия; только клановые гули)"
    },
    {
     "en": "current level × 15",
     "ru": "текущий уровень × 15"
    }
   ],
   [
    {
     "en": "Virtue",
     "ru": "Добродетель"
    },
    {
     "en": "current rating × 2**",
     "ru": "текущая оценка × 2**"
    }
   ],
   [
    {
     "en": "Humanity",
     "ru": "Человечность"
    },
    {
     "en": "current rating × 2",
     "ru": "текущая оценка × 2"
    }
   ],
   [
    {
     "en": "Willpower",
     "ru": "Сила Воли"
    },
    {
     "en": "current rating",
     "ru": "текущая оценка"
    }
   ]
  ],
  "xpNotes": [
   {
    "en": "* A vassal gets a cost break on the Clan Disciplines of her first domitor, regardless of the domitor’s actual Disciplines. So, while a Toreador may know Dominate, his ghoul still pays current level × 25 for it. An independent gets a cost break on Celerity, Fortitude, and Potence. A revenant gets a cost break on her family’s Disciplines.",
    "ru": "* Вассал получает скидку на клановые Дисциплины своего первого домитора, какие бы Дисциплины тот ни знал на самом деле. Так что, хотя Тореадор может знать Доминирование, его гуль всё равно платит за него текущий уровень × 25. Независимый получает скидку на Стремительность, Стойкость и Могущество. Ревенант получает скидку на Дисциплины своей семьи."
   },
   {
    "en": "A vassal who leaves a vampire’s service is treated as an independent from that point on, while an independent who becomes blood bound to a domitor is treated as a vassal.",
    "ru": "Вассал, покинувший службу у вампира, с этого момента считается независимым, а независимый, связанный Узами Крови с домитором, считается вассалом."
   },
   {
    "en": "** Increasing a Virtue through experience does not increase Traits based on that Virtue (Humanity, Willpower).",
    "ru": "** Повышение Добродетели за опыт не повышает Характеристики, основанные на ней (Человечность, Силу Воли)."
   }
  ],
  "embracedTitle": {
   "en": "I Was Embraced Yesterday",
   "ru": "Вчера меня обратили"
  },
  "embraced": [
   {
    "en": "When a ghoul character is Embraced, give them any Attribute and Ability points necessary to raise them to the starting values for vampires.",
    "ru": "Когда персонажа-гуля обращают, дайте ему столько точек Атрибутов и Способностей, сколько нужно, чтобы поднять их до начальных значений вампира."
   },
   {
    "en": "Backgrounds and Virtues are unchanged. Embraced ghouls also receive the same Discipline points as a starting vampire. They retain any Disciplines learned as a ghoul when they are Embraced, including Potence. They are now also able to teach those Disciplines, to the same extent as any other vampire.",
    "ru": "Предыстории и Добродетели не меняются. Обращённые гули получают те же точки Дисциплин, что и начинающий вампир. Они сохраняют все Дисциплины, освоенные гулем, включая Могущество. Теперь они также могут учить этим Дисциплинам наравне с любым другим вампиром."
   }
  ],
  "rulesTitle": {
   "en": "Rules",
   "ru": "Правила"
  },
  "rules": {
   "revenant-vitae": {
    "title": {
     "en": "Revenant Vitae",
     "ru": "Витэ ревенантов"
    },
    "text": [
     {
      "en": "Revenants manufacture their own vitae, though they may drink vampire vitae as well. Revenants may spend their vitae normally and replenish their vitae supplies at the rate of one blood point per day. This renewal presupposes that the revenant in question is healthy and properly nourished.",
      "ru": "Ревенанты вырабатывают собственную витэ, хотя могут пить и вампирскую. Ревенанты тратят свою витэ как обычно и пополняют её запас по одному пункту крови в день. Такое восстановление подразумевает, что ревенант здоров и как следует питается."
     }
    ]
   },
   "blood-bond": {
    "title": {
     "en": "Blood Bond",
     "ru": "Узы Крови"
    },
    "text": [
     {
      "en": "Ghouls are still living beings, and so the mechanics of blood bonding them differ from those used to govern vampires. For a ghoul, a blood bond is not a sudden plunge into love, but a gradual slide into an emotional abyss.",
      "ru": "Гули всё же живые существа, поэтому Узы Крови действуют на них иначе, чем на вампиров. Для гуля Узы Крови — не внезапное падение в любовь, а постепенное сползание в эмоциональную бездну."
     },
     {
      "en": "After the first drink, a ghoul displays strong feelings toward the donor. There are no mechanical effects, but the feelings or the battle to suppress them should be roleplayed. Most independent ghouls, especially those dealing with charismatic or attractive Kindred, prefer to take one drink and move on.",
      "ru": "После первого глотка гуль испытывает к донору сильные чувства. Механических эффектов нет, но эти чувства или борьбу с ними нужно отыгрывать. Большинство независимых гулей, особенно имеющих дело с харизматичными или привлекательными Сородичами, предпочитают сделать один глоток и двигаться дальше."
     },
     {
      "en": "After the second drink, things aren’t so simple; the ghoul is considered to be under an effect equivalent to a <a href=\"glossary.html#vaulderie\">Vinculum</a> score of 5.",
      "ru": "После второго глотка всё не так просто: считается, что на гуля действует эффект, равный <a href=\"glossary.html#vaulderie\">Винкулуму</a> силой 5."
     },
     {
      "en": "Ghouls with Willpower scores of 5 and below may have to make Self-Control rolls to avoid taking a third drink, and even ghouls with high Willpower scores may have to roll if (in the Storyteller’s opinion) the temptation to drink is strong. Unlike vampires, ghouls may actually “wean” themselves off a blood bond by refusing to accept blood from the domitor.",
      "ru": "Гулям с Силой Воли 5 и ниже может понадобиться бросок Самоконтроля, чтобы удержаться от третьего глотка, и даже гулям с высокой Силой Воли может понадобиться бросок, если (по мнению Рассказчика) искушение выпить сильно. В отличие от вампиров, гули могут «отвыкнуть» от Уз Крови, отказываясь принимать кровь домитора."
     },
     {
      "en": "Kindred folklore claims that a year is required to become fully “emancipated.” In reality, the time required depends on the ghoul. After a “dry” period of 12 months minus one month per Willpower dot, a ghoul drops one level on the blood bond chart — for example, a ghoul who was fully bound is considered to be two steps toward being bound. Each such interval of withdrawal reduces the bond by one level, until the ghoul is “clean.”",
      "ru": "По преданиям Сородичей, чтобы полностью «освободиться», нужен год. На самом деле срок зависит от гуля. После «сухого» периода длиной 12 месяцев минус один месяц за каждую точку Силы Воли гуль опускается на одну ступень по таблице Уз Крови — например, гуль, полностью связанный Узами, считается связанным на две ступени. Каждый такой период воздержания ослабляет Узы ещё на одну ступень, пока гуль не станет «чистым»."
     },
     {
      "en": "However, it is by no means easy to abstain. At the Storyteller’s option, a ghoul may have to spend Willpower points to avoid the enticement of an ex-domitor’s vitae until she is completely free of the bond. If the ghoul has an addiction-prone personality, such as a Conformist or Child Nature, she may never completely shake the craving.",
      "ru": "Однако воздерживаться совсем не легко. По решению Рассказчика гулю может понадобиться тратить пункты Силы Воли, чтобы устоять перед соблазном витэ бывшего домитора, пока он полностью не освободится от Уз. Если гуль склонен к зависимостям, например у него Натура Конформист или Дитя, он может никогда до конца не избавиться от тяги."
     }
    ]
   },
   "disciplines": {
    "title": {
     "en": "Disciplines",
     "ru": "Дисциплины"
    },
    "text": [
     {
      "en": "Ghouls have much more difficulty learning Disciplines than Kindred do. The powers passed down from Caine reach their full potency only in his childer; they are alien to mere mortals. Generally, a ghoul may learn only those Disciplines known by her most recent “donor.” An independent wishing to learn Obtenebration must spend some time feasting on Lasombra vitae; similarly, a Malkavian’s vassal is unlikely to pick up Necromancy. However, once she’s learned a Discipline, any form of vitae will allow her to use it; revenants may even use their own vitae to fuel foreign arts such as Serpentis. The exceptions are the physical arts of Celerity, Fortitude, and Potence, which are instinctive enough to be accessible to any ghoul.",
      "ru": "Гулям осваивать Дисциплины гораздо труднее, чем Сородичам. Силы, переданные Каином, полностью раскрываются только в его потомках; простым смертным они чужды. Как правило, гуль может освоить лишь те Дисциплины, которые знает его последний «донор». Независимому, который хочет освоить Власть над Тенью, придётся какое-то время пировать витэ Ласомбра; точно так же вассал Малкавиана вряд ли научится Некромантии. Но освоив Дисциплину, гуль может пользоваться ею на любой витэ; ревенанты могут даже питать чужие искусства вроде Серпентиса собственной витэ. Исключение — физические искусства Стремительности, Стойкости и Могущества: они достаточно инстинктивны, чтобы быть доступными любому гулю."
     },
     {
      "en": "Once a ghoul has learned a Discipline, the knowledge will likely stay with her even if she doesn’t practice it for a while (if her vitae supply is cut off, for instance). Once her diet is restored, she may use her Disciplines as usual. Of course, any unused talent will eventually atrophy — after six months without drinking vitae, a ghoul loses a dot in a Discipline. Each month after that, she loses another dot in a Discipline until all are gone.",
      "ru": "Освоенная Дисциплина, скорее всего, останется с гулем, даже если он какое-то время ею не пользуется (например, если его лишили витэ). Когда питание восстановится, он сможет пользоваться Дисциплинами как обычно. Конечно, любой неиспользуемый талант со временем атрофируется: после шести месяцев без витэ гуль теряет одну точку в Дисциплине. Каждый следующий месяц он теряет ещё одну точку, пока не исчезнут все."
     },
     {
      "en": "Most ghouls and revenants don’t understand the Kindred well enough to teach Disciplines to them.",
      "ru": "Большинство гулей и ревенантов недостаточно понимают Сородичей, чтобы учить их Дисциплинам."
     }
    ]
   },
   "aging": {
    "title": {
     "en": "Aging",
     "ru": "Старение"
    },
    "text": [
     {
      "en": "A ghoul’s immunity to aging is contingent on her supply of vitae. If she misses her monthly feeding, she could be in real trouble. As long as she is still within her natural life span, she resumes normal aging. But if she’s lived from 100 to 250 years, then she begins aging at 10 times the normal rate — a year becomes a decade, and so on. Ghouls who have lived more than 250 years crumble instantly to dust if their supply of vitae falters. On the other hand, elder ghouls gain some benefits — in many ways, such prolonged exposure to vitae transforms them into something not quite human.",
      "ru": "Невосприимчивость гуля к старению зависит от того, получает ли он витэ. Если он пропустит ежемесячное кормление, у него могут быть серьёзные неприятности. Пока он ещё в пределах естественного срока жизни, он просто снова начинает стареть как обычно. Но если он прожил от 100 до 250 лет, то начинает стареть в 10 раз быстрее — год превращается в десятилетие и так далее. Гули, прожившие больше 250 лет, мгновенно рассыпаются в прах, если подача витэ прервётся. С другой стороны, старые гули получают и некоторые преимущества: столь долгое воздействие витэ во многом превращает их в нечто не совсем человеческое."
     },
     {
      "en": "Elder revenants gain additional “storage capacity” beyond their starting limit of two points. For each century of life, he gains one extra point in his blood pool capacity. Elder ghouls who are not revenants may also gain additional blood points, but at the rate of one per two centuries of life (so an 800-year-old ghoul has a Blood Pool of 6). Additionally, the difficulty to effect regeneration decreases by one per century (see below).",
      "ru": "Старые ревенанты получают дополнительную «ёмкость» сверх начального предела в два пункта. За каждое столетие жизни запас крови ревенанта увеличивается на один пункт. Старые гули, не являющиеся ревенантами, тоже могут получать дополнительные пункты крови, но по одному за два столетия (так что у 800-летнего гуля запас крови 6). Кроме того, сложность регенерации снижается на один за каждое столетие (см. ниже)."
     }
    ]
   },
   "healing": {
    "title": {
     "en": "Healing",
     "ru": "Исцеление"
    },
    "text": [
     {
      "en": "Ghouls may heal using their blood pool, just as Kindred do. They can also regenerate limbs, though not automatically. To make a regeneration attempt, a ghoul must spend a Willpower point, spend an appropriate number of blood points (one for a finger or eye, two for a foot or forearm, three for an entire limb) and make a Stamina roll (difficulty 8). If the roll fails or is botched, the ghoul may never regrow the limb. Elder ghouls find regeneration easier: for each century of age, the difficulty of the roll decreases by one.",
      "ru": "Гули могут исцеляться за счёт запаса крови, как и Сородичи. Они способны и отращивать конечности, хотя не автоматически. Чтобы попытаться регенерировать, гуль должен потратить пункт Силы Воли, потратить нужное число пунктов крови (один за палец или глаз, два за стопу или предплечье, три за целую конечность) и сделать бросок Выносливости (сложность 8). Если бросок неудачен или провален, гуль уже никогда не сможет отрастить эту конечность. Старым гулям регенерация даётся легче: за каждое столетие возраста сложность броска снижается на один."
     }
    ]
   },
   "frenzy": {
    "title": {
     "en": "Frenzy",
     "ru": "Безумие"
    },
    "text": [
     {
      "en": "It is the Storyteller’s duty to decide what situations might provoke frenzy in a ghoul character. While any individual stimulus is relatively unlikely to send a ghoul into frenzy, ghouls experience provocation much more commonly than vampires do. Ghouls’ human natures battle constantly with their Beasts, and most are not given instruction in how to prevent their pseudovampiric natures from taking over. However, since the Beast is weaker in ghouls, they typically face lower difficulties (usually, a ghoul’s frenzy difficulties are three lower than a vampire’s).",
      "ru": "Какие ситуации могут ввергнуть персонажа-гуля в Безумие, решает Рассказчик. Любой отдельный раздражитель довольно редко доводит гуля до Безумия, зато гули сталкиваются с провокациями гораздо чаще вампиров. Человеческая природа гулей постоянно борется с их Зверем, а как не дать псевдовампирской природе взять верх, большинству из них никто не объясняет. Но поскольку Зверь в гулях слабее, сложности у них обычно ниже (как правило, сложность сопротивления Безумию у гуля на три ниже, чем у вампира)."
     },
     {
      "en": "In order for a ghoul character to resist frenzy, the ghoul’s player must make a Self-Control roll, the difficulty of which varies. The player must score five successes before frenzy is overcome completely. With each success rolled, frenzy is staved off for one turn.",
      "ru": "Чтобы персонаж-гуль сопротивлялся Безумию, игрок делает бросок Самоконтроля с меняющейся сложностью. Чтобы полностью преодолеть Безумие, нужно набрать пять успехов. Каждый выпавший успех откладывает Безумие на один ход."
     }
    ]
   },
   "clan-weaknesses": {
    "title": {
     "en": "Clan Weaknesses",
     "ru": "Слабости Кланов"
    },
    "text": [
     {
      "en": "A few Clans’ vitae possess contagious properties. Ghouls imbibing or injecting five or more blood points over time from certain Clans must make a Stamina roll (difficulty 5) or “inherit” a lesser form of the domitor’s weakness; this lasts until the ghoul starts taking in blood from a different Clan, diluting the influence. The Clans for which this rule most commonly applies are:",
      "ru": "Витэ некоторых Кланов заразна. Гули, которые со временем выпили или ввели себе пять или больше пунктов крови определённых Кланов, должны сделать бросок Выносливости (сложность 5), иначе «унаследуют» ослабленную слабость домитора; она сохраняется, пока гуль не начнёт получать кровь другого Клана, разбавляя её влияние. Чаще всего это правило касается следующих Кланов:"
     }
    ],
    "list": [
     {
      "b": {
       "en": "Brujah",
       "ru": "Бруха"
      },
      "t": {
       "en": "A ghoul “pumped” on Brujah blood frenzies at difficulties equal to those of a non-Brujah vampire.",
       "ru": "Гуль, «накачанный» кровью Бруха, сопротивляется Безумию с той же сложностью, что и вампир не из Бруха."
      }
     },
     {
      "b": {
       "en": "Follower of Set",
       "ru": "Последователь Сета"
      },
      "t": {
       "en": "Ghoul develops painful (−1 to dice pools) rashes when in direct sunlight.",
       "ru": "На прямом солнце у гуля появляется болезненная сыпь (−1 к пулам кубиков)."
      }
     },
     {
      "b": {
       "en": "Malkavian",
       "ru": "Малкавиан"
      },
      "t": {
       "en": "The ghoul gains a mild <a href=\"#derangements\">derangement</a>.",
       "ru": "Гуль получает лёгкий <a href=\"#derangements\">психоз</a>."
      }
     },
     {
      "b": {
       "en": "Nosferatu",
       "ru": "Носферату"
      },
      "t": {
       "en": "Appearance drops by one or two points, but no lower than 1.",
       "ru": "Внешность снижается на одну или две точки, но не ниже 1."
      }
     },
     {
      "b": {
       "en": "Ventrue",
       "ru": "Вентру"
      },
      "t": {
       "en": "Ghoul gains a marked preference for Ventrue blood, possibly endangering the domitor.",
       "ru": "У гуля появляется заметное пристрастие к крови Вентру, что может быть опасно для домитора."
      }
     },
     {
      "b": {
       "en": "Any Sabbat",
       "ru": "Любой Клан Шабаша"
      },
      "t": {
       "en": "No mandatory effect, but remember the possibility of contracting disease via the <a href=\"glossary.html#vaulderie\">Vaulderie</a>.",
       "ru": "Обязательного эффекта нет, но помните, что через <a href=\"glossary.html#vaulderie\">Валдери</a> можно подхватить болезнь."
      }
     }
    ],
    "after": {
     "en": "At the Storyteller’s discretion, vitae from other Clans or bloodlines may cause similar effects.",
     "ru": "На усмотрение Рассказчика витэ других Кланов или линий крови может вызывать похожие эффекты."
    }
   },
   "overdosing": {
    "title": {
     "en": "Overdosing",
     "ru": "Передозировка"
    },
    "text": [
     {
      "en": "Ghouls can take in more vitae than their mortal bodies can comfortably handle, but this often causes dangerous side effects. For each point of Stamina a ghoul has, she can “cram” an extra blood point into her body. If a ghoul imbibes more vitae than she can contain, she must make a Stamina check (difficulty 8). If she succeeds, she may use the excess blood normally.",
      "ru": "Гули могут принять больше витэ, чем их смертное тело способно спокойно вынести, но часто это вызывает опасные побочные эффекты. За каждую точку Выносливости гуль может «втиснуть» в себя один лишний пункт крови. Если гуль выпьет больше витэ, чем может вместить, он должен сделать проверку Выносливости (сложность 8). При успехе он может пользоваться излишком крови как обычно."
     },
     {
      "en": "If she fails, she suffers one point of lethal damage per blood point above her maximum. Moreover, the excess blood can’t be used. It takes a full scene of vomiting to burn off such “useless” blood points; until this takes place, the ghoul cannot use any blood points whatsoever.",
      "ru": "При неудаче он получает один уровень летального урона за каждый пункт крови сверх максимума. Более того, излишек крови использовать нельзя. Чтобы избавиться от таких «бесполезных» пунктов крови, нужна целая сцена рвоты; пока это не произойдёт, гуль вообще не может тратить пункты крови."
     },
     {
      "en": "While a ghoul is overdosed, her chance to frenzy becomes equal to that of a vampire’s, though certainly the ghoul will not hunger at this point. Reaction time increases (the ghoul temporarily gains a dot in Dexterity), but the overdosed ghoul must make a Perception + Self-Control roll each scene or suffer from violent hallucinations (effects are up to the Storyteller’s discretion).",
      "ru": "Пока гуль в передозировке, риск Безумия у него такой же, как у вампира, хотя голодать он в этот момент уж точно не будет. Реакция ускоряется (гуль временно получает точку Ловкости), но в каждой сцене передозированный гуль должен делать бросок Восприятие + Самоконтроль, иначе его мучают жестокие галлюцинации (их последствия определяет Рассказчик)."
     }
    ]
   },
   "withdrawal": {
    "title": {
     "en": "Withdrawal",
     "ru": "Ломка"
    },
    "text": [
     {
      "en": "Withdrawn ghouls suffer symptoms for a period of weeks equal to six minus the ghoul’s Stamina. Whenever the opportunity to gain vitae arises, the ghoul must make a Self-Control roll (difficulty 7) or attempt to “score” however possible.",
      "ru": "Лишённые витэ гули страдают от симптомов ломки столько недель, сколько получится, если из шести вычесть их Выносливость. Всякий раз, когда появляется возможность добыть витэ, гуль должен сделать бросок Самоконтроля (сложность 7), иначе попытается «достать дозу» любым возможным способом."
     },
     {
      "en": "Additionally, each week of withdrawal requires the ghoul to make an Intelligence + Self-Control roll (difficulty 6); if this roll fails, the ghoul begins to sublimate her cravings for vitae into a desire for human blood, flesh, or sex. A Willpower point may be spent to resist these cravings. If the roll is botched, no Willpower may be spent, and the victim must act on her urges.",
      "ru": "Кроме того, каждую неделю ломки гуль должен делать бросок Интеллект + Самоконтроль (сложность 6); при неудаче его тяга к витэ начинает перерастать в желание человеческой крови, плоти или секса. Чтобы сопротивляться этим желаниям, можно потратить пункт Силы Воли. При провале броска тратить Силу Воли нельзя, и жертва должна поддаться своим желаниям."
     }
    ]
   }
  },
  "warTitle": {
   "en": "War Ghouls",
   "ru": "Боевые гули"
  },
  "war": {
   "en": "The Tzimisce once crafted ghouls into shock troops and guardians. Some of these monstrous creations still exist tonight, waiting to be unleashed upon the enemies of the Fiends.",
   "ru": "Когда-то Цимисхи превращали гулей в ударные войска и стражей. Некоторые из этих чудовищных созданий существуют и поныне, ожидая, когда их спустят на врагов Извергов."
  },
  "warGhouls": {
   "szlachta": {
    "name": {
     "en": "Szlachta",
     "ru": "Шляхта"
    },
    "text": [
     {
      "en": "These horrible creatures are the fleshcrafted minions of the Tzimisce. Many szlachta are lobotomized as part of the process, making them bestial creatures who understand only how to obey. Szlachta are typically twisted into nightmarish caricatures of living creatures.",
      "ru": "Эти жуткие создания — изваянные из плоти прислужники Цимисхов. Многим из шляхты в ходе переделки делают лоботомию, превращая их в зверей, способных лишь повиноваться. Обычно шляхту искажают до кошмарных карикатур на живых существ."
     },
     {
      "en": "The appalling alterations they undergo serve two purposes: First, they become more frightening, often a crucial edge in battle. Second, no szlachta may ever enter human society again. Without the temptation of flight, szlachta are among the most brutally loyal ghouls an unfortunate intruder may encounter.",
      "ru": "Чудовищные изменения, которым их подвергают, служат двум целям. Во-первых, они становятся страшнее, а в бою это часто решающее преимущество. Во-вторых, никто из шляхты уже никогда не сможет вернуться в человеческое общество. Не испытывая соблазна бежать, шляхта — одни из самых жестоко преданных гулей, с какими только может столкнуться несчастный незваный гость."
     }
    ],
    "stats": [
     {
      "b": {
       "en": "Physical",
       "ru": "Физические"
      },
      "t": {
       "en": "Strength 5, Dexterity 4, Stamina 5",
       "ru": "Сила 5, Ловкость 4, Выносливость 5"
      }
     },
     {
      "b": {
       "en": "Social",
       "ru": "Социальные"
      },
      "t": {
       "en": "Charisma 1, Manipulation 1, Appearance 0",
       "ru": "Харизма 1, Манипулирование 1, Внешность 0"
      }
     },
     {
      "b": {
       "en": "Mental",
       "ru": "Ментальные"
      },
      "t": {
       "en": "Perception 5, Intelligence 2, Wits 3",
       "ru": "Восприятие 5, Интеллект 2, Сообразительность 3"
      }
     },
     {
      "b": {
       "en": "Talents",
       "ru": "Таланты"
      },
      "t": {
       "en": "Alertness 3, Athletics 2, Brawl 4",
       "ru": "Внимательность 3, Атлетика 2, Борьба 4"
      }
     },
     {
      "b": {
       "en": "Skills",
       "ru": "Навыки"
      },
      "t": {
       "en": "Melee 1, Stealth 3, Survival (Tracking) 2",
       "ru": "Ближний бой 1, Скрытность 3, Выживание (Выслеживание) 2"
      }
     },
     {
      "b": {
       "en": "Knowledges",
       "ru": "Познания"
      },
      "t": {
       "en": "Any three at 2",
       "ru": "Любые три по 2"
      }
     },
     {
      "b": {
       "en": "Disciplines",
       "ru": "Дисциплины"
      },
      "t": {
       "en": "Fortitude 1, Potence 1",
       "ru": "Стойкость 1, Могущество 1"
      }
     },
     {
      "b": {
       "en": "Backgrounds",
       "ru": "Предыстории"
      },
      "t": {
       "en": "None",
       "ru": "Нет"
      }
     },
     {
      "b": {
       "en": "Virtues",
       "ru": "Добродетели"
      },
      "t": {
       "en": "Conscience 1, Self-Control 3, Courage 5",
       "ru": "Совесть 1, Самоконтроль 3, Смелость 5"
      }
     },
     {
      "b": {
       "en": "Humanity",
       "ru": "Человечность"
      },
      "t": {
       "en": "2",
       "ru": "2"
      }
     },
     {
      "b": {
       "en": "Willpower",
       "ru": "Сила Воли"
      },
      "t": {
       "en": "4",
       "ru": "4"
      }
     },
     {
      "b": {
       "en": "Flaws",
       "ru": "Недостатки"
      },
      "t": {
       "en": "<a href=\"#merits/monstrous\">Monstrous</a>",
       "ru": "<a href=\"#merits/monstrous\">Чудовищность</a>"
      }
     }
    ]
   },
   "vozhd": {
    "name": {
     "en": "Vozhd",
     "ru": "Вождь"
    },
    "quote": {
     "en": "Run.",
     "ru": "Бегите."
    },
    "text": [
     {
      "en": "These nightmarish leviathans are hybrids created from 15+ ghouls who have been grafted together through Vicissitude, Thaumaturgy, and Sabbat sadism. A lobotomized Vozhd is immune to Animalism, Dominate, and Presence; a sentient one (if the rumors are true) would be even worse.",
      "ru": "Эти кошмарные левиафаны — гибриды из 15 и более гулей, сращённых воедино Вицисситудом, Тауматургией и садизмом Шабаша. Вождь, которому сделали лоботомию, невосприимчив к Анимализму, Доминированию и Присутствию; разумный вождь (если слухи правдивы) был бы ещё хуже."
     },
     {
      "en": "Vozhd are rarely used in this age of media and Masquerade. When they are deployed, they are treated as walking bombs: Sabbat point them at their targets, then run for cover. Vozhd are omnivorous, eating anything in their path. Other ghouls are as tasty as mortals or vampires.",
      "ru": "В наш век СМИ и Маскарада вождей используют редко. Когда их всё же выпускают, с ними обращаются как с ходячими бомбами: Шабаш нацеливает их на цель и бежит в укрытие. Вожди всеядны и пожирают всё на своём пути. Другие гули для них так же вкусны, как смертные или вампиры."
     }
    ],
    "stats": [
     {
      "b": {
       "en": "Physical",
       "ru": "Физические"
      },
      "t": {
       "en": "Strength 8, Dexterity 2, Stamina 6",
       "ru": "Сила 8, Ловкость 2, Выносливость 6"
      }
     },
     {
      "b": {
       "en": "Social",
       "ru": "Социальные"
      },
      "t": {
       "en": "All Attributes 0",
       "ru": "Все Атрибуты 0"
      }
     },
     {
      "b": {
       "en": "Mental",
       "ru": "Ментальные"
      },
      "t": {
       "en": "Perception 1, Intelligence 1, Wits 2",
       "ru": "Восприятие 1, Интеллект 1, Сообразительность 2"
      }
     },
     {
      "b": {
       "en": "Virtues",
       "ru": "Добродетели"
      },
      "t": {
       "en": "n/a",
       "ru": "нет"
      }
     },
     {
      "b": {
       "en": "Humanity",
       "ru": "Человечность"
      },
      "t": {
       "en": "n/a",
       "ru": "нет"
      }
     },
     {
      "b": {
       "en": "Disciplines",
       "ru": "Дисциплины"
      },
      "t": {
       "en": "Fortitude 4, Potence 6",
       "ru": "Стойкость 4, Могущество 6"
      }
     }
    ]
   }
  },
  "familiesTitle": {
   "en": "Revenant Families",
   "ru": "Семьи ревенантов"
  },
  "familiesIntro": [
   {
    "en": "For untold centuries, the Tzimisce have practiced the art of selective breeding on their most trusted (or at least most useful) servants. In the early Middle Ages, certain elders of the Clan undertook a long-term experiment studying the effects of regular vitae infusion into the blood of several Eastern European noble families. The eventual result, a handful of generations later, was the creation of their revenant families.",
    "ru": "Бесчисленные века Цимисхи занимались селекцией своих самых доверенных (или хотя бы самых полезных) слуг. В раннем Средневековье некоторые старейшины Клана начали долгий эксперимент, изучая, как действует регулярное вливание витэ в кровь нескольких знатных восточноевропейских родов. Через несколько поколений итогом стало появление семей ревенантов."
   },
   {
    "en": "A millennium ago, over a dozen distinct revenant lines served the Tzimisce. However, several were exterminated during the Inquisition and the Anarch Revolt, and others were absorbed into surviving families through intermarriage. It is rumored that others have broken away from the Tzimisce and now serve other masters, a distinctly dangerous proposition. The revenant families that have survived to the modern nights are universally wretched and disturbing specimens by any “normal” standard. Incest, pedophilia, cannibalism, bestiality, substance abuse, and fringe-movement political activism are among the more tame hobbies practiced by the revenant families. Such behavior renders them all the more amusing to their masters, who watch these depraved antics with a twisted glee.",
    "ru": "Тысячу лет назад Цимисхам служило больше дюжины отдельных линий ревенантов. Однако несколько из них были истреблены во времена Инквизиции и Восстания Анархов, а другие через браки слились с уцелевшими семьями. Ходят слухи, что некоторые семьи отреклись от Цимисхов и теперь служат другим хозяевам, что весьма опасно. Семьи ревенантов, дожившие до современных ночей, по любым «нормальным» меркам — жалкие и тревожащие создания. Инцест, педофилия, каннибализм, скотоложство, злоупотребление веществами и политический экстремизм — далеко не самые дикие из их увлечений. Тем забавнее они для своих хозяев, которые наблюдают за этими развратными выходками с извращённым удовольствием."
   }
  ],
  "disciplinesLabel": {
   "en": "Disciplines",
   "ru": "Дисциплины"
  },
  "weaknessLabel": {
   "en": "Weakness",
   "ru": "Слабость"
  },
  "families": {
   "bratovitch": {
    "name": {
     "en": "Bratovitch",
     "ru": "Братовичи"
    },
    "text": [
     {
      "en": "The Bratovitches mainly keep to their isolated rural estates, breeding hellhounds and other unsavory beasts. They emerge only to hunt Lupines and other creatures of the night, to kidnap brides and studs, or to serve as trackers for nomadic Sabbat packs. Members of this family are, as a general rule, more subhuman than most other revenants, and they delight in their perversity and savagery. Most Sabbat tend to avoid Bratovitch estates unless they are truly desperate. This is not out of fear — Bratovitches look up to Sabbat Cainites as “big, nasty uncles” of a sort — but rather out of disgust.",
      "ru": "Братовичи в основном сидят в своих уединённых сельских поместьях, разводя адских псов и прочих мерзких тварей. Они выбираются оттуда лишь затем, чтобы охотиться на Люпинов и других созданий ночи, похищать невест и производителей или служить следопытами кочевым стаям Шабаша. Члены этой семьи, как правило, ещё менее человечны, чем большинство других ревенантов, и упиваются своей извращённостью и дикостью. Большинство членов Шабаша избегают поместий Братовичей, если только не находятся в полном отчаянии. Не из страха — Братовичи смотрят на Каинитов Шабаша как на своего рода «больших страшных дядюшек», — а из отвращения."
     },
     {
      "en": "Cross a stereotypical back-country hill clan with a Tzimisce, and season with a liberal amount of pure Neanderthal hunt-kill-mate mentality, and you’ll have a good representation of a Bratovitch. The family primarily lairs in the North American wilderness, though a handful of outposts can be found in South America, and the family’s ancestral estate in Poland is still a respectably sized holding.",
      "ru": "Скрестите типичный лесной клан из глубинки с Цимисхом, щедро приправьте чистым неандертальским «охоться-убивай-спаривайся» — и получите довольно точное представление о Братовичах. Семья в основном гнездится в глуши Северной Америки, хотя несколько аванпостов есть в Южной Америке, а родовое поместье в Польше до сих пор остаётся солидным владением."
     }
    ],
    "weakness": [
     {
      "en": "Bratovitches are easily angered — some would say psychotic. They make all rolls to resist frenzy at +2 difficulty, and do not get along well with normal mortals.",
      "ru": "Братовичей легко разозлить — некоторые сказали бы, что они психопаты. Все броски на сопротивление Безумию они делают с +2 к сложности и плохо ладят с обычными смертными."
     }
    ],
    "discIds": [
     "animalism",
     "fortitude",
     "vicissitude"
    ]
   },
   "ducheski": {
    "name": {
     "en": "Ducheski",
     "ru": "Дучески"
    },
    "text": [
     {
      "en": "What little the Ducheski allow others to know about them indicates a history of treachery. Like most of the revenant bloodlines, the Ducheski claim to have once served the hoary Tzimisce of the Old World. Since those nights, however, something caused them to turn their backs on their erstwhile masters and throw their fates in with the Tremere. Needless to say, this has not earned them any favor with the Fiends.",
      "ru": "То немногое, что Дучески позволяют о себе знать, говорит о предательстве в их прошлом. Как и большинство ревенантских родов, Дучески утверждают, что когда-то служили древним Цимисхам Старого Света. Но с тех ночей что-то заставило их отвернуться от бывших хозяев и связать свою судьбу с Тремерами. Нечего и говорить, что Извергов это к ним не расположило."
     },
     {
      "en": "Ducheski revenants are rare, indeed, and some say the line is dying out after severing its connections with the Tzimisce who bred them so long ago. Rumors attribute a few crumbling manses to the family’s holdings, mostly spread through Europe. It is here that they serve their new masters, the Tremere. Although a few Ducheski sometimes receive the Embrace into the Clan, the Tremere generally prefer to keep them in roles of subservience. A few prominent Warlocks maintain Ducheski ghouls in their libraries, sanctums, and thaumaturgical laboratories, but by and large the family remains a well-guarded secret even among the ranks of the Tremere.",
      "ru": "Ревенанты Дучески действительно редки, и некоторые говорят, что род вымирает, разорвав связь с Цимисхами, которые вывели его так давно. Слухи приписывают семье несколько разваливающихся особняков, в основном разбросанных по Европе. Там они и служат своим новым хозяевам, Тремерам. Хотя некоторых Дучески порой принимают в Клан через Становление, Тремеры обычно предпочитают держать их в подчинённом положении. Несколько видных Чернокнижников держат гулей Дучески в своих библиотеках, святилищах и тауматургических лабораториях, но в целом семья остаётся тщательно охраняемой тайной даже среди Тремеров."
     },
     {
      "en": "The true genius of the Ducheski manifests in their talent with machines and contraptions. They are masters of mechanical devices, sometimes devising works of Da Vinci-like brilliance, though the purposes to which these machines are turned are almost always grim. To those elders who know of them, a Ducheski torture device or system of alembics is a sign of status, much like owning a piece of original artwork. To the Ducheski, it is the price for which they have sold their souls to escape the talons of the Tzimisce, a burden they silently bear.",
      "ru": "Истинный гений Дучески проявляется в их таланте к машинам и механизмам. Они мастера механических устройств и порой создают творения, достойные да Винчи, хотя служат эти машины почти всегда мрачным целям. Для старейшин, знающих о них, пыточное устройство или система перегонных кубов работы Дучески — знак статуса, вроде владения подлинником великого мастера. Для самих Дучески это цена, за которую они продали души, чтобы вырваться из когтей Цимисхов, — бремя, которое они несут молча."
     }
    ],
    "weakness": [
     {
      "en": "As a result of centuries spent under the thumb of the Tremere, the Ducheski have grown quite far from the human side of their beings. Isolation and inbreeding has caused an aberration in the minds, bodies, and personalities of the Ducheskis, who betray the birth defects and skittish personalities of those too far removed from outside human contact. No Ducheski may ever have a Social Trait above 2.",
      "ru": "За века под пятой Тремеров Дучески далеко ушли от человеческой стороны своей природы. Изоляция и близкородственные браки исказили их разум, тела и характер: у Дучески видны врождённые дефекты и пугливость тех, кто слишком долго был отрезан от людей. Ни одна Социальная Характеристика Дучески не может быть выше 2."
     }
    ],
    "discIds": [
     "auspex",
     "dominate",
     "thaumaturgy"
    ]
   },
   "grimaldi": {
    "name": {
     "en": "Grimaldi",
     "ru": "Гримальди"
    },
    "text": [
     {
      "en": "Once merchants in the Italian city-states of the 12th Century, the Grimaldis still enjoy a profitable position of go-between for the Sabbat’s dealings with mortal society. They are probably the most “normal” of the families, though some would argue that extreme wealth sets one apart as much as their vampire blood does. Grimaldis are usually groomed for positions of power, and it is not uncommon for a member of this family to hold a high political office or a corporate leadership role in his home city.",
      "ru": "Когда-то купцы итальянских городов-государств XII века, Гримальди до сих пор выгодно служат посредниками в делах Шабаша со смертным обществом. Пожалуй, они самые «нормальные» из семей, хотя кто-то возразил бы, что огромное богатство выделяет человека не меньше, чем вампирская кровь. Гримальди обычно готовят к положению во власти, и член этой семьи нередко занимает высокий политический пост или руководит корпорацией в родном городе."
     },
     {
      "en": "Starting at birth, Grimaldis enjoy every luxury that life has to offer, from private schools and tutors to decadent vacations at the most exclusive resorts to the most wonderful toys. In addition to furthering the political agendas of their masters, the Grimaldis have a second, more personal goal that is kept secret from all but the leaders of the family.",
      "ru": "С самого рождения Гримальди пользуются всеми благами жизни — от частных школ и учителей до роскошного отдыха на самых закрытых курортах и самых чудесных игрушек. Помимо продвижения политических планов своих хозяев, у Гримальди есть и вторая, более личная цель, которую держат в тайне от всех, кроме глав семьи."
     },
     {
      "en": "Grimaldi elders believe that their continued existence hinges on their utility to the Sabbat, and their destruction will be swift and total should the Tzimisce ever withdraw their aegis. Accordingly, the Grimaldi have begun to formulate contingency plans for a transfer of family loyalty either to the Ventrue of the Camarilla or to the Giovanni, should the Sabbat ever decide that the Grimaldis have outlived their usefulness. Needless to say, this information would ensure the family’s total obliteration should it ever come to light, so the privileged few who know of these treasonous thoughts make certain to stay well away from their nominal masters.",
      "ru": "Старейшины Гримальди считают, что их существование зависит от того, насколько они полезны Шабашу, и что если Цимисхи когда-нибудь лишат их покровительства, их уничтожат быстро и полностью. Поэтому Гримальди начали разрабатывать запасные планы перехода семьи под руку Вентру из Камарильи или Джованни, если Шабаш когда-нибудь решит, что Гримальди отжили своё. Нечего и говорить, что если эти сведения когда-нибудь всплывут, семью ждёт полное истребление, поэтому немногие посвящённые в эти изменнические замыслы стараются держаться подальше от своих номинальных хозяев."
     }
    ],
    "weakness": [
     {
      "en": "All Grimaldis past puberty are blood bound to Sabbat members of Bishop rank or above. This began as a safety measure to ensure that the Grimaldis did not betray the Sabbat in the course of their extensive mingling with mortal society, but has devolved to little more than a formal rite of passage and sign of majority in modern nights. Most Sabbat rarely call upon their thralls; those unlucky Grimaldi whose regnants frequently impose their will upon them are most likely to be written off as “acceptable losses” if and when the family decides to shift its allegiance.",
      "ru": "Все Гримальди старше подросткового возраста связаны Узами Крови с членами Шабаша в ранге Епископа или выше. Когда-то это было мерой предосторожности, чтобы Гримальди не предали Шабаш, постоянно вращаясь в смертном обществе, но в нынешние ночи выродилось почти в формальный обряд перехода и знак совершеннолетия. Большинство членов Шабаша редко пользуются своими рабами; тех несчастных Гримальди, чьи регнанты часто навязывают им свою волю, скорее всего спишут как «допустимые потери», если и когда семья решит сменить покровителя."
     }
    ],
    "discIds": [
     "celerity",
     "dominate",
     "fortitude"
    ]
   },
   "obertus": {
    "name": {
     "en": "Obertus",
     "ru": "Обертусы"
    },
    "text": [
     {
      "en": "Reclusive scholars, the Obertuses have managed to maintain their continued existence by avoiding the Sabbat’s notice and by feeding their Tzimisce patrons a steady trickle of research data. Originally librarians and clerics for the Tzimisce lords of the Byzantine Empire, the Obertus family moved first to the Clan’s ancestral homelands in Eastern Europe, then to the New World during the first waves of Sabbat colonization. They still maintain a strong presence in the New England states and the eastern Canadian provinces.",
      "ru": "Учёные-затворники Обертусы выживают, не попадаясь на глаза Шабашу и подкармливая своих покровителей-Цимисхов ровным ручейком исследовательских данных. Изначально библиотекари и клирики при владыках-Цимисхах Византийской империи, Обертусы сперва перебрались на исконные земли Клана в Восточной Европе, а затем — в Новый Свет с первыми волнами колонизации Шабаша. Они до сих пор прочно обосновались в штатах Новой Англии и восточных провинциях Канады."
     },
     {
      "en": "The Obertuses can best be characterized as chthonic, both in their reclusive small-town nature and in their constant search for knowledge that they may not necessarily want. Obertus research tends toward the paranormal: ghoulies, ghosties, long-legged beasties, and things that go bump in the night, among other subjects.",
      "ru": "Обертусов лучше всего описывает слово «хтонические» — и из-за их замкнутой провинциальной натуры, и из-за постоянного поиска знаний, которые им, может, и не нужны. Исследования Обертусов тяготеют к паранормальному: призраки, духи, длинноногие твари и всё, что шумит по ночам, среди прочего."
     },
     {
      "en": "Like the Grimaldis, the Obertuses have a secret objective that might well lead to their destruction should the Sabbat discover it. The Obertus family elders have come to believe that revenant existence is the key to the next logical step in human evolution: Homo obertus is destined to replace Homo sapiens, just as modern humans exterminated the Neanderthal. To this end, the family conducts experiments with various permutations on the Embrace and the ghouling process, using vitae from several captured Camarilla Kindred and one Tzimisce elder who was foolish enough to enter voluntary torpor in an Obertus-controlled fishing town outside Boston. No definite results have appeared yet, but the Obertuses believe they may be close to discovering the secret of perpetuating “ghoul” existence without a source of vampiric vitae.",
      "ru": "Как и у Гримальди, у Обертусов есть тайная цель, которая вполне может их погубить, если Шабаш о ней узнает. Старейшины семьи уверовали, что существование ревенантов — ключ к следующему логическому шагу человеческой эволюции: Homo obertus суждено сменить Homo sapiens, как современные люди истребили неандертальцев. Ради этого семья ставит опыты с разными вариантами Становления и превращения в гуля, используя витэ нескольких пленённых Сородичей Камарильи и одного старейшины-Цимисха, который имел глупость добровольно впасть в торпор в рыбацком городке под Бостоном, находящемся под властью Обертусов. Определённых результатов пока нет, но Обертусы верят, что близки к открытию тайны продления «гулевого» существования без источника вампирской витэ."
     }
    ],
    "weakness": [
     {
      "en": "The Obertuses were bred for intellectual ability, sometimes at the expense of stability, and are thus prone to monomania and similar psychological disorders. The vast majority of Obertus revenants suffer from the <a href=\"#derangements/obsessive-compulsive\">Obsessive-Compulsive</a> derangement. At the Storyteller’s discretion, an Obertus may suffer another appropriate derangement.",
      "ru": "Обертусов выводили ради интеллекта, порой в ущерб душевной устойчивости, поэтому они склонны к мономании и подобным психическим расстройствам. Подавляющее большинство ревенантов Обертус страдает <a href=\"#derangements/obsessive-compulsive\">обсессивно-компульсивным расстройством</a>. На усмотрение Рассказчика у Обертуса может быть и другой подходящий психоз."
     }
    ],
    "discIds": [
     "auspex",
     "obfuscate",
     "vicissitude"
    ]
   },
   "oprichniki": {
    "name": {
     "en": "Oprichniki",
     "ru": "Опричники"
    },
    "text": [
     {
      "en": "The Oprichniki, the vassals of Russia’s Tzimisce, can trace their origins down to the year. During the reign of Ivan the Terrible, these mortal mercenaries served as cutthroats to a mortal devil. Only Vlad Tepes himself could match Ivan’s reign of blood. The Oprichniki, in turn, carried out Ivan’s orders, performing acts of terror against the populace, flaying anyone who complained too loudly, and boiling the czar’s enemies.",
      "ru": "Опричники, вассалы русских Цимисхов, могут назвать год своего появления. В царствование Ивана Грозного эти смертные наёмники служили головорезами смертному дьяволу. Лишь сам Влад Цепеш мог сравниться с кровавым правлением Ивана. Опричники, в свою очередь, исполняли приказы Ивана, творя террор над народом, сдирая кожу с тех, кто слишком громко жаловался, и варя врагов царя заживо."
     },
     {
      "en": "The Oprichniki barely survived the reign of Ivan the Terrible, for they suffered his ministrations as well. He turned them upon each other in his final years, and only the vilest of their lot survived. The Russian Tzimisce took them in and used them as vassals over the remaining century. Surprisingly, the Oprichniki eventually became revenants, even though they never once served upon the Carpathians’ blighted soil. Fiends theorize the Oprichniki cursed themselves by serving Ivan the Terrible, though this is more fable than fact.",
      "ru": "Опричники едва пережили правление Ивана Грозного, потому что испытали на себе и его милости. В последние годы он натравил их друг на друга, и выжили лишь самые гнусные. Русские Цимисхи приютили их и весь оставшийся век держали в вассалах. Как ни удивительно, со временем опричники стали ревенантами, хотя ни разу не служили на проклятой земле Карпат. Изверги считают, что опричники прокляли себя, служа Ивану Грозному, но это скорее сказка, чем факт."
     },
     {
      "en": "Even before the rise and fall of the Iron Curtain, the Oprichniki were a well-kept secret, especially from the younger Transylvanian voivodes. The Russian Fiends desired the Oprichniki to be their henchmen and majordomos, whether they served as vassals, intermediaries, mouthpieces, bodyguards, or cutthroats. As such, the Tzimisce train the Oprichniki from birth to fulfill a variety of assignments and duties. Since the collapse of the Soviet Union, the Tzimisce are finally free of both Brujah idealists spouting proletariat rhetoric and the superstitious elders of the Camarilla casting dubious eyes toward the obviously exceptional skulkers in darkness maintained by the Fiends. To this night, the Oprichniki remain hidden from the majority of the Clan, serving independent Russian Tzimisce.",
      "ru": "Ещё до возведения и падения «железного занавеса» опричники были тщательно хранимой тайной, особенно от молодых трансильванских воевод. Русские Изверги хотели, чтобы опричники были их приспешниками и управителями — вассалами, посредниками, глашатаями, телохранителями или головорезами. Поэтому Цимисхи с рождения учат опричников выполнять самые разные задания и обязанности. После распада Советского Союза Цимисхи наконец освободились и от идеалистов-Бруха с их пролетарской риторикой, и от суеверных старейшин Камарильи, косо посматривавших на явно незаурядных теневых слуг Извергов. И по сей день опричники скрыты от большей части Клана и служат независимым русским Цимисхам."
     }
    ],
    "weakness": [
     {
      "en": "The Oprichniki drawback manifests more as a curse than a weakness. All revenants from this family, regardless their ethnic background, suffer at the hands of at least one ghost as per the 3-point Supernatural Flaw <a href=\"#merits/haunted\">Haunted</a>. Russian koldun believe the ghosts are the victims of Novgorod, a Russian city that the Oprichniki decimated in their mortal years. Ivan’s assault against Novgorod resulted in the murder and torture of thousands of innocent civilians, a crime the revenants carry with them. Even if an Oprichniki finds a way through Disciplines or magic to rid himself of his ghost, another always takes its place.",
      "ru": "Изъян опричников — скорее проклятие, чем слабость. Каждого ревенанта этой семьи, какого бы он ни был происхождения, преследует хотя бы один призрак — как при трёхочковом Сверхъестественном Недостатке <a href=\"#merits/haunted\">Преследуемый призраком</a>. Русские колдуны верят, что эти призраки — жертвы Новгорода, русского города, который опричники опустошили в свои смертные годы. Поход Ивана на Новгород обернулся убийствами и пытками тысяч невинных горожан — преступлением, которое ревенанты несут с собой. Даже если опричник найдёт способ избавиться от своего призрака Дисциплинами или магией, его место всегда занимает другой."
     }
    ],
    "discIds": [
     "animalism",
     "obfuscate",
     "vicissitude"
    ]
   },
   "zantosa": {
    "name": {
     "en": "Zantosa",
     "ru": "Зантоса"
    },
    "text": [
     {
      "en": "The Zantosas don’t really seem to have a reason for continued existence. In fact, if the average Sabbat vampire was asked her opinion of them (assuming she had even heard of revenant families), she would likely reply with a blank look. The Zantosa family appears to have outlived its usefulness, and exists primarily to continue its members’ decadent, self-indulgent lifestyles, and to provide entertainment for the Toreador antitribu, Serpents of the Light, and Tzimisce.",
      "ru": "Похоже, у Зантоса нет особых причин продолжать существование. Более того, спроси рядового вампира Шабаша, что он о них думает (если он вообще слышал о семьях ревенантов), — скорее всего, он лишь непонимающе посмотрит. Семья Зантоса, похоже, пережила свою полезность и существует главным образом ради того, чтобы её члены могли и дальше предаваться развратной, самоублажающей жизни и развлекать Тореадоров-антитрибу, Змей Света и Цимисхов."
     },
     {
      "en": "Once the cream of Eastern Europe’s social elite, the Zantosas have curdled and withdrawn, forsaking long-term socio-political manipulation for short-term gratification. The primary family pursuits these nights include petty crime, vice, black marketeering, and pushing the boundaries of sensation. Indeed, the only apparent reason the Zantosas haven’t been wiped out by a Black Hand-led pogrom already is that the end results wouldn’t be worth the effort expended to cleanse their penthouses, nightclubs, and movie studios.",
      "ru": "Когда-то сливки восточноевропейской знати, Зантоса скисли и замкнулись, променяв долгие общественно-политические игры на сиюминутные удовольствия. Главные занятия семьи в эти ночи — мелкие преступления, порок, чёрный рынок и поиск всё новых граней ощущений. В сущности, единственная видимая причина, по которой Зантоса до сих пор не стёрты погромом во главе с Чёрной Рукой, — результат не стоит усилий, которые придётся потратить на зачистку их пентхаусов, ночных клубов и киностудий."
     },
     {
      "en": "Recently, an internal purge rocked the Zantosa family estate in New York. No less than two dozen family members, most with previously impeccable reputations (as Zantosa reputations go), were put to death in sudden and grisly fashion by household elders. Sabbat inquiries were notably cursory (“let them kill themselves off” seems to have been the general attitude), and were met with responses that the destroyed parties had been caught dabbling in dark sorcery — a response that, curiously enough, did not warrant an Inquisition investigation.",
      "ru": "Недавно поместье семьи Зантоса в Нью-Йорке потрясла внутренняя чистка. Не меньше двух дюжин членов семьи, большей частью с прежде безупречной репутацией (по меркам Зантоса), были внезапно и жутко казнены старейшинами дома. Расспросы Шабаша были подчёркнуто поверхностными («пусть сами себя перебьют» — таким, похоже, было общее отношение), и на них отвечали, что уничтоженные баловались тёмным колдовством, — ответ, который, как ни странно, не повлёк расследования Инквизиции."
     },
     {
      "en": "The truth, known only to the Zantosa family’s uppermost echelon, is far more ominous. For the past several centuries, the Zantosa family has guarded a torporous form believed to be a Tzimisce vampire of great age. A year or so ago, the crypt in which the body in question lay was found empty with no prior warning and no evidence. No explanation has yet been forthcoming.",
      "ru": "Правда, известная лишь самой верхушке семьи Зантоса, куда зловещее. Несколько веков семья охраняла тело в торпоре, предположительно — очень древнего вампира-Цимисха. Около года назад склеп, где лежало тело, оказался пуст — без всякого предупреждения и без всяких следов. Объяснений этому так и не нашлось."
     }
    ],
    "weakness": [
     {
      "en": "Zantosas are rather weak-willed when it comes to resisting temptation. Accordingly, whenever a Zantosa is exposed to a particularly pleasurable experience, she must make a Willpower roll (difficulty determined by the Storyteller, depending on the experience in question). Failure indicates that the Zantosa is now obsessed with or addicted to that particular sensation (which can be anything from doing a new drug, to performing a particular sexual position, to enjoying a sumptuous wine, to the act of being fed upon), and will do damn near anything to experience it again.",
      "ru": "Зантоса довольно слабовольны, когда дело доходит до сопротивления искушению. Поэтому всякий раз, когда Зантоса испытывает особенно приятное переживание, она должна сделать бросок Силы Воли (сложность определяет Рассказчик в зависимости от переживания). Неудача означает, что теперь Зантоса одержима этим ощущением или зависима от него (это может быть что угодно — от нового наркотика или особой позы в постели до изысканного вина или самого ощущения, когда из тебя пьют кровь), и пойдёт почти на всё, чтобы испытать его снова."
     },
     {
      "en": "Zantosas are also unable to spend Willpower to resist any supernatural power that entices them toward a new source of pleasure, and many have met untimely ends at the hands of Cainites, fae, and stranger creatures.",
      "ru": "Кроме того, Зантоса не могут тратить Силу Воли, чтобы сопротивляться любой сверхъестественной силе, манящей их к новому источнику удовольствия, и многие из них безвременно погибли от рук Каинитов, фей и созданий куда более странных."
     }
    ],
    "discIds": [
     "auspex",
     "presence",
     "vicissitude"
    ]
   }
  },
  "othersTitle": {
   "en": "Other Families",
   "ru": "Другие семьи"
  },
  "othersIntro": {
   "en": "Other revenant families have come and gone over the centuries. Some may still exist tonight, while others have been crushed beneath the wheels of history.",
   "ru": "Другие семьи ревенантов появлялись и исчезали на протяжении веков. Некоторые, возможно, существуют и поныне, а другие были раздавлены колесом истории."
  },
  "others": [
   {
    "b": {
     "en": "Basarab",
     "ru": "Басараб"
    },
    "t": {
     "en": "Charismatic leaders and warriors who served the Tzimisce during the Dark Ages. The legendary Dracula may have risen from this line.",
     "ru": "Харизматичные вожди и воины, служившие Цимисхам в Тёмные века. Возможно, из этого рода вышел легендарный Дракула."
    }
   },
   {
    "b": {
     "en": "Danislav",
     "ru": "Даниславы"
    },
    "t": {
     "en": "Kin of the dreaded Lupines who came to serve the Tzimisce in ancient Transylvania.",
     "ru": "Родичи грозных Люпинов, пришедшие на службу Цимисхам в древней Трансильвании."
    }
   },
   {
    "b": {
     "en": "D’Habi",
     "ru": "Д’Аби"
    },
    "t": {
     "en": "Cultists who served — and betrayed — the Baali in the name of their vampire-god Nergal.",
     "ru": "Сектанты, служившие Баали — и предавшие их — во имя своего бога-вампира Нергала."
    }
   },
   {
    "b": {
     "en": "Enrathi",
     "ru": "Энрати"
    },
    "t": {
     "en": "A family of slave traders and merchants with roots stretching back further than the Roman empire. They dwell now in the Underworld with the Tal’Mahe’Ra.",
     "ru": "Семья работорговцев и купцов, чьи корни уходят глубже Римской империи. Ныне они обитают в Подземном мире вместе с Тал’Махе’Ра."
    }
   },
   {
    "b": {
     "en": "Giovanni",
     "ru": "Джованни"
    },
    "t": {
     "en": "Rumors say that some members of the mortal Giovanni family have become revenants through long exposure to the Blood.",
     "ru": "Говорят, что некоторые члены смертной семьи Джованни стали ревенантами от долгого соприкосновения с Кровью."
    }
   },
   {
    "b": {
     "en": "Krevcheski",
     "ru": "Кревчески"
    },
    "t": {
     "en": "A long-dead line, murdered by the Tzimisce after a great betrayal.",
     "ru": "Давно сгинувший род, уничтоженный Цимисхами после великого предательства."
    }
   },
   {
    "b": {
     "en": "Khazi",
     "ru": "Хази"
    },
    "t": {
     "en": "Servants of the “white god” Byelobog, betrayed by their own and exterminated during the Crusades.",
     "ru": "Слуги «белого бога» Белобога, преданные своими же и истреблённые во времена Крестовых походов."
    }
   },
   {
    "b": {
     "en": "Marijava",
     "ru": "Мариява"
    },
    "t": {
     "en": "Thugee cultists who became the spies and informers of the Nagaraja.",
     "ru": "Сектанты-туги, ставшие шпионами и осведомителями Нагараджа."
    }
   },
   {
    "b": {
     "en": "Rafastio",
     "ru": "Рафастио"
    },
    "t": {
     "en": "Blood magicians who preserve the Black Hand’s association with an ancient lodge of human wizards.",
     "ru": "Маги крови, хранящие связь Чёрной Руки с древней ложей человеческих чародеев."
    }
   },
   {
    "b": {
     "en": "Szantovich",
     "ru": "Шантовичи"
    },
    "t": {
     "en": "Transylvanian spies and infiltrators who allied with several Clans.",
     "ru": "Трансильванские шпионы и лазутчики, вступавшие в союз с несколькими Кланами."
    }
   },
   {
    "b": {
     "en": "Servants of Anushin-Rawan",
     "ru": "Слуги Анушин-Равана"
    },
    "t": {
     "en": "Debased fisherfolk who served an eccentric Ventrue in early modern Greece.",
     "ru": "Опустившиеся рыбаки, служившие эксцентричному Вентру в Греции раннего Нового времени."
    }
   }
  ]
 },
 "ritae": {
  "blood-bath": {
   "name": {
    "en": "The Blood Bath",
    "ru": "Кровавая Купель"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "This ritus is performed whenever Sect leaders wish to recognize a Sabbat vampire’s claim to a title, such as Bishop or Cardinal. The Blood Bath formalizes the vampire’s new status in the Sect. As many Sabbat as possible who will serve under this new leader must attend the ceremony, for failing to do so without an adequate reason is a grave slight to the leader in question. Starting with the priest conducting the ritus, attendant Sect leaders and other Sabbat take turns coming forward, kneeling in front of and expressing their endorsement of or allegiance to the Cainite, and contributing a quantity of blood into a large vessel. The newly titled vampire gives praise and/or advice to each of the vampires present, emphasizing the benefits the Sabbat stands to gain through the sharing of her wisdom. She then bathes in the blood donated to the pool. Following the ceremony, all vampires present drink from the bathing vessel (the blood in which is sometimes consecrated as a Vaulderie), symbolizing that they willingly partake of everything the new leader has to offer.",
     "ru": "Этот ритус совершается всякий раз, когда предводители Секты хотят признать право вампира Шабаша на титул, например Епископа или Кардинала. Кровавая Купель официально закрепляет новое положение вампира в Секте. На церемонии должно присутствовать как можно больше членов Шабаша, которым предстоит служить под началом нового предводителя: не прийти без уважительной причины — тяжкое оскорбление для него. Начиная со священника, проводящего ритус, присутствующие предводители Секты и прочие члены Шабаша по очереди выходят вперёд, преклоняют колени, выражают Каиниту поддержку или клянутся в верности и добавляют немного своей крови в большой сосуд. Новый носитель титула воздаёт каждому из присутствующих хвалу и/или даёт совет, подчёркивая, что Шабаш выиграет, если она поделится своей мудростью. Затем она омывается в собранной крови. После церемонии все присутствующие вампиры пьют из этого сосуда (кровь в нём иногда освящают как Валдери) в знак того, что охотно принимают всё, что может дать новый предводитель."
    }
   ],
   "system": [
    {
     "en": "Most Sabbat refuse to acknowledge a leader who has not been confirmed through a proper Blood Bath ceremony, if they have reason to suspect such.",
     "ru": "Большинство членов Шабаша отказываются признавать предводителя, если у них есть основания подозревать, что его не утвердили как положено, через Кровавую Купель."
    }
   ]
  },
  "blood-feast": {
   "name": {
    "en": "The Blood Feast",
    "ru": "Кровавый Пир"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "No formal Sabbat gathering would be complete without a Blood Feast. It serves both as sustenance and as a vehicle to express the Sabbat’s lust to exist as the ultimate predator. The Blood Feast is a ritual “meal,” in which captured vessels are suspended from the ceiling, bound to sculptures, or otherwise immobilized and fed from at the leisure of all vampires present. The feast itself is as much social gathering as it is a structured ritus, and many Sabbat make grand entrances, wearing the best of their finery.",
     "ru": "Ни одно официальное собрание Шабаша не обходится без Кровавого Пира. Он служит и пропитанием, и способом выразить жажду Шабаша быть высшим хищником. Кровавый Пир — ритуальная «трапеза», на которой пойманные сосуды подвешивают к потолку, привязывают к статуям или иначе обездвиживают, и все присутствующие вампиры пьют из них в своё удовольствие. Сам пир — не меньше светский раут, чем упорядоченный ритус, и многие члены Шабаша появляются на нём эффектно, в лучших нарядах."
    },
    {
     "en": "In preparation for a Blood Feast, a specially created pack or hunting party will have collected humans or even a rogue vampire or two the night before the feast. Much shouting, cheering, and baring of fangs occurs as the hunting party makes a formal presentation of the night’s feast to the highest-ranking Sabbat present. The official receives each victim and thanks the giver by kissing her forehead. He then hands the victims over to assistants, chosen to prepare the victims for the feast. They bind the victims’ hands and feet together and hoist them up on chains to hang at head level, or they tie (or nail) the victims to objects that prevent movement.",
     "ru": "Готовясь к Кровавому Пиру, специально созданная стая или охотничий отряд накануне ловит людей, а то и одного-двух вампиров-отщепенцев. Под крики, ликование и оскаленные клыки охотники торжественно преподносят ночное угощение самому высокопоставленному из присутствующих членов Шабаша. Тот принимает каждую жертву и благодарит дарителя поцелуем в лоб. Затем он передаёт жертв помощникам, избранным готовить их к пиру. Те связывают жертвам руки и ноги и подвешивают их на цепях на уровне головы или привязывают (или прибивают) к предметам, не дающим двигаться."
    },
    {
     "en": "The night after the preparation, ghouls or low-ranking Sabbat prepare the feast location by placing the vessels. After all the guests have arrived — it is considered grievously poor form to be fashionably late — the priest, Bishop, or Archbishop holding the service conducts the ritus, dedicating the vessels to the Sabbat. Cainites at the gathering then bite open the victims and feed on the fresh vitae, often licking the wounds closed so as not to waste. There is usually one victim for every three vampires present at the feast; the presiding priest, Bishop, or Archbishop gets first choice of the night’s treats, and he draws first blood.",
     "ru": "На следующую ночь гули или члены Шабаша низкого ранга готовят место пира, расставляя сосуды. Когда соберутся все гости — опаздывать, даже ради эффекта, считается страшной бестактностью, — священник, Епископ или Архиепископ, ведущий службу, совершает ритус и посвящает сосуды Шабашу. Затем собравшиеся Каиниты прокусывают жертв и пьют свежую витэ, часто зализывая раны, чтобы ничего не пропало. Обычно на каждых трёх присутствующих вампиров приходится по одной жертве; председательствующий священник, Епископ или Архиепископ первым выбирает угощение и первым пускает кровь."
    },
    {
     "en": "Some Cainites of the Sabbat have been formally censured by higher-ranking Sabbat and even members of the Inquisition and Black Hand for relying too heavily on the Blood Feast. To be sure, mass-kidnappings and the blood-stained halls left behind can lead vampire hunters to the trail of careless vampires.",
     "ru": "Некоторые Каиниты Шабаша получали официальные порицания от высших членов Шабаша и даже от Инквизиции и Чёрной Руки за то, что слишком полагались на Кровавый Пир. Ведь массовые похищения и оставшиеся после них залы, залитые кровью, могут вывести охотников на вампиров на след беспечных Каинитов."
    }
   ],
   "system": [
    {
     "en": "Each blood point a Blood Feast victim possesses mystically transforms into two as it leaves his body. By the third night after a Blood Feast, however, the blood once again condenses back down to its original amount (if it hasn’t been used and remains in a vampire’s body).",
     "ru": "Каждый пункт крови жертвы Кровавого Пира, покидая её тело, мистическим образом превращается в два. Однако к третьей ночи после Кровавого Пира кровь снова сгущается до прежнего количества (если её не потратили и она всё ещё в теле вампира)."
    }
   ]
  },
  "creation-rites": {
   "name": {
    "en": "Creation Rites",
    "ru": "Обряды Творения"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "To hear vampires outside the Sect talk, all Sabbat are created on the fly, with recruits being drained, fed, bashed over the head with a shovel, buried, and left to claw their way to the surface in a starving frenzy. This is not always the case. Most Sabbat use the “shovelhead method” only in times of war. This infamous method consists of collecting a number of victims, Embracing them with the tiniest quantity of blood possible, bashing them over the head with a shovel (to knock them unconscious before they frenzy), and burying them in a mass grave. The newly Embraced Cainites rouse quickly, and they must dig themselves out of the grave to sate their frenzy, often at the expense of the weaker vampires entombed with them. This method is simple, relatively quick, and quite effective at stripping victims of their Humanity. In any event, vampires created this way have not actually received their Creation Rites. In fact, the Sabbat does not even consider them vampires yet, and it has little reservation against throwing legions of these frenzied horrors against their foes.",
     "ru": "Послушать вампиров вне Секты, так всех членов Шабаша создают наспех: новобранцев осушают, поят кровью, бьют лопатой по голове, закапывают и оставляют выкапываться на поверхность в голодном Безумии. Это не всегда так. Большинство членов Шабаша прибегают к «методу лопаты» только во время войны. Этот печально известный метод состоит в том, чтобы собрать несколько жертв, обратить их, дав как можно меньше крови, ударить лопатой по голове (чтобы оглушить, пока они не впали в Безумие) и закопать в общей могиле. Новообращённые Каиниты быстро приходят в себя и, чтобы утолить Безумие, должны выкопаться из могилы, часто за счёт более слабых вампиров, похороненных вместе с ними. Метод прост, относительно быстр и весьма успешно лишает жертв Человечности. Как бы то ни было, созданные так вампиры на самом деле ещё не прошли Обряды Творения. Более того, Шабаш даже не считает их пока вампирами и без особых колебаний бросает легионы этих обезумевших чудовищ на врагов."
    },
    {
     "en": "The Creation Rites themselves are much more serious, marking the passage from nonentity into True Sabbat. After the Embrace, the new vampire is eligible for the Creation Rites only after he has demonstrated his worth to the Sect — perhaps the very night of his Embrace, perhaps years afterward. The ritus itself is quite simple — the priest merely touches a flaming brand to the initiate’s head and leads him in an oath of allegiance. The ceremony that precedes the Creation Rites, however, varies widely, and it is wholly in the hands of the Cainite’s sire. Some Panders and Brujah antitribu have ceremonies not unlike gang initiations, which involve pummeling the vampire in question until the sire decides he’s had enough. Tzimisce ceremonies are much more civil and formal affairs, often involving recitations of one’s lineage and praise of one’s sire. Some vampires require no ceremony at all, deciding that they have all the proof that they need from a given vampire’s performance, while still others require Byzantine trials or bizarre acts like bestiality, kidnapping, murder, self-mutilation, or other depravity.",
     "ru": "Сами же Обряды Творения куда серьёзнее: они знаменуют переход из ничтожества в истинные члены Шабаша. После Становления новый вампир допускается к Обрядам Творения, лишь доказав Секте свою ценность — может, в ту же ночь, когда его обратили, а может, годы спустя. Сам ритус очень прост: священник лишь касается головы посвящаемого горящим факелом и произносит с ним клятву верности. Зато церемония перед Обрядами Творения бывает самой разной и целиком зависит от сира Каинита. У некоторых Сводников и Бруха-антитрибу церемонии похожи на посвящение в банду: вампира избивают, пока сир не решит, что с него хватит. Церемонии Цимисхов куда учтивее и торжественнее и часто включают перечисление родословной и восхваление сира. Одним вампирам не нужна никакая церемония — им вполне достаточно того, как вампир проявил себя, а другие требуют замысловатых испытаний или странных поступков вроде скотоложства, похищения, убийства, членовредительства или иных извращений."
    },
    {
     "en": "The Rites serve several purposes, both practical and symbolic. The flames help reduce the new Sabbat’s fear of fire, while the ceremony teaches him what is expected of a Sabbat member like himself. Immediately following the Creation Rites comes a Vaulderie, which binds the Cainite to the pack — his new, immortal family.",
     "ru": "Обряды служат нескольким целям, и практическим, и символическим. Пламя помогает новичку меньше бояться огня, а церемония учит его, чего ждут от члена Шабаша. Сразу после Обрядов Творения следует Валдери, которое связывает Каинита со стаей — его новой бессмертной семьёй."
    }
   ],
   "system": [
    {
     "en": "Without the Creation Rites, a vampire is not truly a vampire in the eyes of Sabbat. Such an unfortunate may not participate in Sabbat ritae or functions until he has received the Creation Rites, and is often kicked about, abused, and ordered around at any of the “real” vampires’ whims.",
     "ru": "Без Обрядов Творения вампир в глазах Шабаша не настоящий вампир. Такой бедолага не может участвовать в ритаэ и делах Шабаша, пока не пройдёт Обряды Творения, и им часто помыкают, издеваются над ним и гоняют по прихоти любого «настоящего» вампира."
    }
   ]
  },
  "fire-dance": {
   "name": {
    "en": "Fire Dance",
    "ru": "Огненный Танец"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "To most vampires, fire is something to be feared and avoided, yet not to the Sabbat. While they still fear it, they are not above turning it loose on their enemies. To be fully Sabbat, one must face the Rötschreck and master it.",
     "ru": "Большинство вампиров боится огня и избегает его, но не Шабаш. Его члены по-прежнему боятся огня, но не прочь обратить его против врагов. Чтобы стать настоящим членом Шабаша, нужно встретиться лицом к лицу с Ротшреком и обуздать его."
    },
    {
     "en": "To enact this ritus, the priest lights a large bonfire in a place secure from mortal eyes. Through the rhythmic beating of a drum, chanting, or both, participating Cainites enter a trance-like frenzy, whirling around the flames, writhing before them and even prostrating themselves in front of the blaze. As the ceremony reaches its peak, the vampires rave and chant, and encourage each other to jump through the flames. They make fantastic leaps, some even turning aerial somersaults over and over again to the point of exhaustion. The Fire Dance comes to a close when the last vampire present has jumped through the flames and collapsed from all the activity.",
     "ru": "Совершая этот ритус, священник разжигает большой костёр в месте, скрытом от глаз смертных. Под ритмичный бой барабана, пение или и то и другое участвующие Каиниты впадают в похожее на транс Безумие: кружатся вокруг пламени, извиваются перед ним и даже простираются перед костром ниц. Когда церемония достигает пика, вампиры неистовствуют, распевают и подбивают друг друга прыгать через огонь. Они совершают невероятные прыжки, некоторые раз за разом крутят сальто в воздухе до полного изнеможения. Огненный Танец заканчивается, когда последний из присутствующих вампиров перепрыгнет через пламя и рухнет без сил."
    }
   ],
   "system": [
    {
     "en": "For a vampire to even approach the blazes, the player must succeed in a Courage roll (difficulty only 5, because of the trance-frenzy). For a vampire to successfully leap the flames, the player must make a Dexterity + Athletics roll (difficulty 6 to simply jump the flames, though Storytellers should feel free to increase the difficulty if the character tries to leap in a particularly dramatic or acrobatic way).",
     "ru": "Чтобы вампир хотя бы приблизился к пламени, игроку нужен успешный бросок Смелости (сложность всего 5 из-за транса-Безумия). Чтобы перепрыгнуть через огонь, игрок делает бросок Ловкость + Атлетика (сложность 6 для простого прыжка через пламя, хотя Рассказчик может повысить сложность, если персонаж пытается прыгнуть особенно эффектно или акробатически)."
    },
    {
     "en": "After a Fire Dance, characters who leapt through the flames gain a temporary bonus point of Courage for the three nights following the ritus. This bonus point may even exceed the normal Virtue limit of 5.",
     "ru": "После Огненного Танца персонажи, перепрыгнувшие через пламя, на три ночи после ритуса получают временный дополнительный пункт Смелости. Этот пункт может даже превысить обычный предел Добродетели в 5."
    }
   ]
  },
  "games-of-instinct": {
   "name": {
    "en": "Games of Instinct",
    "ru": "Игры Инстинкта"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "The vampires of the Sabbat engage in numerous sanctioned “games,” adjudicated by their Pack Priests to maintain their predatory edge. These games take various forms, and different packs practice different styles — everything from parodies of children’s games or sports to completely unique vampiric tests of skill can be made into a Game of Instinct. The only commonality between the games is that the priest presides over them, consecrating them as righteous exercises. Here are some common examples:",
     "ru": "Вампиры Шабаша играют в многочисленные дозволенные «игры», за которыми следят Священники стай, чтобы члены стаи не теряли хищной хватки. Эти игры бывают самыми разными, и у разных стай свои стили — Игрой Инстинкта можно сделать что угодно, от пародий на детские игры или спорт до совершенно особых вампирских состязаний в мастерстве. Объединяет эти игры лишь то, что ими руководит священник, освящая их как праведные упражнения. Вот несколько распространённых примеров:"
    }
   ],
   "list": [
    {
     "b": {
      "en": "Cowboys and Indians/Cops and Robbers",
      "ru": "Ковбои и индейцы / Казаки-разбойники"
     },
     "t": {
      "en": "The object of Cowboys and Indians is to capture or incapacitate (but not kill) as many members of the other side as possible. Because of vampires’ innate resistance to damage, this is easier said than done, and bullets aplenty fly during these games. The team that knocks the other out of commission is the winner.",
      "ru": "Цель игры — захватить или вывести из строя (но не убить) как можно больше игроков другой стороны. Из-за врождённой стойкости вампиров к урону сказать это легче, чем сделать, и пуль в этих играх летает предостаточно. Побеждает команда, которая выведет из строя другую."
     }
    },
    {
     "b": {
      "en": "Demolition Derby",
      "ru": "Гонки на выживание"
     },
     "t": {
      "en": "Starting at opposite ends of a street or parking lot, pack members set their cars on fire and charge another team’s car. After much bashing and crashing, one team inevitably has to flee their car or burn to death; the first team to exit its vehicle loses.",
      "ru": "Стартуя с противоположных концов улицы или парковки, члены стаи поджигают свои машины и мчатся на машину другой команды. После множества ударов и столкновений одной команде неизбежно приходится покинуть машину или сгореть заживо; проигрывает команда, первой вылезшая из машины."
     }
    },
    {
     "b": {
      "en": "Dogtagging",
      "ru": "Метка"
     },
     "t": {
      "en": "The object of the game is to capture a werewolf, tag its ear (with tags similar to kind used by cattle ranchers), and turn it loose.",
      "ru": "Цель игры — поймать оборотня, повесить ему на ухо бирку (вроде тех, что используют скотоводы) и отпустить."
     }
    },
    {
     "b": {
      "en": "Rat Race",
      "ru": "Крысиные бега"
     },
     "t": {
      "en": "A human is sealed in a labyrinth of some sort, such as an abandoned factory or part of a sewer system. The human is given weapons that can hurt vampires, such as handguns, knives, blow-torches, or chainsaws. The participating vampires, starting in different locations in the maze, hunt the human, while the human tries desperately to escape the vampires. Whichever vampire captures and drains the human first, wins. An alternative to the Rat Race — the Bat Race — involves vampires only.",
      "ru": "Человека запирают в каком-нибудь лабиринте, например на заброшенной фабрике или в части канализации. Ему дают оружие, способное ранить вампиров: пистолеты, ножи, паяльные лампы или бензопилы. Участвующие вампиры, стартуя из разных мест лабиринта, охотятся на человека, а тот отчаянно пытается от них сбежать. Побеждает вампир, первым поймавший и осушивший человека. Есть разновидность Крысиных бегов — «Мышиные бега», в которых участвуют только вампиры."
     }
    },
    {
     "b": {
      "en": "Rousing the Beast",
      "ru": "Пробуждение Зверя"
     },
     "t": {
      "en": "The participant has to dig up the victim of a failed mass-Embrace. Once the crazed creature breaks the surface and frenzies, it is up to the game participant to immobilize her and destroy her.",
      "ru": "Участник должен выкопать жертву неудачного массового Становления. Когда обезумевшее создание выберется на поверхность и впадёт в Безумие, участнику предстоит обездвижить и уничтожить его."
     }
    }
   ],
   "system": [
    {
     "en": "Storytellers and players are encouraged to develop their own Games of Instinct; basically, any mayhem works for this ritus as long as the Pack Priest recognizes it and bestows her blessing upon it. Once completed, for the duration of one story, the winner(s) of a given Game of Instinct receive one bonus die to the dice pool of the Ability they used the most during the game. A player may not have more than one Skill augmented in this way for any given story.",
     "ru": "Рассказчикам и игрокам советуется придумывать собственные Игры Инстинкта; по сути, для этого ритуса годится любое буйство, если Священник стаи признает его и благословит. По завершении игры победитель (или победители) на одну историю получают один дополнительный кубик к пулу Способности, которой больше всего пользовались в игре. За одну историю игрок может усилить так не больше одной Способности."
    }
   ]
  },
  "monomacy": {
   "name": {
    "en": "Monomacy",
    "ru": "Мономахия"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "It is inevitable that, among vampires as headstrong and violent as those of the Sabbat, differences of opinion occur. While the vast majority of these conflicts are handled with all the civility and reason a Sabbat can muster, some grievances are so deep as to warrant a more serious solution. When two (or more) Sabbat are unable to come to a resolution, the ritus of Monomacy serves to settle the issue.",
     "ru": "Среди таких упрямых и жестоких вампиров, как члены Шабаша, разногласия неизбежны. Подавляющее большинство конфликтов разрешается со всей учтивостью и рассудительностью, на какие способен член Шабаша, но некоторые обиды так глубоки, что требуют более серьёзного решения. Когда два (или больше) члена Шабаша не могут прийти к согласию, спор разрешает ритус Мономахии."
    },
    {
     "en": "Monomacy is usually practiced by only ranking members of packs. Many young Sabbat are too violent and hotheaded to recognize the gravity of ritual combat to the death, and would resort to it every time a packmate took blood from a vessel they decided they liked. As such, this ritus is conducted by the Pack Priest (or a higher ranking Sabbat, if the challenge is cross-pack), to whom a challenge is issued simultaneously with the challenge to the rival. The priest then decides whether or not the grudge is worth Monomacy, and whether or not she chooses to preside over the ritual. Should the priest deem the cause worthy, the challenged vampire may decline. In theory, there is nothing wrong with declining a challenge, but unless the challenger is of such little consequence as to be below the challengee’s notice, declining usually involves a great loss of face (and perhaps an unsanctioned duel afterward).",
     "ru": "Обычно к Мономахии прибегают лишь высокопоставленные члены стай. Многие молодые члены Шабаша слишком жестоки и горячи, чтобы понимать всю серьёзность ритуального поединка насмерть, и прибегали бы к нему всякий раз, когда собрат по стае выпьет из приглянувшегося им сосуда. Поэтому этот ритус проводит Священник стаи (или член Шабаша выше рангом, если вызов брошен члену другой стаи), которому вызов объявляется одновременно с вызовом сопернику. Затем священник решает, стоит ли обида Мономахии и станет ли он руководить ритуалом. Если священник сочтёт повод достойным, вызванный вампир может отказаться. В теории в отказе нет ничего дурного, но если только вызвавший не настолько ничтожен, чтобы быть ниже внимания вызванного, отказ обычно оборачивается серьёзной потерей лица (а может, и несанкционированной дуэлью потом)."
    },
    {
     "en": "The actual practice of Monomacy varies widely — no formal code exists as to the choice of weapons, locations, or even terms of victory. Most often, Monomacy duels are fought to Final Death in some ridiculously dangerous or highly inaccessible place like an iron foundry or atop a skyscraper. Whether or not the vampires may use weapons, Disciplines, or other assets is typically the decision of the challenged. On the priest’s invocation, the combat begins, and the last vampire standing is declared the winner, usually followed by other ritae and celebration.",
     "ru": "На деле Мономахия бывает очень разной — формального кодекса о выборе оружия, места или даже условий победы нет. Чаще всего поединки Мономахии ведутся до Окончательной Смерти в каком-нибудь до нелепости опасном или труднодоступном месте, например в литейном цехе или на крыше небоскрёба. Могут ли вампиры использовать оружие, Дисциплины или другие средства, обычно решает вызванный. По слову священника бой начинается, и последний оставшийся на ногах вампир объявляется победителем, после чего обычно следуют другие ритаэ и празднование."
    }
   ],
   "system": [
    {
     "en": "The details of Monomacy are best left to the story — troupes should be encouraged to add all the pomp and circumstance they wish to the ritus, though the exact details differ from pack to pack. The challenger decides upon the time and location of the duel. The challenged decides whether or not weapons will be used and what they will be, as well as any other details (until first blood instead of Final Death, no Disciplines, participants must wear blindfolds, participants must ride the wave of frenzy during the duel, etc.).",
     "ru": "Подробности Мономахии лучше оставить на откуп истории — труппам стоит добавлять в ритус столько пышности и торжественности, сколько им хочется, хотя точные детали у разных стай разные. Вызывающий выбирает время и место поединка. Вызванный решает, будет ли оружие и какое, а также все прочие подробности (до первой крови вместо Окончательной Смерти, без Дисциплин, с завязанными глазами, участники должны оседлать волну Безумия во время поединка и т. п.)."
    },
    {
     "en": "The priest administering the ritus is an adjudicating official — the duel begins and ends on her word, and it may be aborted at any time. It is even within the priest’s power to declare a Monomacy null and void after the fact, but the priest who does this to favor her own candidate is looked upon with extreme displeasure thereafter by other Sabbat.",
     "ru": "Священник, проводящий ритус, — судья: поединок начинается и заканчивается по его слову, и он может прервать его в любой момент. Священник даже вправе задним числом объявить Мономахию недействительной, но тот, кто делает это в пользу своего ставленника, потом встречает крайнее неодобрение других членов Шабаша."
    }
   ]
  },
  "sermons-of-caine": {
   "name": {
    "en": "Sermons of Caine",
    "ru": "Проповеди Каина"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "Some members of the Sabbat value their knowledge of the Book of Nod. Others don’t know or care about the book, and they see their role in the Sabbat as one of endless war and violence. Those members who take the story of their origins very seriously often gather to hear sermons on their history to remind them who and what they are. This reminder serves to strengthen their loyalty to the Sect and their ideology. Pack members take turns reciting from the Book of Nod, while the others sit in a semicircle holding lit candles and meditating on the passages. The sermons are sometimes followed by the Vaulderie, and, among more intellectual packs, intense deliberation. Pack members often discuss the passages read during the ritus almost until dawn.",
     "ru": "Некоторые члены Шабаша дорожат знанием Книги Нода. Другие о ней не знают или им всё равно, и они видят свою роль в Шабаше в бесконечной войне и насилии. Те, кто всерьёз относится к истории своего происхождения, часто собираются послушать проповеди о своей истории, чтобы помнить, кто они и что они такое. Это напоминание укрепляет их верность Секте и её идеологии. Члены стаи по очереди читают из Книги Нода, а остальные сидят полукругом с зажжёнными свечами и размышляют над прочитанным. Иногда после проповедей следует Валдери, а в более интеллектуальных стаях — напряжённые обсуждения. Члены стаи часто обсуждают прочитанные на ритусе отрывки почти до рассвета."
    },
    {
     "en": "Vampire history, particularly as far back as Cainite legendry is largely an oral tradition — very few copies of the Book of Nod actually exist. Few, if any, Sabbat packs can agree unanimously on the exact phraseology of a given passage from the book. The Sect is divided on this matter — some Sabbat believe that as long as the spirit of the Book of Nod is preserved, the letter is irrelevant, while others maintain that for all Sabbat to have the same reference, a standard book needs to be decided upon. This schism, of course, results in a wide variety of individual positions on the matter, from violent support on both ends of the spectrum to a profound ambivalence for anything outside one’s pack’s take on the matter.",
     "ru": "История вампиров, особенно если уходить вглубь до преданий Каинитов, — в основном устная традиция: настоящих экземпляров Книги Нода очень мало. Мало какие стаи Шабаша (если вообще такие есть) единодушны в точной формулировке того или иного отрывка. Секта в этом вопросе расколота: одни считают, что пока сохраняется дух Книги Нода, буква неважна, другие настаивают, что всем членам Шабаша нужен один и тот же источник, а значит, нужно утвердить канонический текст. Этот раскол, конечно, порождает множество личных позиций — от яростной поддержки на обоих концах спектра до глубокого безразличия ко всему, что выходит за пределы взглядов собственной стаи."
    }
   ],
   "system": [
    {
     "en": "While this ritus does not require a system for a mechanical effect, some Storytellers may wish to award experience points toward the <a href=\"#abilities/expert-knowledge\">Expert Knowledge</a>: Noddist Lore or a specialization in <a href=\"#abilities/occult\">Occult</a> for participation in this ritus. Otherwise, this convention is simply an opportunity for Storytelling, roleplaying, and revealing bits of the great Cainite mystery.",
     "ru": "Хотя этот ритус не требует системы ради механического эффекта, некоторые Рассказчики могут давать за участие в нём опыт на <a href=\"#abilities/expert-knowledge\">Экспертное Познание</a>: нодистика или на специализацию в <a href=\"#abilities/occult\">Оккультных Знаниях</a>. В остальном этот обычай — просто возможность для повествования, отыгрыша и раскрытия кусочков великой тайны Каинитов."
    }
   ]
  },
  "war-party": {
   "name": {
    "en": "The War Party",
    "ru": "Военный Поход"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "The Sabbat thrives on diablerie and the destruction of elders, and this dangerous ritus serves to facilitate both of those urges.",
     "ru": "Шабаш живёт диаблери и уничтожением старейшин, и этот опасный ритус помогает утолить обе эти страсти."
    },
    {
     "en": "War parties consist of multiple packs that vie for the blood of a non-Sabbat elder. Packs participating in the War Party compete against one another for the privilege of killing and diablerizing the elder, but rarely do the packs come into deadly conflict with each other, reserving their violence for their target.",
     "ru": "В Военном Походе участвует несколько стай, которые соперничают за кровь старейшины не из Шабаша. Участвующие стаи состязаются за право убить старейшину и совершить над ним диаблери, но редко доходят до смертельных столкновений друг с другом, приберегая насилие для цели."
    },
    {
     "en": "In preparation for a War Party, the participating packs gather and celebrate. They may also perform the Fire Dance, listen to Sermons of Caine, and participate in a Blood Feast or Vaulderie. The chief of the War Party, usually the most accomplished or highest-ranking priest among the packs, offers the assembled packs the challenge. She stands before the individual packs, each lined up behind their leaders, and asks each of the packs’ leaders in turn, “Do you come freely to war, and do you take up this noble cause, never resting until the blood of our enemy is spilled?” The leaders respond with a forceful “We do!” Only after the packs have committed to the hunt does he reveal the identity of their target. A pack suffers great humiliation if it backs out of a challenge after its members have committed themselves to this most dangerous game. For the remainder of the night, the vampires hold a revel, preparing themselves for the hunt the next evening holds in store.",
     "ru": "Готовясь к Военному Походу, участвующие стаи собираются и празднуют. Они могут также исполнить Огненный Танец, послушать Проповеди Каина и принять участие в Кровавом Пире или Валдери. Глава Военного Похода, обычно самый опытный или высокопоставленный священник среди стай, бросает собравшимся стаям вызов. Она встаёт перед каждой стаей, выстроившейся за своим вожаком, и по очереди спрашивает каждого вожака: «Идёте ли вы на войну по доброй воле и принимаете ли это благородное дело, не зная покоя, пока не прольётся кровь нашего врага?» Вожаки громко отвечают: «Идём!» Лишь после того, как стаи взяли на себя обязательство охотиться, глава называет их цель. Стая, отказавшаяся от вызова после того, как её члены поклялись участвовать в этой опаснейшей игре, покрывает себя великим позором. Остаток ночи вампиры пируют, готовясь к охоте, которая ждёт их следующим вечером."
    },
    {
     "en": "The War Party sets out after its prey on the night following the challenge — the hunt has begun. Sabbat vampires on the warpath stop at nothing to take down their prey. They kill, burn, smash, and overturn anyone or anything that stands between them and their target. The winning pack is the one whose member consumes the elder’s blood first. The target, unliving or dead, or some recognizable portion of the target, must be brought back to the place where the packs accepted the challenge. The Chief of the War Party accepts this trophy and bestows her blessing over the winning pack. Once the chief recognizes the winner, all bets are settled and another celebration is held.",
     "ru": "Военный Поход выходит за добычей на следующую ночь после вызова — охота началась. Вампиры Шабаша на тропе войны ни перед чем не останавливаются, чтобы настичь добычу. Они убивают, жгут, крушат и сметают всех и всё, что стоит между ними и целью. Побеждает стая, член которой первым выпьет кровь старейшины. Цель — не-живую или мёртвую — или узнаваемую её часть нужно доставить туда, где стаи приняли вызов. Глава Военного Похода принимает этот трофей и благословляет стаю-победительницу. Когда глава признает победителя, все пари закрываются и устраивается новое празднество."
    }
   ],
   "system": [
    {
     "en": "The vampire partaking of the diablerie gains the benefits of committing the <a href=\"glossary.html#amaranth\">Amaranth</a>. Vampires who belong to the winning pack gain a temporary point of Sabbat Status. This point disappears at the end of the next War Party (unless the same pack wins again), or at the end of the next grandiose Sabbat affair. At the Storyteller’s option, this Sabbat Status point may be made permanent if the hunted elder was of exceptional power or reputation.",
     "ru": "Вампир, совершивший диаблери, получает все выгоды <a href=\"glossary.html#amaranth\">Амаранта</a>. Вампиры из стаи-победительницы получают временный пункт Статуса в Шабаше. Этот пункт исчезает в конце следующего Военного Похода (если только та же стая не победит снова) или в конце следующего большого торжества Шабаша. На усмотрение Рассказчика этот пункт Статуса может стать постоянным, если преследуемый старейшина был необычайно могущественным или знаменитым."
    }
   ]
  },
  "wild-hunt": {
   "name": {
    "en": "The Wild Hunt",
    "ru": "Дикая Охота"
   },
   "group": "auctoritas",
   "text": [
    {
     "en": "One of the greatest crimes a Sabbat can commit is to turn traitor, and the Sect protects its secrets. If a member reveals a Sect secret to the enemy, she is punished severely. If a Sabbat leaks information of a vital nature, a priest may call for a Wild Hunt. The Wild Hunt is much like the blood hunt, but ends with the eradication of the offending Sabbat Sect member, as well as anyone — Kindred or kine — who may have knowledge of the betrayal. The gravity of the Wild Hunt depends upon the traitor in question — the packs are expected to police their own ranks, while high-profile turncoats receive the attention of Archbishops, Prisci, Cardinals, and all those who serve them.",
     "ru": "Одно из тягчайших преступлений члена Шабаша — предательство, и Секта бережёт свои тайны. Если член Секты выдаст её тайну врагу, его сурово наказывают. Если член Шабаша выдаст жизненно важные сведения, священник может объявить Дикую Охоту. Дикая Охота во многом похожа на Охоту Крови, но заканчивается уничтожением провинившегося члена Секты, а также всех — Сородичей или смертных, — кто может знать о предательстве. Размах Дикой Охоты зависит от того, кто предатель: стаи должны сами наводить порядок в своих рядах, а высокопоставленными перебежчиками занимаются Архиепископы, Прискусы, Кардиналы и все, кто им служит."
    },
    {
     "en": "The priest assembles the local Sabbat and formally calls them to the hunt, which is sometimes similar to the preface of a War Party. Once caught, the offending Sabbat is staked and immobilized. The pack takes her before the Ductus and Pack Priest (or Bishop, etc.), who recite her crimes to her packmates. The pack then torments the offender in whatever manner it deems appropriate — hot irons, Vicissitude, and mutilation are the least-creative forms of vengeance a righteous pack can inflict on a traitor. Finally, the pack destroys the traitor by throwing her (still staked) on a consecrated burning pyre.",
     "ru": "Священник собирает местных членов Шабаша и торжественно призывает их на охоту, иногда наподобие вступления к Военному Походу. Пойманного провинившегося пронзают колом и обездвиживают. Стая доставляет его к Дуктору и Священнику стаи (или Епископу и т. п.), которые перечисляют его преступления его собратьям по стае. Затем стая мучает провинившегося так, как сочтёт нужным: раскалённое железо, Вицисситуд и увечья — самые нехитрые способы мести, какие праведная стая может применить к предателю. Наконец стая уничтожает предателя, бросая его (всё ещё с колом в сердце) на освящённый погребальный костёр."
    },
    {
     "en": "After the traitor meets her end, the Sabbat pursues those who either learned of the secret or were involved. Sabbat justice is relentless — the Sect stops at nothing to ensure their security. Naturally, the Sabbat cannot know about every little (or even many of the big) secrets that slip through the cracks. Frustration over this fact often makes things doubly bad for those they do catch.",
     "ru": "Когда предатель встретит свой конец, Шабаш преследует тех, кто узнал тайну или был замешан. Правосудие Шабаша неумолимо — Секта ни перед чем не останавливается ради своей безопасности. Конечно, Шабаш не может знать обо всех мелких (и даже многих крупных) тайнах, что просачиваются наружу. Досада от этого часто делает участь тех, кого всё-таки поймали, вдвойне ужасной."
    }
   ],
   "system": [
    {
     "en": "Sabbat who are subject to the Wild Hunt are no longer Sabbat, and thus, no longer considered by the Sect to be vampires at all. No amount of groveling can convince the Sect to take back a traitor, though this harsh reality comes more out of security than bullheadedness.",
     "ru": "Члены Шабаша, на которых объявлена Дикая Охота, больше не члены Шабаша и, значит, Секта вообще больше не считает их вампирами. Никакие унижения не убедят Секту принять предателя обратно, хотя эта жестокая реальность объясняется скорее заботой о безопасности, чем упрямством."
    }
   ]
  },
  "acceptance-ritus": {
   "name": {
    "en": "Acceptance Ritus",
    "ru": "Ритус Принятия"
   },
   "group": "ignoblis",
   "text": [
    {
     "en": "This ritus welcomes a new member to a particular pack, to recognize the ascension of a recruit, or any time a change in power or membership occurs (such as a new Ductus or Pack Priest). Each member of the pack must recognize the new position of their fellow Sabbat in a personal manner, be it by sharing blood, the giving of a gift, or whatever. The Sabbat being accepted must make an oath of allegiance to each member of the pack, and to the Sabbat cause in general. The Acceptance Ritus differs from the Creation Rites because it is more social than supernatural. A Sabbat may have received his Creation Rites, but may be snubbed by a pack that refuses to extend him the ritus of acceptance.",
     "ru": "Этот ритус приветствует нового члена стаи, отмечает возвышение новобранца или совершается при любой смене власти или состава (например, при появлении нового Дуктора или Священника стаи). Каждый член стаи должен лично признать новое положение собрата — поделившись кровью, вручив подарок или как-то ещё. Принимаемый член Шабаша должен принести клятву верности каждому члену стаи и делу Шабаша в целом. Ритус Принятия отличается от <a href=\"#ritae/creation-rites\">Обрядов Творения</a> тем, что он скорее общественный, чем сверхъестественный. Член Шабаша может пройти Обряды Творения и всё же получить отказ от стаи, которая не желает совершить над ним ритус принятия."
    }
   ]
  },
  "contrition-ritus": {
   "name": {
    "en": "Contrition Ritus",
    "ru": "Ритус Покаяния"
   },
   "group": "ignoblis",
   "text": [
    {
     "en": "Even Sabbat commit sins and indiscretions, for which they sometimes need to atone. The Contrition Ritus allows for this, much in the same manner a Catholic confession works. This ritus is perhaps the most important of the ignoblis ritae, as many Inquisitors, Black Hand operatives, Pack Priests, and Ducti offer a choice of contrition or death to Sabbat who have committed wrongs upon the Sect. All sensible Sabbat take these ritae as seriously as they would any other, for only by the grace of their betters can they continue to exist. Of course, many disingenuous Sabbat may make an insincere act of contrition, but they might not be extended the option next time.",
     "ru": "Даже члены Шабаша грешат и совершают проступки, за которые иногда нужно искупление. Ритус Покаяния даёт такую возможность, во многом как католическая исповедь. Пожалуй, это важнейший из <i>ignoblis ritae</i>, ведь многие Инквизиторы, агенты Чёрной Руки, Священники стай и Дукторы предлагают членам Шабаша, провинившимся перед Сектой, выбор между покаянием и смертью. Все здравомыслящие члены Шабаша относятся к этим ритаэ так же серьёзно, как к любым другим, ведь существовать дальше они могут лишь по милости старших. Конечно, многие лицемерные члены Шабаша каются неискренне, но в следующий раз им могут и не предложить такого выбора."
    }
   ]
  },
  "stealth-ritus": {
   "name": {
    "en": "Stealth Ritus",
    "ru": "Ритус Скрытности"
   },
   "group": "ignoblis",
   "text": [
    {
     "en": "In the interests of maintaining silence, some packs take extra precautions and invoke favorable omens. In the Stealth Ritus, all participating vampires bite out each other’s tongues and spit them into a fire. Though this causes no health levels of damage, the immediate bleeding and healing consumes one blood point. The Pack Priest or Ductus usually bows out so he can issue orders, but some packs have developed complex hand signal systems so they may communicate silently while on stealth-intensive activities.",
     "ru": "Ради сохранения тишины некоторые стаи принимают особые меры и призывают благоприятные знамения. Во время Ритуса Скрытности все участвующие вампиры откусывают друг другу языки и выплёвывают их в огонь. Это не наносит урона, но мгновенное кровотечение и заживление отнимают один пункт крови. Священник или Дуктор стаи обычно не участвует, чтобы отдавать приказы, но некоторые стаи разработали сложные системы жестов, чтобы молча общаться во время вылазок, требующих скрытности."
    }
   ]
  },
  "sun-dance": {
   "name": {
    "en": "Sun Dance",
    "ru": "Танец Солнца"
   },
   "group": "ignoblis",
   "text": [
    {
     "en": "The Sun Dance tests Cainites’ endurance and bravery. During the ritus, vampires writhe and gyrate in a hypnotic dance around a symbolic inscription of a fiery sun from sunset to sunrise without pause, until they collapse in exhausted heaps, covered in blood sweat. The ritus always takes place during a full moon, and pack members usually dress for the occasion, wearing frightening masks or red body paint. Pack members prove their courage by seeing who among them, after an exhausting night’s dancing, can remain in the open the longest. A Blood Feast sometimes follows the Sun Dance (especially when it is performed at heavily attended Sect functions), as the vampires must replenish their spent energy constantly for the duration of the ritual.",
     "ru": "Танец Солнца испытывает выносливость и храбрость Каинитов. Во время ритуса вампиры без передышки, от заката до рассвета, извиваются и кружатся в гипнотическом танце вокруг символического изображения огненного солнца, пока не рухнут без сил, покрытые кровавым потом. Ритус всегда проводится в полнолуние, и члены стаи обычно наряжаются по этому случаю — в устрашающие маски или красную раскраску на теле. Члены стаи доказывают свою смелость, выясняя, кто из них после изнурительной ночи танца дольше всех продержится под открытым небом. Иногда после Танца Солнца следует Кровавый Пир (особенно если ритус проводят на многолюдных собраниях Секты), ведь во время ритуала вампирам приходится постоянно восполнять потраченные силы."
    }
   ]
  }
 }
};

// Clans, bloodlines and their variants (ids as on clans.html). disc: in-Clan Disciplines; choice: one of these
// is also in-Clan; special "any": no Clan Disciplines (Caitiff rules); special "osiris": original Clan's + extra.
const SYS_LINEAGES = [{"id":"assamite","name":{"en":"Assamite","ru":"Ассамиты"},"group":"clan","sect":"independent","disc":["celerity","obfuscate","quietus"]},
{"id":"brujah","name":{"en":"Brujah","ru":"Бруха"},"group":"clan","sect":"camarilla","disc":["celerity","potence","presence"]},
{"id":"followers-of-set","name":{"en":"Followers of Set","ru":"Последователи Сета"},"group":"clan","sect":"independent","disc":["obfuscate","presence","serpentis"]},
{"id":"gangrel","name":{"en":"Gangrel","ru":"Гангрел"},"group":"clan","sect":"camarilla","disc":["animalism","fortitude","protean"]},
{"id":"giovanni","name":{"en":"Giovanni","ru":"Джованни"},"group":"clan","sect":"independent","disc":["dominate","necromancy","potence"]},
{"id":"lasombra","name":{"en":"Lasombra","ru":"Ласомбра"},"group":"clan","sect":"sabbat","disc":["dominate","obtenebration","potence"]},
{"id":"malkavian","name":{"en":"Malkavian","ru":"Малкавиан"},"group":"clan","sect":"camarilla","disc":["auspex","dementation","obfuscate"]},
{"id":"nosferatu","name":{"en":"Nosferatu","ru":"Носферату"},"group":"clan","sect":"camarilla","disc":["animalism","obfuscate","potence"],"appearance0":true},
{"id":"ravnos","name":{"en":"Ravnos","ru":"Равнос"},"group":"clan","sect":"independent","disc":["animalism","chimerstry","fortitude"]},
{"id":"toreador","name":{"en":"Toreador","ru":"Тореадор"},"group":"clan","sect":"camarilla","disc":["auspex","celerity","presence"]},
{"id":"tremere","name":{"en":"Tremere","ru":"Тремер"},"group":"clan","sect":"camarilla","disc":["auspex","dominate","thaumaturgy"]},
{"id":"tzimisce","name":{"en":"Tzimisce","ru":"Цимисхи"},"group":"clan","sect":"sabbat","disc":["animalism","auspex","vicissitude"]},
{"id":"ventrue","name":{"en":"Ventrue","ru":"Вентру"},"group":"clan","sect":"camarilla","disc":["dominate","fortitude","presence"]},
{"id":"baali","name":{"en":"Baali","ru":"Баали"},"group":"bloodline","sect":"independent","disc":["daimoinon","obfuscate","presence"]},
{"id":"blood-brothers","name":{"en":"Blood Brothers","ru":"Братья Крови"},"group":"bloodline","sect":"sabbat","disc":["fortitude","potence","sanguinus"]},
{"id":"daughters-of-cacophony","name":{"en":"Daughters of Cacophony","ru":"Дочери Какофонии"},"group":"bloodline","sect":"independent","disc":["fortitude","melpominee","presence"]},
{"id":"gargoyles","name":{"en":"Gargoyles","ru":"Горгульи"},"group":"bloodline","sect":"camarilla","disc":["flight","fortitude","potence","visceratika"],"appearance0":true},
{"id":"harbingers-of-skulls","name":{"en":"Harbingers of Skulls","ru":"Предвестники Черепов"},"group":"bloodline","sect":"sabbat","disc":["auspex","fortitude","necromancy"],"appearance0":true},
{"id":"kiasyd","name":{"en":"Kiasyd","ru":"Киасиды"},"group":"bloodline","sect":"sabbat","disc":["dominate","mytherceria","obtenebration"]},
{"id":"nagaraja","name":{"en":"Nagaraja","ru":"Нагараджа"},"group":"bloodline","sect":"independent","disc":["auspex","dominate","necromancy"]},
{"id":"salubri","name":{"en":"Salubri","ru":"Салюбри"},"group":"bloodline","sect":"independent","disc":["auspex","fortitude","obeah"]},
{"id":"samedi","name":{"en":"Samedi","ru":"Самеди"},"group":"bloodline","sect":"independent","disc":["fortitude","obfuscate","thanatosis"],"appearance0":true},
{"id":"true-brujah","name":{"en":"True Brujah","ru":"Истинные Бруха"},"group":"bloodline","sect":"independent","disc":["potence","presence","temporis"]},
{"id":"ahrimanes","name":{"en":"Ahrimanes","ru":"Ахриманы"},"group":"bloodline","sect":"independent","disc":["animalism","presence","spiritus"]},
{"id":"anda","name":{"en":"Anda","ru":"Анда"},"group":"bloodline","sect":"independent","disc":["animalism","fortitude","protean"]},
{"id":"cappadocians","name":{"en":"Cappadocians","ru":"Каппадокийцы"},"group":"bloodline","sect":"independent","disc":["auspex","fortitude","necromancy"]},
{"id":"children-of-osiris","name":{"en":"Children of Osiris","ru":"Дети Осириса"},"group":"bloodline","sect":"independent","disc":[],"extra":["bardo"],"special":"osiris"},
{"id":"lamiae","name":{"en":"Lamia","ru":"Ламии"},"group":"bloodline","sect":"independent","disc":["fortitude","necromancy","potence"]},
{"id":"lhiannan","name":{"en":"Lhiannan","ru":"Лианнан"},"group":"bloodline","sect":"independent","disc":["animalism","ogham","presence"]},
{"id":"noiad","name":{"en":"Noiad","ru":"Нойды"},"group":"bloodline","sect":"independent","disc":["animalism","auspex","protean"]},
{"id":"assamite-antitribu","name":{"en":"Assamite Antitribu","ru":"Ассамиты-антитрибу"},"group":"variant","sect":"sabbat","parent":"assamite","disc":["celerity","obfuscate","quietus"]},
{"id":"brujah-antitribu","name":{"en":"Brujah Antitribu","ru":"Бруха-антитрибу"},"group":"variant","sect":"sabbat","parent":"brujah","disc":["celerity","potence","presence"]},
{"id":"city-gangrel","name":{"en":"City Gangrel","ru":"Городские Гангрелы"},"group":"variant","sect":"sabbat","parent":"gangrel","disc":["celerity","obfuscate","protean"]},
{"id":"country-gangrel","name":{"en":"Country Gangrel","ru":"Сельские Гангрелы"},"group":"variant","sect":"sabbat","parent":"gangrel","disc":["animalism","fortitude","protean"]},
{"id":"malkavian-antitribu","name":{"en":"Malkavian Antitribu","ru":"Малкавианы-антитрибу"},"group":"variant","sect":"sabbat","parent":"malkavian","disc":["auspex","dementation","obfuscate"]},
{"id":"nosferatu-antitribu","name":{"en":"Nosferatu Antitribu","ru":"Носферату-антитрибу"},"group":"variant","sect":"sabbat","parent":"nosferatu","disc":["animalism","obfuscate","potence"],"appearance0":true},
{"id":"panders","name":{"en":"Panders","ru":"Пандеры"},"group":"variant","sect":"sabbat","parent":"caitiff","disc":[],"special":"any"},
{"id":"ravnos-antitribu","name":{"en":"Ravnos Antitribu","ru":"Равнос-антитрибу"},"group":"variant","sect":"sabbat","parent":"ravnos","disc":["animalism","chimerstry","fortitude"]},
{"id":"salubri-antitribu","name":{"en":"Salubri Antitribu","ru":"Салюбри-антитрибу"},"group":"variant","sect":"sabbat","parent":"salubri","disc":["auspex","fortitude","valeren"]},
{"id":"serpents-of-the-light","name":{"en":"Serpents of the Light","ru":"Змеи Света"},"group":"variant","sect":"sabbat","parent":"followers-of-set","disc":["presence","obfuscate","serpentis"]},
{"id":"toreador-antitribu","name":{"en":"Toreador Antitribu","ru":"Тореадор-антитрибу"},"group":"variant","sect":"sabbat","parent":"toreador","disc":["auspex","celerity","presence"]},
{"id":"tremere-antitribu","name":{"en":"Tremere Antitribu","ru":"Тремер-антитрибу"},"group":"variant","sect":"sabbat","parent":"tremere","disc":["auspex","dominate","thaumaturgy"]},
{"id":"ventrue-antitribu","name":{"en":"Ventrue Antitribu","ru":"Вентру-антитрибу"},"group":"variant","sect":"sabbat","parent":"ventrue","disc":["dominate","fortitude"],"choice":["auspex","presence"]},
{"id":"assamite-sorcerers","name":{"en":"Assamite Sorcerers","ru":"Ассамиты-чародеи"},"group":"variant","sect":"independent","parent":"assamite","disc":["assamite_sorcery","obfuscate","quietus"]},
{"id":"assamite-viziers","name":{"en":"Assamite Viziers","ru":"Ассамиты-визири"},"group":"variant","sect":"independent","parent":"assamite","disc":["auspex","celerity","quietus"]},
{"id":"daitya","name":{"en":"Daitya","ru":"Дайтья"},"group":"variant","sect":"independent","parent":"followers-of-set","disc":["presence","obfuscate","serpentis"]},
{"id":"tlacique","name":{"en":"Tlacique","ru":"Тласике"},"group":"variant","sect":"independent","parent":"followers-of-set","disc":["obfuscate","presence","protean"]},
{"id":"warrior-setites","name":{"en":"Warrior Setites","ru":"Сетиты-воины"},"group":"variant","sect":"independent","parent":"followers-of-set","disc":["potence","presence","serpentis"]},
{"id":"mariners","name":{"en":"Mariners","ru":"Мореходы"},"group":"variant","sect":"independent","parent":"gangrel","disc":["animalism","fortitude","protean"]},
{"id":"angellis-ater","name":{"en":"Angellis Ater","ru":"Ангеллис Атер"},"group":"variant","sect":"independent","parent":"lasombra","disc":["daimoinon","dominate"],"choice":["potence","presence","obfuscate"]},
{"id":"lasombra-antitribu","name":{"en":"Lasombra Antitribu","ru":"Ласомбра-антитрибу"},"group":"variant","sect":"independent","parent":"lasombra","disc":["dominate","obtenebration","potence"]},
{"id":"dominate-malkavians","name":{"en":"Dominate Malkavians","ru":"Малкавианы с Доминированием"},"group":"variant","sect":"camarilla","parent":"malkavian","disc":["auspex","dominate","obfuscate"]},
{"id":"brahman","name":{"en":"Brahman","ru":"Брахманы"},"group":"variant","sect":"independent","parent":"ravnos","disc":["animalism","auspex","chimerstry"]},
{"id":"wu-zao","name":{"en":"Wu Zao","ru":"У Цзао"},"group":"variant","sect":"independent","parent":"salubri","disc":["auspex","fortitude"],"choice":["obeah","valeren"]},
{"id":"telyavelic-tremere","name":{"en":"Telyavelic Tremere","ru":"Тельявельские Тремеры"},"group":"variant","sect":"independent","parent":"tremere","disc":["auspex","presence","thaumaturgy"]},
{"id":"kolduns","name":{"en":"Kolduns","ru":"Колдуны"},"group":"variant","sect":"sabbat","parent":"tzimisce","disc":["auspex","animalism"],"choice":["dominate","vicissitude"],"note":"koldun"},
{"id":"old-clan-tzimisce","name":{"en":"Old Clan Tzimisce","ru":"Цимисхи Старого Клана"},"group":"variant","sect":"independent","parent":"tzimisce","disc":["animalism","auspex","dominate"]},
{"id":"caitiff","name":{"en":"Caitiff","ru":"Каитифф"},"group":"caitiff","sect":"","disc":[],"special":"any","href":"glossary.html#caitiff"}];

// Generation chart: maximum Trait rating, blood pool maximum, blood points per turn (13 = Thirteenth and higher).
const SYS_GENERATIONS = [{"gen":3,"max":10,"pool":"???","turn":"???"},{"gen":4,"max":9,"pool":50,"turn":10},{"gen":5,"max":8,"pool":40,"turn":8},{"gen":6,"max":7,"pool":30,"turn":6},{"gen":7,"max":6,"pool":20,"turn":4},{"gen":8,"max":5,"pool":15,"turn":3},{"gen":9,"max":5,"pool":14,"turn":2},{"gen":10,"max":5,"pool":13,"turn":1},{"gen":11,"max":5,"pool":12,"turn":1},{"gen":12,"max":5,"pool":11,"turn":1},{"gen":13,"max":5,"pool":10,"turn":1}];

// Attributes and Abilities each Discipline's rolls use most, best first (ids as in SYS.attributes / SYS.abilities).
// The creator marks these Traits for the character's Disciplines. Counted from data/disciplines/*.js, checked by hand.
const SYS_DISCIPLINE_TRAITS = {"animalism":{"attrs":["manipulation","charisma"],"abils":["animal-ken","empathy","intimidation","survival"]},
"auspex":{"attrs":["perception","manipulation"],"abils":["empathy","awareness","alertness","subterfuge"]},
"celerity":{"attrs":["dexterity"],"abils":["athletics","brawl","melee","firearms"]},
"chimerstry":{"attrs":["manipulation","perception"],"abils":["subterfuge","empathy"]},
"dementation":{"attrs":["manipulation","charisma"],"abils":["empathy","subterfuge","intimidation"]},
"dominate":{"attrs":["manipulation","charisma","wits"],"abils":["intimidation","leadership","empathy","subterfuge"]},
"fortitude":{"attrs":["stamina"],"abils":["survival"]},
"necromancy":{"attrs":["perception","manipulation","stamina","intelligence"],"abils":["occult","medicine","awareness"]},
"obfuscate":{"attrs":["wits","perception"],"abils":["stealth","alertness","subterfuge"]},
"obtenebration":{"attrs":["manipulation","dexterity"],"abils":["occult"]},
"potence":{"attrs":["strength","dexterity"],"abils":["brawl","melee","athletics"]},
"presence":{"attrs":["charisma","manipulation","appearance"],"abils":["intimidation","subterfuge","leadership","performance"]},
"protean":{"attrs":["strength","stamina"],"abils":["brawl","survival","athletics"]},
"quietus":{"attrs":["stamina","dexterity"],"abils":["occult","athletics","stealth","intimidation"]},
"serpentis":{"attrs":["dexterity","stamina"],"abils":["brawl","subterfuge"]},
"thaumaturgy":{"attrs":["intelligence","perception","manipulation"],"abils":["occult","subterfuge"]},
"vicissitude":{"attrs":["strength","dexterity","intelligence"],"abils":["medicine","athletics"]},
"assamite_sorcery":{"attrs":["intelligence"],"abils":["occult","melee"]},
"bardo":{"attrs":["manipulation"],"abils":["occult"]},
"daimoinon":{"attrs":["intelligence","perception"],"abils":["occult","empathy"]},
"flight":{"attrs":["dexterity"],"abils":["athletics"]},
"koldunic_sorcery":{"attrs":["strength","perception","intelligence"],"abils":["survival","occult"]},
"melpominee":{"attrs":["stamina","manipulation","charisma"],"abils":["performance"]},
"mytherceria":{"attrs":["perception","wits","intelligence"],"abils":["empathy","larceny","investigation","occult"]},
"obeah":{"attrs":["perception","intelligence"],"abils":["empathy","medicine"]},
"ogham":{"attrs":["perception","intelligence"],"abils":["occult"]},
"sanguinus":{"attrs":["wits","stamina"],"abils":["occult","awareness"]},
"spiritus":{"attrs":["manipulation","charisma"],"abils":["occult","animal-ken","survival"]},
"temporis":{"attrs":["intelligence","perception"],"abils":["occult","awareness"]},
"thanatosis":{"attrs":["dexterity","manipulation"],"abils":["medicine","subterfuge"]},
"valeren":{"attrs":["dexterity","stamina"],"abils":["melee","medicine"]},
"visceratika":{"attrs":["perception","wits"],"abils":["awareness","stealth","alertness"]}};
