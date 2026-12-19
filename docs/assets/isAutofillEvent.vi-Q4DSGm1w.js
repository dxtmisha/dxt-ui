import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isAutofillEvent - Kiểm tra sự kiện tự động điền`}),`
`,c.jsx(n.h1,{id:`isautofillevent`,children:c.jsx(n.code,{children:`isAutofillEvent`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem sự kiện `,c.jsx(n.code,{children:`input`}),` có được kích hoạt bởi tính năng tự động điền của trình duyệt hay không (`,c.jsx(n.code,{children:`inputType === 'insertReplacementText'`}),`, thiếu/rỗng `,c.jsx(n.code,{children:`inputType`}),`, hoặc phần tử đích khớp `,c.jsx(n.code,{children:`isAutofillElement`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — sự kiện DOM cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — phần tử hoặc bộ chọn CSS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`event.target`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu sự kiện tương ứng với tự động điền của trình duyệt, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isAutofillEvent } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Giá trị được điền bởi tự động điền của trình duyệt')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};