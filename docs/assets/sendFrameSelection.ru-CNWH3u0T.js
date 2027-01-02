import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendFrameSelection - Запрос выделения фрейма`}),`
`,l.jsx(t.h1,{id:`sendframeselection`,children:l.jsx(t.code,{children:`sendFrameSelection`})}),`
`,l.jsx(t.p,{children:`Утилита для отправки запроса в плагин Figma на выделение конкретного фрейма в документе.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — Идентификатор (ID) фрейма, который необходимо выделить. Если не указан, выделение может быть сброшено.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Выделить фрейм по его ID
sendFrameSelection('12:34')

// Сбросить выделение
sendFrameSelection()
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};