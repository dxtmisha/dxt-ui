import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/isShare - Проверка поддержки Web Share API`}),`
`,c.jsx(r.h1,{id:`isshare`,children:c.jsx(r.code,{children:`isShare`})}),`
`,c.jsx(r.p,{children:`Проверяет, поддерживается ли Web Share API в текущей среде.`}),`
`,c.jsxs(r.p,{children:[`Возвращает `,c.jsx(r.code,{children:`false`}),` вне DOM-среды, при отсутствии `,c.jsx(r.code,{children:`navigator`}),` или `,c.jsx(r.code,{children:`navigator.share`}),`. Проверка не вызывает `,c.jsx(r.code,{children:`share()`}),` и `,c.jsx(r.code,{children:`canShare()`}),` и не проверяет конкретные данные, разрешения или пользовательскую активацию, требуемую браузером для отправки.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — `,c.jsx(r.code,{children:`true`}),`, если Web Share API поддерживается, иначе `,c.jsx(r.code,{children:`false`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Обмен данными поддерживается!')
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};