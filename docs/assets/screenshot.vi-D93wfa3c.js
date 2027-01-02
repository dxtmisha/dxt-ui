import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/2. AI/8. Ngữ cảnh trực quan (Ảnh chụp màn hình)`}),`
`,c.jsx(t.h1,{id:`ngữ-cảnh-trực-quan-ai-screenshot`,children:`Ngữ cảnh trực quan (ai-screenshot)`}),`
`,c.jsxs(t.p,{children:[`Một trong những khả năng mạnh mẽ nhất của cơ sở hạ tầng AIDD trong `,c.jsx(t.code,{children:`dxt-ui`}),` là cung cấp cho trí tuệ nhân tạo không chỉ các hợp đồng TypeScript dạng văn bản, mà còn cả `,c.jsx(t.strong,{children:`ngữ cảnh trực quan`}),` của giao diện thực tế. Điều này cho phép các mô hình AI đa phương thức (multimodal) quan sát bố cục component, khoảng cách (padding/margin), độ đổ bóng và cách áp dụng token thiết kế.`]}),`
`,c.jsxs(t.p,{children:[`Chức năng này được quản lý thông qua thư mục `,c.jsx(t.code,{children:`ai-screenshot/`}),`, với các tệp được sinh tự động bằng lệnh `,c.jsx(t.code,{children:`dxt-screenshot`}),` (dựa trên class `,c.jsx(t.code,{children:`DesignScreenshot`}),`).`]}),`
`,c.jsx(t.h2,{id:`cơ-chế-hoạt-động-dưới-nền`,children:`Cơ chế hoạt động dưới nền`}),`
`,c.jsx(t.p,{children:`Bộ sinh ngữ cảnh trực quan hoạt động hoàn toàn tự động theo quy trình sau:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`1. Khởi động máy chủ phát triển:`}),` Script khởi chạy máy chủ dev cục bộ của package (`,c.jsx(t.code,{children:`npm run dev`}),`) qua tiến trình con (child process).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`2. Bắt URL cục bộ:`}),` Công cụ phân tích luồng xuất console (stdout) theo thời gian thực để trích xuất địa chỉ đang chạy (ví dụ: `,c.jsx(t.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`3. Khởi chạy trình duyệt Headless:`}),` Sau khi lấy được URL, một phiên bản trình duyệt không đầu (headless browser) sẽ truy cập vào trang mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`4. Chụp trạng thái giao diện:`}),` Trình duyệt chụp toàn bộ màn hình ở độ phân giải cao dưới dạng ảnh `,c.jsx(t.code,{children:`.webp`}),` tối ưu dung lượng, đồng thời trích xuất toàn bộ cây DOM kết xuất và các style CSS thực tế được áp dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`5. Dọn dẹp tiến trình:`}),` Script tắt tiến trình máy chủ dev một cách an toàn và lưu toàn bộ tệp vào thư mục `,c.jsx(t.code,{children:`ai-screenshot/`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nội-dung-thư-mục-ai-screenshot`,children:`Nội dung thư mục ai-screenshot/`}),`
`,c.jsx(t.p,{children:`Sau khi tạo, thư mục gốc của package sẽ chứa:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`screenshot-*.webp`})}),` — Bộ ảnh chụp giao diện định dạng WebP sắc nét và nhẹ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`screenshot-code.html`})}),` — Cây DOM kết xuất hoàn chỉnh với đầy đủ class và thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`screenshot-styles.css`})}),` — Bảng mã CSS thực tế được áp dụng cho các phần tử trang.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tích-hợp-vào-lời-nhắc-hệ-thống-và-mcp`,children:`Tích hợp vào lời nhắc hệ thống và MCP`}),`
`,c.jsxs(t.p,{children:[`Khi chạy `,c.jsx(t.code,{children:`dxt-prompt`}),`, đường dẫn tới tất cả các tệp trong `,c.jsx(t.code,{children:`ai-screenshot/`}),` được tự động nhúng vào danh mục package của `,c.jsx(t.code,{children:`ai-prompt.md`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-markdown`,children:`## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-code.html'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-styles.css'
`})}),`
`,c.jsxs(t.p,{children:[`Ngoài ra, `,c.jsx(t.code,{children:`DesignTypesMcp`}),` chuyển đổi các ảnh chụp thành tài nguyên đa phương tiện cho giao thức Model Context Protocol với định dạng MIME chuẩn (`,c.jsx(t.code,{children:`image/webp`}),`, `,c.jsx(t.code,{children:`text/html`}),`, `,c.jsx(t.code,{children:`text/css`}),`), cho phép các AI agent đa phương thức truy vấn trực tiếp qua công cụ.`]}),`
`,c.jsx(t.h2,{id:`yêu-cầu-thiết-kế-trang-trưng-bày-showcase-cho-ai-đa-phương-thức`,children:`Yêu cầu thiết kế trang trưng bày (Showcase) cho AI đa phương thức`}),`
`,c.jsx(t.p,{children:`Mục tiêu cốt lõi của ngữ cảnh trực quan trong AIDD là giúp các mô hình đa phương thức đối chiếu chính xác thiết kế (ví dụ: ảnh chụp Figma) với các component có sẵn trong thư viện.`}),`
`,c.jsxs(t.p,{children:[`Khi lập trình viên yêu cầu trợ lý AI xây dựng giao diện theo bản thiết kế, mô hình chỉ đọc văn bản thường không thể liên kết hình ảnh với mã nguồn và sẽ tự dựng các thẻ `,c.jsx(t.code,{children:`div`}),` thủ công cùng CSS tùy biến. Nhờ có bộ ảnh chụp component, AI sẽ lập tức nhận diện: `,c.jsxs(t.em,{children:[`"Khối này trong thiết kế chính là `,c.jsx(t.code,{children:`<MyCustomCard variant="elevated">`}),`, và thanh lọc là `,c.jsx(t.code,{children:`<FilterPanel isCompact>`}),`"`]}),`.`]}),`
`,c.jsx(t.p,{children:`Để đạt độ chính xác cao nhất, trang trưng bày component (demo showcase) cần tuân thủ các quy tắc thiết kế sau:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiển thị rõ ràng tên component và props:`}),`
Bên cạnh mỗi component được render, cần hiển thị trực quan tên component và danh sách props/variants được áp dụng (ví dụ: `,c.jsx(t.code,{children:`Button [variant="primary", size="sm"]`}),` hoặc `,c.jsx(t.code,{children:`Input [disabled=true, isError=true]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khung hình đồng nhất giữa giao diện và hợp đồng mã:`}),`
Các nhãn chú thích dạng chữ giúp AI đa phương thức nắm bắt đồng thời cả kết quả hiển thị (độ bóng, khoảng cách, viền) và tổ hợp props chính xác tạo ra nó chỉ trong một bức ảnh duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loại bỏ việc viết lại giao diện thủ công:`}),`
Sau khi nhận diện component qua ảnh chụp, AI sẽ sử dụng ngay component chuẩn của thư viện với các props hợp lệ thay vì tạo mã HTML/CSS dư thừa từ đầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`chạy-lệnh-tạo-ảnh-chụp`,children:`Chạy lệnh tạo ảnh chụp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Qua npm script trong thư mục package:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Qua npx CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};