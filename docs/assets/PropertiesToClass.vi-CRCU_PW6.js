import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToClass - Bộ chuyển đổi bộ chọn CSS Class`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoclass`,children:`Lớp PropertiesToClass`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToClass`}),` xử lý việc chuyển đổi các phần tử thiết kế (tokens) đại diện cho các lớp CSS thành các bộ chọn lớp (class selectors) SCSS tiêu chuẩn. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp bộ chọn lớp`}),` — Chuyển đổi tên cấu hình thô thuộc kiểu `,c.jsx(n.code,{children:`PropertyType.classType`}),` thành bộ chọn lớp SCSS với không gian tên của cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ cấu trúc BEM`}),` — Giải quyết cấu trúc lớp cha-con bằng cách kiểm tra thuộc tính của cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các cấu hình bộ chọn đã xử lý vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`030-class`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToClass, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToClass(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm tất cả các biến thuộc kiểu `,c.jsx(n.code,{children:`classType`}),` và viết lại bộ chọn của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Định dạng tên bộ chọn lớp, thêm tiền tố `,c.jsx(n.code,{children:`& .`}),` và giới hạn phạm vi theo phần tử cha cấp cao nhất nếu thuộc tính `,c.jsx(n.code,{children:`fullName`}),` là false.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};