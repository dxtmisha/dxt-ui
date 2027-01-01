import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureClasses - Разрешитель CSS-классов`}),`
`,c.jsx(t.h1,{id:`класс-designstructureclasses`,children:`Класс DesignStructureClasses`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignStructureClasses`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignStructureClasses`}),` отвечает за преобразование структурных метаданных компонента в плоский список определений CSS-классов. Он идентифицирует специфические токены, помеченные как подклассы, и рекурсивно строит имена классов в соответствии с соглашениями об именовании BEM (Block Element Modifier), обеспечивая согласованность архитектуры стилей всей дизайн-системы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное обнаружение классов`}),` — глубоко обходит деревья свойств для поиска вложенных элементов и модификаторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построение BEM-имен`}),` — автоматически объединяет идентификаторы родителя и потомка, используя двойное подчеркивание (`,c.jsx(t.code,{children:`__`}),`) для элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Индексация в CamelCase`}),` — генерирует чистые, удобные для переменных имена для использования в логике TypeScript/Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка полных имен`}),` — позволяет специфическим токенам игнорировать родительские иерархии и использовать глобальные имена классов, когда это необходимо.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизированный маппинг свойств`}),` — напрямую интегрируется со стандартными метаданными свойств для определения того, какие элементы вносят вклад в API стилизации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации разрешителя классов укажите базовое имя компонента. Класс автоматически загрузит связанные структурные метаданные через свою родительскую абстракцию.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — идентификатор компонента для обработки (например, `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolver = new DesignStructureClasses('button')
const classes = resolver.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureClassesList`}),` — возвращает полностью обработанный список объектов маппинга классов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-разрешения-классов`,children:`Рабочий процесс разрешения классов`}),`
`,c.jsx(t.p,{children:`При инициализации класс автоматически выполняет логику разрешения:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анализ свойств`}),`: движок сканирует список `,c.jsx(t.code,{children:`PropertyItem`}),` компонента на наличие тегов, указывающих на тип `,c.jsx(t.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построение пространства имен`}),`: он отслеживает иерархию имен. Например, `,c.jsx(t.code,{children:`label`}),` внутри `,c.jsx(t.code,{children:`button`}),` становится `,c.jsx(t.code,{children:`button__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурирование данных`}),`: для каждого идентифицированного класса создается объект, содержащий:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`index`}),`: CamelCase версия имени (например, `,c.jsx(t.code,{children:`buttonLabel`}),`) для ссылок в коде.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`className`}),`: фактическая строка CSS-класса (например, `,c.jsx(t.code,{children:`button__label`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`full`}),`: флаг, указывающий, является ли имя абсолютным глобальным классом.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Плоская структура`}),`: рекурсивное дерево преобразуется в одномерный массив, обеспечивая быстрый поиск для движков шаблонов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`интеграция-с-генераторами-кода`,children:`Интеграция с генераторами кода`}),`
`,c.jsxs(t.p,{children:[`Этот класс предоставляет важный маппинг, используемый `,c.jsx(t.code,{children:`DesignReplace`}),` для внедрения определений классов в реализации компонентов. Централизуя логику именования, он гарантирует, что изменения в соглашениях об именовании могут быть применены глобально ко всем компонентам без ручного редактирования файлов.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};