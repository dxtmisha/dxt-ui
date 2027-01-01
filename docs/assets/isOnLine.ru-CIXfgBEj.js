import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/isOnLine - Проверка подключения к сети`}),`
`,c.jsx(r.h1,{id:`isonline`,children:c.jsx(r.code,{children:`isOnLine`})}),`
`,c.jsx(r.p,{children:`Простая утилита для определения текущего статуса подключения устройства к сети.`}),`
`,c.jsxs(r.p,{children:[`Функция проверяет свойство `,c.jsx(r.code,{children:`navigator.onLine`}),`. Если среда выполнения не является браузером (например, во время серверного рендеринга — SSR), по умолчанию возвращается `,c.jsx(r.code,{children:`true`}),`, чтобы сетезависимая логика не блокировалась преждевременно.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — Возвращает `,c.jsx(r.code,{children:`true`}),`, если устройство в сети или если среда выполнения не браузер. Возвращает `,c.jsx(r.code,{children:`false`}),`, если устройство явно находится в автономном режиме (offline).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Устройство в сети!')
} else {
  console.log('Устройство не в сети.')
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};