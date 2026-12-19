import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/getBind - Tạo liên kết`}),`
`,c.jsx(n.h1,{id:`getbind`,children:c.jsx(n.code,{children:`getBind`})}),`
`,c.jsx(n.p,{children:`Hàm tiện ích cơ bản để tạo đối tượng các thuộc tính cho một thành phần phụ dựa trên các giá trị bình thường (không phản ứng). Nó xử lý các loại đầu vào khác nhau và đảm bảo cấu trúc nhất quán cho việc liên kết thuộc tính.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | R | undefined | null`}),` — Giá trị đầu vào cần liên kết. Có thể là kiểu nguyên thủy hoặc đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameExtra: ItemList | string | undefined = {}`}),` — Các thuộc tính bổ sung để hợp nhất hoặc tên của thuộc tính sẽ sử dụng nếu `,c.jsx(n.code,{children:`value`}),` không phải là một đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string = 'value'`}),` — Tên thuộc tính mặc định (mặc định là `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`except: boolean = false`}),` — Nếu true, sẽ bỏ qua việc kiểm tra yêu cầu khóa chính trong đối tượng `,c.jsx(n.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ConstrBind<R>`}),` — Một đối tượng chứa các thuộc tính sẵn sàng để liên kết.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getBind } from '@dxtmisha/functional'

// Trường hợp 1: Giá trị đơn giản
const bind1 = getBind('Xin chào', {}, 'label') 
// Kết quả: { label: 'Xin chào' }

// Trường hợp 2: Đối tượng với các thuộc tính bổ sung
const bind2 = getBind({ id: 1 }, { class: 'active' }, 'id')
// Kết quả: { class: 'active', id: 1 }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};