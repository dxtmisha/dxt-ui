import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendFrameStyles - Запрос стилей фреймов`}),`
`,l.jsx(t.h1,{id:`sendframestyles`,children:l.jsx(t.code,{children:`sendFrameStyles`})}),`
`,l.jsx(t.p,{children:`Утилита для отправки запроса в плагин Figma на получение информации о стилях указанных фреймов.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`attributes: UiFigmaFrameStylesMessengerAttributes`}),` — Атрибуты запроса, включая ID фреймов и дополнительные параметры.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameStyles } from '@dxtmisha/figma'

// Запросить стили для конкретного фрейма
sendFrameStyles({
ids: '12:34'
})

// Запросить стили для нескольких фреймов, включая дочерние элементы
sendFrameStyles({
ids: ['12:34', '56:78'],
children: true
})
`}),`
`,l.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerattributes`,children:`UiFigmaFrameStylesMessengerAttributes`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`ids: string | string[]`}),` — Уникальный ID фрейма или массив ID.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`children?: boolean`}),` — (Опционально) Включать ли стили дочерних элементов.`]}),`
`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};