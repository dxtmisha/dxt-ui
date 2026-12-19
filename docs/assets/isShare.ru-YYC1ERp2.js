import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/isShare - Проверка поддержки Web Share API`}),`
`,c.jsx(n.h1,{id:`isshare`,children:c.jsx(n.code,{children:`isShare`})}),`
`,c.jsx(n.p,{children:`Проверяет, поддерживается ли Web Share API в текущей среде.`}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`false`}),` вне DOM-среды, при отсутствии `,c.jsx(n.code,{children:`navigator`}),` или `,c.jsx(n.code,{children:`navigator.share`}),`. Проверка не вызывает `,c.jsx(n.code,{children:`share()`}),` и `,c.jsx(n.code,{children:`canShare()`}),` и не проверяет конкретные данные, разрешения или пользовательскую активацию, требуемую браузером для отправки.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если Web Share API поддерживается, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Обмен данными поддерживается!')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};