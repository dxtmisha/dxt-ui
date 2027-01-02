import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignScreenshot - Chụp ảnh màn hình tự động`}),`
`,c.jsx(t.h1,{id:`lớp-designscreenshot`,children:`Lớp DesignScreenshot`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignScreenshot`}),` là một tiện ích chuyên dụng dành cho nhà phát triển được thiết kế để tự động chụp ảnh màn hình của thành phần/trang, sao chép mã nguồn HTML và các định nghĩa kiểu CSS bằng cách khởi chạy một máy chủ phát triển cục bộ trong nền và quét nó bằng trình duyệt không đầu (headless browser).`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Khởi chạy Server`}),` — khởi chạy tiến trình con `,c.jsx(t.code,{children:`npm run dev`}),` trong nền và đọc dữ liệu luồng đầu ra của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Phát hiện Port`}),` — phân tích luồng đầu ra của terminal để trích xuất URL máy chủ cục bộ (`,c.jsx(t.code,{children:`http://localhost:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình Chụp Thống nhất`}),` — sử dụng `,c.jsx(t.code,{children:`BrowserItem`}),` để chụp ảnh màn hình toàn trang, lấy mã nguồn HTML body và trích xuất các kiểu CSS đang hoạt động, ghi tất cả các tệp vào thư mục `,c.jsx(t.code,{children:`./ai-screenshot/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng lặp Tự kết thúc`}),` — tự động dừng tiến trình máy chủ con trong nền ngay khi việc chụp ảnh màn hình hoàn tất thành công để bảo toàn tài nguyên hệ thống.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignScreenshot`}),` có thể được khởi tạo với tiền tố đường dẫn tệp đầu ra tùy chọn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: string`}),` — (Tùy chọn) Tiền tố đường dẫn tệp đầu ra (mặc định: `,c.jsx(t.code,{children:`'./ai-screenshot/screenshot'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignScreenshot } from '@dxtmisha/scripts'

const capturer = new DesignScreenshot('./ai-screenshot/mockup-preview')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Bắt đầu quá trình chụp ảnh màn hình: tạo cấu trúc thư mục đầu ra, khởi chạy máy chủ phát triển cục bộ và gắn các bộ lắng nghe luồng đầu ra để kích hoạt việc chụp ảnh màn hình.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await capturer.make()
`})}),`
`,c.jsx(t.h4,{id:`makeurl`,children:c.jsx(t.code,{children:`makeUrl`})}),`
`,c.jsx(t.p,{children:`Trích xuất địa chỉ máy chủ cục bộ từ luồng đầu ra của lệnh terminal.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string`}),` — Khối dữ liệu stdout của terminal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.h3,{id:`các-phương-thức--thuộc-tính-được-bảo-vệ-protected`,children:`Các Phương thức & Thuộc tính được Bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReading: boolean`}),` — Cờ bảo vệ để ngăn chặn việc gọi chụp ảnh màn hình chồng chéo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Địa chỉ máy chủ phát triển cục bộ được phát hiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener(): Promise<boolean>`}),` — Trình kích hoạt trình duyệt không đầu giúp chụp ảnh màn hình, mã HTML body và biểu kiểu kiểu CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeServer(): this`}),` — Khởi chạy tiến trình con `,c.jsx(t.code,{children:`npm run dev`}),` trong nền.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mô-tả`,children:`Mô tả`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): DesignScreenshotDescription`}),` — Trả về thể hiện `,c.jsx(t.code,{children:`DesignScreenshotDescription`}),` để AI phân tích siêu dữ liệu.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};