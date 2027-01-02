import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendStorage - Сохранение данных в общее хранилище`}),`
`,l.jsx(t.h1,{id:`sendstorage`,children:l.jsx(t.code,{children:`sendStorage`})}),`
`,l.jsx(t.p,{children:`Утилита для сохранения данных в общее хранилище Figma. В отличие от клиентского хранилища, эти данные могут быть связаны с конкретными идентификаторами (например, ID узлов) и доступны другим пользователям.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Имя хранилища.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Данные для сохранения.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Опционально) Идентификатор для привязки данных к конкретному объекту (например, ID ноды).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendStorage } from '@dxtmisha/figma'

// 1. Сохранение глобальных данных
sendStorage('app-config', { version: '1.0.0' })

// 2. Сохранение данных для конкретного узла (node)
sendStorage('node-custom-data', { label: 'Header' }, '12:34')
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};