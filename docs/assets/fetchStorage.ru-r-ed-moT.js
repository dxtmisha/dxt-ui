import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchStorage - Получение данных из общего хранилища`}),`
`,l.jsx(t.h1,{id:`fetchstorage`,children:l.jsx(t.code,{children:`fetchStorage`})}),`
`,l.jsx(t.p,{children:`Утилита для получения данных из общего хранилища Figma. В отличие от клиентского хранилища, эти данные могут быть связаны с конкретными идентификаторами (например, ID узлов) и доступны другим пользователям.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Имя хранилища.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: T) => void`}),` — Функция, которая будет вызвана после получения данных.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Опционально) Идентификатор для разделения данных (например, ID ноды).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue?: T`}),` — (Опционально) Значение по умолчанию, если данные отсутствуют.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isOnce: boolean = true`}),` — Если `,l.jsx(t.code,{children:`true`}),`, колбэк будет вызван только один раз.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchStorage } from '@dxtmisha/figma'

// 1. Базовое использование
fetchStorage<string>('project-status', (status) => {
console.log('Статус:', status)
}, undefined, 'active')

// 2. Получение данных для конкретного узла (node)
const nodeId = '12:34'
fetchStorage<object>('node-metadata', (data) => {
console.log('Метаданные узла:', data)
}, nodeId)

// 3. Постоянная подписка
fetchStorage<number>('global-counter', (count) => {
console.log('Обновление счетчика:', count)
}, undefined, 0, false)
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};