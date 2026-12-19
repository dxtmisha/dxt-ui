import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/BrowserItem - Quản lý Trình duyệt Không đầu`}),`
`,c.jsx(n.h1,{id:`lớp-browseritem`,children:`Lớp BrowserItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`BrowserItem`}),` là một lớp bọc cấp cao xung quanh `,c.jsx(n.strong,{children:`Puppeteer`}),`, được thiết kế để quản lý các phiên bản trình duyệt Chromium, cấu hình viewport, thực thi script trong ngữ cảnh trình duyệt và chụp ảnh màn hình toàn trang hoặc cắt trang thành nhiều phần.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng đời Tự động`}),` — khởi chạy và quản lý lười biếng một hoặc nhiều phiên bản trình duyệt không đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình Viewport Động`}),` — tự động cấu hình kích thước viewport, tỉ lệ và xử lý các lỗi console khi khởi chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy trình Chụp Linh hoạt`}),` — hỗ trợ chụp toàn bộ trang cuộn hoặc chia trang thành nhiều tệp ảnh lưu tuần tự.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất DOM & Kiểu dáng`}),` — cung cấp các phương thức trực tiếp để lấy mã nguồn HTML thô, biểu kiểu CSS đang hoạt động hoặc thông số kích thước trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi An toàn trong Sandbox`}),` — thực thi các hàm callback an toàn trong ngữ cảnh cửa sổ trình duyệt đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`BrowserItem`}),` được khởi tạo bằng một URL đích và một đối tượng cấu hình tùy chọn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string`}),` — URL trang web cần tải và chụp ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ScreenshotOptions`}),` — (Tùy chọn) Kích thước viewport, định dạng, chất lượng và thời gian chờ.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BrowserItem } from '@dxtmisha/scripts'

const browserItem = new BrowserItem('http://localhost:5173', {
  width: 1280,
  height: 800,
  format: 'png',
  fullPage: true
})
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`getters`,children:`Getters`}),`
`,c.jsx(n.h3,{id:`getters-cấu-hình`,children:`Getters Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args: string[]`}),` — Các đối số khởi chạy trình duyệt của Puppeteer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`waitUntil: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Điều kiện hoàn thành việc tải trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout: number`}),` — Thời gian chờ tối đa khi tải trang (ms).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: 'png' | 'jpeg' | 'webp'`}),` — Định dạng hình ảnh đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: number`}),` — Chiều rộng viewport.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — Chiều cao viewport.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality: number`}),` — Chất lượng ảnh chụp (0-100) dành cho định dạng JPEG/WebP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullPage: boolean`}),` — Trạng thái chụp toàn bộ trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableAnimations: boolean`}),` — Tắt hoạt ảnh và chuyển tiếp CSS trên trang (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — Phần mở rộng tệp tương ứng (ví dụ: `,c.jsx(n.code,{children:`".png"`}),`, `,c.jsx(n.code,{children:`".jpg"`}),`).`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý-vòng-đời`,children:`Quản lý Vòng đời`}),`
`,c.jsx(n.h4,{id:`getbrowser`,children:c.jsx(n.code,{children:`getBrowser`})}),`
`,c.jsx(n.p,{children:`Khởi tạo lười biếng và trả về đối tượng trình duyệt Puppeteer.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<Browser>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const browser = await browserItem.getBrowser()
`})}),`
`,c.jsx(n.h4,{id:`getpage`,children:c.jsx(n.code,{children:`getPage`})}),`
`,c.jsx(n.p,{children:`Tạo mới hoặc trả về đối tượng trang trình duyệt, cấu hình kích thước viewport và gắn các trình lắng nghe ghi log lỗi console.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<Page>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const page = await browserItem.getPage()
`})}),`
`,c.jsx(n.h4,{id:`getresponse`,children:c.jsx(n.code,{children:`getResponse`})}),`
`,c.jsxs(n.p,{children:[`Điều hướng trang đến URL đích với các cấu hình `,c.jsx(n.code,{children:`waitUntil`}),` và `,c.jsx(n.code,{children:`timeout`}),` tương ứng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<HTTPResponse | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const response = await browserItem.getResponse()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`chụp-ảnh--hành-động`,children:`Chụp ảnh & Hành động`}),`
`,c.jsx(n.h4,{id:`screenshot`,children:c.jsx(n.code,{children:`screenshot`})}),`
`,c.jsx(n.p,{children:`Kích hoạt quy trình chụp ảnh màn hình và lưu vào đường dẫn được chỉ định. Tự động chọn giữa chụp toàn trang hoặc cắt lát trang dựa trên cấu hình.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputPath: string`}),` — Đường dẫn lưu tệp hình ảnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await browserItem.screenshot('./dist/screenshots/homepage')
`})}),`
`,c.jsx(n.h4,{id:`evaluate`,children:c.jsx(n.code,{children:`evaluate`})}),`
`,c.jsx(n.p,{children:`Thực thi một hàm tùy chỉnh bên trong ngữ cảnh trang trình duyệt.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pageFunction: Func | string`}),` — Đoạn mã hoặc hàm cần thực thi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...args: Params`}),` — Các đối số bổ sung truyền vào hàm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<Awaited<ReturnType<Func>> | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const title = await browserItem.evaluate(() => document.title)
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`tiện-ích`,children:`Tiện ích`}),`
`,c.jsx(n.h3,{id:`trích-xuất-dom`,children:`Trích xuất DOM`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDom(): Promise<string>`}),` — Lấy toàn bộ nội dung HTML của tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(): Promise<string>`}),` — Lấy mã nguồn HTML bên trong thẻ `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): Promise<string>`}),` — Trích xuất và hợp nhất tất cả quy tắc CSS đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetrics(): Promise<ScreenshotMetrics>`}),` — Đọc tổng chiều rộng và chiều cao có thể cuộn của trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<this>`}),` — Khởi động lại trạng thái của trang, kích thước mét và phản hồi.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`screenshotoptions`,children:`ScreenshotOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Cấu hình cờ Chromium tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Điều kiện dừng để hoàn tất tải trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — Thời gian chờ tối đa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format?: 'png' | 'jpeg' | 'webp'`}),` — Định dạng hình ảnh đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width?: number`}),` — Chiều rộng viewport ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height?: number`}),` — Chiều cao viewport ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality?: number`}),` — Chất lượng nén hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullPage?: boolean`}),` — Chế độ chụp toàn trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableAnimations?: boolean`}),` — Tắt hoạt ảnh và chuyển tiếp CSS qua `,c.jsx(n.code,{children:`evaluateOnNewDocument`}),` (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};