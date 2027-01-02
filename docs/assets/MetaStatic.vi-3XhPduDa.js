import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/MetaStatic - Quản lý Meta Tags (Static)`}),`
`,c.jsx(t.h1,{id:`class-metastatic`,children:`Class MetaStatic`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MetaStatic`}),` là `,c.jsx(t.strong,{children:`điểm truy cập tĩnh`}),` để quản lý các thẻ meta của trang, dữ liệu Open Graph (OG) và Twitter Card. Nó hoạt động như một lớp vỏ bọc tĩnh (static wrapper) xung quanh một thực thể `,c.jsx(t.code,{children:`Meta`}),` được quản lý toàn cục, cung cấp một giao diện singleton sạch sẽ để quản lý SEO và chia sẻ mạng xã hội.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh`}),` — Quản lý tiêu đề trang, mô tả và nhiều thứ khác mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý thống nhất`}),` — Tự động đồng bộ hóa tiêu đề và các thông tin khác trên các thẻ meta tiêu chuẩn, OG và Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly trong SSR`}),` — Sử dụng `,c.jsx(t.code,{children:`ServerStorage`}),` để xử lý cách ly thực thể trong quá trình render phía máy chủ (server-side rendering).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent API`}),` — Hỗ trợ kỹ thuật method chaining cho các phương thức thiết lập (setter).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập`,children:`Truy cập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): Meta`}),` — Trả về thực entity `,c.jsx(t.code,{children:`Meta`}),` cơ sở.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOg(): MetaOg`}),` — Lấy thực thể `,c.jsx(t.code,{children:`MetaOg`}),` cho các thao tác Open Graph nâng cao.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwitter(): MetaTwitter`}),` — Lấy thực thể `,c.jsx(t.code,{children:`MetaTwitter`}),` cho các thao tác Twitter Card nâng cao.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lấy-dữ-liệu-getters`,children:`Lấy dữ liệu (Getters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — Lấy tiêu đề trang hiện tại (không bao gồm hậu tố).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — Lấy nội dung thẻ meta description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeywords(): string`}),` — Lấy các từ khóa hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — Lấy URL hình ảnh (từ cài đặt OG).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCanonical(): string`}),` — Lấy URL chuẩn (canonical).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRobots(): MetaRobots`}),` — Lấy chỉ thị robots hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAuthor(): string`}),` — Lấy tên tác giả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — Lấy tên trang web (từ cài đặt OG).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — Lấy mã ngôn ngữ/khu vực (từ cài đặt OG).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thiết-lập-setters`,children:`Thiết lập (Setters)`}),`
`,c.jsxs(t.p,{children:[`Tất cả các phương thức thiết lập đều trả về `,c.jsx(t.code,{children:`typeof MetaStatic`}),` để hỗ trợ method chaining.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(title: string): typeof MetaStatic`}),` — Thiết lập tiêu đề trang và cập nhật tiêu đề OG/Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(description: string): typeof MetaStatic`}),` — Thiết lập thẻ meta description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(keywords: string | string[]): typeof MetaStatic`}),` — Thiết lập từ khóa (chuỗi hoặc mảng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(image: string): typeof MetaStatic`}),` — Thiết lập hình ảnh cho OG và Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(canonical: string): typeof MetaStatic`}),` — Thiết lập URL chuẩn và cập nhật URL cho OG/Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(robots: MetaRobots): typeof MetaStatic`}),` — Thiết lập chỉ thị robots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(author: string): typeof MetaStatic`}),` — Thiết lập thẻ meta author.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(siteName: string): typeof MetaStatic`}),` — Thiết lập tên trang web cho OG và Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string): typeof MetaStatic`}),` — Thiết lập mã ngôn ngữ cho Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix?: string): typeof MetaStatic`}),` — Thiết lập văn bản hậu tố (ví dụ: "My Site"); dấu phân cách `,c.jsx(t.code,{children:`-`}),` được thêm tự động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đầu-ra`,children:`Đầu ra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html(): string`}),` — Tạo ra một chuỗi đầy đủ các thẻ HTML meta cho tất cả các thuộc tính được quản lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`htmlTitle(): string`}),` — Tạo ra chuỗi tiêu đề an toàn với HTML.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MetaStatic`}),` hoạt động như một `,c.jsx(t.strong,{children:`proxy tĩnh`}),`. Tất cả các cuộc gọi phương thức được chuyển tiếp đến một thực thể `,c.jsx(t.code,{children:`Meta`}),` nội bộ được quản lý thông qua `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h3,{id:`cách-ly-yêu-cầu-ssr`,children:`Cách ly yêu cầu (SSR)`}),`
`,c.jsxs(t.p,{children:[`Bằng cách sử dụng `,c.jsx(t.code,{children:`ServerStorage`}),`, `,c.jsx(t.code,{children:`MetaStatic`}),` đảm bảo rằng trong quá trình Render phía máy chủ (SSR), thông tin meta của một yêu cầu không bị rò rỉ sang yêu cầu khác. Mỗi yêu cầu có một bối cảnh cách ly riêng.`]}),`
`,c.jsxs(t.p,{children:[`Điều này yêu cầu cấu hình provider `,c.jsx(t.code,{children:`ServerStorage.init(...)`}),` trả về kho dữ liệu của yêu cầu đang hoạt động. Trong trình duyệt, các lời gọi dùng chung instance của ứng dụng hiện tại. Việc cập nhật `,c.jsx(t.code,{children:`title`}),` qua `,c.jsx(t.code,{children:`getItem().set()`}),` hoặc `,c.jsx(t.code,{children:`getItem().setByList()`}),` cũng giữ tiêu đề và hậu tố nhất quán.`]}),`
`,c.jsx(t.h3,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MetaStatic } from '@dxtmisha/functional-basic';

MetaStatic
  .setSuffix('Cửa hàng trực tuyến của tôi')
  .setTitle('Bộ sưu tập mùa hè')
  .setDescription('Khám phá các sản phẩm mới nhất của chúng tôi.')
  .setImage('https://example.com/cover.jpg')
  .setLocale('vi_VN');

console.log(MetaStatic.getTitle()); // "Bộ sưu tập mùa hè"
document.title; // "Bộ sưu tập mùa hè - Cửa hàng trực tuyến của tôi"
console.log(MetaStatic.htmlTitle()); // "Bộ sưu tập mùa hè - Cửa hàng trực tuyến của tôi"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};