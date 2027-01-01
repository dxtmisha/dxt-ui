import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Meta - Quản lý thẻ meta SEO`}),`
`,c.jsx(t.h1,{id:`lớp-meta`,children:`Lớp Meta`}),`
`,c.jsxs(t.p,{children:[`Facade thống nhất để quản lý tất cả thẻ meta của tài liệu. Kế thừa `,c.jsx(t.code,{children:`MetaManager`}),` và kết hợp thẻ HTML tiêu chuẩn, Open Graph (`,c.jsx(t.code,{children:`MetaOg`}),`) và Twitter Card (`,c.jsx(t.code,{children:`MetaTwitter`}),`) vào một giao diện duy nhất.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điểm quản lý duy nhất`}),` — một đối tượng quản lý `,c.jsx(t.code,{children:`<title>`}),`, thẻ meta `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`og:*`}),` và `,c.jsx(t.code,{children:`twitter:*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa`}),` — `,c.jsx(t.code,{children:`setTitle`}),`, `,c.jsx(t.code,{children:`setImage`}),`, `,c.jsx(t.code,{children:`setCanonical`}),`, `,c.jsx(t.code,{children:`setSiteName`}),` tự động cập nhật các thẻ tương ứng trong cả ba hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hậu tố tiêu đề`}),` — hỗ trợ tự động thêm tên trang web vào tiêu đề trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tương thích SSR`}),` — `,c.jsx(t.code,{children:`html()`}),` tạo HTML đầy đủ của tất cả thẻ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để tạo một đối tượng quản lý siêu dữ liệu (meta-data), hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`new Meta()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tính năng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động hóa`}),` — hàm khởi tạo tự động khởi tạo registry cho các thẻ HTML tiêu chuẩn, Open Graph và Twitter Card.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp`}),` — ngay lập tức tạo các instance `,c.jsx(t.code,{children:`MetaOg`}),` và `,c.jsx(t.code,{children:`MetaTwitter`}),` nội bộ.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Meta } from '@dxtmisha/functional-basic'

const meta = new Meta()
`})}),`
`,c.jsx(t.h2,{id:`getter`,children:`Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — tiêu đề trang không có hậu tố.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeywords(): string`}),` — thẻ meta `,c.jsx(t.code,{children:`keywords`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — thẻ meta `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — URL hình ảnh từ Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCanonical(): string`}),` — URL chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRobots(): MetaRobots`}),` — thẻ meta `,c.jsx(t.code,{children:`robots`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAuthor(): string`}),` — thẻ meta `,c.jsx(t.code,{children:`author`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — tên website từ Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — locale từ Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOg(): MetaOg`}),` — truy cập trực tiếp instance `,c.jsx(t.code,{children:`MetaOg`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwitter(): MetaTwitter`}),` — truy cập trực tiếp instance `,c.jsx(t.code,{children:`MetaTwitter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức-tạo-html`,children:`Phương thức tạo HTML`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html(): string`}),` — tạo chuỗi HTML đầy đủ của tất cả thẻ meta: tiêu chuẩn + Open Graph + Twitter Card. Dùng cho SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`htmlTitle(): string`}),` — tạo tiêu đề trang.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`setter`,children:`Setter`}),`
`,c.jsxs(t.p,{children:[`All setter trả về `,c.jsx(t.code,{children:`this`}),` để chuỗi phương thức.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(title: string)`}),` — đặt `,c.jsx(t.code,{children:`document.title`}),` (có hậu tố), `,c.jsx(t.code,{children:`og:title`}),` và `,c.jsx(t.code,{children:`twitter:title`}),` đồng thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(keywords: string | string[])`}),` — nhận chuỗi hoặc mảng; mảng tự động nối bằng dấu phẩy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(description: string)`}),` — đặt `,c.jsx(t.code,{children:`<meta name="description">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(image: string)`}),` — đặt `,c.jsx(t.code,{children:`og:image`}),` và `,c.jsx(t.code,{children:`twitter:image`}),` đồng thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(canonical: string)`}),` — đặt `,c.jsx(t.code,{children:`<link rel="canonical" href="...">`}),`, `,c.jsx(t.code,{children:`og:url`}),` và `,c.jsx(t.code,{children:`twitter:url`}),` đồng thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(robots: MetaRobots)`}),` — đặt `,c.jsx(t.code,{children:`<meta name="robots">`}),` (`,c.jsx(t.code,{children:`'index, follow'`}),`, `,c.jsx(t.code,{children:`'noindex, nofollow'`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(author: string)`}),` — đặt `,c.jsx(t.code,{children:`<meta name="author">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(siteName: string)`}),` — đặt `,c.jsx(t.code,{children:`og:site_name`}),` và `,c.jsx(t.code,{children:`twitter:site`}),` đồng thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string)`}),` — đặt `,c.jsx(t.code,{children:`og:locale`}),` (định dạng: `,c.jsx(t.code,{children:`'vi_VN'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix?: string)`}),` — hậu tố tiêu đề. `,c.jsx(t.code,{children:`setTitle('Bài viết')`}),` + `,c.jsx(t.code,{children:`setSuffix('Trang web')`}),` → `,c.jsx(t.code,{children:`'Bài viết - Trang web'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ghi-qua-phương-thức-chung`,children:`Ghi qua phương thức chung`}),`
`,c.jsxs(t.p,{children:[`Các phương thức kế thừa `,c.jsx(t.code,{children:`set()`}),` và `,c.jsx(t.code,{children:`setByList()`}),` cũng dùng `,c.jsx(t.code,{children:`setTitle()`}),` cho trường `,c.jsx(t.code,{children:`title`}),`: truyền tiêu đề gốc chưa thêm hậu tố. Chúng cập nhật văn bản gốc, tiêu đề đầy đủ, Open Graph và Twitter Card. Khi đổi hậu tố sau đó, văn bản tiêu đề mới nhất vẫn được giữ lại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Meta, MetaTag } from '@dxtmisha/functional-basic'

