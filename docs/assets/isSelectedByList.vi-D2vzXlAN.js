import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isSelectedByList - Kiểm tra lựa chọn theo danh sách`}),`
`,c.jsx(t.h1,{id:`isselectedbylist`,children:c.jsx(t.code,{children:`isSelectedByList`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng phép kiểm tra `,c.jsx(t.code,{children:`isSelected`}),` cho toàn bộ danh sách giá trị. Hàm xác minh xem `,c.jsx(t.strong,{children:`tất cả các phần tử`}),` trong `,c.jsx(t.code,{children:`values`}),` có khớp với tiêu chí lựa chọn `,c.jsx(t.code,{children:`selected`}),` hay không.`]}),`
`,c.jsxs(t.p,{children:[`Nếu `,c.jsx(t.code,{children:`values`}),` là một giá trị đơn lẻ thay vì mảng, hàm sẽ chuyển tiếp trực tiếp sang `,c.jsx(t.code,{children:`isSelected(values, selected)`}),`. Nếu `,c.jsx(t.code,{children:`values`}),` là một mảng, hàm sử dụng `,c.jsx(t.code,{children:`.every()`}),` để đảm bảo mọi phần tử đều thỏa mãn `,c.jsx(t.code,{children:`isSelected(item, selected)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values?: T | T[] | null`}),` — Một giá trị đơn hoặc mảng các giá trị cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: unknown`}),` — Giá trị đích hoặc mảng các giá trị đã chọn để so sánh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu tất cả các giá trị trong `,c.jsx(t.code,{children:`values`}),` đều được chọn, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isSelectedByList } from '@dxtmisha/functional-basic'

// Kiểm tra danh sách với một giá trị đích duy nhất
console.log(isSelectedByList(['apple', 'apple'], 'apple')) // true

// Kiểm tra mọi phần tử trong values đều nằm trong mảng selected
console.log(isSelectedByList(['apple', 'cherry'], ['banana', 'apple', 'cherry'])) // true

// Trả về false vì 'date' không có trong mảng selected
console.log(isSelectedByList(['apple', 'date'], ['banana', 'apple', 'cherry'])) // false

// Giá trị đơn hoạt động tương tự như isSelected
console.log(isSelectedByList('apple', 'apple')) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};