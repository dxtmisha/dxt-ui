import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/sendStorage - Сохранение данных в общее хранилище`}),`
`,l.jsx(r.h1,{id:`sendstorage`,children:l.jsx(r.code,{children:`sendStorage`})}),`
`,l.jsx(r.p,{children:`Утилита для сохранения данных в общее хранилище Figma. В отличие от клиентского хранилища, эти данные могут быть связаны с конкретными идентификаторами (например, ID узлов) и доступны другим пользователям.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`name: string`}),` — Имя хранилища.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — Данные для сохранения.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — (Опционально) Идентификатор для привязки данных к конкретному объекту (например, ID ноды).`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendStorage } from '@dxtmisha/figma'

// 1. Сохранение глобальных данных
sendStorage('app-config', { version: '1.0.0' })

// 2. Сохранение данных для конкретного узла (node)
sendStorage('node-custom-data', { label: 'Header' }, '12:34')
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};