import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/render - Render component với Key`}),`
`,c.jsx(t.h1,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Hàm bao bọc `,c.jsx(t.code,{children:`h`}),` (hyperscript) của Vue, tự động tạo key cho component từ các định danh ổn định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: Parameters<typeof h>[0]`}),` — Tên, thẻ hoặc định nghĩa thành phần cần render.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T`}),` — Các thuộc tính truyền vào thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Các thành phần con hoặc slot của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — Một chỉ số hoặc định danh tùy chọn được sử dụng để tạo key.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`VNode`}),` — Node ảo đã được render.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { render } from '@dxtmisha/functional'

// Render một div với key được tạo tự động
const vnode = render('div', { class: 'container' }, 'Chào thế giới')
// key => 'div'

// Render một thành phần với index cụ thể để tạo key
const item = render('my-component', { data: itemData }, null, 'item-1')
// key => 'my-component.item-1'
`})}),`
`,c.jsx(t.h3,{id:`cách-tạo-key`,children:`Cách tạo Key`}),`
`,c.jsxs(t.p,{children:[`Giá trị `,c.jsx(t.code,{children:`props.key`}),` được chỉ định sẽ được giữ nguyên. Nếu không có, key được tạo từ các định danh sau theo thứ tự: tên component dạng chuỗi không có dấu chấm ở đầu, các định danh tiếp theo được nối bằng dấu chấm:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`name`})}),` — nếu `,c.jsx(t.code,{children:`name`}),` là chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.index`})}),` — từ tham số thứ tư của `,c.jsx(t.code,{children:`render`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.props.index`})}),` — nếu được truyền dưới dạng chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.props.id`})}),` — nếu ID được chỉ định trong `,c.jsx(t.code,{children:`props`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`CSS class không ảnh hưởng đến key tự động, nên thay đổi class giữ nguyên DOM node và trạng thái component. Thay đổi có chủ ý đối với `,c.jsx(t.code,{children:`props.key`}),` vẫn có thể thay thế node. Với các phần tử cùng cấp trong danh sách, cung cấp key hoặc định danh ổn định duy nhất; chỉ tên component không đảm bảo tính duy nhất.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};