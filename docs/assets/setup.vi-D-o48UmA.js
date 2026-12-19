import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/# Chuẩn bị dự án`}),`
`,c.jsx(n.h1,{id:`chuẩn-bị-dự-án`,children:`Chuẩn bị dự án`}),`
`,c.jsxs(n.p,{children:[`Thư viện `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` cung cấp một mixin thiết lập tập trung (`,c.jsx(n.code,{children:`initGlobal`}),`) để cài đặt các cấu hình thiết lập lại cơ bản (resets), hệ thống hướng hiển thị, khoảng cách đoạn văn, biến đổi hình học và bảng màu.`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế Hoạt động`}),`
`,c.jsxs(n.p,{children:[`Mixin `,c.jsx(n.code,{children:`initGlobal`}),` hoạt động như một điểm truy cập duy nhất để thiết lập toàn bộ hệ thống styles cho dự án. Nó tuần tự bao gồm và cấu hình các tiện ích cấp thấp cốt lõi sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reset Box Sizing & Border`}),`: Đối với tất cả phần tử (`,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`*::after`}),`, `,c.jsx(n.code,{children:`*::before`}),`), nó thiết lập `,c.jsx(n.code,{children:`box-sizing: border-box`}),`, reset độ rộng viền về `,c.jsx(n.code,{children:`0`}),`, đặt kiểu viền thành `,c.jsx(n.code,{children:`solid`}),` và đặt màu viền mặc định là trong suốt (`,c.jsx(n.code,{children:`transparent`}),`). Điều này giúp ngăn chặn các vấn đề thay đổi bố cục ngoài ý muốn và lỗi render đường viền.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Khởi tạo Hệ thống Hướng hiển thị (`,c.jsx(n.code,{children:`initDir`}),`)`]}),`: Tích hợp hỗ trợ LTR và RTL. Nó khởi tạo các biến CSS Custom Properties tự động thay đổi theo hướng văn bản trên thẻ `,c.jsx(n.code,{children:`html`}),` và toàn bộ các phần tử con, đảm bảo giao diện tự động lật đối xứng khi chuyển đổi ngôn ngữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Khoảng cách Đoạn văn (`,c.jsx(n.code,{children:`initParagraphSpacing`}),`)`]}),`: Cấu hình các ràng buộc khoảng cách lề cho các đoạn văn liên tiếp (các phần tử `,c.jsx(n.code,{children:`p`}),` liền kề) để duy trì tính nhất quán về mặt trình bày văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảng màu (`,c.jsx(n.code,{children:`initPalette`}),`)`]}),`: Thiết lập các biến CSS toàn cục cho màu sắc, chủ đề giao diện và các trạng thái.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cấu hình Biến đổi (`,c.jsx(n.code,{children:`initTransform`}),`)`]}),`: Đăng ký các thuộc tính tùy chỉnh và giá trị cơ sở cho các phép biến đổi hình học 2D/3D (CSS transforms).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reset Lề (Margin Reset)`}),`: Thiết lập lề mặc định (margin) về 0 cho phần thân trang (body), tất cả các tiêu đề (`,c.jsx(n.code,{children:`h1`}),` đến `,c.jsx(n.code,{children:`h6`}),`) và đoạn văn (`,c.jsx(n.code,{children:`p`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hướng-dẫn-tích-hợp`,children:`Hướng dẫn Tích hợp`}),`
`,c.jsx(n.h3,{id:`1-tạo-file-styles-chính`,children:`1. Tạo File Styles Chính`}),`
`,c.jsxs(n.p,{children:[`Tạo một tệp styles chính (ví dụ: `,c.jsx(n.code,{children:`src/styles/main.scss`}),`) để làm điểm truy cập cho tất cả styles của ứng dụng.`]}),`
`,c.jsx(n.h3,{id:`2-import-thư-viện-styles`,children:`2. Import Thư viện Styles`}),`
`,c.jsxs(n.p,{children:[`Import thư viện `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` ở đầu tệp styles của bạn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';
`})}),`
`,c.jsx(n.h3,{id:`3-thiết-lập-styles-toàn-cục`,children:`3. Thiết lập Styles Toàn cục`}),`
`,c.jsxs(n.p,{children:[`Gọi mixin `,c.jsx(n.code,{children:`initGlobal`}),` ở cấp độ ngoài cùng trong tệp styles chính của bạn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@include styles.initGlobal;
`})}),`
`,c.jsx(n.h3,{id:`4-import-tệp-styles-vào-entry-point-ứng-dụng`,children:`4. Import Tệp Styles vào Entry Point Ứng dụng`}),`
`,c.jsxs(n.p,{children:[`Import tệp styles chính của bạn vào điểm chạy JavaScript hoặc TypeScript của ứng dụng (ví dụ: `,c.jsx(n.code,{children:`src/main.ts`}),` hoặc `,c.jsx(n.code,{children:`src/entry-client.ts`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import './styles/main.scss'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};