import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/getCurrentTime - Получение текущего времени`}),`
`,c.jsx(n.h1,{id:`getcurrenttime`,children:c.jsx(n.code,{children:`getCurrentTime`})}),`
`,c.jsx(n.p,{children:`Возвращает текущее время в миллисекундах.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание (SSR):`}),` Использование этой функции для отрисовки в SSR практически наверняка приведет к ошибкам гидратации, так как временная метка (timestamp) сервера будет отличаться от метки на стороне клиента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Функция является оберткой над `,c.jsx(n.code,{children:`Date.now()`}),` и позволяет быстро получить временную метку (timestamp).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Текущее время в миллисекундах.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getCurrentTime } from '@dxtmisha/functional-basic'

const time = getCurrentTime()
// Результат: 1710498600000 (пример)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};