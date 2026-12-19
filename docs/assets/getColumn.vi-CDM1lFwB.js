import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getColumn - Trích xuất một cột dữ liệu`}),`
`,c.jsx(n.h1,{id:`getcolumn`,children:c.jsx(n.code,{children:`getColumn`})}),`
`,c.jsxs(n.p,{children:[`Một tiện ích lặp qua mảng các đối tượng và trả về một mảng mới chỉ bao gồm các giá trị từ một khóa (thuộc tính) cụ thể của mỗi đối tượng. Về cơ bản, điều này tương đương với cú pháp `,c.jsx(n.code,{children:`Array.prototype.map(item => item[key])`}),` nhưng được định kiểu tĩnh chặt chẽ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array: readonly (T | null | undefined)[] | ObjectItem<T | null | undefined> | null | undefined`}),` — Mảng chỉ đọc hoặc từ điển có các phần tử kiểu `,c.jsx(n.code,{children:`T | null | undefined`}),`. Tập hợp cũng có thể là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`column: K`}),` — Khóa (tên thuộc tính) có các giá trị mà bạn muốn trích xuất.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`(T[K] | undefined)[]`}),` — Một mảng chứa các giá trị của `,c.jsx(n.code,{children:`column`}),` được yêu cầu. Nếu một phần tử không có thuộc tính này, giá trị tại vị trí đó sẽ là `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getColumn } from '@dxtmisha/functional-basic'

const users = [
  { id: 1, name: 'Anna', role: 'admin' },
  { id: 2, name: 'Ivan', role: 'user' },
  { id: 3, name: 'Maria', role: 'user' }
]

const names = getColumn(users, 'name')
console.log(names) // ['Anna', 'Ivan', 'Maria']

const ids = getColumn(users, 'id')
console.log(ids) // [1, 2, 3]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};