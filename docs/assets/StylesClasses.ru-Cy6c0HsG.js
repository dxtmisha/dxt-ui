import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesClasses - Генератор базовых классов`}),`
`,c.jsx(t.h1,{id:`класс-stylesclasses`,children:`Класс StylesClasses`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesClasses`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesClasses`}),` отвечает за создание базовых CSS-классов на основе свойств дизайна. Он фильтрует список свойств по таким категориям, как `,c.jsx(t.code,{children:`class`}),` и `,c.jsx(t.code,{children:`theme`}),`, и создает структуры отдельных классов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация по категориям`}),` — Специально нацелен на свойства, классифицированные как `,c.jsx(t.code,{children:`class`}),` или `,c.jsx(t.code,{children:`theme`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая генерация классов`}),` — Создает словарь блоков SCSS, где каждый ключ является именем класса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оркестрация зависимостей`}),` — Использует `,c.jsx(t.code,{children:`StylesProperties`}),` для генерации внутренних правил стиля (свойств, миксинов и т. д.) для каждого класса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление импортом`}),` — Автоматически включает необходимые директивы SCSS `,c.jsx(t.code,{children:`@use`}),` для связывания созданных файлов классов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`StylesClasses(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — объект для работы со списком свойств дизайна.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация PropertiesItems
const items = new PropertiesItems(designData)

// 2. Инициализация StylesClasses
const generator = new StylesClasses(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): StylesClassesItem`}),` — Основная точка входа. Обрабатывает список свойств и возвращает объект, содержащий список необходимых импортов и сгенерированное содержимое классов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`stylesclassesitem`,children:`StylesClassesItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — Массив операторов SCSS `,c.jsx(t.code,{children:`@use`}),` для созданных файлов классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classes: Record<string, string[]>`}),` — Словарь, где каждый ключ — это имя класса, а значение — массив строк, представляющих содержимое SCSS этого класса.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};