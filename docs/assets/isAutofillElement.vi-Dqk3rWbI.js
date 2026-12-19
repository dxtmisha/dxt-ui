import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isAutofillElement - Kiểm tra trạng thái tự động điền`}),`
`,c.jsx(n.h1,{id:`isautofillelement`,children:c.jsx(n.code,{children:`isAutofillElement`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem phần tử có khớp với các pseudo-class tự động điền của trình duyệt (`,c.jsx(n.code,{children:`:autofill`}),`, `,c.jsx(n.code,{children:`:-webkit-autofill`}),`, `,c.jsx(n.code,{children:`:-moz-ui-autofill`}),`) hay không.`]}),`
`,c.jsxs(n.p,{children:[`Từng pseudo-class được kiểm tra riêng trong `,c.jsx(n.code,{children:`try/catch`}),` vì gọi `,c.jsx(n.code,{children:`element.matches()`}),` với chuỗi nhiều bộ chọn sẽ ném ra `,c.jsx(n.code,{children:`SyntaxError`}),` nếu trình duyệt hiện tại không hỗ trợ một trong các tiền tố.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — bộ chọn CSS, `,c.jsx(n.code,{children:`Element`}),`, hoặc `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu phần tử đang ở trạng thái tự động điền, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isAutofillElement } from '@dxtmisha/functional-basic'

const input = document.querySelector<HTMLInputElement>('input[autocomplete="tel"]')

if (isAutofillElement(input)) {
  console.log('Trình duyệt đã tự động điền')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};