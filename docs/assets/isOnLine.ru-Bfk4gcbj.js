import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/isOnLine - Проверка подключения к сети`}),`
`,c.jsx(n.h1,{id:`isonline`,children:c.jsx(n.code,{children:`isOnLine`})}),`
`,c.jsx(n.p,{children:`Простая утилита для определения текущего статуса подключения устройства к сети.`}),`
`,c.jsxs(n.p,{children:[`Функция проверяет свойство `,c.jsx(n.code,{children:`navigator.onLine`}),`. Если среда выполнения не является браузером (например, во время серверного рендеринга — SSR), по умолчанию возвращается `,c.jsx(n.code,{children:`true`}),`, чтобы сетезависимая логика не блокировалась преждевременно.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если устройство в сети или если среда выполнения не браузер. Возвращает `,c.jsx(n.code,{children:`false`}),`, если устройство явно находится в автономном режиме (offline).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Устройство в сети!')
} else {
  console.log('Устройство не в сети.')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};