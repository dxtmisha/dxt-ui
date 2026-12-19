import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/forOwn - Duyệt an toàn các thuộc tính riêng của đối tượng`}),`
`,c.jsx(n.h1,{id:`forown`,children:c.jsx(n.code,{children:`forOwn`})}),`
`,c.jsxs(n.p,{children:[`Duyệt qua các thuộc tính riêng có thể đếm được của một đối tượng, bỏ qua các khóa gây ô nhiễm prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`). Hỗ trợ dừng sớm khi hàm callback trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Đối tượng cần duyệt (`,c.jsx(n.code,{children:`T extends object = Record<string, unknown>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (value: T[K], key: K, collection: T) => void | boolean`}),` — Hàm được thực thi cho mỗi thuộc tính riêng. Nếu trả về `,c.jsx(n.code,{children:`false`}),`, vòng lặp sẽ dừng ngay lập tức.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm cung cấp giải pháp tối ưu hóa bộ nhớ và hiệu năng để duyệt qua các thuộc tính của đối tượng mà không cần cấp phát mảng khóa trung gian (như `,c.jsx(n.code,{children:`Object.keys()`}),` hay `,c.jsx(n.code,{children:`Object.entries()`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Allocations`}),` — Sử dụng vòng lặp `,c.jsx(n.code,{children:`for...in`}),` trực tiếp kết hợp kiểm tra `,c.jsx(n.code,{children:`Object.hasOwn`}),` gốc, loại bỏ việc phân bổ bộ nhớ không cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống Prototype Pollution`}),` — Tự động lọc bỏ các thuộc tính nguy hiểm (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) thông qua `,c.jsx(n.code,{children:`isPrototypeKey`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập chuỗi prototype`}),` — Bỏ qua các thuộc tính kế thừa, chỉ xử lý các thuộc tính thuộc quyền sở hữu của đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dừng vòng lặp sớm`}),` — Lập tức dừng vòng lặp khi hàm callback trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn với null và kiểu nguyên thủy`}),` — Xử lý an toàn khi gặp `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc giá trị nguyên thủy mà không gây lỗi runtime.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { forOwn } from '@dxtmisha/functional-basic'

// 1. Duyệt thuộc tính cơ bản
const config = { host: 'localhost', port: 8080, debug: true }
forOwn(config, (value, key) => {
  console.log(\`\${key}: \${value}\`)
})

// 2. Dừng vòng lặp sớm (break)
const permissions = { read: true, write: false, admin: false }
let hasAdmin = false
forOwn(permissions, (value, key) => {
  if (key === 'admin' && value) {
    hasAdmin = true
    return false // dừng vòng lặp
  }
})

// 3. An toàn trước ô nhiễm prototype
const untrustedData = {
  valid: 'data',
  __proto__: { injected: true },
  constructor: 'malicious'
}
forOwn(untrustedData, (value, key) => {
  // Chỉ thực thi cho 'valid'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};