import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructureClasses - Разрешитель CSS-классов`}),`
`,c.jsx(n.h1,{id:`класс-designstructureclasses`,children:`Класс DesignStructureClasses`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignStructureClasses`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignStructureClasses`}),` отвечает за преобразование структурных метаданных компонента в плоский список определений CSS-классов. Он идентифицирует специфические токены, помеченные как подклассы, и рекурсивно строит имена классов в соответствии с соглашениями об именовании BEM (Block Element Modifier), обеспечивая согласованность архитектуры стилей всей дизайн-системы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное обнаружение классов`}),` — глубоко обходит деревья свойств для поиска вложенных элементов и модификаторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построение BEM-имен`}),` — автоматически объединяет идентификаторы родителя и потомка, используя двойное подчеркивание (`,c.jsx(n.code,{children:`__`}),`) для элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Индексация в CamelCase`}),` — генерирует чистые, удобные для переменных имена для использования в логике TypeScript/Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка полных имен`}),` — позволяет специфическим токенам игнорировать родительские иерархии и использовать глобальные имена классов, когда это необходимо.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизированный маппинг свойств`}),` — напрямую интегрируется со стандартными метаданными свойств для определения того, какие элементы вносят вклад в API стилизации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации разрешителя классов укажите базовое имя компонента. Класс автоматически загрузит связанные структурные метаданные через свою родительскую абстракцию.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — идентификатор компонента для обработки (например, `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolver = new DesignStructureClasses('button')
const classes = resolver.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureClassesList`}),` — возвращает полностью обработанный список объектов маппинга классов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-разрешения-классов`,children:`Рабочий процесс разрешения классов`}),`
`,c.jsx(n.p,{children:`При инициализации класс автоматически выполняет логику разрешения:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анализ свойств`}),`: движок сканирует список `,c.jsx(n.code,{children:`PropertyItem`}),` компонента на наличие тегов, указывающих на тип `,c.jsx(n.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построение пространства имен`}),`: он отслеживает иерархию имен. Например, `,c.jsx(n.code,{children:`label`}),` внутри `,c.jsx(n.code,{children:`button`}),` становится `,c.jsx(n.code,{children:`button__label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурирование данных`}),`: для каждого идентифицированного класса создается объект, содержащий:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`index`}),`: CamelCase версия имени (например, `,c.jsx(n.code,{children:`buttonLabel`}),`) для ссылок в коде.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`className`}),`: фактическая строка CSS-класса (например, `,c.jsx(n.code,{children:`button__label`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`full`}),`: флаг, указывающий, является ли имя абсолютным глобальным классом.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Плоская структура`}),`: рекурсивное дерево преобразуется в одномерный массив, обеспечивая быстрый поиск для движков шаблонов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`интеграция-с-генераторами-кода`,children:`Интеграция с генераторами кода`}),`
`,c.jsxs(n.p,{children:[`Этот класс предоставляет важный маппинг, используемый `,c.jsx(n.code,{children:`DesignReplace`}),` для внедрения определений классов в реализации компонентов. Централизуя логику именования, он гарантирует, что изменения в соглашениях об именовании могут быть применены глобально ко всем компонентам без ручного редактирования файлов.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};