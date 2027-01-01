import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItem - Thay đổi giá trị phần tử theo khóa`}),`
`,c.jsx(t.h1,{id:`setelementitem`,children:c.jsx(t.code,{children:`setElementItem`})}),`
`,c.jsx(t.p,{children:`Thay đổi giá trị thuộc tính hoặc thuộc tính DOM của phần tử được tìm thấy theo bộ chọn hoặc được truyền trực tiếp. Nếu thuộc tính mục tiêu là một đối tượng (và không phải là mảng), hàm sẽ thực hiện gộp với dữ liệu mới.`}),`
`,c.jsxs(t.p,{children:[`Hàm cung cấp khả năng bảo vệ mạnh mẽ chống lại `,c.jsx(t.strong,{children:`Prototype Pollution`}),` thông qua `,c.jsx(t.code,{children:`isPrototypeKey`}),` (bỏ qua `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), hỗ trợ biến tùy chỉnh CSS (`,c.jsx(t.code,{children:`--*`}),`) và các thuộc tính kebab-case trong đối tượng kiểu dáng, loại bỏ kiểu dáng hoặc thuộc tính khi truyền `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, đồng thời tuần tự hóa các thuộc tính boolean `,c.jsx(t.code,{children:`aria-*`}),` thành chuỗi `,c.jsx(t.code,{children:`"true"`}),` / `,c.jsx(t.code,{children:`"false"`}),` (trong khi đặt `,c.jsx(t.code,{children:`""`}),` hoặc xóa thuộc tính đối với các thuộc tính boolean tiêu chuẩn).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử, đối tượng `,c.jsx(t.code,{children:`window`}),` hoặc bộ chọn CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: K | string | null`}),` — Khóa thuộc tính, tên thuộc tính HTML hoặc khóa kiểu dáng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: V | Record<string, V> | unknown`}),` — Giá trị mới, hàm trả về giá trị, hoặc đối tượng để gộp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu thuộc tính hoặc thuộc tính HTML được thiết lập thành công, ngược lại `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItem } from '@dxtmisha/functional-basic'

// Thay đổi nội dung văn bản
setElementItem('#my-div', 'textContent', 'Văn bản mới')

// Gộp kiểu dáng bao gồm kebab-case và biến CSS
setElementItem(document.body, 'style', {
  backgroundColor: 'red',
  'font-size': '16px',
  '--brand-color': '#0055ff'
})

// Xóa kiểu dáng hoặc biến CSS bằng null / undefined
setElementItem(document.body, 'style', {
  backgroundColor: null,
  '--brand-color': undefined
})

// Đặt thuộc tính (nếu thuộc tính không tồn tại trên phần tử)
setElementItem('input', 'placeholder', 'Nhập dữ liệu...')

// Đặt thuộc tính ARIA ('true' / 'false')
setElementItem('button', 'aria-expanded', true)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};