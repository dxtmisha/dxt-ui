import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesToVar - Преобразователь CSS-переменных`}),`
`,c.jsx(n.h1,{id:`класс-stylestovar`,children:`Класс StylesToVar`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`StylesToVar`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesToVar`}),` используется для преобразования свойств дизайна в переменные CSS. Он может обрабатывать отдельные переменные или обрабатывать все вложенные переменные внутри ветки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакетная обработка переменных`}),` — Может перебирать ветку и генерировать объявления CSS-переменных для всех под-свойств, помеченных как переменные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация отдельных переменных`}),` — Также может использоваться для генерации одной переменной для текущего свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Преобразование цвета в RGB`}),` — Автоматически преобразует значения цветов в формат RGB (обернутый в `,c.jsx(n.code,{children:`ui.toColorRbg`}),`) для лучшей совместимости с управлением прозрачностью.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка прозрачности`}),` — Генерирует дополнительные переменные `,c.jsx(n.code,{children:`-opacity`}),`, если свойство содержит данные о прозрачности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация значений`}),` — Обеспечивает правильное экранирование значений и по умолчанию устанавливает `,c.jsx(n.code,{children:`unset`}),`, если значение отсутствует.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте преобразователь `,c.jsx(n.code,{children:`StylesToVar`}),` с помощью необходимой ветки свойств.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — обычно не используется для блоков переменных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — указывает, является ли элемент первым (необязательно).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const converter = new StylesToVar(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Основная точка входа. Организует генерацию одной или нескольких CSS-переменных на основе структуры свойства.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};