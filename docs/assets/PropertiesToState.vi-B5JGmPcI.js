import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToState - Bộ chuyển đổi bộ chọn bổ trợ trạng thái`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestostate`,children:`Lớp PropertiesToState`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToState`}),` xử lý các trạng thái token thiết kế (kiểu `,c.jsx(n.code,{children:`PropertyType.state`}),`) và chuyển đổi tên của chúng thành các bộ chọn bổ trợ (modifier selectors) SCSS (như `,c.jsx(n.code,{children:`&--state`}),` hoặc `,c.jsx(n.code,{children:`&.parent--state`}),`). Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp bộ chọn trạng thái`}),` — Tạo ra các định dạng bộ sửa đổi lớp SCSS (`,c.jsx(n.code,{children:`&--modifier`}),`) đại diện cho các trạng thái trực quan của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết trạng thái lồng nhau`}),` — Đánh giá hệ phân cấp cha để lồng các trạng thái con một cách rõ ràng trong phạm vi các bộ sửa đổi lồng nhau (ví dụ: `,c.jsx(n.code,{children:`&.parent--modifier`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các bộ chọn trạng thái vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`032-state`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToState, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToState(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm tất cả các biến thuộc kiểu `,c.jsx(n.code,{children:`state`}),` và viết lại bộ chọn của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Định dạng tên bộ sửa đổi, thêm định dạng bộ sửa đổi BEM (`,c.jsx(n.code,{children:`&--`}),` hoặc `,c.jsx(n.code,{children:`&.parent--`}),`) dựa trên cấu hình cấp cao nhất và các tổ tiên đường dẫn.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};