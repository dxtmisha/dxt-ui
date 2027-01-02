import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignReplace - Движок трансформации шаблонов`}),`
`,c.jsx(t.h1,{id:`класс-designreplace`,children:`Класс DesignReplace`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignReplace`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignReplace`}),` — это основное ядро для преобразования необработанных шаблонов файлов в готовый к использованию исходный код проекта. Он использует специализированную систему меток для идентификации участков текста, которые должны быть динамически заменены именами компонентов, определениями свойств, типами или логикой стилизации, полученными из `,c.jsx(t.code,{children:`DesignStructure`}),` компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальное разрешение меток`}),` — идентифицирует и заменяет блоки текста, ограниченные специфическими комментариями (например, `,c.jsx(t.code,{children:`// :type`}),` или `,c.jsx(t.code,{children:`<!-- :props -->`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекстное именование`}),` — автоматически преобразует универсальные плейсхолдеры, такие как `,c.jsx(t.code,{children:`[project]`}),`, `,c.jsx(t.code,{children:`[design]`}),` и `,c.jsx(t.code,{children:`[component]`}),`, на основе конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Внедрение типов`}),` — генерирует сложные объединения типов TypeScript и интерфейсы непосредственно из метаданных свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинг значений по умолчанию`}),` — разрешает и внедряет значения по умолчанию для свойств в объектные литералы или аргументы конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Условная генерация классов`}),` — создает оптимизированные объекты привязки классов Vue/TS и маппинги селекторов CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация путей`}),` — автоматически разрешает относительные пути импорта в зависимости от расположения целевого файла в дереве проекта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации движка замены передайте структуру данных компонента, идентификатор целевой метки и строку шаблона.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`structure: DesignStructure`}),` — источник истины для метаданных компонента и структурных правил.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mark: string`}),` — основная метка, используемая в шаблонах для идентификации компонентов (например, `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sample: string`}),` — текстовое содержимое шаблона для модификации.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const engine = new DesignReplace(structure, 'button', templateContent)
engine.replaceName().replaceType()
const output = engine.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getRoot(): string`}),` — возвращает относительный корневой путь для подключения модулей.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): string`}),` — возвращает финальную версию шаблона после всех преобразований.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNameFile(name: string): string`}),` — обрабатывает имя файла или строку для замены плейсхолдеров уровня проекта.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceName(): this`}),` — заменяет основные метки имени компонента во всем шаблоне.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replacePath(): this`}),` — исправляет относительные пути (`,c.jsx(t.code,{children:`../../../`}),`), чтобы они указывали на правильное корневое расположение проекта.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceMark(name: string, data: string[], end = ''): this`}),` — выполняет блочную замену для конкретной метки, внедряя массив строк.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceOnce(name?: string, removeReplacement?: boolean | Function): this`}),` — обрабатывает одноразовые маркеры замены (`,c.jsx(t.code,{children:`.once`}),`).`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`автоматизация-свойств-и-типов`,children:`Автоматизация свойств и типов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceType(constructor?: string): this`}),` — генерирует и внедряет типы TypeScript для всех свойств компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceDefault(): this`}),` — внедряет значения по умолчанию для свойств в шаблон.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceProps(): this`}),` — генерирует объекты определения свойств в стиле Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacePropsValues(): this`}),` — создает массивы допустимых значений для свойств (enums/unions).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`стилизация-и-классы`,children:`Стилизация и классы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceClasses(template?: Function, end = ''): this`}),` — генерирует список доступных CSS-классов на основе структуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceClassesValues(): this`}),` — создает логику динамической привязки классов для файлов реализации логики.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceStylesValues(): this`}),` — сопоставляет свойства компонента с пользовательскими переменными CSS (CSS Variables).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceConstructorClasses(): this`}),` — специализированный генератор классов для конструкторов компонентов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`система-меток`,children:`Система меток`}),`
`,c.jsx(t.p,{children:`Движок сканирует специфические паттерны комментариев, чтобы определить, куда внедрять код. Поддерживаются несколько стилей комментариев:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инлайн логика`}),`: `,c.jsx(t.code,{children:`// :label data`}),` или `,c.jsx(t.code,{children:`/* :label */ content /* :label.end */`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Комментарии шаблонов`}),`: `,c.jsx(t.code,{children:`<!-- :label --> content <!-- :label.end -->`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Специфичность свойств`}),`: `,c.jsx(t.code,{children:`:label.propertyName.none`}),` (используется для исключения конкретных свойств из блока).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`поток-трансформации`,children:`Поток трансформации`}),`
`,c.jsxs(t.p,{children:[`При вызове метода замены, такого как `,c.jsx(t.code,{children:`replaceType()`}),`, класс:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирует`}),`: находит начальный и конечный маркеры для метки `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обращается к структуре`}),`: итерирует по свойствам в предоставленной `,c.jsx(t.code,{children:`DesignStructure`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешает логику`}),`: определяет правильный синтаксис TypeScript для каждого свойства на основе типа его значения (boolean, string или union).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Внедряет`}),`: заменяет содержимое между маркерами новым сгенерированным кодом, сохраняя исходные отступы.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};