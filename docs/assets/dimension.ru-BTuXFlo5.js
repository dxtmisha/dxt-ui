import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/dimension - Размеры и пропорции`}),`
`,c.jsx(n.h1,{id:`система-размеров`,children:`Система размеров`}),`
`,c.jsx(n.p,{children:`Библиотека предоставляет миксины и функции для управления размерами, пропорциями и соотношением сторон с использованием CSS-переменных.`}),`
`,c.jsx(n.h2,{id:`функции`,children:`Функции`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWidthByRatio($value: String): String`}),` — Возвращает ширину из строки соотношения сторон (например, '16/9' -> 16).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHeightByRatio($value: String): String`}),` — Возвращает высоту из строки соотношения сторон.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(n.h3,{id:`базовые-размеры`,children:`Базовые размеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width($value: String | Number)`}),` — Устанавливает свойство `,c.jsx(n.code,{children:`width`}),` и CSS-переменную `,c.jsx(n.code,{children:`--sys-width`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height($value: String | Number)`}),` — Устанавливает свойство `,c.jsx(n.code,{children:`height`}),` и CSS-переменную `,c.jsx(n.code,{children:`--sys-height`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`widthBasis($value: String | Number)`}),` — Устанавливает `,c.jsx(n.code,{children:`width`}),`, `,c.jsx(n.code,{children:`flex-basis`}),` и ограничивает `,c.jsx(n.code,{children:`max-width`}),` до 100%.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`heightBasis($value: String | Number)`}),` — Устанавливает `,c.jsx(n.code,{children:`height`}),`, `,c.jsx(n.code,{children:`flex-basis`}),` и ограничивает `,c.jsx(n.code,{children:`max-height`}),` до 100%.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`адаптивные-размеры-viewport`,children:`Адаптивные размеры (Viewport)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`widthDevice($value: String | Number)`}),` — Устанавливает ширину в динамических единицах области просмотра (`,c.jsx(n.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`heightDevice($value: String | Number)`}),` — Устанавливает высоту в динамических единицах области просмотра (`,c.jsx(n.code,{children:`dvh`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxWidthDevice($value: String | Number)`}),` — Устанавливает `,c.jsx(n.code,{children:`max-width`}),` в динамических единицах области просмотра (`,c.jsx(n.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxHeightDevice($value: String | Number)`}),` — Устанавливает `,c.jsx(n.code,{children:`max-height`}),` в динамических единицах области просмотра (`,c.jsx(n.code,{children:`dvh`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`соотношение-сторон-и-формы`,children:`Соотношение сторон и формы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatio($value: String | Number)`}),` — Устанавливает свойство `,c.jsx(n.code,{children:`aspect-ratio`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatioWidth($value: String | Number)`}),` — Псевдоним для миксина `,c.jsx(n.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatioHeight($value: String | Number)`}),` — Псевдоним для миксина `,c.jsx(n.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squared($value: String | Number)`}),` — Применяет `,c.jsx(n.code,{children:`widthBasis`}),` и устанавливает `,c.jsx(n.code,{children:`aspect-ratio: 1/1`}),` для создания квадрата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`circle($value: String | Number)`}),` — Применяет миксин `,c.jsx(n.code,{children:`squared`}),` и устанавливает `,c.jsx(n.code,{children:`border-radius: 100%`}),` для создания круга.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};