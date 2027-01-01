import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSubclass - Bộ chuyển đổi bộ chọn lớp con BEM`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestosubclass`,children:`Lớp PropertiesToSubclass`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToSubclass`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToSubclass`}),` chuyển đổi các token thiết kế biểu thị các lớp con (subclasses) (kiểu `,c.jsx(n.code,{children:`PropertyType.subclass`}),`) thành các bộ chọn lớp phần tử BEM lồng nhau (như `,c.jsx(n.code,{children:`&__subclass`}),`). Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp bộ chọn BEM`}),` — Chuyển đổi các nút token lớp con thành các bộ chọn phần tử lồng trong cha SCSS (`,c.jsx(n.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện cấp bậc`}),` — Kiểm tra các cấp cha để đảm bảo các lớp BEM được lồng chính xác theo cấu trúc thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu ánh xạ bộ chọn lớp con vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`036-subclass`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSubclass(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm tất cả các biến thuộc kiểu `,c.jsx(n.code,{children:`subclass`}),` và viết lại bộ chọn của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isParentState(parents: PropertyItemsItem['parents']): boolean`}),` — Xác định xem tổ tiên trực tiếp trong đường dẫn có khớp với vỏ bọc bố cục trạng thái/bộ sửa đổi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Giải quyết bộ chọn lớp con, thêm định dạng BEM (`,c.jsx(n.code,{children:`&__`}),` hoặc `,c.jsx(n.code,{children:`& .`}),`) dựa trên cấu hình cấp cao nhất và các đường dẫn cha.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};