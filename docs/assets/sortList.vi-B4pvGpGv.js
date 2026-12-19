import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/sortList - Sắp xếp mảng nhiều cột`}),`
`,c.jsx(n.h1,{id:`sortlist`,children:c.jsx(n.code,{children:`sortList`})}),`
`,c.jsxs(n.p,{children:[`Một tiện ích sắp xếp một mảng các đối tượng hoặc phần tử theo một hoặc nhiều đường dẫn thuộc tính cột, hướng sắp xếp (`,c.jsx(n.code,{children:`'asc'`}),` hoặc `,c.jsx(n.code,{children:`'desc'`}),`), hoặc một hàm so sánh tùy chỉnh. Tiện ích thực hiện so sánh chuỗi theo ngữ cảnh địa phương bằng `,c.jsx(n.code,{children:`Intl.Collator`}),` đã được lưu vào bộ nhớ đệm với tùy chọn so sánh số và không phân biệt chữ hoa chữ thường, hỗ trợ xử lý đúng các kiểu số, boolean, ngày tháng (Date), đồng thời đưa các giá trị `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` về cuối danh sách đã sắp xếp.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[] | null`}),` — Mảng các phần tử đầu vào cần sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortColumns?: SortColumnItem[] | null`}),` — Mảng các chỉ định sắp xếp cột `,c.jsx(n.code,{children:`{ column: string, dir: SortDir }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customSort?: SortFunction<T> | null`}),` — Hàm so sánh tùy chỉnh (không bắt buộc).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T[]`}),` — Mảng các phần tử mới đã được sắp xếp (luôn trả về một bản sao nông mới).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sortList } from '@dxtmisha/functional-basic'

const users = [
  { id: 3, category: 'A', name: 'Charlie', age: 30, createdAt: new Date('2023-01-01') },
  { id: 1, category: 'B', name: 'Alice', age: 25, createdAt: new Date('2024-05-15') },
  { id: 4, category: 'A', name: 'Alice', age: 20, createdAt: new Date('2023-08-10') },
  { id: 2, category: 'B', name: 'Bob', age: 35, createdAt: new Date('2022-12-01') }
]

// Sắp xếp theo danh mục tăng dần, sau đó theo tuổi giảm dần
const sorted = sortList(users, [
  { column: 'category', dir: 'asc' },
  { column: 'age', dir: 'desc' }
])

console.log(sorted.map(user => user.id)) // [3, 4, 2, 1]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};