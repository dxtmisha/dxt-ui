import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getBind - Tạo liên kết`}),`
`,c.jsx(t.h1,{id:`getbind`,children:c.jsx(t.code,{children:`getBind`})}),`
`,c.jsx(t.p,{children:`Hàm tiện ích cơ bản để tạo đối tượng các thuộc tính cho một thành phần phụ dựa trên các giá trị bình thường (không phản ứng). Nó xử lý các loại đầu vào khác nhau và đảm bảo cấu trúc nhất quán cho việc liên kết thuộc tính.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | R | undefined | null`}),` — Giá trị đầu vào cần liên kết. Có thể là kiểu nguyên thủy hoặc đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameExtra: ItemList | string | undefined = {}`}),` — Các thuộc tính bổ sung để hợp nhất hoặc tên của thuộc tính sẽ sử dụng nếu `,c.jsx(t.code,{children:`value`}),` không phải là một đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string = 'value'`}),` — Tên thuộc tính mặc định (mặc định là `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`except: boolean = false`}),` — Nếu true, sẽ bỏ qua việc kiểm tra yêu cầu khóa chính trong đối tượng `,c.jsx(t.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ConstrBind<R>`}),` — Một đối tượng chứa các thuộc tính sẵn sàng để liên kết.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getBind } from '@dxtmisha/functional'

// Trường hợp 1: Giá trị đơn giản
const bind1 = getBind('Xin chào', {}, 'label') 
// Kết quả: { label: 'Xin chào' }

// Trường hợp 2: Đối tượng với các thuộc tính bổ sung
const bind2 = getBind({ id: 1 }, { class: 'active' }, 'id')
// Kết quả: { class: 'active', id: 1 }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};