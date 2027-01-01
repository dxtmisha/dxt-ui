import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendFrameStyles - Запрос стилей фреймов`}),`
`,l.jsx(n.h1,{id:`sendframestyles`,children:l.jsx(n.code,{children:`sendFrameStyles`})}),`
`,l.jsx(n.p,{children:`Утилита для отправки запроса в плагин Figma на получение информации о стилях указанных фреймов.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`attributes: UiFigmaFrameStylesMessengerAttributes`}),` — Атрибуты запроса, включая ID фреймов и дополнительные параметры.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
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
`,l.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerattributes`,children:`UiFigmaFrameStylesMessengerAttributes`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`ids: string | string[]`}),` — Уникальный ID фрейма или массив ID.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`children?: boolean`}),` — (Опционально) Включать ли стили дочерних элементов.`]}),`
`]})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};