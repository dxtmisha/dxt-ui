import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectNull - Создание объекта без прототипа`}),`
`,c.jsx(n.h1,{id:`getobjectnull`,children:c.jsx(n.code,{children:`getObjectNull`})}),`
`,c.jsxs(n.p,{children:[`Создаёт словарь без прототипа через `,c.jsx(n.code,{children:`Object.create(null)`}),`. Ключи вроде `,c.jsx(n.code,{children:`toString`}),`, `,c.jsx(n.code,{children:`valueOf`}),` и `,c.jsx(n.code,{children:`constructor`}),` хранятся как обычные записи. Если переданы начальные данные, функция копирует их собственные перечисляемые свойства.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Record<string, T> | null`}),` — Необязательные начальные данные объекта для копирования свойств.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, T>`}),` — Чистый объект без прототипа.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectNull } from '@dxtmisha/functional-basic'

// 1. Создание пустого объекта без прототипа
const registry = getObjectNull<number>()

// Свойства вроде toString, valueOf, constructor отсутствуют в цепочке прототипов
console.log('toString' in registry) // false
console.log('valueOf' in registry)  // false

// Безопасное использование любых ключей
registry.toString = 42
console.log(registry.toString)      // 42

// 2. Создание объекта без прототипа с начальными данными
const config = getObjectNull({ port: 3000, host: 'localhost' })
console.log(config.port) // 3000
console.log(Object.getPrototypeOf(config)) // null
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};