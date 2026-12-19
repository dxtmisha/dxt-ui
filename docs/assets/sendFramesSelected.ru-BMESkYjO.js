import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma/Functions/sendFramesSelected - Обновление состояния выбора фрейма`}),`
`,l.jsx(n.h1,{id:`sendframesselected`,children:l.jsx(n.code,{children:`sendFramesSelected`})}),`
`,l.jsx(n.p,{children:`Утилита для уведомления плагина Figma об изменении состояния выбора конкретного фрейма. Обычно используется для добавления или удаления фреймов из списка множественного выбора, управляемого плагином.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Идентификатор (ID) фрейма.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`selected: boolean`}),` — Желаемое состояние выбора (true — выбрать, false — отменить выбор).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendFramesSelected } from '@dxtmisha/figma'

// Добавить фрейм в список выбранных
sendFramesSelected('12:34', true)

// Удалить фрейм из списка выбранных
sendFramesSelected('12:34', false)
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};