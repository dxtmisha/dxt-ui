import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesClasses - Генератор базовых классов`}),`
`,c.jsx(n.h1,{id:`класс-stylesclasses`,children:`Класс StylesClasses`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`StylesClasses`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesClasses`}),` отвечает за создание базовых CSS-классов на основе свойств дизайна. Он фильтрует список свойств по таким категориям, как `,c.jsx(n.code,{children:`class`}),` и `,c.jsx(n.code,{children:`theme`}),`, и создает структуры отдельных классов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация по категориям`}),` — Специально нацелен на свойства, классифицированные как `,c.jsx(n.code,{children:`class`}),` или `,c.jsx(n.code,{children:`theme`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая генерация классов`}),` — Создает словарь блоков SCSS, где каждый ключ является именем класса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оркестрация зависимостей`}),` — Использует `,c.jsx(n.code,{children:`StylesProperties`}),` для генерации внутренних правил стиля (свойств, миксинов и т. д.) для каждого класса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление импортом`}),` — Автоматически включает необходимые директивы SCSS `,c.jsx(n.code,{children:`@use`}),` для связывания созданных файлов классов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`StylesClasses(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — объект для работы со списком свойств дизайна.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Инициализация PropertiesItems
const items = new PropertiesItems(designData)

// 2. Инициализация StylesClasses
const generator = new StylesClasses(items)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): StylesClassesItem`}),` — Основная точка входа. Обрабатывает список свойств и возвращает объект, содержащий список необходимых импортов и сгенерированное содержимое классов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`stylesclassesitem`,children:`StylesClassesItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string[]`}),` — Массив операторов SCSS `,c.jsx(n.code,{children:`@use`}),` для созданных файлов классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classes: Record<string, string[]>`}),` — Словарь, где каждый ключ — это имя класса, а значение — массив строк, представляющих содержимое SCSS этого класса.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};