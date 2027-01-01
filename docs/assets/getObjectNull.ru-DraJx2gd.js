import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectNull - Создание объекта без прототипа`}),`
`,c.jsx(t.h1,{id:`getobjectnull`,children:c.jsx(t.code,{children:`getObjectNull`})}),`
`,c.jsxs(t.p,{children:[`Создаёт словарь без прототипа через `,c.jsx(t.code,{children:`Object.create(null)`}),`. Ключи вроде `,c.jsx(t.code,{children:`toString`}),`, `,c.jsx(t.code,{children:`valueOf`}),` и `,c.jsx(t.code,{children:`constructor`}),` хранятся как обычные записи. Если переданы начальные данные, функция копирует их собственные перечисляемые свойства.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Record<string, T> | null`}),` — Необязательные начальные данные объекта для копирования свойств.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, T>`}),` — Чистый объект без прототипа.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectNull } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};