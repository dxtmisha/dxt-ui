import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isSelectedByList - Kiểm tra lựa chọn theo danh sách`}),`
`,c.jsx(n.h1,{id:`isselectedbylist`,children:c.jsx(n.code,{children:`isSelectedByList`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng phép kiểm tra `,c.jsx(n.code,{children:`isSelected`}),` cho toàn bộ danh sách giá trị. Hàm xác minh xem `,c.jsx(n.strong,{children:`tất cả các phần tử`}),` trong `,c.jsx(n.code,{children:`values`}),` có khớp với tiêu chí lựa chọn `,c.jsx(n.code,{children:`selected`}),` hay không.`]}),`
`,c.jsxs(n.p,{children:[`Nếu `,c.jsx(n.code,{children:`values`}),` là một giá trị đơn lẻ thay vì mảng, hàm sẽ chuyển tiếp trực tiếp sang `,c.jsx(n.code,{children:`isSelected(values, selected)`}),`. Nếu `,c.jsx(n.code,{children:`values`}),` là một mảng, hàm sử dụng `,c.jsx(n.code,{children:`.every()`}),` để đảm bảo mọi phần tử đều thỏa mãn `,c.jsx(n.code,{children:`isSelected(item, selected)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values?: T | T[] | null`}),` — Một giá trị đơn hoặc mảng các giá trị cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: unknown`}),` — Giá trị đích hoặc mảng các giá trị đã chọn để so sánh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu tất cả các giá trị trong `,c.jsx(n.code,{children:`values`}),` đều được chọn, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isSelectedByList } from '@dxtmisha/functional-basic'

// Kiểm tra danh sách với một giá trị đích duy nhất
console.log(isSelectedByList(['apple', 'apple'], 'apple')) // true

// Kiểm tra mọi phần tử trong values đều nằm trong mảng selected
console.log(isSelectedByList(['apple', 'cherry'], ['banana', 'apple', 'cherry'])) // true

// Trả về false vì 'date' không có trong mảng selected
console.log(isSelectedByList(['apple', 'date'], ['banana', 'apple', 'cherry'])) // false

// Giá trị đơn hoạt động tương tự như isSelected
console.log(isSelectedByList('apple', 'apple')) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};