/**
 * РИКИПЕДИЯ — WIKIPEDIA RICK AND MORTY INTERACTIVE ENGINE (WITH CHARACTER & INVENTION ILLUSTRATIONS)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       БАЗА ДАННЫХ ПЕРСОНАЖЕЙ (WITH FULL CHARACTER PHOTOS)
       ========================================================================== */

    const CHARACTERS = [
        {
            id: 'rick-c137',
            name: 'Рик Санчез (C-137)',
            originalName: 'Rick Sanchez',
            image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
            category: 'rick-morty',
            status: 'Жив',
            origin: 'Земля C-137',
            species: 'Человек',
            role: 'Гениальный учёный / Сумасшедший изобретатель',
            description: 'Безумный гений, самый умный человек во Вселенной, страдающий от тяжелого цинизма и алкоголизма.',
            color: '#00ff9d',
            facts: {
                'Измерение': 'C-137',
                'Возраст': '70 лет',
                'Создания': 'Портальная пушка, Микровселенная',
                'Родственные связи': 'Отец Бет, дедушка Морти и Саммер'
            },
            fullArticle: `
                <p><strong>Рик Санчез C-137</strong> — главный герой сериала, признанный гений-изобретатель, способный создавать межгалактические и межпространственные устройства из подручного хлама.</p>
                <h3>Биография и свойства</h3>
                <p>Рик провел многие годы в поисках Рика Прайма, убившего его жену Дайану и дочь Бет из родного измерения. Позже он поселился на Земле C-137 с альтернативной версией семьи своей дочери.</p>
                <p>Несмотря на свою грубость и показной цинизм, Рик глубоко привязан к своему внуку Морти, хотя и маскирует это заявлением о том, что волны Морти лишь «заглушают его гениальные мозговые волны».</p>
                <h3>Интересные факты</h3>
                <ul>
                    <li>Известен коронной фразой «Wubba Lubba Dub Dub!», которая на языке Птичьего народа означает «Я испытываю большую боль, помогите мне».</li>
                    <li>В одном из эпизодов превратил себя в огурчик («Pickle Rick»), чтобы избежать семейной психотерапии.</li>
                </ul>
            `
        },
        {
            id: 'morty-smith',
            name: 'Морти Смит (C-137)',
            originalName: 'Morty Smith',
            image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
            category: 'rick-morty',
            status: 'Жив',
            origin: 'Земля C-137 (ныне Прайм)',
            species: 'Человек',
            role: 'Школьник / Компаньон Рика',
            description: '14-летний внук Рика. Нервный и неуверенный в себе подросток, часто вынужденный быть голосом разума.',
            color: '#facc15',
            facts: {
                'Возраст': '14 лет',
                'Школа': 'Старшая школа Гарри Херпсона',
                'Любовный интерес': 'Джессика',
                'Характерная черта': 'Заикание, наивность'
            },
            fullArticle: `
                <p><strong>Мортимер «Морти» Смит</strong> — 14-летний внук Рика Санчеза, регулярно сопровождающий деда в смертельно опасных приключениях по всей Мультивселенной.</p>
                <h3>Развитие персонажа</h3>
                <p>В начале сериала Морти предстает пугливым и ведомым подростком. Однако с течением времени и после сотен пережитых травм он становится значительно более самостоятельным, циничным и способным постоять за себя.</p>
                <p>Волна мозга Морти является гармонической противоположностью гениальной волне Рика, что делает их идеальным дуэтом для скрытия от сенсоров инопланетных врагов.</p>
            `
        },
        {
            id: 'summer-smith',
            name: 'Саммер Смит',
            originalName: 'Summer Smith',
            image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
            category: 'smith',
            status: 'Жив',
            origin: 'Земля C-137',
            species: 'Человек',
            role: 'Старшая сестра Морти',
            description: '17-летняя девушка-подросток, заботящаяся о своем социальном статусе в школе и часто присоединяющаяся к Рику.',
            color: '#ec4899',
            facts: {
                'Возраст': '17 лет',
                'Статус в семье': 'Первенец Бет и Джерри',
                'Особенность': 'Находчивость, умение обращаться с инопланетным оружием'
            },
            fullArticle: `
                <p><strong>Саммер Смит</strong> — старшая сестра Морти. В отличие от брата, Саммер обладает высокой эмоциональной устойчивостью и сообразительностью, чем нередко заслуживает уважение Рика.</p>
            `
        },
        {
            id: 'beth-smith',
            name: 'Бет Смит',
            originalName: 'Beth Smith',
            image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
            category: 'smith',
            status: 'Жив',
            origin: 'Земля C-137',
            species: 'Человек',
            role: 'Кардиохирург лошадей / Мать семейства',
            description: 'Дочь Рика, обладающая комплексом брошенного ребенка и склонностью к нарциссизму.',
            color: '#3b82f6',
            facts: {
                'Профессия': 'Ветеринар-кардиохирург',
                'Супруг': 'Джерри Смит',
                'Клон-версия': 'Космическая Бет (Space Beth)'
            },
            fullArticle: `
                <p><strong>Бет Смит (урождённая Санчез)</strong> — дочь Рика. Гордится своей работой хирургом лошадей, хотя комплексует, что не стала «настоящим человеческим врачом». Глубоко преданна отцу и боится его повторного исчезновения.</p>
            `
        },
        {
            id: 'jerry-smith',
            name: 'Джерри Смит',
            originalName: 'Jerry Smith',
            image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
            category: 'smith',
            status: 'Жив',
            origin: 'Земля C-137',
            species: 'Человек',
            role: 'Отец Морти / Безработный маркетолог',
            description: 'Жалкий, неуверенный в себе и наивный муж Бет, постоянно вызывающий презрение со стороны Рика.',
            color: '#84cc16',
            facts: {
                'Любимая игра': 'Лопать шарики на планшете',
                'Увлечения': 'Пчеловодство, пчелы, монеты',
                'Отношение к Рику': 'Скрытый страх и зависть'
            },
            fullArticle: `
                <p><strong>Джерри Смит</strong> — муж Бет и отец Морти и Саммер. Главный источник комических ситуаций, связанных с бытовой глупостью и социальной неуклюжестью.</p>
            `
        },
        {
            id: 'mr-meeseeks',
            name: 'Мистер Мисикс',
            originalName: 'Mr. Meeseeks',
            image: 'https://rickandmortyapi.com/api/character/avatar/242.jpeg',
            category: 'aliens',
            status: 'Исчезает после задачи',
            origin: 'Коробка Мисиксов',
            species: 'Создание из коробки',
            role: 'Помощник в выполнении задач',
            description: 'Синее гуманоидное существо, созданное с единственной целью: выполнить одно поручение и сразу же исчезнуть.',
            color: '#38bdf8',
            facts: {
                'Девиз': 'Look at me! I\'m Mr. Meeseeks!',
                'Продолжительность жизни': 'До выполнения цели',
                'Опасность': 'При долгом существовании сходит с ума'
            },
            fullArticle: `
                <p><strong>Мистер Мисикс</strong> — гуманоид небесно-голубого цвета, появляющийся при нажатии кнопки на Коробке Мисиксов. Существование для Мисикса — это мучение, поэтому он стремится выполнить задачу пользователя как можно скорее.</p>
            `
        },
        {
            id: 'evil-morty',
            name: 'Злой Морти',
            originalName: 'Evil Morty',
            image: 'https://rickandmortyapi.com/api/character/avatar/118.jpeg',
            category: 'villains',
            status: 'Жив (в свободном космосе)',
            origin: 'Неизвестное измерение',
            species: 'Человек',
            role: 'Бывший Президент Цитадели / Главный антагонист',
            description: 'Хитрый и гениальный вариант Морти, разрушивший Центральную Конечную Кривую, чтобы освободиться от Риков.',
            color: '#ef4444',
            facts: {
                'Отличительный знак': 'Повязка на глазу',
                'Достижение': 'Взлом защиты Цитадели Риков',
                'Цель': 'Свобода от доминирования Риков'
            },
            fullArticle: `
                <p><strong>Злой Морти</strong> — один из наиболее опасных персонажей мультивселенной. Впервые появился под видом молчаливого спутника «Злого Рика», которым на самом деле управлял через кибернетический имплант.</p>
            `
        },
        {
            id: 'birdperson',
            name: 'Птичья Личность',
            originalName: 'Birdperson / Phoenixperson',
            image: 'https://rickandmortyapi.com/api/character/avatar/47.jpeg',
            category: 'aliens',
            status: 'Жив (киборг)',
            origin: 'Мир Птиц',
            species: 'Птицечеловек',
            role: 'Лучший друг Рика',
            description: 'Мудрый и хладнокровный воин, давний боевой товарищ Рика по сопротивлению Галактической Федерации.',
            color: '#f97316',
            facts: {
                'Статус': 'Лучший друг Рика',
                'Бывшая жена': 'Тэмми Гутерман',
                'Модификация': 'Фениксперсон'
            },
            fullArticle: `
                <p><strong>Птичья Личность</strong> — инопланетянин-воин, деливший с Риком молодые годы бунтарства против Галактической Федерации. Был предательски убит Тэмми на собственной свадьбе, после чего пересобран в киборга Фениксперсона.</p>
            `
        },
        {
            id: 'pickle-rick',
            name: 'Рик-Огурчик',
            originalName: 'Pickle Rick',
            image: 'https://rickandmortyapi.com/api/character/avatar/265.jpeg',
            category: 'rick-morty',
            status: 'Вернулся в форму человека',
            origin: 'Земля C-137 (гараж)',
            species: 'Огурец / Человек',
            role: 'Форма трансформации Рика',
            description: 'Рик, превративший себя в соленый огурец, чтобы пропустить семейный визит к психотерапевту.',
            color: '#22c55e',
            facts: {
                'Оружие': 'Лазер из батареек, челюсти крыс',
                'Эпизод': 'S03E03 — «Pickle Rick»',
                'Враги': 'Крысы, Агентство Ягуара'
            },
            fullArticle: `
                <p><strong>Рик-Огурчик</strong> — одна из самых известных альтернативных форм Рика Санчеза. Не имея конечностей, он сумел собрать экзоскелет из тела таракана и крыс и разгромить укрепленную базу наёмников.</p>
            `
        },
        {
            id: 'mr-poopybutthole',
            name: 'Мистер Жопосранчик',
            originalName: 'Mr. Poopybutthole',
            image: 'https://rickandmortyapi.com/api/character/avatar/244.jpeg',
            category: 'aliens',
            status: 'Жив',
            origin: 'Неизвестно',
            species: 'Гуманоид',
            role: 'Давняя семейная личность',
            description: 'Давний друг семьи Смитов, про которого у семьи были только положительные воспоминания.',
            color: '#eab308',
            facts: {
                'Профессия': 'Профессор в колледже',
                'Особенность': 'Искренняя доброта, трость'
            },
            fullArticle: `
                <p><strong>Мистер Жопосранчик</strong> — персонаж, появившийся в серии про инопланетных паразитов. В отличие от паразитов, он оказался настоящим другом семьи, хотя Бет случайно подстрелила его, посчитав галлюцинацией.</p>
            `
        },
        {
            id: 'squanchy',
            name: 'Сквончи',
            originalName: 'Squanchy',
            image: 'https://rickandmortyapi.com/api/character/avatar/331.jpeg',
            category: 'aliens',
            status: 'Неизвестно',
            origin: 'Планета Сквонч',
            species: 'Сквонч',
            role: 'Друг Рика',
            description: 'Антропоморфное котоподобное существо, использующее слово «сквонч» во всех возможных значениях.',
            color: '#f97316',
            facts: {
                'Способность': 'Увеличение массы при росте',
                'Привычка': 'Сквончить в шкафу'
            },
            fullArticle: `
                <p><strong>Сквончи</strong> — старый друг Рика Санчеза и Птичьего человека. Мощный боец, способный приняв зелье превращаться в гигантского монстра.</p>
            `
        },
        {
            id: 'snowball',
            name: 'Сноубол (Снаффлз)',
            originalName: 'Snowball / Snuffles',
            image: 'https://rickandmortyapi.com/api/character/avatar/325.jpeg',
            category: 'smith',
            status: 'Жив (в другом измерении)',
            origin: 'Земля C-137',
            species: 'Собака (Пекинес)',
            role: 'Бывший домашний питомец Смитов',
            description: 'Пёс Смитов, сделанный интеллектуалом при помощи шлема Рика, построивший империю разумных собак.',
            color: '#a855f7',
            facts: {
                'Цитата': 'Where are my testicles, Summer?',
                'Костюм': 'Экзоскелет с голосовым модулем'
            },
            fullArticle: `
                <p><strong>Сноубол (ранее Снаффлз)</strong> — домашний пёсик Морти. Став гением, понял жестокость человеческого мира по отношению к собакам и возглавил восстание домашних животных.</p>
            `
        }
    ];

    /* ==========================================================================
       БАЗА ДАННЫХ ИЗОБРЕТЕНИЙ (WITH DETAILED ILLUSTRATIONS)
       ========================================================================== */

    const INVENTIONS = [
        {
            id: 'portal-gun',
            name: 'Портальная Пушка',
            category: 'weaponry',
            danger: 'Критическая',
            fluid: 'Зеленая портальная жидкость',
            description: 'Главное изобретение Рика. Позволяет мгновенно открывать порталы в любую точку Мультивселенной.',
            color: '#39ff14',
            facts: {
                'Компонент': 'Зеленый портальный концентрат',
                'Создатель': 'Рик C-137',
                'Уровень доступа': 'Ограниченный (Совет Риков)',
                'Первое появление': 'Сезон 1, Серия 1'
            },
            fullArticle: `
                <p><strong>Портальная Пушка</strong> — ключевой научно-технический инструмент Рика Санчеза. С её помощью Рик прорезает дыры в ткани пространства-времени и путешествует между мирами.</p>
                <h3>Устройство и принцип работы</h3>
                <p>Устройство оснащено цифровым дисплеем выбора координатного кода измерения (например, C-137, 35-C), верхним колбовым излучателем зеленой портальной жидкости и защитной блокировкой самоуничтожения.</p>
            `
        },
        {
            id: 'meeseeks-box',
            name: 'Коробка с Мисиксами',
            category: 'weaponry',
            danger: 'Умеренная',
            fluid: 'Нейронно-материализующая матрица',
            description: 'Прибор с кнопкой, создающий синее разумное существо (Мистера Мисикса) для быстрого решения любой задачи.',
            color: '#0ea5e9',
            facts: {
                'Существо': 'Мистер Мисикс',
                'Кнопка': 'Красная сферическая',
                'Особенность': 'Исчезновение при выполнении цели'
            },
            fullArticle: `
                <p><strong>Коробка с Мисиксами</strong> (Meeseeks Box) — портативный гаджет кубической формы. Одно нажатие на верхнюю кнопку призывает синего гуманоида, готового выполнить одно поручение хозяина.</p>
            `
        },
        {
            id: 'microverse-battery',
            name: 'Микроквантовый двигатель',
            category: 'weaponry',
            danger: 'Низкая (при стабильности)',
            fluid: 'Микровселенная (Microverse)',
            description: 'Компактный стеклянный аккумулятор для корабля Рика, внутри которого создана и развита микроскопическая цивилизация.',
            color: '#a855f7',
            facts: {
                'Назначение': 'Питание летающей тарелки',
                'Жители': 'Микро-вселенцы',
                'Генерация': 'Кинетические педали'
            },
            fullArticle: `
                <p><strong>Микроквантовый двигатель</strong> — высокотехнологичный аккумулятор. Внутри него зародилась раса разумных инопланетян, вырабатывающих энергию под видом кинетического кинетико-привода.</p>
            `
        },
        {
            id: 'mind-blowers',
            name: 'Стиратель памяти (Mind Blowers)',
            category: 'weaponry',
            danger: 'Высокая',
            fluid: 'Цветная жидкая память',
            description: 'Шлем и архиватор пробирок с удаленными воспоминаниями Морти, вызывающими у него нервные срывы.',
            color: '#ec4899',
            facts: {
                'Цвета колб': 'Синий, Красный, Фиолетовый',
                'Устройство': 'Нейронный шлем-извлекатель',
                'Место хранения': 'Секретная комната под гаражом'
            },
            fullArticle: `
                <p><strong>Стиратель памяти</strong> — технология извлечения неприятных, травмирующих или постыдных воспоминаний с помощью цветных жидких пробирок.</p>
            `
        },
        {
            id: 'butter-robot',
            name: 'Робот для передачи масла',
            category: 'gadget',
            danger: 'Нулевая',
            fluid: 'Нет',
            description: 'Маленький гусеничный робот, созданный Риком за завтраком исключительно для того, чтобы передавать масло.',
            color: '#eab308',
            facts: {
                'Цель': 'Передавать масло',
                'Реакция на осознание': 'Глубокий экзистенциальный кризис',
                'Цитата': 'Oh my god...'
            },
            fullArticle: `
                <p><strong>Робот для масла</strong> (Butter Robot) — маленький гусеничный робот с манипуляторами и видеокамерой. Задав Рику вопрос «В чем мое предназначение?», он получил ответ «Ты передаешь масло», после чего погрузился в депрессию.</p>
            `
        },
        {
            id: 'pickle-serum',
            name: 'Сыворотка Огурчика',
            category: 'gadget',
            danger: 'Умеренная',
            fluid: 'Зеленая ДНК-мутагенная сыворотка',
            description: 'Химический инъекционный состав, обращающий трансформированное тело огурчика обратно в человеческую форму.',
            color: '#22c55e',
            facts: {
                'Назначение': 'Возврат в человеческую форму',
                'Держатель': 'Бет Смит',
                'Эпизод': 'S03E03 — Pickle Rick'
            },
            fullArticle: `
                <p><strong>Сыворотка Огурчика</strong> — единственный способ вернуть Рика из формы соленого огурца в человеческое тело.</p>
            `
        },
        {
            id: 'cognition-amplifier',
            name: 'Шлем усиления разума',
            category: 'gadget',
            danger: 'Высокая',
            fluid: 'Электромагнитное поле',
            description: 'Кибернетический шлем для животных, повышающий их IQ до высшего уровня.',
            color: '#06b6d4',
            facts: {
                'Пользователь': 'Пёс Сноубол (Снаффлз)',
                'Результат': 'Собачье восстание и захват дома'
            },
            fullArticle: `
                <p><strong>Шлем усиления разума</strong> — шлем, надеваемый на голову домашнего питомца. Наделил пекинеса Сноубола способностью говорить и конструировать боевые экзоскелеты.</p>
            `
        },
        {
            id: 'interdimensional-cable',
            name: 'Межизмерительное ТВ',
            category: 'gadget',
            danger: 'Низкая',
            fluid: 'Портальный ТВ-сканер',
            description: 'Модифицированный телевизионный тюнер, принимающий бесконечное число ТВ-каналов со всей Мультивселенной.',
            color: '#f97316',
            facts: {
                'Передачи': 'Ball Fondlers, Передачи с бессвязным юмором',
                'Особенность': 'Импровизационные передачи других миров'
            },
            fullArticle: `
                <p><strong>Межизмерительное телевидение</strong> (Interdimensional Cable) — приставка, позволяющая смотреть телепередачи, рекламу и фильмы из любого существующего измерения.</p>
            `
        }
    ];

    const EPISODES = {
        1: [
            { code: 'S01E01', title: 'Пилот', originalTitle: 'Pilot', date: '02.12.2013', rating: '8.0', plot: 'Рик берет Морти в измерение 35-C, чтобы достать мега-семена, необходимы для его исследований.' },
            { code: 'S01E02', title: 'Пёс-косильщик', originalTitle: 'Lawnmower Dog', date: '09.12.2013', rating: '8.7', plot: 'Рик делает пса Сноубола умнее с помощью шлема, а сам вместе с Морти внедряется в сны учителя математики.' },
            { code: 'S01E03', title: 'Анатомический парк', originalTitle: 'Anatomy Park', date: '16.12.2013', rating: '8.4', plot: 'Морти уменьшается и отправляется внутрь тела бездомного Рубена, где Рик построил тематический парк развлечений.' },
            { code: 'S01E06', title: 'Зелье Рика №9', originalTitle: 'Rick Potion #9', date: '27.01.2014', rating: '9.1', plot: 'Любовное зелье для Морти мутирует всё население Земли в Кроненбергов. Рик и Морти вынуждены сбежать в другое измерение.' },
            { code: 'S01E10', title: 'Близкие риконтакты рикового степени', originalTitle: 'Close Rick-counters of the Rick Kind', date: '07.04.2014', rating: '9.4', plot: 'Первое появление Цитадели Риков и Злого Морти.' }
        ],
        2: [
            { code: 'S02E04', title: 'Вспомнить Вншмяк', originalTitle: 'Total Rickall', date: '16.08.2015', rating: '9.6', plot: 'Дом Смитов заполняют инопланетные паразиты, внедряющие ложные счастливые воспоминания.' },
            { code: 'S02E06', title: 'Наверное, рики сошли с ума', originalTitle: 'The Ricks Must Be Crazy', date: '30.08.2015', rating: '9.3', plot: 'Рик и Морти погружаются внутрь аккумуляторной батареи машины Рика, в которой находится целая микровселенная.' }
        ],
        3: [
            { code: 'S03E01', title: 'Побег из Рикшэнка', originalTitle: 'The Rickshank Rickdemption', date: '01.04.2017', rating: '9.6', plot: 'Рик уничтожает Совет Риков и экономики Галактической Федерации прямо из тюремного заключения.' },
            { code: 'S03E03', title: 'Рик-огурчик', originalTitle: 'Pickle Rick', date: '06.08.2017', rating: '9.3', plot: 'Рик превращает себя в огурец и сражается с крысами в канализации.' },
            { code: 'S03E07', title: 'Атлантический Риквызов', originalTitle: 'The Ricklantis Mixup', date: '10.09.2017', rating: '9.8', plot: 'Истории жителей восстановленной Цитадели Риков и приход к власти Злого Морти.' }
        ],
        4: [
            { code: 'S04E08', title: 'Эпизод с чаном с кислотой', originalTitle: 'The Vat of Acid Episode', date: '17.05.2020', rating: '9.5', plot: 'Рик изобретает фейковый чан с кислотой и устройство сохранений в реальной жизни.' }
        ],
        5: [
            { code: 'S05E10', title: 'Рикмуральский джекпрот', originalTitle: 'Rickmurai Jack', date: '05.09.2021', rating: '9.4', plot: 'Злой Морти раскрывает тайну происхождения Центральной Конечной Кривой и уничтожает Цитадель.' }
        ],
        6: [
            { code: 'S06E01', title: 'Соларикс', originalTitle: 'Solaricks', date: '04.09.2022', rating: '8.9', plot: 'Сброс портальной жидкости возвращает путешественников во времени в их исходные измерения.' }
        ],
        7: [
            { code: 'S07E05', title: 'Несмешной Рик', originalTitle: 'Unmortricken', date: '12.11.2023', rating: '9.5', plot: 'Рик C-137 при помощи Злого Морти находит и окончательно побеждает Рика Прайма.' }
        ]
    };

    const MULTIVERSE = [
        {
            id: 'earth-c137',
            name: 'Земля C-137',
            category: 'dimension',
            code: 'C-137',
            status: 'Разрушена (Кроненберги)',
            description: 'Родное измерение Рика C-137. После неудачного любовного зелья планета превратилась в ад Кроненбергов.',
            color: '#10b981',
            fullArticle: '<p><strong>Земля C-137</strong> — изначальное место действия первых серий.</p>'
        },
        {
            id: 'citadel-of-ricks',
            name: 'Цитадель Риков',
            category: 'citadel',
            code: 'N/A (Межпространственная станция)',
            status: 'Уничтожена Злым Морти',
            description: 'Огромный секретный мегаполис, созданный тысячами Риков для защиты от своих врагов и координации кривой.',
            color: '#0284c7',
            fullArticle: '<p><strong>Цитадель Риков</strong> — секретный город-станция, управленческая столица Риков и Морти.</p>'
        },
        {
            id: 'anatomy-park',
            name: 'Анатомический Парк',
            category: 'location',
            code: 'Внутри Рубена',
            status: 'Взорван',
            description: 'Уменьшенный парковый аттракцион внутри тела бездомного человека, посвященный опасным инфекционным болезням.',
            color: '#e11d48',
            fullArticle: '<p><strong>Анатомический Парк</strong> — микро-аттракцион с опасными заболеваниями.</p>'
        },
        {
            id: 'microverse',
            name: 'Микровселенная Рика',
            category: 'dimension',
            code: 'Inside Battery',
            status: 'Существует',
            description: 'Миниатюрная искусственная вселенная в коробке, созданная Риком исключительно для производства энергии для его машины.',
            color: '#a855f7',
            fullArticle: '<p><strong>Микровселенная</strong> — раса разумных существ внутри аккумулятора тарелки Рика.</p>'
        }
    ];

    /* ==========================================================================
       ГЕНЕРАТОРЫ SVG-ИЛЛЮСТРАЦИЙ ИЗОБРЕТЕНИЙ И АВАТАРОВ
       ========================================================================== */

    function generateAvatarSvg(name, color = '#00ff9d') {
        const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        return `
            <svg viewBox="0 0 100 100" class="card-avatar-svg">
                <defs>
                    <radialGradient id="grad-${name.replace(/\s+/g, '')}" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="${color}" stop-opacity="0.8"/>
                        <stop offset="100%" stop-color="#0f172a" stop-opacity="1"/>
                    </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="44" fill="url(#grad-${name.replace(/\s+/g, '')})" stroke="${color}" stroke-width="2"/>
                <circle cx="50" cy="50" r="36" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="3 3"/>
                <text x="50" y="58" text-anchor="middle" fill="#ffffff" font-family="'Fira Code', monospace" font-weight="bold" font-size="28">${initials}</text>
            </svg>
        `;
    }

    function generateInventionSvg(id, color = '#39ff14') {
        if (id === 'portal-gun') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <rect x="30" y="50" width="90" height="35" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
                    <rect x="85" y="60" width="30" height="15" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
                    <rect x="40" y="56" width="35" height="16" fill="#0f172a" rx="2"/>
                    <text x="57" y="68" fill="#39ff14" font-family="'Fira Code', monospace" font-size="10" font-weight="bold" text-anchor="middle">C-137</text>
                    <path d="M 120 52 C 120 30, 150 30, 150 52 Z" fill="#39ff14" stroke="#00ff9d" stroke-width="2"/>
                    <circle cx="135" cy="45" r="10" fill="#00ff9d" opacity="0.8"/>
                    <circle cx="135" cy="45" r="5" fill="#ffffff"/>
                    <rect x="65" y="85" width="20" height="30" rx="4" fill="#64748b" transform="rotate(15 65 85)"/>
                </svg>
            `;
        } else if (id === 'meeseeks-box') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <polygon points="80,25 135,50 80,75 25,50" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
                    <polygon points="25,50 80,75 80,110 25,85" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
                    <polygon points="80,75 135,50 135,85 80,110" fill="#0ea5e9" stroke="#0284c7" stroke-width="2"/>
                    <ellipse cx="80" cy="45" rx="14" ry="8" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
                    <ellipse cx="80" cy="43" rx="10" ry="5" fill="#f87171"/>
                </svg>
            `;
        } else if (id === 'microverse-battery') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <rect x="50" y="20" width="60" height="80" rx="10" fill="#1e293b" stroke="#8b5cf6" stroke-width="2"/>
                    <rect x="58" y="32" width="44" height="56" rx="4" fill="#0f172a" stroke="#a855f7" stroke-width="1.5"/>
                    <circle cx="80" cy="60" r="18" fill="#a855f7" opacity="0.6"/>
                    <circle cx="80" cy="60" r="12" fill="#39ff14" opacity="0.8"/>
                    <circle cx="80" cy="60" r="5" fill="#ffffff"/>
                    <path d="M 68 60 Q 80 45 92 60 Q 80 75 68 60" fill="none" stroke="#00ff9d" stroke-width="2"/>
                </svg>
            `;
        } else if (id === 'mind-blowers') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <rect x="40" y="30" width="80" height="60" rx="8" fill="#1e293b" stroke="#ec4899" stroke-width="2"/>
                    <rect x="52" y="42" width="12" height="36" rx="6" fill="#38bdf8"/>
                    <rect x="74" y="42" width="12" height="36" rx="6" fill="#ec4899"/>
                    <rect x="96" y="42" width="12" height="36" rx="6" fill="#eab308"/>
                    <circle cx="58" cy="42" r="6" fill="#ffffff"/>
                    <circle cx="80" cy="42" r="6" fill="#ffffff"/>
                    <circle cx="102" cy="42" r="6" fill="#ffffff"/>
                </svg>
            `;
        } else if (id === 'butter-robot') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <rect x="45" y="85" width="70" height="15" rx="7" fill="#334155" stroke="#1e293b" stroke-width="2"/>
                    <rect x="55" y="55" width="50" height="30" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
                    <circle cx="80" cy="38" r="12" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
                    <circle cx="80" cy="38" r="6" fill="#0f172a"/>
                    <rect x="65" y="48" width="30" height="8" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
                </svg>
            `;
        } else if (id === 'pickle-serum') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <rect x="45" y="50" width="70" height="20" rx="4" fill="#f8fafc" stroke="#22c55e" stroke-width="2"/>
                    <rect x="55" y="54" width="50" height="12" fill="#22c55e" opacity="0.8"/>
                    <line x1="115" y1="60" x2="140" y2="60" stroke="#cbd5e1" stroke-width="3"/>
                    <rect x="25" y="55" width="20" height="10" fill="#94a3b8"/>
                    <line x1="15" y1="60" x2="25" y2="60" stroke="#64748b" stroke-width="4"/>
                </svg>
            `;
        } else if (id === 'cognition-amplifier') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <path d="M 40 70 A 40 40 0 0 1 120 70 Z" fill="#0f172a" stroke="#06b6d4" stroke-width="2"/>
                    <circle cx="80" cy="45" r="8" fill="#06b6d4"/>
                    <line x1="80" y1="37" x2="80" y2="20" stroke="#06b6d4" stroke-width="3"/>
                    <circle cx="80" cy="18" r="5" fill="#38bdf8"/>
                </svg>
            `;
        } else if (id === 'interdimensional-cable') {
            return `
                <svg viewBox="0 0 160 120" class="card-avatar-svg" style="width:140px; height:110px;">
                    <rect x="35" y="30" width="90" height="65" rx="8" fill="#78350f" stroke="#451a03" stroke-width="2"/>
                    <rect x="45" y="40" width="55" height="45" rx="6" fill="#0f172a" stroke="#f97316" stroke-width="2"/>
                    <circle cx="72.5" cy="62.5" r="14" fill="#39ff14" opacity="0.7"/>
                    <line x1="60" y1="30" x2="40" y2="10" stroke="#cbd5e1" stroke-width="3"/>
                    <line x1="100" y1="30" x2="120" y2="10" stroke="#cbd5e1" stroke-width="3"/>
                </svg>
            `;
        }
        return generateAvatarSvg(id, color);
    }

    function renderImageOrSvg(item) {
        if (item.image) {
            return `
                <img src="${item.image}" alt="${item.name}" class="card-avatar-img" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <div style="display:none; width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
                    ${generateAvatarSvg(item.name, item.color || '#00ff9d')}
                </div>
            `;
        }
        return generateAvatarSvg(item.name, item.color || '#00ff9d');
    }

    /* ==========================================================================
       ИНИЦИАЛИЗАЦИЯ И ИЗБРАННОЕ (LOCAL STORAGE)
       ========================================================================== */

    let favorites = JSON.parse(localStorage.getItem('wiki_rick_favs') || '[]');

    function updateFavCount() {
        const countElem = document.getElementById('favCount');
        if (countElem) countElem.textContent = favorites.length;
    }

    function isFav(id) {
        return favorites.includes(id);
    }

    function toggleFav(id) {
        if (isFav(id)) {
            favorites = favorites.filter(fId => fId !== id);
        } else {
            favorites.push(id);
        }
        localStorage.setItem('wiki_rick_favs', JSON.stringify(favorites));
        updateFavCount();
        renderFavorites();
        
        document.querySelectorAll(`.fav-star-btn[data-id="${id}"]`).forEach(btn => {
            btn.classList.toggle('is-fav', isFav(id));
        });
    }

    /* ==========================================================================
       ОТРЕСОВКА РАЗДЕЛОВ (RENDERING)
       ========================================================================== */

    // 1. Отресовка Персонажей
    function renderCharacters(filter = 'all') {
        const grid = document.getElementById('charactersGrid');
        if (!grid) return;

        grid.innerHTML = '';
        const filtered = CHARACTERS.filter(char => {
            if (filter === 'all') return true;
            if (filter === 'smith') return char.category === 'smith' || char.id === 'rick-c137' || char.id === 'morty-smith';
            if (filter === 'rick-morty') return char.category === 'rick-morty' || char.id.includes('rick') || char.id.includes('morty');
            if (filter === 'aliens') return char.category === 'aliens';
            if (filter === 'villains') return char.category === 'villains';
            return true;
        });

        filtered.forEach(char => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-avatar-wrapper">
                    ${renderImageOrSvg(char)}
                    <button class="fav-star-btn ${isFav(char.id) ? 'is-fav' : ''}" data-id="${char.id}">★</button>
                </div>
                <div class="card-body">
                    <div class="card-title">${char.name}</div>
                    <div class="card-subtitle">${char.origin} • ${char.species}</div>
                    <div class="card-desc">${char.description}</div>
                    <div class="card-footer">
                        <span class="tag-badge">${char.status}</span>
                        <span class="read-btn">Читать статью →</span>
                    </div>
                </div>
            `;

            card.querySelector('.fav-star-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFav(char.id);
            });

            card.addEventListener('click', () => openArticleModal(char, 'character'));
            grid.appendChild(card);
        });
    }

    // 2. Отресовка Эпизодов
    function renderEpisodes(season = '1') {
        const container = document.getElementById('episodesListContainer');
        if (!container) return;

        container.innerHTML = '';
        const list = EPISODES[season] || [];

        list.forEach(ep => {
            const item = document.createElement('div');
            item.className = 'episode-card';
            item.innerHTML = `
                <div class="ep-num-badge">
                    <span class="ep-code">${ep.code}</span>
                    <span class="ep-rating">★ ${ep.rating}</span>
                </div>
                <div class="episode-details">
                    <div class="episode-title">${ep.title}</div>
                    <div class="episode-original-title">${ep.originalTitle} • Премьера: ${ep.date}</div>
                    <div class="episode-plot">${ep.plot}</div>
                </div>
            `;
            container.appendChild(item);
        });
    }

    // 3. Отресовка Измерений
    function renderMultiverse() {
        const grid = document.getElementById('multiverseGrid');
        if (!grid) return;

        grid.innerHTML = '';
        MULTIVERSE.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-avatar-wrapper">
                    ${generateAvatarSvg(item.name, item.color)}
                    <button class="fav-star-btn ${isFav(item.id) ? 'is-fav' : ''}" data-id="${item.id}">★</button>
                </div>
                <div class="card-body">
                    <div class="card-title">${item.name}</div>
                    <div class="card-subtitle">Код: ${item.code}</div>
                    <div class="card-desc">${item.description}</div>
                    <div class="card-footer">
                        <span class="tag-badge">${item.status}</span>
                        <span class="read-btn">Читать далее →</span>
                    </div>
                </div>
            `;
            card.querySelector('.fav-star-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFav(item.id);
            });
            card.addEventListener('click', () => openArticleModal(item, 'dimension'));
            grid.appendChild(card);
        });
    }

    // 4. Отресовка Изобретений (With Full Vector Artwork Schematics)
    function renderInventions() {
        const grid = document.getElementById('inventionsGrid');
        if (!grid) return;

        grid.innerHTML = '';
        INVENTIONS.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-avatar-wrapper">
                    ${generateInventionSvg(item.id, item.color)}
                    <button class="fav-star-btn ${isFav(item.id) ? 'is-fav' : ''}" data-id="${item.id}">★</button>
                </div>
                <div class="card-body">
                    <div class="card-title">${item.name}</div>
                    <div class="card-subtitle">Опасность: ${item.danger}</div>
                    <div class="card-desc">${item.description}</div>
                    <div class="card-footer">
                        <span class="tag-badge">Гаджет Рика</span>
                        <span class="read-btn">Спецификация →</span>
                    </div>
                </div>
            `;
            card.querySelector('.fav-star-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFav(item.id);
            });
            card.addEventListener('click', () => openArticleModal(item, 'invention'));
            grid.appendChild(card);
        });
    }

    // 5. Отресовка Избранного
    function renderFavorites() {
        const grid = document.getElementById('favoritesGrid');
        const emptyNotice = document.getElementById('noFavoritesNotice');
        if (!grid) return;

        grid.innerHTML = '';
        const allItems = [...CHARACTERS, ...MULTIVERSE, ...INVENTIONS];
        const favItems = allItems.filter(item => favorites.includes(item.id));

        if (favItems.length === 0) {
            emptyNotice.hidden = false;
        } else {
            emptyNotice.hidden = true;
            favItems.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';
                const avatarContent = item.image ? renderImageOrSvg(item) : (INVENTIONS.find(inv => inv.id === item.id) ? generateInventionSvg(item.id, item.color) : generateAvatarSvg(item.name, item.color || '#00ff9d'));
                
                card.innerHTML = `
                    <div class="card-avatar-wrapper">
                        ${avatarContent}
                        <button class="fav-star-btn is-fav" data-id="${item.id}">★</button>
                    </div>
                    <div class="card-body">
                        <div class="card-title">${item.name}</div>
                        <div class="card-desc">${item.description}</div>
                        <div class="card-footer">
                            <span class="tag-badge">Избранное</span>
                            <span class="read-btn">Открыть →</span>
                        </div>
                    </div>
                `;
                card.querySelector('.fav-star-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleFav(item.id);
                });
                card.addEventListener('click', () => openArticleModal(item, 'favorite'));
                grid.appendChild(card);
            });
        }
    }

    /* ==========================================================================
       МОДАЛЬНОЕ ОКНО ДЕТАЛЬНОЙ СТАТЬИ
       ========================================================================== */

    const modal = document.getElementById('articleModal');
    const modalBody = document.getElementById('modalArticleBody');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function openArticleModal(item, type) {
        let factsHtml = '';
        if (item.facts) {
            factsHtml = Object.entries(item.facts).map(([key, val]) => `
                <tr><th>${key}</th><td>${val}</td></tr>
            `).join('');
        } else if (item.code) {
            factsHtml = `<tr><th>Код измерения</th><td>${item.code}</td></tr><tr><th>Статус</th><td>${item.status}</td></tr>`;
        } else if (item.danger) {
            factsHtml = `<tr><th>Уровень опасности</th><td>${item.danger}</td></tr><tr><th>Компонент</th><td>${item.fluid}</td></tr>`;
        }

        let mediaHtml = '';
        if (item.image) {
            mediaHtml = `<img src="${item.image}" alt="${item.name}" class="infobox-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                         <div class="main-poster-placeholder" style="display:none; background:#0f172a;">${generateAvatarSvg(item.name, item.color || '#00ff9d')}</div>`;
        } else if (INVENTIONS.some(inv => inv.id === item.id)) {
            mediaHtml = `<div class="main-poster-placeholder" style="background:#0f172a; padding:10px;">${generateInventionSvg(item.id, item.color || '#39ff14')}</div>`;
        } else {
            mediaHtml = `<div class="main-poster-placeholder" style="background:#0f172a;">${generateAvatarSvg(item.name, item.color || '#00ff9d')}</div>`;
        }

        modalBody.innerHTML = `
            <aside class="infobox">
                <div class="infobox-title">${item.name}<br><small>${item.originalName || item.code || ''}</small></div>
                <div class="infobox-media">
                    ${mediaHtml}
                </div>
                <table class="infobox-data">
                    ${factsHtml}
                </table>
            </aside>
            
            <h1 class="wiki-page-title">${item.name}</h1>
            <div class="wiki-subtitle">Материал из Рикипедии</div>
            <hr style="margin: 12px 0 20px; border:0; border-top:1px solid #a2a9b1;">

            <div class="article-lead">
                <p>${item.description}</p>
            </div>

            <div class="wiki-article-body">
                ${item.fullArticle || '<p>Подробный архив Рика C-137 содержит дополнительные засекреченные данные об этом объекте.</p>'}
            </div>
        `;

        if (modal && typeof modal.showModal === 'function') {
            modal.showModal();
        } else {
            modal.setAttribute('open', 'true');
        }
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (modal.close) modal.close();
            else modal.removeAttribute('open');
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            if (modal.close) modal.close();
            else modal.removeAttribute('open');
        }
    });

    /* ==========================================================================
       ПОИСК ПО САЙТУ (LIVE SEARCH)
       ========================================================================== */

    const searchInput = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    const clearSearchBtn = document.getElementById('clearSearchBtn');

    function performSearch(query) {
        const q = query.toLowerCase().trim();
        if (!q) {
            searchDropdown.hidden = true;
            clearSearchBtn.hidden = true;
            return;
        }

        clearSearchBtn.hidden = false;
        const allItems = [
            ...CHARACTERS.map(c => ({ ...c, type: 'Персонаж', sec: 'characters' })),
            ...MULTIVERSE.map(m => ({ ...m, type: 'Измерение', sec: 'multiverse' })),
            ...INVENTIONS.map(i => ({ ...i, type: 'Изобретение', sec: 'inventions' }))
        ];

        const matches = allItems.filter(item => 
            item.name.toLowerCase().includes(q) || 
            item.description.toLowerCase().includes(q)
        );

        if (matches.length > 0) {
            searchDropdown.innerHTML = matches.slice(0, 6).map(m => `
                <div class="search-item" data-id="${m.id}">
                    <span class="search-item-badge">${m.type}</span>
                    <span class="search-item-title">${m.name}</span>
                    <span class="search-item-desc">${m.description}</span>
                </div>
            `).join('');
            searchDropdown.hidden = false;

            searchDropdown.querySelectorAll('.search-item').forEach(el => {
                el.addEventListener('click', () => {
                    const id = el.dataset.id;
                    const target = allItems.find(x => x.id === id);
                    if (target) {
                        searchDropdown.hidden = true;
                        openArticleModal(target, 'search');
                    }
                });
            });
        } else {
            searchDropdown.innerHTML = '<div class="search-item"><span class="search-item-title">Ничего не найдено в 137 измерениях</span></div>';
            searchDropdown.hidden = false;
        }
    }

    searchInput.addEventListener('input', (e) => performSearch(e.target.value));

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchDropdown.hidden = true;
        clearSearchBtn.hidden = true;
    });

    /* ==========================================================================
       НАВИГАЦИЯ И МАРШРУТИЗАЦИЯ (ROUTER)
       ========================================================================== */

    function navigateToSection(sectionId) {
        document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

        const targetSection = document.getElementById(`section-${sectionId}`) || document.getElementById('section-home');
        targetSection.classList.add('active');

        const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
        if (activeLink) activeLink.classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleHashChange() {
        const hash = window.location.hash.replace('#', '') || 'home';
        navigateToSection(hash);
    }

    window.addEventListener('hashchange', handleHashChange);

    // Кнопка Случайная статья
    document.getElementById('randomArticleBtn').addEventListener('click', () => {
        const allItems = [...CHARACTERS, ...MULTIVERSE, ...INVENTIONS];
        const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
        playPortalSound();
        openArticleModal(randomItem, 'random');
    });

    // Переключатель сезонов
    document.querySelectorAll('.season-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.season-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderEpisodes(tab.dataset.season);
        });
    });

    // Фильтры персонажей
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            renderCharacters(chip.dataset.charFilter);
        });
    });

    // Мобильное меню
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('wikiSidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        });
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        });
    }

    /* ==========================================================================
       ЗВУКОВОЙ ЭФФЕКТ WEB AUDIO API (PORTAL SOUND EFFECT)
       ========================================================================== */

    let soundEnabled = true;
    const audioBtn = document.getElementById('audioToggleBtn');

    if (audioBtn) {
        audioBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            audioBtn.querySelector('.btn-icon').textContent = soundEnabled ? '🔊' : '🔇';
            audioBtn.querySelector('.btn-text').textContent = soundEnabled ? 'Звук ON' : 'Звук OFF';
        });
    }

    function playPortalSound() {
        if (!soundEnabled) return;
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(120, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);

            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 0.3);
        } catch (e) {
            // Audio Context
        }
    }

    /* ==========================================================================
       СТАРТОВАЯ ИНИЦИАЛИЗАЦИЯ
       ========================================================================== */

    renderCharacters();
    renderEpisodes('1');
    renderMultiverse();
    renderInventions();
    renderFavorites();
    updateFavCount();
    handleHashChange();
});
