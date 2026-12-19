import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isDomRuntime - Проверка выполнения в браузере`}),`
`,l.jsx(n.h1,{id:`isdomruntime`,children:l.jsx(n.code,{children:`isDomRuntime`})}),`
`,l.jsxs(n.p,{children:[`Быстрая и надежная изоморфная утилита-защитник среды выполнения, определяющая, выполняется ли код в активном браузерном DOM-окружении, где доступны глобальные объекты `,l.jsx(n.code,{children:`window`}),` и `,l.jsx(n.code,{children:`document`}),`.`]}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Двойная проверка окружения`}),` — Проверяет как `,l.jsx(n.code,{children:`typeof window !== 'undefined'`}),`, так и `,l.jsx(n.code,{children:`Boolean(window.document)`}),`, исключая ложные срабатывания в средах, где объявлен фиктивный объект `,l.jsx(n.code,{children:`window`}),` без реального дерева DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность SSR и SSG`}),` — Предотвращает фатальные сбои при серверном рендеринге (Nuxt, Next.js, Nitro, Node.js) и статической генерации, защищая вызовы `,l.jsx(n.code,{children:`document.querySelector`}),`, `,l.jsx(n.code,{children:`window.localStorage`}),`, `,l.jsx(n.code,{children:`IntersectionObserver`}),` и обработчиков событий.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Мгновенное выполнение $O(1)$`}),` — Работает на уровне базовых опкодов движка без выделения памяти и обхода прототипов, что делает проверку безопасной для высокочастотного вызова в хуках жизненного цикла и гвардах состояний.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Корректность в Web Workers`}),` — Возвращает `,l.jsx(n.code,{children:`false`}),` в контексте Web Worker, Service Worker и Cloudflare Workers, где доступен глобальный контекст `,l.jsx(n.code,{children:`self`}),`, но отсутствует дерево DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и отсутствие побочных эффектов`}),` — Чистая функция, не изменяющая глобальное состояние и не приводящая к утечкам памяти.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Возвращает `,l.jsx(n.code,{children:`true`}),`, если код выполняется в среде браузера с активным DOM; иначе `,l.jsx(n.code,{children:`false`}),` (в среде Node.js, SSR или Web Workers).`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { isDomRuntime } from '@dxtmisha/functional-basic'

// 1. Безопасная работа с DOM и API браузера
if (isDomRuntime()) {
document.body.classList.add('hydrated')
window.scrollTo({ top: 0, behavior: 'smooth' })
} else {
// Безопасный сценарий для сервера
console.log('Выполнение на стороне сервера (SSR)')
}

// 2. Безопасный доступ к хранилищу браузера
function getStoredTheme(): string {
if (isDomRuntime()) {
  return window.localStorage.getItem('theme') ?? 'light'
}
return 'light'
}

// 3. Условная подписка на события окна
export function setupWindowResize(handler: () => void): () => void {
if (isDomRuntime()) {
  window.addEventListener('resize', handler)
  return () => window.removeEventListener('resize', handler)
}
return () => {}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};