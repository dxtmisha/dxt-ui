import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domContentLoaded - Выполнение callback при DOMContentLoaded`}),`
`,c.jsx(n.h1,{id:`domcontentloaded`,children:c.jsx(n.code,{children:`domContentLoaded`})}),`
`,c.jsxs(n.p,{children:[`Выполняет функцию обратного вызова при наступлении события `,c.jsx(n.code,{children:`DOMContentLoaded`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Если DOM уже загружен (`,c.jsx(n.code,{children:`document.readyState`}),` равен `,c.jsx(n.code,{children:`'interactive'`}),` или `,c.jsx(n.code,{children:`'complete'`}),`) или код выполняется вне браузера (например, при SSR и `,c.jsx(n.code,{children:`isServer: true`}),`), функция обратного вызова выполняется немедленно. Может также вызываться без аргументов для простого ожидания готовности DOM.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Опциональная функция обратного вызова для выполнения при загрузке DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isServer = true`}),` — Выполнять ли функцию обратного вызова в среде без DOM / SSR (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<T>`}),` — Промис, разрешающийся результатом выполнения функции обратного вызова.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domContentLoaded } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};