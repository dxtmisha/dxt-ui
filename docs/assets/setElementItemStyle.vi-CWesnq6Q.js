import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemStyle - Thiết lập kiểu dáng và biến CSS cho phần tử`}),`
`,c.jsx(t.h1,{id:`setelementitemstyle`,children:c.jsx(t.code,{children:`setElementItemStyle`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập các thuộc tính kiểu dáng CSS, biến tùy chỉnh CSS (`,c.jsx(t.code,{children:`--*`}),`) hoặc chuỗi `,c.jsx(t.code,{children:`cssText`}),` trên phần tử DOM được tìm thấy theo bộ chọn hoặc truyền trực tiếp. Hỗ trợ hàm factory cho cả tập hợp kiểu dáng lẫn từng thuộc tính riêng lẻ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(t.code,{children:`window`}),` (trỏ tới `,c.jsx(t.code,{children:`document.body`}),`) hoặc bộ chọn CSS (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: unknown`}),` — Chuỗi kiểu dáng (`,c.jsx(t.code,{children:`cssText`}),`), đối tượng thuộc tính kiểu dáng hoặc hàm factory.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu kiểu dáng đã được áp dụng thành công, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm quản lý an toàn các kiểu dáng nội tuyến và biến CSS thông qua giao diện CSSOM `,c.jsx(t.code,{children:`CSSStyleDeclaration`}),` tiêu chuẩn:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Chuỗi & Đối tượng`}),` — Gán `,c.jsx(t.code,{children:`targetData.cssText`}),` khi `,c.jsx(t.code,{children:`styles`}),` là chuỗi, hoặc duyệt qua các thuộc tính riêng bằng `,c.jsx(t.code,{children:`forOwn`}),` khi `,c.jsx(t.code,{children:`styles`}),` là đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa khóa`}),` — Tự động chuyển đổi các khóa `,c.jsx(t.code,{children:`camelCase`}),` (`,c.jsx(t.code,{children:`backgroundColor`}),`) sang `,c.jsx(t.code,{children:`kebab-case`}),` (`,c.jsx(t.code,{children:`background-color`}),`), đồng thời giữ nguyên chữ hoa/thường cho biến tùy chỉnh CSS (`,c.jsx(t.code,{children:`--myCustomVar`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ độ ưu tiên `,c.jsx(t.code,{children:`!important`})]}),` — Tự động tách hậu tố `,c.jsx(t.code,{children:`!important`}),` khỏi giá trị thuộc tính trong đối tượng và truyền `,c.jsx(t.code,{children:`'important'`}),` làm đối số thứ ba cho `,c.jsx(t.code,{children:`CSSStyleDeclaration.setProperty`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa thuộc tính sạch sẽ`}),` — Truyền `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` (hoặc hàm trả về chúng) sẽ xóa thuộc tính CSS thông qua `,c.jsx(t.code,{children:`removeProperty`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chống Prototype Pollution`}),` — Sử dụng `,c.jsx(t.code,{children:`forOwn`}),` để bỏ qua các thuộc tính kế thừa và chặn các khóa `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemStyle } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};