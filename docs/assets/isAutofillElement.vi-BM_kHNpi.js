import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isAutofillElement - Kiểm tra trạng thái tự động điền`}),`
`,c.jsx(t.h1,{id:`isautofillelement`,children:c.jsx(t.code,{children:`isAutofillElement`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem phần tử có khớp với các pseudo-class tự động điền của trình duyệt (`,c.jsx(t.code,{children:`:autofill`}),`, `,c.jsx(t.code,{children:`:-webkit-autofill`}),`, `,c.jsx(t.code,{children:`:-moz-ui-autofill`}),`) hay không.`]}),`
`,c.jsxs(t.p,{children:[`Từng pseudo-class được kiểm tra riêng trong `,c.jsx(t.code,{children:`try/catch`}),` vì gọi `,c.jsx(t.code,{children:`element.matches()`}),` với chuỗi nhiều bộ chọn sẽ ném ra `,c.jsx(t.code,{children:`SyntaxError`}),` nếu trình duyệt hiện tại không hỗ trợ một trong các tiền tố.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — bộ chọn CSS, `,c.jsx(t.code,{children:`Element`}),`, hoặc `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu phần tử đang ở trạng thái tự động điền, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isAutofillElement } from '@dxtmisha/functional-basic'

const input = document.querySelector<HTMLInputElement>('input[autocomplete="tel"]')

if (isAutofillElement(input)) {
  console.log('Trình duyệt đã tự động điền')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};