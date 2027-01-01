import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isRtl - Kiểm tra hướng văn bản RTL`}),`
`,c.jsx(t.h1,{id:`isrtl`,children:c.jsx(t.code,{children:`isRtl`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem phần tử được chỉ định hoặc tài liệu có đang sử dụng hướng văn bản từ phải sang trái (`,c.jsx(t.code,{children:`rtl`}),`) hay không.`]}),`
`,c.jsxs(t.p,{children:[`Khi xác định được phần tử đích, hàm kiểm tra phần tử cha gần nhất (hoặc chính phần tử đó) có thuộc tính `,c.jsx(t.code,{children:`dir`}),` thông qua `,c.jsx(t.code,{children:`closest('[dir]')`}),`. Nếu giá trị `,c.jsx(t.code,{children:`dir`}),` là `,c.jsx(t.code,{children:`'rtl'`}),` hoặc `,c.jsx(t.code,{children:`'ltr'`}),` (không phân biệt chữ hoa/thường), kết quả sẽ dựa theo giá trị đó. Ngược lại, hàm dùng giá trị dự phòng `,c.jsx(t.code,{children:`getComputedStyle(element).direction === 'rtl'`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Khi không truyền hoặc không tìm thấy phần tử đích trong DOM, hàm kiểm tra `,c.jsx(t.code,{children:`document.documentElement?.dir`}),` và `,c.jsx(t.code,{children:`document.dir`}),`. Ngoài môi trường DOM (SSR), hàm luôn trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — bộ chọn, Element, Window (được chuyển thành `,c.jsx(t.code,{children:`document.body`}),`) hoặc null.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu hướng RTL đang được kích hoạt, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRtl } from '@dxtmisha/functional-basic'

const container = document.createElement('div')
container.setAttribute('dir', 'rtl')
document.body.appendChild(container)

console.log(isRtl(container)) // true
console.log(isRtl()) // false (trừ khi document/html có dir="rtl")
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};