import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/forOwn - Безопасный перебор собственных свойств объекта`}),`
`,c.jsx(n.h1,{id:`forown`,children:c.jsx(n.code,{children:`forOwn`})}),`
`,c.jsxs(n.p,{children:[`Перебирает собственные перечисляемые свойства объекта, безопасно пропуская ключи загрязнения прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`). Поддерживает досрочное прерывание, если функция обратного вызова возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Объект для перебора (`,c.jsx(n.code,{children:`T extends object = Record<string, unknown>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (value: T[K], key: K, collection: T) => void | boolean`}),` — Функция, выполняемая для каждого собственного свойства. Если функция возвращает `,c.jsx(n.code,{children:`false`}),`, перебор немедленно завершается.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция обеспечивает высокопроизводительный и оптимизированный по памяти обход свойств объекта без создания промежуточных массивов ключей (таких как `,c.jsx(n.code,{children:`Object.keys()`}),` или `,c.jsx(n.code,{children:`Object.entries()`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Allocations`}),` — Использует прямой цикл `,c.jsx(n.code,{children:`for...in`}),` с нативной проверкой `,c.jsx(n.code,{children:`Object.hasOwn`}),`, исключая лишние аллокации памяти под массивы ключей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от Prototype Pollution`}),` — Автоматически отфильтровывает опасные свойства прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) с помощью `,c.jsx(n.code,{children:`isPrototypeKey`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция цепочки прототипов`}),` — Игнорирует унаследованные свойства из прототипа, обрабатывая строго собственные свойства объекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Досрочное прерывание`}),` — Мгновенно прерывает цикл, если функция обратного вызова возвращает явное `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность при null и примитивах`}),` — Корректно и безопасно обрабатывает `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и примитивные значения без генерации исключений во время выполнения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { forOwn } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};