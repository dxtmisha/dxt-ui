import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/media - Адаптивная раскладка`}),`
`,c.jsx(t.h1,{id:`адаптивная-раскладка-media-queries`,children:`Адаптивная раскладка (Media Queries)`}),`
`,c.jsx(t.p,{children:`Библиотека предоставляет функцию и миксины для работы с адаптивными медиазапросами экрана, предпочтениями анимации и контейнерными запросами (Container Queries).`}),`
`,c.jsx(t.h2,{id:`функции`,children:`Функции`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`media($width): Number`}),` — Возвращает значение ширины для указанного имени размера (например, `,c.jsx(t.code,{children:`'sm'`}),` -> `,c.jsx(t.code,{children:`640px`}),`) из дизайн-переменных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(t.h3,{id:`медиазапросы-экрана-viewport`,children:`Медиазапросы экрана (Viewport)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mediaMinWidth($width)`}),` — Генерирует медиазапрос `,c.jsx(t.code,{children:`@media screen`}),` для экранов с шириной не меньше указанной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mediaMaxWidth($width)`}),` — Генерирует медиазапрос `,c.jsx(t.code,{children:`@media screen`}),` для экранов с шириной не больше указанной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mediaMinMaxWidth($min, $max)`}),` — Генерирует медиазапрос для экранов с шириной в диапазоне между указанными размерами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mediaPrefersReducedMotion()`}),` — Генерирует медиазапрос для пользователей с предпочтением уменьшения движения (анимаций).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`контейнерные-запросы-container-queries`,children:`Контейнерные запросы (Container Queries)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`containerMinWidth($width)`}),` — Генерирует запрос `,c.jsx(t.code,{children:`@container`}),` для контейнеров с шириной не меньше указанной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`containerMaxWidth($width)`}),` — Генерирует запрос `,c.jsx(t.code,{children:`@container`}),` для контейнеров с шириной не больше указанной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`containerMinMaxWidth($min, $max)`}),` — Генерирует контейнерный запрос для ширины в диапазоне между указанными размерами.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};