import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/8. Ngữ cảnh trực quan (Ảnh chụp màn hình)`}),`
`,c.jsx(n.h1,{id:`ngữ-cảnh-trực-quan-ai-screenshot`,children:`Ngữ cảnh trực quan (ai-screenshot)`}),`
`,c.jsxs(n.p,{children:[`Một trong những khả năng mạnh mẽ nhất của cơ sở hạ tầng AIDD trong `,c.jsx(n.code,{children:`dxt-ui`}),` là cung cấp cho trí tuệ nhân tạo không chỉ các hợp đồng TypeScript dạng văn bản, mà còn cả `,c.jsx(n.strong,{children:`ngữ cảnh trực quan`}),` của giao diện thực tế. Điều này cho phép các mô hình AI đa phương thức (multimodal) quan sát bố cục component, khoảng cách (padding/margin), độ đổ bóng và cách áp dụng token thiết kế.`]}),`
`,c.jsxs(n.p,{children:[`Chức năng này được quản lý thông qua thư mục `,c.jsx(n.code,{children:`ai-screenshot/`}),`, với các tệp được sinh tự động bằng lệnh `,c.jsx(n.code,{children:`dxt-screenshot`}),` (dựa trên class `,c.jsx(n.code,{children:`DesignScreenshot`}),`).`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động-dưới-nền`,children:`Cơ chế hoạt động dưới nền`}),`
`,c.jsx(n.p,{children:`Bộ sinh ngữ cảnh trực quan hoạt động hoàn toàn tự động theo quy trình sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Khởi động máy chủ phát triển:`}),` Script khởi chạy máy chủ dev cục bộ của package (`,c.jsx(n.code,{children:`npm run dev`}),`) qua tiến trình con (child process).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Bắt URL cục bộ:`}),` Công cụ phân tích luồng xuất console (stdout) theo thời gian thực để trích xuất địa chỉ đang chạy (ví dụ: `,c.jsx(n.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Khởi chạy trình duyệt Headless:`}),` Sau khi lấy được URL, một phiên bản trình duyệt không đầu (headless browser) sẽ truy cập vào trang mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Chụp trạng thái giao diện:`}),` Trình duyệt chụp toàn bộ màn hình ở độ phân giải cao dưới dạng ảnh `,c.jsx(n.code,{children:`.webp`}),` tối ưu dung lượng, đồng thời trích xuất toàn bộ cây DOM kết xuất và các style CSS thực tế được áp dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Dọn dẹp tiến trình:`}),` Script tắt tiến trình máy chủ dev một cách an toàn và lưu toàn bộ tệp vào thư mục `,c.jsx(n.code,{children:`ai-screenshot/`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nội-dung-thư-mục-ai-screenshot`,children:`Nội dung thư mục ai-screenshot/`}),`
`,c.jsx(n.p,{children:`Sau khi tạo, thư mục gốc của package sẽ chứa:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-*.webp`})}),` — Bộ ảnh chụp giao diện định dạng WebP sắc nét và nhẹ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-code.html`})}),` — Cây DOM kết xuất hoàn chỉnh với đầy đủ class và thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-styles.css`})}),` — Bảng mã CSS thực tế được áp dụng cho các phần tử trang.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tích-hợp-vào-lời-nhắc-hệ-thống-và-mcp`,children:`Tích hợp vào lời nhắc hệ thống và MCP`}),`
`,c.jsxs(n.p,{children:[`Khi chạy `,c.jsx(n.code,{children:`dxt-prompt`}),`, đường dẫn tới tất cả các tệp trong `,c.jsx(n.code,{children:`ai-screenshot/`}),` được tự động nhúng vào danh mục package của `,c.jsx(n.code,{children:`ai-prompt.md`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-code.html'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-styles.css'
`})}),`
`,c.jsxs(n.p,{children:[`Ngoài ra, `,c.jsx(n.code,{children:`DesignTypesMcp`}),` chuyển đổi các ảnh chụp thành tài nguyên đa phương tiện cho giao thức Model Context Protocol với định dạng MIME chuẩn (`,c.jsx(n.code,{children:`image/webp`}),`, `,c.jsx(n.code,{children:`text/html`}),`, `,c.jsx(n.code,{children:`text/css`}),`), cho phép các AI agent đa phương thức truy vấn trực tiếp qua công cụ.`]}),`
`,c.jsx(n.h2,{id:`yêu-cầu-thiết-kế-trang-trưng-bày-showcase-cho-ai-đa-phương-thức`,children:`Yêu cầu thiết kế trang trưng bày (Showcase) cho AI đa phương thức`}),`
`,c.jsx(n.p,{children:`Mục tiêu cốt lõi của ngữ cảnh trực quan trong AIDD là giúp các mô hình đa phương thức đối chiếu chính xác thiết kế (ví dụ: ảnh chụp Figma) với các component có sẵn trong thư viện.`}),`
`,c.jsxs(n.p,{children:[`Khi lập trình viên yêu cầu trợ lý AI xây dựng giao diện theo bản thiết kế, mô hình chỉ đọc văn bản thường không thể liên kết hình ảnh với mã nguồn và sẽ tự dựng các thẻ `,c.jsx(n.code,{children:`div`}),` thủ công cùng CSS tùy biến. Nhờ có bộ ảnh chụp component, AI sẽ lập tức nhận diện: `,c.jsxs(n.em,{children:[`"Khối này trong thiết kế chính là `,c.jsx(n.code,{children:`<MyCustomCard variant="elevated">`}),`, và thanh lọc là `,c.jsx(n.code,{children:`<FilterPanel isCompact>`}),`"`]}),`.`]}),`
`,c.jsx(n.p,{children:`Để đạt độ chính xác cao nhất, trang trưng bày component (demo showcase) cần tuân thủ các quy tắc thiết kế sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hiển thị rõ ràng tên component và props:`}),`
Bên cạnh mỗi component được render, cần hiển thị trực quan tên component và danh sách props/variants được áp dụng (ví dụ: `,c.jsx(n.code,{children:`Button [variant="primary", size="sm"]`}),` hoặc `,c.jsx(n.code,{children:`Input [disabled=true, isError=true]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khung hình đồng nhất giữa giao diện và hợp đồng mã:`}),`
Các nhãn chú thích dạng chữ giúp AI đa phương thức nắm bắt đồng thời cả kết quả hiển thị (độ bóng, khoảng cách, viền) và tổ hợp props chính xác tạo ra nó chỉ trong một bức ảnh duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại bỏ việc viết lại giao diện thủ công:`}),`
Sau khi nhận diện component qua ảnh chụp, AI sẽ sử dụng ngay component chuẩn của thư viện với các props hợp lệ thay vì tạo mã HTML/CSS dư thừa từ đầu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`chạy-lệnh-tạo-ảnh-chụp`,children:`Chạy lệnh tạo ảnh chụp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Qua npm script trong thư mục package:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Qua npx CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};