const meta = new Meta().setSuffix('Trang web')
meta.set(MetaTag.title, 'Bài viết')
meta.setByList({ title: 'Bài viết mới' })
meta.getTitle()  // 'Bài viết mới'
meta.htmlTitle() // 'Bài viết mới - Trang web'
`})}),`
`,c.jsx(t.h2,{id:`tạo-html`,children:`Tạo HTML`}),`
`,c.jsx(t.h3,{id:`html-string`,children:c.jsx(t.code,{children:`html(): string`})}),`
`,c.jsx(t.p,{children:`Tạo chuỗi HTML đầy đủ của tất cả thẻ meta: tiêu chuẩn + Open Graph + Twitter Card. Dùng cho SSR.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setTitle('Bài viết').setDescription('Mô tả').setImage('https://example.com/img.jpg')

const html = meta.html()
// <meta name="description" content="Mô tả">
// <meta property="og:title" content="Bài viết">
// <meta property="og:image" content="https://example.com/img.jpg">
// <meta name="twitter:title" content="Bài viết">
// ...
`})}),`
`,c.jsx(t.h3,{id:`htmltitle-string`,children:c.jsx(t.code,{children:`htmlTitle(): string`})}),`
`,c.jsx(t.p,{children:`Tạo tiêu đề hiện tại (bao gồm cả hậu tố).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setSuffix('Trang web của tôi').setTitle('Trang chủ')

meta.htmlTitle() // "Trang chủ - Trang web của tôi"
`})}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Meta, MetaRobots } from '@dxtmisha/functional-basic'

const meta = new Meta()
meta.setSuffix('Trang web của tôi')

meta
  .setTitle('Cách sử dụng Vue 3')
  .setDescription('Hướng dẫn toàn diện về Vue 3')
  .setKeywords(['vue', 'javascript', 'typescript'])
  .setImage('https://example.com/images/vue.jpg')
  .setCanonical('https://example.com/articles/vue-3')
  .setRobots(MetaRobots.indexFollow)
  .setAuthor('Nguyễn Văn An')
  .setSiteName('Trang web của tôi')
  .setLocale('vi_VN')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};