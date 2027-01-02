import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/isShare - Проверка поддержки Web Share API`}),`
`,c.jsx(t.h1,{id:`isshare`,children:c.jsx(t.code,{children:`isShare`})}),`
`,c.jsx(t.p,{children:`Проверяет, поддерживается ли Web Share API в текущей среде.`}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`false`}),` вне DOM-среды, при отсутствии `,c.jsx(t.code,{children:`navigator`}),` или `,c.jsx(t.code,{children:`navigator.share`}),`. Проверка не вызывает `,c.jsx(t.code,{children:`share()`}),` и `,c.jsx(t.code,{children:`canShare()`}),` и не проверяет конкретные данные, разрешения или пользовательскую активацию, требуемую браузером для отправки.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если Web Share API поддерживается, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Обмен данными поддерживается!')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};