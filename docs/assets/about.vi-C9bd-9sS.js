import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/# Về tệp properties.json`}),`
`,c.jsx(t.h1,{id:`cấu-hình-propertiesjson`,children:`Cấu hình (properties.json)`}),`
`,c.jsxs(t.p,{children:[`Tệp `,c.jsx(t.code,{children:`properties.json`}),` là bản tuyên ngôn khai báo cho thành phần của bạn. Trong đó, bạn mô tả cấu trúc, kiểu dáng, trạng thái và tham số, sau đó chúng sẽ tự động được chuyển đổi thành mã SCSS hoàn chỉnh và các giao diện TypeScript có kiểu dữ liệu (`,c.jsx(t.code,{children:`props.ts`}),`).`]}),`
`,c.jsx(t.h2,{id:`làm-thế-nào-để-làm-việc-với-tệp-này`,children:`Làm thế nào để làm việc với tệp này?`}),`
`,c.jsxs(t.p,{children:[`Thay vì viết hàng trăm dòng CSS thủ công cho mọi pseudo-class hoặc media query, bạn điền vào một `,c.jsx(t.strong,{children:`cây thuộc tính`}),`. Hệ thống phân tích tệp này và thực hiện mọi công việc lặp đi lặp lại:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo kiểu dáng (SCSS)`}),`: Tạo ra các lớp theo phương pháp BEM, các biến và chủ đề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo giao diện (Props)`}),`: Hình thành các thuộc tính thành phần công khai cho Vue/React.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa`}),`: Đảm bảo rằng các kiểu dáng và giao diện lập trình luôn tương ứng với nhau.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khái-niệm-cốt-lõi`,children:`Khái niệm cốt lõi`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token`}),`: Các nút cấp độ JSON mô tả thuộc tính CSS cụ thể hoặc các đối tượng lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loại và Cờ (_type, _var...)`}),`: Các tham số dịch vụ xác định logic xử lý nút (tạo biến, trạng thái hoặc xuất ra Props).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết (Links)`}),`: Hệ thống `,c.jsx(t.code,{children:`{...}`}),` cho phép kế thừa giá trị từ các token khác hoặc các biến thiết kế toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dấu hiệu và Phím tắt`}),`: Các tiền tố đặc biệt (`,c.jsx(t.code,{children:`~`}),`, `,c.jsx(t.code,{children:`group|`}),`) và các trình giữ chỗ liên kết (`,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`??`}),`) giúp tăng tốc độ viết các cấu hình phức tạp.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};