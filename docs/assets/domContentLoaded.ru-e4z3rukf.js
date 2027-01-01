import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domContentLoaded - Выполнение callback при DOMContentLoaded`}),`
`,c.jsx(t.h1,{id:`domcontentloaded`,children:c.jsx(t.code,{children:`domContentLoaded`})}),`
`,c.jsxs(t.p,{children:[`Выполняет функцию обратного вызова при наступлении события `,c.jsx(t.code,{children:`DOMContentLoaded`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Если DOM уже загружен (`,c.jsx(t.code,{children:`document.readyState`}),` равен `,c.jsx(t.code,{children:`'interactive'`}),` или `,c.jsx(t.code,{children:`'complete'`}),`) или код выполняется вне браузера (например, при SSR и `,c.jsx(t.code,{children:`isServer: true`}),`), функция обратного вызова выполняется немедленно. Может также вызываться без аргументов для простого ожидания готовности DOM.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Опциональная функция обратного вызова для выполнения при загрузке DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isServer = true`}),` — Выполнять ли функцию обратного вызова в среде без DOM / SSR (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<T>`}),` — Промис, разрешающийся результатом выполнения функции обратного вызова.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domContentLoaded } from '@dxtmisha/functional-basic'

// 1. Базовое использование с синхронной функцией
domContentLoaded(() => {
  console.log('DOM готов!')
  document.getElementById('app')?.classList.add('ready')
})

// 2. Ожидание результата асинхронной функции
const data = await domContentLoaded(async () => {
  const element = document.querySelector('#content')
  return element?.textContent
})

// 3. Ожидание готовности DOM без колбэка
await domContentLoaded()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};