import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/createFileList - Tạo đối tượng FileList`}),`
`,c.jsx(t.h1,{id:`createfilelist`,children:c.jsx(t.code,{children:`createFileList`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng `,c.jsx(t.code,{children:`FileList`}),` của trình duyệt từ một `,c.jsx(t.code,{children:`File`}),`, mảng các thể hiện `,c.jsx(t.code,{children:`File`}),` hoặc một `,c.jsx(t.code,{children:`FileList`}),` hiện có thông qua `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn SSR & kiểm tra API`}),`: Trả về `,c.jsx(t.code,{children:`undefined`}),` bên ngoài môi trường DOM, khi `,c.jsx(t.code,{children:`value`}),` là `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, hoặc khi `,c.jsx(t.code,{children:`File`}),` / `,c.jsx(t.code,{children:`DataTransfer`}),` không khả dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`FileList`}),` hiện có`]}),`: Trả về trực tiếp `,c.jsx(t.code,{children:`FileList`}),` đã truyền khi `,c.jsx(t.code,{children:`multiple`}),` là `,c.jsx(t.code,{children:`true`}),` hoặc `,c.jsx(t.code,{children:`value.length <= 1`}),`. Khi `,c.jsx(t.code,{children:`multiple`}),` là `,c.jsx(t.code,{children:`false`}),` và `,c.jsx(t.code,{children:`value.length > 1`}),`, tạo một `,c.jsx(t.code,{children:`FileList`}),` mới chỉ chứa tệp đầu tiên thông qua `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`File`}),` và `,c.jsx(t.code,{children:`readonly File[]`})]}),`: Lọc các thể hiện `,c.jsx(t.code,{children:`File`}),` hợp lệ, giới hạn danh sách ở phần tử đầu tiên khi `,c.jsx(t.code,{children:`multiple`}),` là `,c.jsx(t.code,{children:`false`}),`, thêm các tệp vào `,c.jsx(t.code,{children:`DataTransfer`}),` và trả về `,c.jsx(t.code,{children:`dataTransfer.files`}),`. Trả về `,c.jsx(t.code,{children:`undefined`}),` nếu không còn đối tượng `,c.jsx(t.code,{children:`File`}),` hợp lệ nào.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: File | readonly File[] | FileList | null`}),` — Tệp đầu vào, mảng tệp hoặc `,c.jsx(t.code,{children:`FileList`}),` hiện có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Có cho phép nhiều tệp hay không (mặc định `,c.jsx(t.code,{children:`true`}),`). Khi `,c.jsx(t.code,{children:`false`}),`, chỉ giữ lại tệp đầu tiên.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`FileList | undefined`}),` — `,c.jsx(t.code,{children:`FileList`}),` được tạo hoặc giữ nguyên, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi không khả dụng hoặc rỗng.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createFileList } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};