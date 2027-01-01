import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isDomRuntime - Проверка выполнения в браузере`}),`
`,l.jsx(t.h1,{id:`isdomruntime`,children:l.jsx(t.code,{children:`isDomRuntime`})}),`
`,l.jsxs(t.p,{children:[`Быстрая и надежная изоморфная утилита-защитник среды выполнения, определяющая, выполняется ли код в активном браузерном DOM-окружении, где доступны глобальные объекты `,l.jsx(t.code,{children:`window`}),` и `,l.jsx(t.code,{children:`document`}),`.`]}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Двойная проверка окружения`}),` — Проверяет как `,l.jsx(t.code,{children:`typeof window !== 'undefined'`}),`, так и `,l.jsx(t.code,{children:`Boolean(window.document)`}),`, исключая ложные срабатывания в средах, где объявлен фиктивный объект `,l.jsx(t.code,{children:`window`}),` без реального дерева DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность SSR и SSG`}),` — Предотвращает фатальные сбои при серверном рендеринге (Nuxt, Next.js, Nitro, Node.js) и статической генерации, защищая вызовы `,l.jsx(t.code,{children:`document.querySelector`}),`, `,l.jsx(t.code,{children:`window.localStorage`}),`, `,l.jsx(t.code,{children:`IntersectionObserver`}),` и обработчиков событий.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Мгновенное выполнение $O(1)$`}),` — Работает на уровне базовых опкодов движка без выделения памяти и обхода прототипов, что делает проверку безопасной для высокочастотного вызова в хуках жизненного цикла и гвардах состояний.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Корректность в Web Workers`}),` — Возвращает `,l.jsx(t.code,{children:`false`}),` в контексте Web Worker, Service Worker и Cloudflare Workers, где доступен глобальный контекст `,l.jsx(t.code,{children:`self`}),`, но отсутствует дерево DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и отсутствие побочных эффектов`}),` — Чистая функция, не изменяющая глобальное состояние и не приводящая к утечкам памяти.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Возвращает `,l.jsx(t.code,{children:`true`}),`, если код выполняется в среде браузера с активным DOM; иначе `,l.jsx(t.code,{children:`false`}),` (в среде Node.js, SSR или Web Workers).`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};