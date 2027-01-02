import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getIndexForRender - Tạo khóa cho Render`}),`
`,c.jsx(t.h1,{id:`getindexforrender`,children:c.jsx(t.code,{children:`getIndexForRender`})}),`
`,c.jsxs(t.p,{children:[`Tạo `,c.jsx(t.code,{children:`key`}),` tổng hợp cho component từ tên, các chỉ số và id. Các định danh được nối bằng dấu chấm; CSS class được bỏ qua.`]}),`
`,c.jsx(t.h3,{id:`tham-số`,children:`Tham số:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: unknown`}),` — Tên hoặc thẻ của thành phần (phần cơ sở của key).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T`}),` — Các thuộc tính của thành phần (dùng để trích xuất `,c.jsx(t.code,{children:`index`}),` và `,c.jsx(t.code,{children:`id`}),`; `,c.jsx(t.code,{children:`class`}),` không ảnh hưởng đến key).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — Một chỉ số bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trả-về`,children:`Trả về:`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | undefined`}),` — Khóa tổng hợp đã được tạo, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không thể tạo khóa.`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-tạo-key`,children:`Ví dụ tạo key:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getIndexForRender } from '@dxtmisha/functional'

// 1. Chỉ có tên
getIndexForRender('li') 
// => 'li'

// 2. Tên + chỉ số bên ngoài
getIndexForRender('div', {}, 'row-1') 
// => 'div.row-1'

// 3. Tên + chỉ số từ props + id (bỏ qua class)
getIndexForRender('button', { 
  index: 'primary', 
  class: 'btn-large', 
  id: 'submit-01' 
}) 
// => 'button.primary.submit-01'

// 4. Đầy đủ các thành phần (đối số bên ngoài + mọi thứ từ props)
getIndexForRender('span', { 
  index: 'p-idx', 
  class: 'text-red', 
  id: 'id-99' 
}, 'arg-idx') 
// => 'span.arg-idx.p-idx.id-99'

// 5. Trường hợp trống
getIndexForRender(undefined)
// => undefined
`})}),`
`,c.jsx(t.h3,{id:`logic-lắp-ghép-key`,children:`Logic lắp ghép key`}),`
`,c.jsx(t.p,{children:`Key được lắp ghép theo chuỗi:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`name`})}),` (nếu `,c.jsx(t.code,{children:`name`}),` là chuỗi, không có dấu chấm ở đầu)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .index`}),` (nếu đối số `,c.jsx(t.code,{children:`index`}),` được truyền vào)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .props.index`}),` (nếu có trong thuộc tính và là một chuỗi)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .props.id`}),` (nếu có trong thuộc tính)`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`CSS class và style không tham gia tạo key. Thay đổi giao diện phải giữ nguyên định danh node, focus và trạng thái component. Với các phần tử cùng cấp trong danh sách, truyền định danh ổn định khác nhau qua `,c.jsx(t.code,{children:`props.key`}),`, `,c.jsx(t.code,{children:`index`}),` hoặc `,c.jsx(t.code,{children:`props.id`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};