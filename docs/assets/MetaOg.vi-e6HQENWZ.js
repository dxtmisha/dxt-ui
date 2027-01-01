import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/MetaOg - Thẻ meta Open Graph`}),`
`,c.jsx(n.h1,{id:`lớp-metaog`,children:`Lớp MetaOg`}),`
`,c.jsxs(n.p,{children:[`Kế thừa `,c.jsx(n.code,{children:`MetaManager`}),`. Quản lý các thẻ meta giao thức `,c.jsx(n.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` — được mạng xã hội (Facebook, VK, v.v.) sử dụng để tạo bản xem trước liên kết.`]}),`
`,c.jsxs(n.p,{children:[`Sử dụng thuộc tính `,c.jsx(n.code,{children:`property`}),` (không phải `,c.jsx(n.code,{children:`name`}),`) cho các thẻ meta, theo tiêu chuẩn Open Graph.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để quản lý dữ liệu Open Graph, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`new MetaOg()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tính năng:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa`}),` — mở rộng `,c.jsx(n.code,{children:`MetaManager`}),`, sử dụng thuộc tính `,c.jsx(n.code,{children:`property`}),` để quản lý các thẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu chuẩn`}),` — đi kèm với danh sách được định nghĩa sẵn của tất cả các thẻ giao thức `,c.jsx(n.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` chính.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaOg } from '@dxtmisha/functional-basic'

const og = new MetaOg()
`})}),`
`,c.jsx(n.h2,{id:`thẻ-được-hỗ-trợ`,children:`Thẻ được hỗ trợ`}),`
`,c.jsxs(n.p,{children:[`Các phương thức tiện ích hỗ trợ `,c.jsx(n.code,{children:`og:title`}),`, `,c.jsx(n.code,{children:`og:type`}),`, `,c.jsx(n.code,{children:`og:url`}),`, `,c.jsx(n.code,{children:`og:image`}),`, `,c.jsx(n.code,{children:`og:description`}),`, `,c.jsx(n.code,{children:`og:locale`}),`, `,c.jsx(n.code,{children:`og:site_name`}),`. Những thẻ khác trong `,c.jsx(n.code,{children:`MetaOpenGraphTag`}),` có thể được truy cập qua các phương thức kế thừa `,c.jsx(n.code,{children:`get()`}),` và `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsx(n.h2,{id:`getter`,children:`Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — tiêu đề trang cho bản xem trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): MetaOpenGraphType | ''`}),` — loại nội dung (ví dụ: `,c.jsx(n.code,{children:`'website'`}),`, `,c.jsx(n.code,{children:`'article'`}),`); `,c.jsx(n.code,{children:`''`}),` khi chưa đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(): string`}),` — URL chính của trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — URL hình ảnh xem trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — mô tả trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — locale theo định dạng `,c.jsx(n.code,{children:`en_US`}),`, `,c.jsx(n.code,{children:`vi_VN`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — tên website.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`setter`,children:`Setter`}),`
`,c.jsxs(n.p,{children:[`Tất cả setter cập nhật thẻ tương ứng trong DOM và trả về `,c.jsx(n.code,{children:`this`}),` để chuỗi phương thức.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setTitle(title: string): this`})}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(type: MetaOpenGraphType | ''): this`}),` — loại: `,c.jsx(n.code,{children:`'website'`}),`, `,c.jsx(n.code,{children:`'article'`}),`, `,c.jsx(n.code,{children:`'book'`}),`, `,c.jsx(n.code,{children:`'music.song'`}),`, v.v.; `,c.jsx(n.code,{children:`''`}),` xóa giá trị.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setImage(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setDescription(description: string): this`})}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string): this`}),` — định dạng: `,c.jsx(n.code,{children:`'vi_VN'`}),`, `,c.jsx(n.code,{children:`'en_US'`}),`.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setSiteName(siteName: string): this`})}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaOg, MetaOpenGraphType } from '@dxtmisha/functional-basic'

const og = new MetaOg()

og
  .setTitle('Bài viết của tôi')
  .setType(MetaOpenGraphType.article)
  .setUrl('https://example.com/article/1')
  .setImage('https://example.com/images/cover.jpg')
  .setDescription('Mô tả bài viết của tôi')
  .setLocale('vi_VN')
  .setSiteName('Trang web của tôi')

// Cho SSR
const html = og.html()
// '<meta property="og:title" content="Bài viết của tôi">...'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};