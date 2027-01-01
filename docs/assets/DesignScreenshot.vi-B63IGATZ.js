import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignScreenshot - Chụp ảnh màn hình tự động`}),`
`,c.jsx(n.h1,{id:`lớp-designscreenshot`,children:`Lớp DesignScreenshot`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignScreenshot`}),` là một tiện ích chuyên dụng dành cho nhà phát triển được thiết kế để tự động chụp ảnh màn hình của thành phần/trang, sao chép mã nguồn HTML và các định nghĩa kiểu CSS bằng cách khởi chạy một máy chủ phát triển cục bộ trong nền và quét nó bằng trình duyệt không đầu (headless browser).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Khởi chạy Server`}),` — khởi chạy tiến trình con `,c.jsx(n.code,{children:`npm run dev`}),` trong nền và đọc dữ liệu luồng đầu ra của nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Phát hiện Port`}),` — phân tích luồng đầu ra của terminal để trích xuất URL máy chủ cục bộ (`,c.jsx(n.code,{children:`http://localhost:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy trình Chụp Thống nhất`}),` — sử dụng `,c.jsx(n.code,{children:`BrowserItem`}),` để chụp ảnh màn hình toàn trang, lấy mã nguồn HTML body và trích xuất các kiểu CSS đang hoạt động, ghi tất cả các tệp vào thư mục `,c.jsx(n.code,{children:`./ai-screenshot/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng lặp Tự kết thúc`}),` — tự động dừng tiến trình máy chủ con trong nền ngay khi việc chụp ảnh màn hình hoàn tất thành công để bảo toàn tài nguyên hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignScreenshot`}),` có thể được khởi tạo với tiền tố đường dẫn tệp đầu ra tùy chọn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: string`}),` — (Tùy chọn) Tiền tố đường dẫn tệp đầu ra (mặc định: `,c.jsx(n.code,{children:`'./ai-screenshot/screenshot'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignScreenshot } from '@dxtmisha/scripts'

const capturer = new DesignScreenshot('./ai-screenshot/mockup-preview')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Bắt đầu quá trình chụp ảnh màn hình: tạo cấu trúc thư mục đầu ra, khởi chạy máy chủ phát triển cục bộ và gắn các bộ lắng nghe luồng đầu ra để kích hoạt việc chụp ảnh màn hình.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await capturer.make()
`})}),`
`,c.jsx(n.h4,{id:`makeurl`,children:c.jsx(n.code,{children:`makeUrl`})}),`
`,c.jsx(n.p,{children:`Trích xuất địa chỉ máy chủ cục bộ từ luồng đầu ra của lệnh terminal.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string`}),` — Khối dữ liệu stdout của terminal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.h3,{id:`các-phương-thức--thuộc-tính-được-bảo-vệ-protected`,children:`Các Phương thức & Thuộc tính được Bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReading: boolean`}),` — Cờ bảo vệ để ngăn chặn việc gọi chụp ảnh màn hình chồng chéo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Địa chỉ máy chủ phát triển cục bộ được phát hiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener(): Promise<boolean>`}),` — Trình kích hoạt trình duyệt không đầu giúp chụp ảnh màn hình, mã HTML body và biểu kiểu kiểu CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeServer(): this`}),` — Khởi chạy tiến trình con `,c.jsx(n.code,{children:`npm run dev`}),` trong nền.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mô-tả`,children:`Mô tả`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): DesignScreenshotDescription`}),` — Trả về thể hiện `,c.jsx(n.code,{children:`DesignScreenshotDescription`}),` để AI phân tích siêu dữ liệu.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};