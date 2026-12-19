import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/createFileList - Tạo đối tượng FileList`}),`
`,c.jsx(n.h1,{id:`createfilelist`,children:c.jsx(n.code,{children:`createFileList`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng `,c.jsx(n.code,{children:`FileList`}),` của trình duyệt từ một `,c.jsx(n.code,{children:`File`}),`, mảng các thể hiện `,c.jsx(n.code,{children:`File`}),` hoặc một `,c.jsx(n.code,{children:`FileList`}),` hiện có thông qua `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR & kiểm tra API`}),`: Trả về `,c.jsx(n.code,{children:`undefined`}),` bên ngoài môi trường DOM, khi `,c.jsx(n.code,{children:`value`}),` là `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, hoặc khi `,c.jsx(n.code,{children:`File`}),` / `,c.jsx(n.code,{children:`DataTransfer`}),` không khả dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`FileList`}),` hiện có`]}),`: Trả về trực tiếp `,c.jsx(n.code,{children:`FileList`}),` đã truyền khi `,c.jsx(n.code,{children:`multiple`}),` là `,c.jsx(n.code,{children:`true`}),` hoặc `,c.jsx(n.code,{children:`value.length <= 1`}),`. Khi `,c.jsx(n.code,{children:`multiple`}),` là `,c.jsx(n.code,{children:`false`}),` và `,c.jsx(n.code,{children:`value.length > 1`}),`, tạo một `,c.jsx(n.code,{children:`FileList`}),` mới chỉ chứa tệp đầu tiên thông qua `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`File`}),` và `,c.jsx(n.code,{children:`readonly File[]`})]}),`: Lọc các thể hiện `,c.jsx(n.code,{children:`File`}),` hợp lệ, giới hạn danh sách ở phần tử đầu tiên khi `,c.jsx(n.code,{children:`multiple`}),` là `,c.jsx(n.code,{children:`false`}),`, thêm các tệp vào `,c.jsx(n.code,{children:`DataTransfer`}),` và trả về `,c.jsx(n.code,{children:`dataTransfer.files`}),`. Trả về `,c.jsx(n.code,{children:`undefined`}),` nếu không còn đối tượng `,c.jsx(n.code,{children:`File`}),` hợp lệ nào.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: File | readonly File[] | FileList | null`}),` — Tệp đầu vào, mảng tệp hoặc `,c.jsx(n.code,{children:`FileList`}),` hiện có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Có cho phép nhiều tệp hay không (mặc định `,c.jsx(n.code,{children:`true`}),`). Khi `,c.jsx(n.code,{children:`false`}),`, chỉ giữ lại tệp đầu tiên.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`FileList | undefined`}),` — `,c.jsx(n.code,{children:`FileList`}),` được tạo hoặc giữ nguyên, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi không khả dụng hoặc rỗng.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createFileList } from '@dxtmisha/functional-basic'

const fileA = new File(['hello'], 'a.txt', { type: 'text/plain' })
const fileB = new File(['world'], 'b.txt', { type: 'text/plain' })

// Tạo FileList từ một File duy nhất
const singleList = createFileList(fileA)

// Tạo FileList từ nhiều tệp
const multiList = createFileList([fileA, fileB])

// Giới hạn chỉ lấy tệp đầu tiên (ví dụ cho <input type="file"> không có multiple)
const limitedList = createFileList([fileA, fileB], false)

if (limitedList) {
  fileInput.files = limitedList
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};