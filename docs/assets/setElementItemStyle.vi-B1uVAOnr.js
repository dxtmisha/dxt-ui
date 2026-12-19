import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemStyle - Thiết lập kiểu dáng và biến CSS cho phần tử`}),`
`,c.jsx(n.h1,{id:`setelementitemstyle`,children:c.jsx(n.code,{children:`setElementItemStyle`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập các thuộc tính kiểu dáng CSS, biến tùy chỉnh CSS (`,c.jsx(n.code,{children:`--*`}),`) hoặc chuỗi `,c.jsx(n.code,{children:`cssText`}),` trên phần tử DOM được tìm thấy theo bộ chọn hoặc truyền trực tiếp. Hỗ trợ hàm factory cho cả tập hợp kiểu dáng lẫn từng thuộc tính riêng lẻ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(n.code,{children:`window`}),` (trỏ tới `,c.jsx(n.code,{children:`document.body`}),`) hoặc bộ chọn CSS (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: unknown`}),` — Chuỗi kiểu dáng (`,c.jsx(n.code,{children:`cssText`}),`), đối tượng thuộc tính kiểu dáng hoặc hàm factory.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu kiểu dáng đã được áp dụng thành công, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm quản lý an toàn các kiểu dáng nội tuyến và biến CSS thông qua giao diện CSSOM `,c.jsx(n.code,{children:`CSSStyleDeclaration`}),` tiêu chuẩn:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Chuỗi & Đối tượng`}),` — Gán `,c.jsx(n.code,{children:`targetData.cssText`}),` khi `,c.jsx(n.code,{children:`styles`}),` là chuỗi, hoặc duyệt qua các thuộc tính riêng bằng `,c.jsx(n.code,{children:`forOwn`}),` khi `,c.jsx(n.code,{children:`styles`}),` là đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa khóa`}),` — Tự động chuyển đổi các khóa `,c.jsx(n.code,{children:`camelCase`}),` (`,c.jsx(n.code,{children:`backgroundColor`}),`) sang `,c.jsx(n.code,{children:`kebab-case`}),` (`,c.jsx(n.code,{children:`background-color`}),`), đồng thời giữ nguyên chữ hoa/thường cho biến tùy chỉnh CSS (`,c.jsx(n.code,{children:`--myCustomVar`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ độ ưu tiên `,c.jsx(n.code,{children:`!important`})]}),` — Tự động tách hậu tố `,c.jsx(n.code,{children:`!important`}),` khỏi giá trị thuộc tính trong đối tượng và truyền `,c.jsx(n.code,{children:`'important'`}),` làm đối số thứ ba cho `,c.jsx(n.code,{children:`CSSStyleDeclaration.setProperty`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xóa thuộc tính sạch sẽ`}),` — Truyền `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` (hoặc hàm trả về chúng) sẽ xóa thuộc tính CSS thông qua `,c.jsx(n.code,{children:`removeProperty`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống Prototype Pollution`}),` — Sử dụng `,c.jsx(n.code,{children:`forOwn`}),` để bỏ qua các thuộc tính kế thừa và chặn các khóa `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemStyle } from '@dxtmisha/functional-basic'

// 1. Thiết lập kiểu dáng bằng chuỗi cssText
setElementItemStyle('#banner', 'color: white; padding: 16px;')

// 2. Thiết lập camelCase, kebab-case, biến CSS và !important
setElementItemStyle(document.body, {
  backgroundColor: '#121212',
  'font-size': '16px',
  color: '#ffffff !important',
  '--brand-accent': () => '#0055ff'
})

// 3. Xóa kiểu dáng hoặc biến CSS bằng null / undefined
setElementItemStyle(document.body, {
  backgroundColor: null,
  '--brand-accent': undefined
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};