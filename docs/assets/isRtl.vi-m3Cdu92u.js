import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isRtl - Kiểm tra hướng văn bản RTL`}),`
`,c.jsx(n.h1,{id:`isrtl`,children:c.jsx(n.code,{children:`isRtl`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem phần tử được chỉ định hoặc tài liệu có đang sử dụng hướng văn bản từ phải sang trái (`,c.jsx(n.code,{children:`rtl`}),`) hay không.`]}),`
`,c.jsxs(n.p,{children:[`Khi xác định được phần tử đích, hàm kiểm tra phần tử cha gần nhất (hoặc chính phần tử đó) có thuộc tính `,c.jsx(n.code,{children:`dir`}),` thông qua `,c.jsx(n.code,{children:`closest('[dir]')`}),`. Nếu giá trị `,c.jsx(n.code,{children:`dir`}),` là `,c.jsx(n.code,{children:`'rtl'`}),` hoặc `,c.jsx(n.code,{children:`'ltr'`}),` (không phân biệt chữ hoa/thường), kết quả sẽ dựa theo giá trị đó. Ngược lại, hàm dùng giá trị dự phòng `,c.jsx(n.code,{children:`getComputedStyle(element).direction === 'rtl'`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Khi không truyền hoặc không tìm thấy phần tử đích trong DOM, hàm kiểm tra `,c.jsx(n.code,{children:`document.documentElement?.dir`}),` và `,c.jsx(n.code,{children:`document.dir`}),`. Ngoài môi trường DOM (SSR), hàm luôn trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — bộ chọn, Element, Window (được chuyển thành `,c.jsx(n.code,{children:`document.body`}),`) hoặc null.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu hướng RTL đang được kích hoạt, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRtl } from '@dxtmisha/functional-basic'

const container = document.createElement('div')
container.setAttribute('dir', 'rtl')
document.body.appendChild(container)

console.log(isRtl(container)) // true
console.log(isRtl()) // false (trừ khi document/html có dir="rtl")
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};