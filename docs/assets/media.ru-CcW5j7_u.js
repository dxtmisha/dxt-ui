import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/media - Адаптивная раскладка`}),`
`,c.jsx(n.h1,{id:`адаптивная-раскладка-media-queries`,children:`Адаптивная раскладка (Media Queries)`}),`
`,c.jsx(n.p,{children:`Библиотека предоставляет функцию и миксины для работы с адаптивными медиазапросами экрана, предпочтениями анимации и контейнерными запросами (Container Queries).`}),`
`,c.jsx(n.h2,{id:`функции`,children:`Функции`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media($width): Number`}),` — Возвращает значение ширины для указанного имени размера (например, `,c.jsx(n.code,{children:`'sm'`}),` -> `,c.jsx(n.code,{children:`640px`}),`) из дизайн-переменных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`миксины`,children:`Миксины`}),`
`,c.jsx(n.h3,{id:`медиазапросы-экрана-viewport`,children:`Медиазапросы экрана (Viewport)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mediaMinWidth($width)`}),` — Генерирует медиазапрос `,c.jsx(n.code,{children:`@media screen`}),` для экранов с шириной не меньше указанной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mediaMaxWidth($width)`}),` — Генерирует медиазапрос `,c.jsx(n.code,{children:`@media screen`}),` для экранов с шириной не больше указанной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mediaMinMaxWidth($min, $max)`}),` — Генерирует медиазапрос для экранов с шириной в диапазоне между указанными размерами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mediaPrefersReducedMotion()`}),` — Генерирует медиазапрос для пользователей с предпочтением уменьшения движения (анимаций).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`контейнерные-запросы-container-queries`,children:`Контейнерные запросы (Container Queries)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`containerMinWidth($width)`}),` — Генерирует запрос `,c.jsx(n.code,{children:`@container`}),` для контейнеров с шириной не меньше указанной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`containerMaxWidth($width)`}),` — Генерирует запрос `,c.jsx(n.code,{children:`@container`}),` для контейнеров с шириной не больше указанной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`containerMinMaxWidth($min, $max)`}),` — Генерирует контейнерный запрос для ширины в диапазоне между указанными размерами.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};