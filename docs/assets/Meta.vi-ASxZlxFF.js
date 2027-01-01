import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Meta - Quản lý thẻ meta SEO`}),`
`,c.jsx(n.h1,{id:`lớp-meta`,children:`Lớp Meta`}),`
`,c.jsxs(n.p,{children:[`Facade thống nhất để quản lý tất cả thẻ meta của tài liệu. Kế thừa `,c.jsx(n.code,{children:`MetaManager`}),` và kết hợp thẻ HTML tiêu chuẩn, Open Graph (`,c.jsx(n.code,{children:`MetaOg`}),`) và Twitter Card (`,c.jsx(n.code,{children:`MetaTwitter`}),`) vào một giao diện duy nhất.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điểm quản lý duy nhất`}),` — một đối tượng quản lý `,c.jsx(n.code,{children:`<title>`}),`, thẻ meta `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`og:*`}),` và `,c.jsx(n.code,{children:`twitter:*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa`}),` — `,c.jsx(n.code,{children:`setTitle`}),`, `,c.jsx(n.code,{children:`setImage`}),`, `,c.jsx(n.code,{children:`setCanonical`}),`, `,c.jsx(n.code,{children:`setSiteName`}),` tự động cập nhật các thẻ tương ứng trong cả ba hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hậu tố tiêu đề`}),` — hỗ trợ tự động thêm tên trang web vào tiêu đề trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích SSR`}),` — `,c.jsx(n.code,{children:`html()`}),` tạo HTML đầy đủ của tất cả thẻ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để tạo một đối tượng quản lý siêu dữ liệu (meta-data), hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`new Meta()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tính năng:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hóa`}),` — hàm khởi tạo tự động khởi tạo registry cho các thẻ HTML tiêu chuẩn, Open Graph và Twitter Card.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp`}),` — ngay lập tức tạo các instance `,c.jsx(n.code,{children:`MetaOg`}),` và `,c.jsx(n.code,{children:`MetaTwitter`}),` nội bộ.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Meta } from '@dxtmisha/functional-basic'

const meta = new Meta()
`})}),`
`,c.jsx(n.h2,{id:`getter`,children:`Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — tiêu đề trang không có hậu tố.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeywords(): string`}),` — thẻ meta `,c.jsx(n.code,{children:`keywords`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — thẻ meta `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — URL hình ảnh từ Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCanonical(): string`}),` — URL chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRobots(): MetaRobots`}),` — thẻ meta `,c.jsx(n.code,{children:`robots`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAuthor(): string`}),` — thẻ meta `,c.jsx(n.code,{children:`author`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — tên website từ Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — locale từ Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOg(): MetaOg`}),` — truy cập trực tiếp instance `,c.jsx(n.code,{children:`MetaOg`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwitter(): MetaTwitter`}),` — truy cập trực tiếp instance `,c.jsx(n.code,{children:`MetaTwitter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức-tạo-html`,children:`Phương thức tạo HTML`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html(): string`}),` — tạo chuỗi HTML đầy đủ của tất cả thẻ meta: tiêu chuẩn + Open Graph + Twitter Card. Dùng cho SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`htmlTitle(): string`}),` — tạo tiêu đề trang.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`setter`,children:`Setter`}),`
`,c.jsxs(n.p,{children:[`All setter trả về `,c.jsx(n.code,{children:`this`}),` để chuỗi phương thức.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(title: string)`}),` — đặt `,c.jsx(n.code,{children:`document.title`}),` (có hậu tố), `,c.jsx(n.code,{children:`og:title`}),` và `,c.jsx(n.code,{children:`twitter:title`}),` đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(keywords: string | string[])`}),` — nhận chuỗi hoặc mảng; mảng tự động nối bằng dấu phẩy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(description: string)`}),` — đặt `,c.jsx(n.code,{children:`<meta name="description">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(image: string)`}),` — đặt `,c.jsx(n.code,{children:`og:image`}),` và `,c.jsx(n.code,{children:`twitter:image`}),` đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(canonical: string)`}),` — đặt `,c.jsx(n.code,{children:`<link rel="canonical" href="...">`}),`, `,c.jsx(n.code,{children:`og:url`}),` và `,c.jsx(n.code,{children:`twitter:url`}),` đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(robots: MetaRobots)`}),` — đặt `,c.jsx(n.code,{children:`<meta name="robots">`}),` (`,c.jsx(n.code,{children:`'index, follow'`}),`, `,c.jsx(n.code,{children:`'noindex, nofollow'`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(author: string)`}),` — đặt `,c.jsx(n.code,{children:`<meta name="author">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(siteName: string)`}),` — đặt `,c.jsx(n.code,{children:`og:site_name`}),` và `,c.jsx(n.code,{children:`twitter:site`}),` đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string)`}),` — đặt `,c.jsx(n.code,{children:`og:locale`}),` (định dạng: `,c.jsx(n.code,{children:`'vi_VN'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix?: string)`}),` — hậu tố tiêu đề. `,c.jsx(n.code,{children:`setTitle('Bài viết')`}),` + `,c.jsx(n.code,{children:`setSuffix('Trang web')`}),` → `,c.jsx(n.code,{children:`'Bài viết - Trang web'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ghi-qua-phương-thức-chung`,children:`Ghi qua phương thức chung`}),`
`,c.jsxs(n.p,{children:[`Các phương thức kế thừa `,c.jsx(n.code,{children:`set()`}),` và `,c.jsx(n.code,{children:`setByList()`}),` cũng dùng `,c.jsx(n.code,{children:`setTitle()`}),` cho trường `,c.jsx(n.code,{children:`title`}),`: truyền tiêu đề gốc chưa thêm hậu tố. Chúng cập nhật văn bản gốc, tiêu đề đầy đủ, Open Graph và Twitter Card. Khi đổi hậu tố sau đó, văn bản tiêu đề mới nhất vẫn được giữ lại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Meta, MetaTag } from '@dxtmisha/functional-basic'

const meta = new Meta().setSuffix('Trang web')
meta.set(MetaTag.title, 'Bài viết')
meta.setByList({ title: 'Bài viết mới' })
meta.getTitle()  // 'Bài viết mới'
meta.htmlTitle() // 'Bài viết mới - Trang web'
`})}),`
`,c.jsx(n.h2,{id:`tạo-html`,children:`Tạo HTML`}),`
`,c.jsx(n.h3,{id:`html-string`,children:c.jsx(n.code,{children:`html(): string`})}),`
`,c.jsx(n.p,{children:`Tạo chuỗi HTML đầy đủ của tất cả thẻ meta: tiêu chuẩn + Open Graph + Twitter Card. Dùng cho SSR.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setTitle('Bài viết').setDescription('Mô tả').setImage('https://example.com/img.jpg')

const html = meta.html()
// <meta name="description" content="Mô tả">
// <meta property="og:title" content="Bài viết">
// <meta property="og:image" content="https://example.com/img.jpg">
// <meta name="twitter:title" content="Bài viết">
// ...
`})}),`
`,c.jsx(n.h3,{id:`htmltitle-string`,children:c.jsx(n.code,{children:`htmlTitle(): string`})}),`
`,c.jsx(n.p,{children:`Tạo tiêu đề hiện tại (bao gồm cả hậu tố).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setSuffix('Trang web của tôi').setTitle('Trang chủ')

meta.htmlTitle() // "Trang chủ - Trang web của tôi"
`})}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Meta, MetaRobots } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};