import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToRoot - Bộ chuyển đổi phạm vi bộ chọn CSS Root`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoroot`,children:`Lớp PropertiesToRoot`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToRoot`}),` chuyển đổi các token thiết kế biểu thị hành vi phạm vi gốc CSS (sử dụng định danh `,c.jsx(n.code,{children:`PropertyType.root`}),`) thành bộ chọn tham chiếu cha. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp bộ chọn gốc`}),` — Thêm tham chiếu bộ chọn cha `,c.jsx(n.code,{children:`&`}),` vào tên token thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bối cảnh phạm vi`}),` — Liên kết các biến với vỏ bọc vùng chứa chính của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các thuộc tính gốc đã giải quyết vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`038-root`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToRoot, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToRoot(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để lấy tất cả các biến thuộc kiểu `,c.jsx(n.code,{children:`root`}),` và định dạng bộ chọn của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(design: string, component: string, name: string): string`}),` — Kết hợp các tham chiếu bố cục thiết kế và tên thành phần, trả về biểu thức bộ chọn có định dạng như `,c.jsx(n.code,{children:`[resolved-link] &`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};