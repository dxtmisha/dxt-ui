import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignReplace - Движок трансформации шаблонов`}),`
`,c.jsx(n.h1,{id:`класс-designreplace`,children:`Класс DesignReplace`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignReplace`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignReplace`}),` — это основное ядро для преобразования необработанных шаблонов файлов в готовый к использованию исходный код проекта. Он использует специализированную систему меток для идентификации участков текста, которые должны быть динамически заменены именами компонентов, определениями свойств, типами или логикой стилизации, полученными из `,c.jsx(n.code,{children:`DesignStructure`}),` компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальное разрешение меток`}),` — идентифицирует и заменяет блоки текста, ограниченные специфическими комментариями (например, `,c.jsx(n.code,{children:`// :type`}),` или `,c.jsx(n.code,{children:`<!-- :props -->`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекстное именование`}),` — автоматически преобразует универсальные плейсхолдеры, такие как `,c.jsx(n.code,{children:`[project]`}),`, `,c.jsx(n.code,{children:`[design]`}),` и `,c.jsx(n.code,{children:`[component]`}),`, на основе конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Внедрение типов`}),` — генерирует сложные объединения типов TypeScript и интерфейсы непосредственно из метаданных свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинг значений по умолчанию`}),` — разрешает и внедряет значения по умолчанию для свойств в объектные литералы или аргументы конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Условная генерация классов`}),` — создает оптимизированные объекты привязки классов Vue/TS и маппинги селекторов CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация путей`}),` — автоматически разрешает относительные пути импорта в зависимости от расположения целевого файла в дереве проекта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации движка замены передайте структуру данных компонента, идентификатор целевой метки и строку шаблона.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`structure: DesignStructure`}),` — источник истины для метаданных компонента и структурных правил.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mark: string`}),` — основная метка, используемая в шаблонах для идентификации компонентов (например, `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sample: string`}),` — текстовое содержимое шаблона для модификации.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const engine = new DesignReplace(structure, 'button', templateContent)
engine.replaceName().replaceType()
const output = engine.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getRoot(): string`}),` — возвращает относительный корневой путь для подключения модулей.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): string`}),` — возвращает финальную версию шаблона после всех преобразований.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNameFile(name: string): string`}),` — обрабатывает имя файла или строку для замены плейсхолдеров уровня проекта.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replaceName(): this`}),` — заменяет основные метки имени компонента во всем шаблоне.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replacePath(): this`}),` — исправляет относительные пути (`,c.jsx(n.code,{children:`../../../`}),`), чтобы они указывали на правильное корневое расположение проекта.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replaceMark(name: string, data: string[], end = ''): this`}),` — выполняет блочную замену для конкретной метки, внедряя массив строк.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replaceOnce(name?: string, removeReplacement?: boolean | Function): this`}),` — обрабатывает одноразовые маркеры замены (`,c.jsx(n.code,{children:`.once`}),`).`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`автоматизация-свойств-и-типов`,children:`Автоматизация свойств и типов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceType(constructor?: string): this`}),` — генерирует и внедряет типы TypeScript для всех свойств компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceDefault(): this`}),` — внедряет значения по умолчанию для свойств в шаблон.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceProps(): this`}),` — генерирует объекты определения свойств в стиле Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacePropsValues(): this`}),` — создает массивы допустимых значений для свойств (enums/unions).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`стилизация-и-классы`,children:`Стилизация и классы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceClasses(template?: Function, end = ''): this`}),` — генерирует список доступных CSS-классов на основе структуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceClassesValues(): this`}),` — создает логику динамической привязки классов для файлов реализации логики.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceStylesValues(): this`}),` — сопоставляет свойства компонента с пользовательскими переменными CSS (CSS Variables).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceConstructorClasses(): this`}),` — специализированный генератор классов для конструкторов компонентов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`система-меток`,children:`Система меток`}),`
`,c.jsx(n.p,{children:`Движок сканирует специфические паттерны комментариев, чтобы определить, куда внедрять код. Поддерживаются несколько стилей комментариев:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инлайн логика`}),`: `,c.jsx(n.code,{children:`// :label data`}),` или `,c.jsx(n.code,{children:`/* :label */ content /* :label.end */`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Комментарии шаблонов`}),`: `,c.jsx(n.code,{children:`<!-- :label --> content <!-- :label.end -->`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Специфичность свойств`}),`: `,c.jsx(n.code,{children:`:label.propertyName.none`}),` (используется для исключения конкретных свойств из блока).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`поток-трансформации`,children:`Поток трансформации`}),`
`,c.jsxs(n.p,{children:[`При вызове метода замены, такого как `,c.jsx(n.code,{children:`replaceType()`}),`, класс:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирует`}),`: находит начальный и конечный маркеры для метки `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обращается к структуре`}),`: итерирует по свойствам в предоставленной `,c.jsx(n.code,{children:`DesignStructure`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешает логику`}),`: определяет правильный синтаксис TypeScript для каждого свойства на основе типа его значения (boolean, string или union).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Внедряет`}),`: заменяет содержимое между маркерами новым сгенерированным кодом, сохраняя исходные отступы.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};