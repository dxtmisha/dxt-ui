import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/convectorTypography - Định dạng giá trị типографика (Typography)`}),`
`,c.jsx(n.h1,{id:`convectortypography`,children:c.jsx(n.code,{children:`convectorTypography`})}),`
`,c.jsx(n.p,{children:`Hàm này chuẩn hóa các token thiết kế kiểu chữ (typography) bằng cách chuyển đổi các giá trị chuỗi đơn giản thành các cấu hình phông chữ cơ bản tiêu chuẩn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — phần tử thuộc tính token thiết kế cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`}),` — hàm trực tiếp thay đổi thuộc tính `,c.jsx(n.code,{children:`value`}),` của đối tượng `,c.jsx(n.code,{children:`item`}),` được truyền vào.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra xem `,c.jsx(n.code,{children:`item.value`}),` có phải là một chuỗi hay không. Nếu có, nó bao bọc chuỗi bên trong một đối tượng khóa-giá trị dưới thuộc tính chủ đề `,c.jsx(n.code,{children:`basic`}),`: `,c.jsx(n.code,{children:`{ basic: item.value }`}),` để đảm bảo tính nhất quán với các cấu trúc kiểu chữ thích ứng phức tạp.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { convectorTypography } from '@dxtmisha/scripts'

const item = { value: '16px/1.5 Inter' }
convectorTypography(item)

console.log(item.value) // { basic: "16px/1.5 Inter" }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};