import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesToProperty - Генератор CSS-свойств`}),`
`,c.jsx(n.h1,{id:`класс-stylestoproperty`,children:`Класс StylesToProperty`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`StylesToProperty`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesToProperty`}),` отвечает за преобразование свойств дизайна в стандартные CSS-свойства или вызовы SCSS-миксинов. Он управляет генерацией переменных, специальным форматированием свойств и вспомогательными значениями для таких параметров, как прозрачность.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартные CSS-свойства`}),` — Генерирует пары свойство-значение (например, `,c.jsx(n.code,{children:`margin-top: 10px;`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с SCSS-миксинами`}),` — Автоматически преобразует определенные свойства в вызовы миксинов, если они зарегистрированы в `,c.jsx(n.code,{children:`styleTypes`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация CSS-переменных`}),` — Может генерировать пользовательские CSS-переменные, если для свойства установлен флаг `,c.jsx(n.code,{children:`varKey`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация вспомогательных значений`}),` — Автоматически включает вызовы инициализации для свойств, связанных с прозрачностью, если базовое свойство отсутствует.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сортировка и отступы`}),` — Добавляет вертикальные отступы между свойствами при изменении индекса сортировки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте преобразователь `,c.jsx(n.code,{children:`StylesToProperty`}),` с текущей веткой свойств.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — обычно не используется для свойств, так как они являются конечными узлами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — указывает, является ли элемент первым (необязательно).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const converter = new StylesToProperty(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Основная точка входа. Организует преобразование, включая генерацию переменных и разрешение миксинов.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};