import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma/Functions/sendStorage - Сохранение данных в общее хранилище`}),`
`,l.jsx(n.h1,{id:`sendstorage`,children:l.jsx(n.code,{children:`sendStorage`})}),`
`,l.jsx(n.p,{children:`Утилита для сохранения данных в общее хранилище Figma. В отличие от клиентского хранилища, эти данные могут быть связаны с конкретными идентификаторами (например, ID узлов) и доступны другим пользователям.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Имя хранилища.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Данные для сохранения.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Опционально) Идентификатор для привязки данных к конкретному объекту (например, ID ноды).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendStorage } from '@dxtmisha/figma'

// 1. Сохранение глобальных данных
sendStorage('app-config', { version: '1.0.0' })

// 2. Сохранение данных для конкретного узла (node)
sendStorage('node-custom-data', { label: 'Header' }, '12:34')
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};