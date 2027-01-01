import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToComponent - Bộ chuyển đổi thuộc tính Component`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestocomponent`,children:`Lớp PropertiesToComponent`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToComponent`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToComponent`}),` chuyển đổi các thẻ cấu hình thiết kế (tokens) được chỉ định làm không gian tên của thành phần (component) hoặc chủ đề (theme) thành tên thuộc tính thành phần chuẩn hóa. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết phạm vi không gian tên`}),` — Xác định các token kiểu `,c.jsx(t.code,{children:`PropertyType.component`}),` hoặc `,c.jsx(t.code,{children:`PropertyType.theme`}),` và định dạng tên của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt tên theo cấp bậc`}),` — Tự động thêm tiền tố không gian tên cha vào tên thành phần để ngăn ngừa xung đột tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu đầu ra thuộc tính thành phần vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`028-component`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToComponent(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để xử lý các nút biến thành phần và chủ đề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Giải quyết tên duy nhất của một thành phần, kết hợp các đường dẫn cha trừ khi thuộc tính `,c.jsx(t.code,{children:`fullName`}),` được bật.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};