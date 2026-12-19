import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/# Về tệp properties.json`}),`
`,c.jsx(n.h1,{id:`cấu-hình-propertiesjson`,children:`Cấu hình (properties.json)`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`properties.json`}),` là bản tuyên ngôn khai báo cho thành phần của bạn. Trong đó, bạn mô tả cấu trúc, kiểu dáng, trạng thái và tham số, sau đó chúng sẽ tự động được chuyển đổi thành mã SCSS hoàn chỉnh và các giao diện TypeScript có kiểu dữ liệu (`,c.jsx(n.code,{children:`props.ts`}),`).`]}),`
`,c.jsx(n.h2,{id:`làm-thế-nào-để-làm-việc-với-tệp-này`,children:`Làm thế nào để làm việc với tệp này?`}),`
`,c.jsxs(n.p,{children:[`Thay vì viết hàng trăm dòng CSS thủ công cho mọi pseudo-class hoặc media query, bạn điền vào một `,c.jsx(n.strong,{children:`cây thuộc tính`}),`. Hệ thống phân tích tệp này và thực hiện mọi công việc lặp đi lặp lại:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo kiểu dáng (SCSS)`}),`: Tạo ra các lớp theo phương pháp BEM, các biến và chủ đề.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo giao diện (Props)`}),`: Hình thành các thuộc tính thành phần công khai cho Vue/React.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa`}),`: Đảm bảo rằng các kiểu dáng và giao diện lập trình luôn tương ứng với nhau.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khái-niệm-cốt-lõi`,children:`Khái niệm cốt lõi`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token`}),`: Các nút cấp độ JSON mô tả thuộc tính CSS cụ thể hoặc các đối tượng lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại và Cờ (_type, _var...)`}),`: Các tham số dịch vụ xác định logic xử lý nút (tạo biến, trạng thái hoặc xuất ra Props).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Liên kết (Links)`}),`: Hệ thống `,c.jsx(n.code,{children:`{...}`}),` cho phép kế thừa giá trị từ các token khác hoặc các biến thiết kế toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dấu hiệu và Phím tắt`}),`: Các tiền tố đặc biệt (`,c.jsx(n.code,{children:`~`}),`, `,c.jsx(n.code,{children:`group|`}),`) và các trình giữ chỗ liên kết (`,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`??`}),`) giúp tăng tốc độ viết các cấu hình phức tạp.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};