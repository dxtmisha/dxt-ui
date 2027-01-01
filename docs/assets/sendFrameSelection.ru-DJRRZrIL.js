import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendFrameSelection - Запрос выделения фрейма`}),`
`,l.jsx(r.h1,{id:`sendframeselection`,children:l.jsx(r.code,{children:`sendFrameSelection`})}),`
`,l.jsx(r.p,{children:`Утилита для отправки запроса в плагин Figma на выделение конкретного фрейма в документе.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — Идентификатор (ID) фрейма, который необходимо выделить. Если не указан, выделение может быть сброшено.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Выделить фрейм по его ID
sendFrameSelection('12:34')

// Сбросить выделение
sendFrameSelection()
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};