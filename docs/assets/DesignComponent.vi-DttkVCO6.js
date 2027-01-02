import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignComponent - Trình tạo thành phần thiết kế`}),`
`,c.jsx(t.h1,{id:`lớp-designcomponent`,children:`Lớp DesignComponent`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignComponent`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignComponent`}),` là một triển khai chuyên biệt của `,c.jsx(t.code,{children:`DesignCommand`}),` dành riêng cho việc tự động tạo và bảo trì các thành phần hệ thống thiết kế. Nó điều phối việc tạo ra đa dạng các loại tệp — từ kiểu dáng và logic thành phần đến tài liệu và siêu dữ liệu tích hợp.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo khung đầy đủ (Full-Cycle Scaffolding)`}),` — Tự động tạo hơn 10 tệp thiết yếu cho một thành phần mới (Vue, SCSS, TS, MDX).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải thuộc tính thông minh`}),` — Sử dụng `,c.jsx(t.code,{children:`DesignTypescript`}),` để đưa các thuộc tính (props) của thành phần trực tiếp vào các tệp được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động hóa Storybook`}),` — Tạo các tệp `,c.jsx(t.code,{children:`.stories.ts`}),` và `,c.jsx(t.code,{children:`.mdx`}),` với tính năng tự động phân giải render và import.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Wiki tăng cường AI`}),` — Tạo các thành phần bổ trợ chuyên biệt để tìm kiếm và hiển thị tài liệu do AI hỗ trợ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Workspace`}),` — Đăng ký các thành phần mới một cách liền mạch trong tệp `,c.jsx(t.code,{children:`package.json`}),` gốc và danh sách xuất bản toàn cầu của thư viện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ Style Token`}),` — Tự động chuyển đổi cấu trúc dự án thành các style token SCSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo một thực thể trình tạo, hãy sử dụng hàm khởi tạo. Lưu ý rằng nó sẽ thiết lập thư mục mục tiêu dựa trên cấu hình dự án.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — Mã định danh cho thành phần (ví dụ: `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'input'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — Các cờ cấu hình tùy chọn.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const generator = new DesignComponent('button')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Bắt đầu quá trình tạo toàn diện cho tất cả các tệp liên quan đến thành phần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được thực thi, hệ thống phân cấp tệp sau sẽ được tạo hoặc cập nhật trong thư mục của thành phần:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),` — Lưu trữ dữ liệu ánh xạ chính cho thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),` — Định nghĩa TypeScript cho các props của thành phần, được phân giải từ các mẫu constructor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleToken.scss`}),` — Các style token SCSS dựa trên cấu trúc thiết kế của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].vue`}),` — Tệp thành phần Vue chính với các lớp và kiểu dáng được cấu hình sẵn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name]AiWiki.vue`}),` — Thành phần hỗ trợ cho tài liệu wiki tăng cường AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — Điểm nhập của thành phần cho các xuất bản công khai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki.ts`}),` & `,c.jsx(t.code,{children:`wikiData.ts`}),` — Siêu dữ liệu và thông tin thuộc tính có cấu trúc cho trang web tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].stories.ts`}),` — Các câu chuyện Storybook tự động với phân giải thành phần động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].mdx`}),` — Tài liệu Markdown cho Storybook với các slot và dữ liệu props được điền sẵn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quy-trình-tích-hợp`,children:`Quy trình tích hợp`}),`
`,c.jsx(t.p,{children:`Lớp này đảm bảo rằng thành phần mới được tích hợp hoàn toàn vào môi trường hệ thống thiết kế:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cập nhật gói`}),`: Thêm một mục vào `,c.jsx(t.code,{children:`package.json`}),` gốc trong phần `,c.jsx(t.code,{children:`exports`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xuất bản thư viện`}),`: Tạo một tệp proxy trong thư mục thư viện để cho phép nhập thành phần toàn cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khớp mô tả Wiki`}),`: Quét `,c.jsx(t.code,{children:`wikiDescriptions`}),` để tự động điền các câu chuyện Storybook với các ví dụ liên quan.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};