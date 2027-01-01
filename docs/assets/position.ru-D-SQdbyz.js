import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/position - Позиционирование`}),`
`,c.jsx(t.h1,{id:`позиционирование-элементов`,children:`Позиционирование элементов`}),`
`,c.jsx(t.p,{children:`Библиотека предоставляет миксины для позиционирования элементов, создания абсолютных слоев, псевдоэлементов и отступов с поддержкой направления текста.`}),`
`,c.jsx(t.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(t.h3,{id:`стандартные-координаты-положения`,children:`Стандартные координаты положения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inset($value)`}),` — Устанавливает свойство `,c.jsx(t.code,{children:`inset`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`horizon($value)`}),` — Устанавливает горизонтальное положение (задает и `,c.jsx(t.code,{children:`left`}),`, и `,c.jsx(t.code,{children:`right`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`vertically($value)`}),` — Устанавливает вертикальное положение (задает и `,c.jsx(t.code,{children:`top`}),`, и `,c.jsx(t.code,{children:`bottom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`top($value)`}),` — Устанавливает свойство `,c.jsx(t.code,{children:`top`}),` и включает горизонтальный охват `,c.jsx(t.code,{children:`horizon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bottom($value)`}),` — Устанавливает свойство `,c.jsx(t.code,{children:`bottom`}),` и включает горизонтальный охват `,c.jsx(t.code,{children:`horizon`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`позиционирование-с-поддержкой-направления`,children:`Позиционирование с поддержкой направления`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`left($value)`}),` — Устанавливает `,c.jsx(t.code,{children:`inset-inline-start`}),` для совместимости с LTR и RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`right($value)`}),` — Устанавливает `,c.jsx(t.code,{children:`inset-inline-end`}),` для совместимости с LTR и RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`__positionDir()`}),` — Связывает физическое положение с системными переменными направления (`,c.jsx(t.code,{children:`left: var(--d-dir-position-left)`}),` и `,c.jsx(t.code,{children:`right: var(--d-dir-position-right)`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`абсолютное-позиционирование`,children:`Абсолютное позиционирование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absolute($value)`}),` — Задает абсолютное позиционирование со сдвигом `,c.jsx(t.code,{children:`inset`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absoluteTop($value)`}),` — Задает абсолютное позиционирование с выравниванием по верхнему краю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absoluteBottom($value)`}),` — Задает абсолютное позиционирование с выравниванием по нижнему краю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absoluteAfter($value)`}),` — Задает относительное позиционирование для родителя и абсолютное для псевдоэлемента `,c.jsx(t.code,{children:`&::after`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};