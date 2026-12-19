import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/getIndexForRender - Tạo khóa cho Render`}),`
`,c.jsx(n.h1,{id:`getindexforrender`,children:c.jsx(n.code,{children:`getIndexForRender`})}),`
`,c.jsxs(n.p,{children:[`Tạo `,c.jsx(n.code,{children:`key`}),` tổng hợp cho component từ tên, các chỉ số và id. Các định danh được nối bằng dấu chấm; CSS class được bỏ qua.`]}),`
`,c.jsx(n.h3,{id:`tham-số`,children:`Tham số:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: unknown`}),` — Tên hoặc thẻ của thành phần (phần cơ sở của key).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T`}),` — Các thuộc tính của thành phần (dùng để trích xuất `,c.jsx(n.code,{children:`index`}),` và `,c.jsx(n.code,{children:`id`}),`; `,c.jsx(n.code,{children:`class`}),` không ảnh hưởng đến key).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — Một chỉ số bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trả-về`,children:`Trả về:`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | undefined`}),` — Khóa tổng hợp đã được tạo, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không thể tạo khóa.`]}),`
`,c.jsx(n.h3,{id:`ví-dụ-tạo-key`,children:`Ví dụ tạo key:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getIndexForRender } from '@dxtmisha/functional'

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
`,c.jsx(n.h3,{id:`logic-lắp-ghép-key`,children:`Logic lắp ghép key`}),`
`,c.jsx(n.p,{children:`Key được lắp ghép theo chuỗi:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`name`})}),` (nếu `,c.jsx(n.code,{children:`name`}),` là chuỗi, không có dấu chấm ở đầu)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .index`}),` (nếu đối số `,c.jsx(n.code,{children:`index`}),` được truyền vào)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .props.index`}),` (nếu có trong thuộc tính và là một chuỗi)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .props.id`}),` (nếu có trong thuộc tính)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`CSS class và style không tham gia tạo key. Thay đổi giao diện phải giữ nguyên định danh node, focus và trạng thái component. Với các phần tử cùng cấp trong danh sách, truyền định danh ổn định khác nhau qua `,c.jsx(n.code,{children:`props.key`}),`, `,c.jsx(n.code,{children:`index`}),` hoặc `,c.jsx(n.code,{children:`props.id`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};