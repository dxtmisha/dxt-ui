import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getColumn - Извлечение колонки данных`}),`
`,c.jsx(n.h1,{id:`getcolumn`,children:c.jsx(n.code,{children:`getColumn`})}),`
`,c.jsxs(n.p,{children:[`Утилита, которая проходит по массиву объектов и возвращает новый массив, состоящий только из значений указанного ключа (свойства) каждого объекта. По сути, это типизированный аналог `,c.jsx(n.code,{children:`Array.prototype.map(item => item[key])`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array: readonly (T | null | undefined)[] | ObjectItem<T | null | undefined> | null | undefined`}),` — Массив только для чтения или словарь с элементами типа `,c.jsx(n.code,{children:`T | null | undefined`}),`. Коллекция также может быть `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`column: K`}),` — Ключ (имя свойства), значения которого нужно извлечь.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`(T[K] | undefined)[]`}),` — Массив значений запрошенного свойства `,c.jsx(n.code,{children:`column`}),`. Если свойство отсутствует у некоторых элементов, на их месте будет `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getColumn } from '@dxtmisha/functional-basic'

const users = [
  { id: 1, name: 'Анна', role: 'admin' },
  { id: 2, name: 'Иван', role: 'user' },
  { id: 3, name: 'Мария', role: 'user' }
]

const names = getColumn(users, 'name')
console.log(names) // ['Анна', 'Иван', 'Мария']

const ids = getColumn(users, 'id')
console.log(ids) // [1, 2, 3]
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};