import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/ListSelectedRef - Tra cứu lựa chọn`}),`
`,c.jsx(n.h1,{id:`lớp-listselectedref`,children:`Lớp ListSelectedRef`}),`
`,c.jsx(n.p,{children:`Tạo một đối tượng cho mỗi nguồn lựa chọn và dùng lại cho mọi hàng.`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(selected: RefOrNormalOrFunction<ListSelectedList | undefined>)`})}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Chỉ mục mảng được tạo khi tra cứu lần đầu. Thay giá trị của ref hoặc sửa mảng phản ứng để cập nhật chỉ mục.`}),`
`,c.jsxs(n.li,{children:[`Giá trị đơn dùng trực tiếp `,c.jsx(n.code,{children:`isSelected`}),`. Chuỗi số khớp với số tương ứng, còn giá trị logic được so sánh riêng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`hasvalue-listselecteditem-boolean`,children:c.jsx(n.code,{children:`has(value: ListSelectedItem): boolean`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem phần tử có mã đã cho có được chọn hay không.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),` — Mã hàng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` khi khớp.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { ref } from 'vue'
import { ListSelectedRef } from '@dxtmisha/functional'

const selected = ref(['01'])
const selection = new ListSelectedRef(selected)
selection.has(1) // true
selected.value = ['2']
selection.has(1) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};