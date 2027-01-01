import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/isOnLine - Проверка подключения к сети`}),`
`,c.jsx(t.h1,{id:`isonline`,children:c.jsx(t.code,{children:`isOnLine`})}),`
`,c.jsx(t.p,{children:`Простая утилита для определения текущего статуса подключения устройства к сети.`}),`
`,c.jsxs(t.p,{children:[`Функция проверяет свойство `,c.jsx(t.code,{children:`navigator.onLine`}),`. Если среда выполнения не является браузером (например, во время серверного рендеринга — SSR), по умолчанию возвращается `,c.jsx(t.code,{children:`true`}),`, чтобы сетезависимая логика не блокировалась преждевременно.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если устройство в сети или если среда выполнения не браузер. Возвращает `,c.jsx(t.code,{children:`false`}),`, если устройство явно находится в автономном режиме (offline).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Устройство в сети!')
} else {
  console.log('Устройство не в сети.')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};