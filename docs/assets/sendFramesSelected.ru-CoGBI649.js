import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendFramesSelected - Обновление состояния выбора фрейма`}),`
`,l.jsx(t.h1,{id:`sendframesselected`,children:l.jsx(t.code,{children:`sendFramesSelected`})}),`
`,l.jsx(t.p,{children:`Утилита для уведомления плагина Figma об изменении состояния выбора конкретного фрейма. Обычно используется для добавления или удаления фреймов из списка множественного выбора, управляемого плагином.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Идентификатор (ID) фрейма.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`selected: boolean`}),` — Желаемое состояние выбора (true — выбрать, false — отменить выбор).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFramesSelected } from '@dxtmisha/figma'

// Добавить фрейм в список выбранных
sendFramesSelected('12:34', true)

// Удалить фрейм из списка выбранных
sendFramesSelected('12:34', false)
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};