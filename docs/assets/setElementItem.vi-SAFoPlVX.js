import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItem - Thay đổi giá trị phần tử theo khóa`}),`
`,c.jsx(n.h1,{id:`setelementitem`,children:c.jsx(n.code,{children:`setElementItem`})}),`
`,c.jsx(n.p,{children:`Thay đổi giá trị thuộc tính hoặc thuộc tính DOM của phần tử được tìm thấy theo bộ chọn hoặc được truyền trực tiếp. Nếu thuộc tính mục tiêu là một đối tượng (và không phải là mảng), hàm sẽ thực hiện gộp với dữ liệu mới.`}),`
`,c.jsxs(n.p,{children:[`Hàm cung cấp khả năng bảo vệ mạnh mẽ chống lại `,c.jsx(n.strong,{children:`Prototype Pollution`}),` thông qua `,c.jsx(n.code,{children:`isPrototypeKey`}),` (bỏ qua `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), hỗ trợ biến tùy chỉnh CSS (`,c.jsx(n.code,{children:`--*`}),`) và các thuộc tính kebab-case trong đối tượng kiểu dáng, loại bỏ kiểu dáng hoặc thuộc tính khi truyền `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, đồng thời tuần tự hóa các thuộc tính boolean `,c.jsx(n.code,{children:`aria-*`}),` thành chuỗi `,c.jsx(n.code,{children:`"true"`}),` / `,c.jsx(n.code,{children:`"false"`}),` (trong khi đặt `,c.jsx(n.code,{children:`""`}),` hoặc xóa thuộc tính đối với các thuộc tính boolean tiêu chuẩn).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử, đối tượng `,c.jsx(n.code,{children:`window`}),` hoặc bộ chọn CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: K | string | null`}),` — Khóa thuộc tính, tên thuộc tính HTML hoặc khóa kiểu dáng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: V | Record<string, V> | unknown`}),` — Giá trị mới, hàm trả về giá trị, hoặc đối tượng để gộp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu thuộc tính hoặc thuộc tính HTML được thiết lập thành công, ngược lại `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItem } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};