import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendClientStorage - Сохранение данных в клиентское хранилище`}),`
`,l.jsx(r.h1,{id:`sendclientstorage`,children:l.jsx(r.code,{children:`sendClientStorage`})}),`
`,l.jsxs(r.p,{children:[`Утилита для сохранения данных в клиентское хранилище Figma (`,l.jsx(r.code,{children:`clientStorage`}),`). Отправляет сообщение из интерфейса (UI) в основную часть плагина для записи значения по указанному имени.`]}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`name: string`}),` — Ключ (имя) в хранилище.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — Данные для сохранения.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendClientStorage } from '@dxtmisha/figma'

// 1. Сохранение простой строки
sendClientStorage('user-theme', 'dark')

// 2. Сохранение объекта
sendClientStorage('settings', { notifications: true, zoom: 100 })
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};