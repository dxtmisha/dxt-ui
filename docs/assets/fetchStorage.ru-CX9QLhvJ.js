import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchStorage - Получение данных из общего хранилища`}),`
`,l.jsx(n.h1,{id:`fetchstorage`,children:l.jsx(n.code,{children:`fetchStorage`})}),`
`,l.jsx(n.p,{children:`Утилита для получения данных из общего хранилища Figma. В отличие от клиентского хранилища, эти данные могут быть связаны с конкретными идентификаторами (например, ID узлов) и доступны другим пользователям.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Имя хранилища.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: T) => void`}),` — Функция, которая будет вызвана после получения данных.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Опционально) Идентификатор для разделения данных (например, ID ноды).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue?: T`}),` — (Опционально) Значение по умолчанию, если данные отсутствуют.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isOnce: boolean = true`}),` — Если `,l.jsx(n.code,{children:`true`}),`, колбэк будет вызван только один раз.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};