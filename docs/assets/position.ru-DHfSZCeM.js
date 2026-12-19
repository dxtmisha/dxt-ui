import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/position - Позиционирование`}),`
`,c.jsx(n.h1,{id:`позиционирование-элементов`,children:`Позиционирование элементов`}),`
`,c.jsx(n.p,{children:`Библиотека предоставляет миксины для позиционирования элементов, создания абсолютных слоев, псевдоэлементов и отступов с поддержкой направления текста.`}),`
`,c.jsx(n.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(n.h3,{id:`стандартные-координаты-положения`,children:`Стандартные координаты положения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inset($value)`}),` — Устанавливает свойство `,c.jsx(n.code,{children:`inset`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`horizon($value)`}),` — Устанавливает горизонтальное положение (задает и `,c.jsx(n.code,{children:`left`}),`, и `,c.jsx(n.code,{children:`right`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`vertically($value)`}),` — Устанавливает вертикальное положение (задает и `,c.jsx(n.code,{children:`top`}),`, и `,c.jsx(n.code,{children:`bottom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`top($value)`}),` — Устанавливает свойство `,c.jsx(n.code,{children:`top`}),` и включает горизонтальный охват `,c.jsx(n.code,{children:`horizon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bottom($value)`}),` — Устанавливает свойство `,c.jsx(n.code,{children:`bottom`}),` и включает горизонтальный охват `,c.jsx(n.code,{children:`horizon`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`позиционирование-с-поддержкой-направления`,children:`Позиционирование с поддержкой направления`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`left($value)`}),` — Устанавливает `,c.jsx(n.code,{children:`inset-inline-start`}),` для совместимости с LTR и RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`right($value)`}),` — Устанавливает `,c.jsx(n.code,{children:`inset-inline-end`}),` для совместимости с LTR и RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`__positionDir()`}),` — Связывает физическое положение с системными переменными направления (`,c.jsx(n.code,{children:`left: var(--d-dir-position-left)`}),` и `,c.jsx(n.code,{children:`right: var(--d-dir-position-right)`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`абсолютное-позиционирование`,children:`Абсолютное позиционирование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absolute($value)`}),` — Задает абсолютное позиционирование со сдвигом `,c.jsx(n.code,{children:`inset`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absoluteTop($value)`}),` — Задает абсолютное позиционирование с выравниванием по верхнему краю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absoluteBottom($value)`}),` — Задает абсолютное позиционирование с выравниванием по нижнему краю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absoluteAfter($value)`}),` — Задает относительное позиционирование для родителя и абсолютное для псевдоэлемента `,c.jsx(n.code,{children:`&::after`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};