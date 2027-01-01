import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isAutofillEvent - Kiểm tra sự kiện tự động điền`}),`
`,c.jsx(t.h1,{id:`isautofillevent`,children:c.jsx(t.code,{children:`isAutofillEvent`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem sự kiện `,c.jsx(t.code,{children:`input`}),` có được kích hoạt bởi tính năng tự động điền của trình duyệt hay không (`,c.jsx(t.code,{children:`inputType === 'insertReplacementText'`}),`, thiếu/rỗng `,c.jsx(t.code,{children:`inputType`}),`, hoặc phần tử đích khớp `,c.jsx(t.code,{children:`isAutofillElement`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — sự kiện DOM cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — phần tử hoặc bộ chọn CSS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`event.target`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu sự kiện tương ứng với tự động điền của trình duyệt, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isAutofillEvent } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Giá trị được điền bởi tự động điền của trình duyệt')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};