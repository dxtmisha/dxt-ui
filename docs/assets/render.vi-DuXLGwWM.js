import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/render - Render component với Key`}),`
`,c.jsx(n.h1,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Hàm bao bọc `,c.jsx(n.code,{children:`h`}),` (hyperscript) của Vue, tự động tạo key cho component từ các định danh ổn định.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: Parameters<typeof h>[0]`}),` — Tên, thẻ hoặc định nghĩa thành phần cần render.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T`}),` — Các thuộc tính truyền vào thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Các thành phần con hoặc slot của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — Một chỉ số hoặc định danh tùy chọn được sử dụng để tạo key.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`VNode`}),` — Node ảo đã được render.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { render } from '@dxtmisha/functional'

// Render một div với key được tạo tự động
const vnode = render('div', { class: 'container' }, 'Chào thế giới')
// key => 'div'

// Render một thành phần với index cụ thể để tạo key
const item = render('my-component', { data: itemData }, null, 'item-1')
// key => 'my-component.item-1'
`})}),`
`,c.jsx(n.h3,{id:`cách-tạo-key`,children:`Cách tạo Key`}),`
`,c.jsxs(n.p,{children:[`Giá trị `,c.jsx(n.code,{children:`props.key`}),` được chỉ định sẽ được giữ nguyên. Nếu không có, key được tạo từ các định danh sau theo thứ tự: tên component dạng chuỗi không có dấu chấm ở đầu, các định danh tiếp theo được nối bằng dấu chấm:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`name`})}),` — nếu `,c.jsx(n.code,{children:`name`}),` là chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.index`})}),` — từ tham số thứ tư của `,c.jsx(n.code,{children:`render`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.props.index`})}),` — nếu được truyền dưới dạng chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.props.id`})}),` — nếu ID được chỉ định trong `,c.jsx(n.code,{children:`props`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`CSS class không ảnh hưởng đến key tự động, nên thay đổi class giữ nguyên DOM node và trạng thái component. Thay đổi có chủ ý đối với `,c.jsx(n.code,{children:`props.key`}),` vẫn có thể thay thế node. Với các phần tử cùng cấp trong danh sách, cung cấp key hoặc định danh ổn định duy nhất; chỉ tên component không đảm bảo tính duy nhất.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};