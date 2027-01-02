import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesToVar - Преобразователь CSS-переменных`}),`
`,c.jsx(t.h1,{id:`класс-stylestovar`,children:`Класс StylesToVar`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesToVar`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesToVar`}),` используется для преобразования свойств дизайна в переменные CSS. Он может обрабатывать отдельные переменные или обрабатывать все вложенные переменные внутри ветки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакетная обработка переменных`}),` — Может перебирать ветку и генерировать объявления CSS-переменных для всех под-свойств, помеченных как переменные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация отдельных переменных`}),` — Также может использоваться для генерации одной переменной для текущего свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Преобразование цвета в RGB`}),` — Автоматически преобразует значения цветов в формат RGB (обернутый в `,c.jsx(t.code,{children:`ui.toColorRbg`}),`) для лучшей совместимости с управлением прозрачностью.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка прозрачности`}),` — Генерирует дополнительные переменные `,c.jsx(t.code,{children:`-opacity`}),`, если свойство содержит данные о прозрачности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация значений`}),` — Обеспечивает правильное экранирование значений и по умолчанию устанавливает `,c.jsx(t.code,{children:`unset`}),`, если значение отсутствует.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте преобразователь `,c.jsx(t.code,{children:`StylesToVar`}),` с помощью необходимой ветки свойств.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — обычно не используется для блоков переменных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — указывает, является ли элемент первым (необязательно).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const converter = new StylesToVar(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Основная точка входа. Организует генерацию одной или нескольких CSS-переменных на основе структуры свойства.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};