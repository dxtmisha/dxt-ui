import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/uint8ArrayToBase64 - Chuyển đổi Uint8Array sang Base64`}),`
`,c.jsx(n.h1,{id:`uint8arraytobase64`,children:c.jsx(n.code,{children:`uint8ArrayToBase64`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi một mảng dữ liệu nhị phân `,c.jsx(n.code,{children:`Uint8Array`}),` thành một chuỗi được mã hóa Base64. Hỗ trợ môi trường Node.js (thông qua `,c.jsx(n.code,{children:`Buffer`}),`), ECMAScript hiện đại (`,c.jsx(n.code,{children:`Uint8Array.prototype.toBase64`}),`), và trình duyệt/worker (thông qua `,c.jsx(n.code,{children:`btoa`}),` theo từng khối). Trả về chuỗi rỗng (`,c.jsx(n.code,{children:`''`}),`) nếu `,c.jsx(n.code,{children:`bytes`}),` là `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bytes?: Uint8Array | null`}),` — Dữ liệu nhị phân dưới dạng `,c.jsx(n.code,{children:`Uint8Array`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi định dạng Base64.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uint8ArrayToBase64 } from '@dxtmisha/functional-basic'

const data = new Uint8Array([72, 101, 108, 108, 111])
console.log(uint8ArrayToBase64(data)) // 'SGVsbG8='
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};