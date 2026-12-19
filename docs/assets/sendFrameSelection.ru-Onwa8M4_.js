import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma/Functions/sendFrameSelection - Запрос выделения фрейма`}),`
`,l.jsx(n.h1,{id:`sendframeselection`,children:l.jsx(n.code,{children:`sendFrameSelection`})}),`
`,l.jsx(n.p,{children:`Утилита для отправки запроса в плагин Figma на выделение конкретного фрейма в документе.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — Идентификатор (ID) фрейма, который необходимо выделить. Если не указан, выделение может быть сброшено.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Выделить фрейм по его ID
sendFrameSelection('12:34')

// Сбросить выделение
sendFrameSelection()
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};