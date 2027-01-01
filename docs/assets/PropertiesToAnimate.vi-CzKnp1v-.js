import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToAnimate - Bộ chuyển đổi thuộc tính hoạt ảnh`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoanimate`,children:`Lớp PropertiesToAnimate`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` là một bộ chuyển đổi cụ thể được thiết kế để xử lý các cấu hình hoạt ảnh. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),` và ánh xạ các khung hình (frames) cũng như các khung hình chính (keyframes) thành các cấu trúc chuẩn hóa, có thể lưu vào bộ nhớ đệm.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhận diện khung hình`}),` — Tự động phát hiện các thuộc tính thuộc kiểu `,c.jsx(n.code,{children:`PropertyType.animate`}),` và ánh xạ các khung hình chính bên dưới của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đặt tên theo cấp bậc`}),` — Kết hợp các phân đoạn đường dẫn cha để tạo ra tên mô tả, duy nhất cho các phần tử hoạt ảnh con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Xuất các thuộc tính đã xử lý ra tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`044-animate`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` với một tập hợp `,c.jsx(n.code,{children:`PropertiesItems`}),`, sau đó gọi phương thức thực thi:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToAnimate(items)
transformer.to() // Chạy init() và ghi vào bộ nhớ đệm
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để giải quyết các nhóm khung hình chính hoạt ảnh và viết lại thuộc tính của khung hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Tạo một tên duy nhất phân tách bằng dấu gạch ngang từ các tổ tiên đường dẫn nếu thuộc tính `,c.jsx(n.code,{children:`fullName`}),` không được đặt trên phần tử.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};