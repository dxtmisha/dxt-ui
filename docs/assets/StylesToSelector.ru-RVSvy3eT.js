import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesToSelector - Генератор CSS-селекторов`}),`
`,c.jsx(n.h1,{id:`класс-stylestoselector`,children:`Класс StylesToSelector`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`StylesToSelector`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesToSelector`}),` отвечает за создание CSS-селекторов для под-свойств, таких как псевдоклассы (`,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:active`}),`) или целевые состояния компонентов. Он интеллектуально определяет, использовать ли прямой псевдокласс или миксин.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая генерация селекторов`}),` — Автоматически преобразует имена свойств в соответствующие CSS-селекторы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с миксинами`}),` — Распознает определенные состояния, такие как `,c.jsx(n.code,{children:`hover`}),`, `,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`focus`}),`, `,c.jsx(n.code,{children:`disabled`}),` и `,c.jsx(n.code,{children:`readonly`}),`, и использует соответствующие SCSS-миксины.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекстно-зависимое разрешение классов`}),` — Определяет, принадлежит ли под-свойство основному классу компонента, для оптимизации параметров миксина.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление отступами`}),` — Обеспечивает правильную структуру блоков и вертикальные отступы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте преобразователь `,c.jsx(n.code,{children:`StylesToSelector`}),` с помощью необходимого свойства и функции контента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — вызываемая функция, которая возвращает массив строк, представляющих внутренние правила стиля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — указывает, является ли элемент первым (необязательно).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const converter = new StylesToSelector(property, '  ', contentCallable)
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Основная точка входа. Организует разрешение селектора и обертку блоков. Генерирует вывод только при наличии внутреннего контента.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};