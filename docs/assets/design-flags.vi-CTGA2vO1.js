import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-flags - Trình tạo Sprite cờ`}),`
`,c.jsx(n.h1,{id:`dxt-flags`,children:`dxt-flags`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-flags`}),` cung cấp một tiện ích tự động để biên dịch một thư mục chứa các biểu tượng cờ SVG thành một ảnh sprite WebP duy nhất được tối ưu hóa và tạo bảng kiểu dáng CSS ánh xạ vị trí tương ứng. Lệnh này sử dụng lớp `,c.jsx(n.code,{children:`DesignFlags`}),` để xử lý hiển thị dựa trên canvas và tính toán lưới.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu ý`}),`: Tập lệnh này chỉ dành riêng cho việc sử dụng nội bộ bên trong kho lưu trữ dự án `,c.jsx(n.code,{children:`dxt-ui`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Đóng gói Sprite`}),`: Kết hợp nhiều tệp SVG riêng lệ thành một tấm sprite WebP duy nhất có hiệu suất cao.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ Vị trí Động`}),`: Tự động tính toán các tọa độ chính xác dựa trên phần trăm và tạo một bảng kiểu dáng CSS với các lớp định vị tiện ích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu phóng High-DPI`}),`: Hiển thị cờ bằng cách sử dụng các thư viện canvas hiệu suất cao với hệ số tỷ lệ 2x để đạt được độ sắc nét tối ưu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsx(n.p,{children:`Quy trình tạo sinh cờ tự động hóa việc lắp ráp sprite và các phong cách tiện ích:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Tập lệnh quét thư mục biểu tượng cờ mặc định để tìm tất cả các tệp `,c.jsx(n.code,{children:`.svg`}),`.`]}),`
`,c.jsx(n.li,{children:`Nó khởi tạo một canvas trống bằng các công cụ hiển thị hiệu suất cao, tính toán các cột và hàng lưới dựa trên số lượng cờ.`}),`
`,c.jsx(n.li,{children:`Nó lặp qua các tệp SVG được phát hiện, tải từng tệp vào bộ nhớ và vẽ chúng vào các vị trí lưới đã tính toán trong khi vẫn bảo toàn khoảng cách và tỷ lệ layout.`}),`
`,c.jsx(n.li,{children:`Nó ghi lại tọa độ và tên của mọi lá cờ để xây dựng các bản ghi ánh xạ vị trí.`}),`
`,c.jsxs(n.li,{children:[`Nó xuất bộ đệm canvas đã kết hợp thành một tệp hình ảnh sprite `,c.jsx(n.code,{children:`.webp`}),` và ghi tệp bảng kiểu dáng tiện ích chứa các ánh xạ vị trí nền CSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-thiết-lập-và-khởi-chạy`,children:`Cách thiết lập và khởi chạy`}),`
`,c.jsxs(n.p,{children:[`Không yêu cầu thiết lập phức tạp để chạy trình tạo sprite cờ. Chỉ cần đặt các biểu tượng cờ SVG của bạn vào thư mục tiêu chuẩn `,c.jsx(n.code,{children:`src/assets/flags`}),`.`]}),`
`,c.jsx(n.p,{children:`Để kích hoạt biên dịch sprite và bảng kiểu dáng, hãy thực thi:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-flags
`})}),`
`,c.jsx(n.h2,{id:`cấu-trúc-tệp-được-tạo-sinh`,children:`Cấu trúc tệp được tạo sinh`}),`
`,c.jsx(n.p,{children:`Sau khi thực thi thành công, công cụ sẽ xuất các tài nguyên đã biên dịch trực tiếp đến các đường dẫn không gian làm việc được cấu hình:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/assets/flags.webp`}),`: Hình ảnh sprite kết hợp High-DPI đã biên dịch chứa tất cả các biểu tượng cờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/styles/flags.css`}),`: Bảng kiểu dáng CSS được tạo sinh ánh xạ từng lớp sửa đổi cờ riêng lẻ (ví dụ: `,c.jsx(n.code,{children:`.ui-sys-flags--vn`}),`) tới phần trăm vị trí nền chính xác của nó.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};