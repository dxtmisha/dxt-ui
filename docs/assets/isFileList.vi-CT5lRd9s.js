import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFileList - Kiểm tra đối tượng FileList`}),`
`,c.jsx(n.h1,{id:`isfilelist`,children:c.jsx(n.code,{children:`isFileList`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem giá trị được cung cấp có phải là một thể hiện của `,c.jsx(n.code,{children:`FileList`}),` hay không.`]}),`
`,c.jsxs(n.p,{children:[`Kiểm tra an toàn `,c.jsx(n.code,{children:`typeof FileList === 'function'`}),` trước khi thực hiện `,c.jsx(n.code,{children:`value instanceof FileList`}),`, giúp trả về `,c.jsx(n.code,{children:`false`}),` mà không phát sinh lỗi trong môi trường SSR hoặc nơi không có hàm khởi tạo toàn cục `,c.jsx(n.code,{children:`FileList`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào thuộc bất kỳ kiểu nào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`value is FileList`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`value`}),` là một thể hiện `,c.jsx(n.code,{children:`FileList`}),`, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Hoạt động như một TypeScript type guard thu hẹp kiểu của `,c.jsx(n.code,{children:`value`}),` về `,c.jsx(n.code,{children:`FileList`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFileList } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'file'

console.log(isFileList(input.files)) // true
console.log(isFileList([])) // false
console.log(isFileList(null)) // false

if (isFileList(input.files)) {
  console.log(input.files.length)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};