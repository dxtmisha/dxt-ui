import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/getRequestString - Tạo chuỗi truy vấn`}),`
`,c.jsx(n.h1,{id:`getrequeststring`,children:c.jsx(n.code,{children:`getRequestString`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi một đối tượng hoặc mảng thành một chuỗi định dạng kiểu URL (mặc định là chuỗi truy vấn cho tham số GET), trong đó các khóa và giá trị được nối với nhau bằng các dấu phân cách quy định. Các khóa được cắt khoảng trắng ở hai đầu và mã hóa qua `,c.jsx(n.code,{children:`encodeURIComponent`}),`, các giá trị được chuyển thành chuỗi và mã hóa qua `,c.jsx(n.code,{children:`encodeURIComponent`}),`, các đối tượng và mảng lồng nhau được tuần tự hóa đệ quy bằng ký pháp ngoặc vuông (`,c.jsx(n.code,{children:`key[subKey]`}),` hoặc `,c.jsx(n.code,{children:`key[]`}),`), và các cặp kết quả được sắp xếp theo thứ tự bảng chữ cái.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: unknown`}),` — Đối tượng hoặc mảng dữ liệu cần chuyển đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sign?: string`}),` — (Tùy chọn) Ký tự kết nối giữa khóa và giá trị. Mặc định là `,c.jsx(n.code,{children:`'='`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`separator?: string`}),` — (Tùy chọn) Ký tự phân tách các cặp khóa-giá trị. Mặc định là `,c.jsx(n.code,{children:`'&'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subKey?: string`}),` — (Tùy chọn) Khóa cha dùng để định dạng các thuộc tính đối tượng lồng nhau hoặc các phần tử mảng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Một chuỗi truy vấn đã được định dạng và sắp xếp (hoặc `,c.jsx(n.code,{children:`''`}),` nếu `,c.jsx(n.code,{children:`request`}),` không phải là đối tượng hoặc mảng).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRequestString } from '@dxtmisha/functional-basic'

const params = {
  sort: 'desc',
  page: 2,
  search: 'ghế thoải mái'
}

console.log(getRequestString(params)) 
// 'page=2&search=gh%E1%BA%BF%20tho%E1%BA%A3i%20m%C3%A1i&sort=desc'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};