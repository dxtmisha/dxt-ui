import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToAnimate - Bộ chuyển đổi thuộc tính hoạt ảnh`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoanimate`,children:`Lớp PropertiesToAnimate`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` là một bộ chuyển đổi cụ thể được thiết kế để xử lý các cấu hình hoạt ảnh. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` và ánh xạ các khung hình (frames) cũng như các khung hình chính (keyframes) thành các cấu trúc chuẩn hóa, có thể lưu vào bộ nhớ đệm.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhận diện khung hình`}),` — Tự động phát hiện các thuộc tính thuộc kiểu `,c.jsx(t.code,{children:`PropertyType.animate`}),` và ánh xạ các khung hình chính bên dưới của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt tên theo cấp bậc`}),` — Kết hợp các phân đoạn đường dẫn cha để tạo ra tên mô tả, duy nhất cho các phần tử hoạt ảnh con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Xuất các thuộc tính đã xử lý ra tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`044-animate`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` với một tập hợp `,c.jsx(t.code,{children:`PropertiesItems`}),`, sau đó gọi phương thức thực thi:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToAnimate(items)
transformer.to() // Chạy init() và ghi vào bộ nhớ đệm
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để giải quyết các nhóm khung hình chính hoạt ảnh và viết lại thuộc tính của khung hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Tạo một tên duy nhất phân tách bằng dấu gạch ngang từ các tổ tiên đường dẫn nếu thuộc tính `,c.jsx(t.code,{children:`fullName`}),` không được đặt trên phần tử.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};