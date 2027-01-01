import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignComponent - Trình tạo thành phần thiết kế`}),`
`,c.jsx(n.h1,{id:`lớp-designcomponent`,children:`Lớp DesignComponent`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`DesignComponent`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignComponent`}),` là một triển khai chuyên biệt của `,c.jsx(n.code,{children:`DesignCommand`}),` dành riêng cho việc tự động tạo và bảo trì các thành phần hệ thống thiết kế. Nó điều phối việc tạo ra đa dạng các loại tệp — từ kiểu dáng và logic thành phần đến tài liệu và siêu dữ liệu tích hợp.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo khung đầy đủ (Full-Cycle Scaffolding)`}),` — Tự động tạo hơn 10 tệp thiết yếu cho một thành phần mới (Vue, SCSS, TS, MDX).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải thuộc tính thông minh`}),` — Sử dụng `,c.jsx(n.code,{children:`DesignTypescript`}),` để đưa các thuộc tính (props) của thành phần trực tiếp vào các tệp được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hóa Storybook`}),` — Tạo các tệp `,c.jsx(n.code,{children:`.stories.ts`}),` và `,c.jsx(n.code,{children:`.mdx`}),` với tính năng tự động phân giải render và import.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Wiki tăng cường AI`}),` — Tạo các thành phần bổ trợ chuyên biệt để tìm kiếm và hiển thị tài liệu do AI hỗ trợ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Workspace`}),` — Đăng ký các thành phần mới một cách liền mạch trong tệp `,c.jsx(n.code,{children:`package.json`}),` gốc và danh sách xuất bản toàn cầu của thư viện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ Style Token`}),` — Tự động chuyển đổi cấu trúc dự án thành các style token SCSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Để khởi tạo một thực thể trình tạo, hãy sử dụng hàm khởi tạo. Lưu ý rằng nó sẽ thiết lập thư mục mục tiêu dựa trên cấu hình dự án.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — Mã định danh cho thành phần (ví dụ: `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'input'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — Các cờ cấu hình tùy chọn.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const generator = new DesignComponent('button')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Bắt đầu quá trình tạo toàn diện cho tất cả các tệp liên quan đến thành phần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`make()`}),` được thực thi, hệ thống phân cấp tệp sau sẽ được tạo hoặc cập nhật trong thư mục của thành phần:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),` — Lưu trữ dữ liệu ánh xạ chính cho thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — Định nghĩa TypeScript cho các props của thành phần, được phân giải từ các mẫu constructor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleToken.scss`}),` — Các style token SCSS dựa trên cấu trúc thiết kế của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].vue`}),` — Tệp thành phần Vue chính với các lớp và kiểu dáng được cấu hình sẵn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name]AiWiki.vue`}),` — Thành phần hỗ trợ cho tài liệu wiki tăng cường AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — Điểm nhập của thành phần cho các xuất bản công khai.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki.ts`}),` & `,c.jsx(n.code,{children:`wikiData.ts`}),` — Siêu dữ liệu và thông tin thuộc tính có cấu trúc cho trang web tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].stories.ts`}),` — Các câu chuyện Storybook tự động với phân giải thành phần động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].mdx`}),` — Tài liệu Markdown cho Storybook với các slot và dữ liệu props được điền sẵn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quy-trình-tích-hợp`,children:`Quy trình tích hợp`}),`
`,c.jsx(n.p,{children:`Lớp này đảm bảo rằng thành phần mới được tích hợp hoàn toàn vào môi trường hệ thống thiết kế:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cập nhật gói`}),`: Thêm một mục vào `,c.jsx(n.code,{children:`package.json`}),` gốc trong phần `,c.jsx(n.code,{children:`exports`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xuất bản thư viện`}),`: Tạo một tệp proxy trong thư mục thư viện để cho phép nhập thành phần toàn cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khớp mô tả Wiki`}),`: Quét `,c.jsx(n.code,{children:`wikiDescriptions`}),` để tự động điền các câu chuyện Storybook với các ví dụ liên quan.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};