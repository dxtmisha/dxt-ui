import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/getRequestString - Tạo chuỗi truy vấn`}),`
`,c.jsx(t.h1,{id:`getrequeststring`,children:c.jsx(t.code,{children:`getRequestString`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi một đối tượng hoặc mảng thành một chuỗi định dạng kiểu URL (mặc định là chuỗi truy vấn cho tham số GET), trong đó các khóa và giá trị được nối với nhau bằng các dấu phân cách quy định. Các khóa được cắt khoảng trắng ở hai đầu và mã hóa qua `,c.jsx(t.code,{children:`encodeURIComponent`}),`, các giá trị được chuyển thành chuỗi và mã hóa qua `,c.jsx(t.code,{children:`encodeURIComponent`}),`, các đối tượng và mảng lồng nhau được tuần tự hóa đệ quy bằng ký pháp ngoặc vuông (`,c.jsx(t.code,{children:`key[subKey]`}),` hoặc `,c.jsx(t.code,{children:`key[]`}),`), và các cặp kết quả được sắp xếp theo thứ tự bảng chữ cái.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: unknown`}),` — Đối tượng hoặc mảng dữ liệu cần chuyển đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sign?: string`}),` — (Tùy chọn) Ký tự kết nối giữa khóa và giá trị. Mặc định là `,c.jsx(t.code,{children:`'='`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`separator?: string`}),` — (Tùy chọn) Ký tự phân tách các cặp khóa-giá trị. Mặc định là `,c.jsx(t.code,{children:`'&'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subKey?: string`}),` — (Tùy chọn) Khóa cha dùng để định dạng các thuộc tính đối tượng lồng nhau hoặc các phần tử mảng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Một chuỗi truy vấn đã được định dạng và sắp xếp (hoặc `,c.jsx(t.code,{children:`''`}),` nếu `,c.jsx(t.code,{children:`request`}),` không phải là đối tượng hoặc mảng).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRequestString } from '@dxtmisha/functional-basic'

const params = {
  sort: 'desc',
  page: 2,
  search: 'ghế thoải mái'
}

console.log(getRequestString(params)) 
// 'page=2&search=gh%E1%BA%BF%20tho%E1%BA%A3i%20m%C3%A1i&sort=desc'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};