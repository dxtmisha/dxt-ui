import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFileList - Kiểm tra đối tượng FileList`}),`
`,c.jsx(t.h1,{id:`isfilelist`,children:c.jsx(t.code,{children:`isFileList`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem giá trị được cung cấp có phải là một thể hiện của `,c.jsx(t.code,{children:`FileList`}),` hay không.`]}),`
`,c.jsxs(t.p,{children:[`Kiểm tra an toàn `,c.jsx(t.code,{children:`typeof FileList === 'function'`}),` trước khi thực hiện `,c.jsx(t.code,{children:`value instanceof FileList`}),`, giúp trả về `,c.jsx(t.code,{children:`false`}),` mà không phát sinh lỗi trong môi trường SSR hoặc nơi không có hàm khởi tạo toàn cục `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị đầu vào thuộc bất kỳ kiểu nào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`value is FileList`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Trả về `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`value`}),` là một thể hiện `,c.jsx(t.code,{children:`FileList`}),`, ngược lại là `,c.jsx(t.code,{children:`false`}),`. Hoạt động như một TypeScript type guard thu hẹp kiểu của `,c.jsx(t.code,{children:`value`}),` về `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFileList } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'file'

console.log(isFileList(input.files)) // true
console.log(isFileList([])) // false
console.log(isFileList(null)) // false

if (isFileList(input.files)) {
  console.log(input.files.length)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};