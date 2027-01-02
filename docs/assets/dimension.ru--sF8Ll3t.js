import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/dimension - Размеры и пропорции`}),`
`,c.jsx(t.h1,{id:`система-размеров`,children:`Система размеров`}),`
`,c.jsx(t.p,{children:`Библиотека предоставляет миксины и функции для управления размерами, пропорциями и соотношением сторон с использованием CSS-переменных.`}),`
`,c.jsx(t.h2,{id:`функции`,children:`Функции`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWidthByRatio($value: String): String`}),` — Возвращает ширину из строки соотношения сторон (например, '16/9' -> 16).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHeightByRatio($value: String): String`}),` — Возвращает высоту из строки соотношения сторон.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(t.h3,{id:`базовые-размеры`,children:`Базовые размеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width($value: String | Number)`}),` — Устанавливает свойство `,c.jsx(t.code,{children:`width`}),` и CSS-переменную `,c.jsx(t.code,{children:`--sys-width`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height($value: String | Number)`}),` — Устанавливает свойство `,c.jsx(t.code,{children:`height`}),` и CSS-переменную `,c.jsx(t.code,{children:`--sys-height`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`widthBasis($value: String | Number)`}),` — Устанавливает `,c.jsx(t.code,{children:`width`}),`, `,c.jsx(t.code,{children:`flex-basis`}),` и ограничивает `,c.jsx(t.code,{children:`max-width`}),` до 100%.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`heightBasis($value: String | Number)`}),` — Устанавливает `,c.jsx(t.code,{children:`height`}),`, `,c.jsx(t.code,{children:`flex-basis`}),` и ограничивает `,c.jsx(t.code,{children:`max-height`}),` до 100%.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`адаптивные-размеры-viewport`,children:`Адаптивные размеры (Viewport)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`widthDevice($value: String | Number)`}),` — Устанавливает ширину в динамических единицах области просмотра (`,c.jsx(t.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`heightDevice($value: String | Number)`}),` — Устанавливает высоту в динамических единицах области просмотра (`,c.jsx(t.code,{children:`dvh`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxWidthDevice($value: String | Number)`}),` — Устанавливает `,c.jsx(t.code,{children:`max-width`}),` в динамических единицах области просмотра (`,c.jsx(t.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxHeightDevice($value: String | Number)`}),` — Устанавливает `,c.jsx(t.code,{children:`max-height`}),` в динамических единицах области просмотра (`,c.jsx(t.code,{children:`dvh`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`соотношение-сторон-и-формы`,children:`Соотношение сторон и формы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatio($value: String | Number)`}),` — Устанавливает свойство `,c.jsx(t.code,{children:`aspect-ratio`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatioWidth($value: String | Number)`}),` — Псевдоним для миксина `,c.jsx(t.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatioHeight($value: String | Number)`}),` — Псевдоним для миксина `,c.jsx(t.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`squared($value: String | Number)`}),` — Применяет `,c.jsx(t.code,{children:`widthBasis`}),` и устанавливает `,c.jsx(t.code,{children:`aspect-ratio: 1/1`}),` для создания квадрата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`circle($value: String | Number)`}),` — Применяет миксин `,c.jsx(t.code,{children:`squared`}),` и устанавливает `,c.jsx(t.code,{children:`border-radius: 100%`}),` для создания круга.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};