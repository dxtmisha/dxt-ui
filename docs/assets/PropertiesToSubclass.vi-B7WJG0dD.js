import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSubclass - Bộ chuyển đổi bộ chọn lớp con BEM`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestosubclass`,children:`Lớp PropertiesToSubclass`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToSubclass`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToSubclass`}),` chuyển đổi các token thiết kế biểu thị các lớp con (subclasses) (kiểu `,c.jsx(t.code,{children:`PropertyType.subclass`}),`) thành các bộ chọn lớp phần tử BEM lồng nhau (như `,c.jsx(t.code,{children:`&__subclass`}),`). Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp bộ chọn BEM`}),` — Chuyển đổi các nút token lớp con thành các bộ chọn phần tử lồng trong cha SCSS (`,c.jsx(t.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện cấp bậc`}),` — Kiểm tra các cấp cha để đảm bảo các lớp BEM được lồng chính xác theo cấu trúc thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu ánh xạ bộ chọn lớp con vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`036-subclass`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSubclass(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm tất cả các biến thuộc kiểu `,c.jsx(t.code,{children:`subclass`}),` và viết lại bộ chọn của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isParentState(parents: PropertyItemsItem['parents']): boolean`}),` — Xác định xem tổ tiên trực tiếp trong đường dẫn có khớp với vỏ bọc bố cục trạng thái/bộ sửa đổi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Giải quyết bộ chọn lớp con, thêm định dạng BEM (`,c.jsx(t.code,{children:`&__`}),` hoặc `,c.jsx(t.code,{children:`& .`}),`) dựa trên cấu hình cấp cao nhất và các đường dẫn cha.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};