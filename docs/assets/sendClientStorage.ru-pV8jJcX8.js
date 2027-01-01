import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendClientStorage - Сохранение данных в клиентское хранилище`}),`
`,l.jsx(t.h1,{id:`sendclientstorage`,children:l.jsx(t.code,{children:`sendClientStorage`})}),`
`,l.jsxs(t.p,{children:[`Утилита для сохранения данных в клиентское хранилище Figma (`,l.jsx(t.code,{children:`clientStorage`}),`). Отправляет сообщение из интерфейса (UI) в основную часть плагина для записи значения по указанному имени.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Ключ (имя) в хранилище.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Данные для сохранения.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendClientStorage } from '@dxtmisha/figma'

// 1. Сохранение простой строки
sendClientStorage('user-theme', 'dark')

// 2. Сохранение объекта
sendClientStorage('settings', { notifications: true, zoom: 100 })
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};