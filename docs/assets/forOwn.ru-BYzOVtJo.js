import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/forOwn - Безопасный перебор собственных свойств объекта`}),`
`,c.jsx(t.h1,{id:`forown`,children:c.jsx(t.code,{children:`forOwn`})}),`
`,c.jsxs(t.p,{children:[`Перебирает собственные перечисляемые свойства объекта, безопасно пропуская ключи загрязнения прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`). Поддерживает досрочное прерывание, если функция обратного вызова возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — Объект для перебора (`,c.jsx(t.code,{children:`T extends object = Record<string, unknown>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (value: T[K], key: K, collection: T) => void | boolean`}),` — Функция, выполняемая для каждого собственного свойства. Если функция возвращает `,c.jsx(t.code,{children:`false`}),`, перебор немедленно завершается.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция обеспечивает высокопроизводительный и оптимизированный по памяти обход свойств объекта без создания промежуточных массивов ключей (таких как `,c.jsx(t.code,{children:`Object.keys()`}),` или `,c.jsx(t.code,{children:`Object.entries()`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Allocations`}),` — Использует прямой цикл `,c.jsx(t.code,{children:`for...in`}),` с нативной проверкой `,c.jsx(t.code,{children:`Object.hasOwn`}),`, исключая лишние аллокации памяти под массивы ключей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от Prototype Pollution`}),` — Автоматически отфильтровывает опасные свойства прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) с помощью `,c.jsx(t.code,{children:`isPrototypeKey`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция цепочки прототипов`}),` — Игнорирует унаследованные свойства из прототипа, обрабатывая строго собственные свойства объекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Досрочное прерывание`}),` — Мгновенно прерывает цикл, если функция обратного вызова возвращает явное `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность при null и примитивах`}),` — Корректно и безопасно обрабатывает `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и примитивные значения без генерации исключений во время выполнения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { forOwn } from '@dxtmisha/functional-basic'

// 1. Базовый перебор свойств объекта
const config = { host: 'localhost', port: 8080, debug: true }
forOwn(config, (value, key) => {
  console.log(\`\${key}: \${value}\`)
})

// 2. Досрочное прерывание цикла (break)
const permissions = { read: true, write: false, admin: false }
let hasAdmin = false
forOwn(permissions, (value, key) => {
  if (key === 'admin' && value) {
    hasAdmin = true
    return false // останавливает цикл
  }
})

// 3. Защита от загрязнения прототипа
const untrustedData = {
  valid: 'data',
  __proto__: { injected: true },
  constructor: 'malicious'
}
forOwn(untrustedData, (value, key) => {
  // Выполнится только для 'valid'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};