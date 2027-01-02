import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/BrowserItem - Quản lý Trình duyệt Không đầu`}),`
`,c.jsx(t.h1,{id:`lớp-browseritem`,children:`Lớp BrowserItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`BrowserItem`}),` là một lớp bọc cấp cao xung quanh `,c.jsx(t.strong,{children:`Puppeteer`}),`, được thiết kế để quản lý các phiên bản trình duyệt Chromium, cấu hình viewport, thực thi script trong ngữ cảnh trình duyệt và chụp ảnh màn hình toàn trang hoặc cắt trang thành nhiều phần.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng đời Tự động`}),` — khởi chạy và quản lý lười biếng một hoặc nhiều phiên bản trình duyệt không đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình Viewport Động`}),` — tự động cấu hình kích thước viewport, tỉ lệ và xử lý các lỗi console khi khởi chạy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình Chụp Linh hoạt`}),` — hỗ trợ chụp toàn bộ trang cuộn hoặc chia trang thành nhiều tệp ảnh lưu tuần tự.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất DOM & Kiểu dáng`}),` — cung cấp các phương thức trực tiếp để lấy mã nguồn HTML thô, biểu kiểu CSS đang hoạt động hoặc thông số kích thước trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi An toàn trong Sandbox`}),` — thực thi các hàm callback an toàn trong ngữ cảnh cửa sổ trình duyệt đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`BrowserItem`}),` được khởi tạo bằng một URL đích và một đối tượng cấu hình tùy chọn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string`}),` — URL trang web cần tải và chụp ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ScreenshotOptions`}),` — (Tùy chọn) Kích thước viewport, định dạng, chất lượng và thời gian chờ.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BrowserItem } from '@dxtmisha/scripts'

const browserItem = new BrowserItem('http://localhost:5173', {
  width: 1280,
  height: 800,
  format: 'png',
  fullPage: true
})
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`getters`,children:`Getters`}),`
`,c.jsx(t.h3,{id:`getters-cấu-hình`,children:`Getters Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args: string[]`}),` — Các đối số khởi chạy trình duyệt của Puppeteer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`waitUntil: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Điều kiện hoàn thành việc tải trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout: number`}),` — Thời gian chờ tối đa khi tải trang (ms).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: 'png' | 'jpeg' | 'webp'`}),` — Định dạng hình ảnh đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: number`}),` — Chiều rộng viewport.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Chiều cao viewport.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality: number`}),` — Chất lượng ảnh chụp (0-100) dành cho định dạng JPEG/WebP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullPage: boolean`}),` — Trạng thái chụp toàn bộ trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableAnimations: boolean`}),` — Tắt hoạt ảnh và chuyển tiếp CSS trên trang (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — Phần mở rộng tệp tương ứng (ví dụ: `,c.jsx(t.code,{children:`".png"`}),`, `,c.jsx(t.code,{children:`".jpg"`}),`).`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`quản-lý-vòng-đời`,children:`Quản lý Vòng đời`}),`
`,c.jsx(t.h4,{id:`getbrowser`,children:c.jsx(t.code,{children:`getBrowser`})}),`
`,c.jsx(t.p,{children:`Khởi tạo lười biếng và trả về đối tượng trình duyệt Puppeteer.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<Browser>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const browser = await browserItem.getBrowser()
`})}),`
`,c.jsx(t.h4,{id:`getpage`,children:c.jsx(t.code,{children:`getPage`})}),`
`,c.jsx(t.p,{children:`Tạo mới hoặc trả về đối tượng trang trình duyệt, cấu hình kích thước viewport và gắn các trình lắng nghe ghi log lỗi console.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<Page>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const page = await browserItem.getPage()
`})}),`
`,c.jsx(t.h4,{id:`getresponse`,children:c.jsx(t.code,{children:`getResponse`})}),`
`,c.jsxs(t.p,{children:[`Điều hướng trang đến URL đích với các cấu hình `,c.jsx(t.code,{children:`waitUntil`}),` và `,c.jsx(t.code,{children:`timeout`}),` tương ứng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<HTTPResponse | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const response = await browserItem.getResponse()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`chụp-ảnh--hành-động`,children:`Chụp ảnh & Hành động`}),`
`,c.jsx(t.h4,{id:`screenshot`,children:c.jsx(t.code,{children:`screenshot`})}),`
`,c.jsx(t.p,{children:`Kích hoạt quy trình chụp ảnh màn hình và lưu vào đường dẫn được chỉ định. Tự động chọn giữa chụp toàn trang hoặc cắt lát trang dựa trên cấu hình.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputPath: string`}),` — Đường dẫn lưu tệp hình ảnh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await browserItem.screenshot('./dist/screenshots/homepage')
`})}),`
`,c.jsx(t.h4,{id:`evaluate`,children:c.jsx(t.code,{children:`evaluate`})}),`
`,c.jsx(t.p,{children:`Thực thi một hàm tùy chỉnh bên trong ngữ cảnh trang trình duyệt.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pageFunction: Func | string`}),` — Đoạn mã hoặc hàm cần thực thi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...args: Params`}),` — Các đối số bổ sung truyền vào hàm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<Awaited<ReturnType<Func>> | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const title = await browserItem.evaluate(() => document.title)
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`tiện-ích`,children:`Tiện ích`}),`
`,c.jsx(t.h3,{id:`trích-xuất-dom`,children:`Trích xuất DOM`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDom(): Promise<string>`}),` — Lấy toàn bộ nội dung HTML của tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(): Promise<string>`}),` — Lấy mã nguồn HTML bên trong thẻ `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): Promise<string>`}),` — Trích xuất và hợp nhất tất cả quy tắc CSS đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetrics(): Promise<ScreenshotMetrics>`}),` — Đọc tổng chiều rộng và chiều cao có thể cuộn của trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<this>`}),` — Khởi động lại trạng thái của trang, kích thước mét và phản hồi.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`screenshotoptions`,children:`ScreenshotOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Cấu hình cờ Chromium tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Điều kiện dừng để hoàn tất tải trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — Thời gian chờ tối đa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format?: 'png' | 'jpeg' | 'webp'`}),` — Định dạng hình ảnh đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width?: number`}),` — Chiều rộng viewport ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height?: number`}),` — Chiều cao viewport ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality?: number`}),` — Chất lượng nén hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullPage?: boolean`}),` — Chế độ chụp toàn trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableAnimations?: boolean`}),` — Tắt hoạt ảnh và chuyển tiếp CSS qua `,c.jsx(t.code,{children:`evaluateOnNewDocument`}),` (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};