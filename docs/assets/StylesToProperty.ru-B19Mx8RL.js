import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesToProperty - Генератор CSS-свойств`}),`
`,c.jsx(t.h1,{id:`класс-stylestoproperty`,children:`Класс StylesToProperty`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesToProperty`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesToProperty`}),` отвечает за преобразование свойств дизайна в стандартные CSS-свойства или вызовы SCSS-миксинов. Он управляет генерацией переменных, специальным форматированием свойств и вспомогательными значениями для таких параметров, как прозрачность.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартные CSS-свойства`}),` — Генерирует пары свойство-значение (например, `,c.jsx(t.code,{children:`margin-top: 10px;`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с SCSS-миксинами`}),` — Автоматически преобразует определенные свойства в вызовы миксинов, если они зарегистрированы в `,c.jsx(t.code,{children:`styleTypes`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация CSS-переменных`}),` — Может генерировать пользовательские CSS-переменные, если для свойства установлен флаг `,c.jsx(t.code,{children:`varKey`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация вспомогательных значений`}),` — Автоматически включает вызовы инициализации для свойств, связанных с прозрачностью, если базовое свойство отсутствует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сортировка и отступы`}),` — Добавляет вертикальные отступы между свойствами при изменении индекса сортировки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте преобразователь `,c.jsx(t.code,{children:`StylesToProperty`}),` с текущей веткой свойств.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — обычно не используется для свойств, так как они являются конечными узлами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — указывает, является ли элемент первым (необязательно).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const converter = new StylesToProperty(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Основная точка входа. Организует преобразование, включая генерацию переменных и разрешение миксинов.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};