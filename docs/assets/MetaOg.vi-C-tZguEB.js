import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/MetaOg - Thẻ meta Open Graph`}),`
`,c.jsx(t.h1,{id:`lớp-metaog`,children:`Lớp MetaOg`}),`
`,c.jsxs(t.p,{children:[`Kế thừa `,c.jsx(t.code,{children:`MetaManager`}),`. Quản lý các thẻ meta giao thức `,c.jsx(t.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` — được mạng xã hội (Facebook, VK, v.v.) sử dụng để tạo bản xem trước liên kết.`]}),`
`,c.jsxs(t.p,{children:[`Sử dụng thuộc tính `,c.jsx(t.code,{children:`property`}),` (không phải `,c.jsx(t.code,{children:`name`}),`) cho các thẻ meta, theo tiêu chuẩn Open Graph.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để quản lý dữ liệu Open Graph, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`new MetaOg()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tính năng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kế thừa`}),` — mở rộng `,c.jsx(t.code,{children:`MetaManager`}),`, sử dụng thuộc tính `,c.jsx(t.code,{children:`property`}),` để quản lý các thẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu chuẩn`}),` — đi kèm với danh sách được định nghĩa sẵn của tất cả các thẻ giao thức `,c.jsx(t.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` chính.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaOg } from '@dxtmisha/functional-basic'

const og = new MetaOg()
`})}),`
`,c.jsx(t.h2,{id:`thẻ-được-hỗ-trợ`,children:`Thẻ được hỗ trợ`}),`
`,c.jsxs(t.p,{children:[`Các phương thức tiện ích hỗ trợ `,c.jsx(t.code,{children:`og:title`}),`, `,c.jsx(t.code,{children:`og:type`}),`, `,c.jsx(t.code,{children:`og:url`}),`, `,c.jsx(t.code,{children:`og:image`}),`, `,c.jsx(t.code,{children:`og:description`}),`, `,c.jsx(t.code,{children:`og:locale`}),`, `,c.jsx(t.code,{children:`og:site_name`}),`. Những thẻ khác trong `,c.jsx(t.code,{children:`MetaOpenGraphTag`}),` có thể được truy cập qua các phương thức kế thừa `,c.jsx(t.code,{children:`get()`}),` và `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsx(t.h2,{id:`getter`,children:`Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — tiêu đề trang cho bản xem trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): MetaOpenGraphType | ''`}),` — loại nội dung (ví dụ: `,c.jsx(t.code,{children:`'website'`}),`, `,c.jsx(t.code,{children:`'article'`}),`); `,c.jsx(t.code,{children:`''`}),` khi chưa đặt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(): string`}),` — URL chính của trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — URL hình ảnh xem trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — mô tả trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — locale theo định dạng `,c.jsx(t.code,{children:`en_US`}),`, `,c.jsx(t.code,{children:`vi_VN`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — tên website.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`setter`,children:`Setter`}),`
`,c.jsxs(t.p,{children:[`Tất cả setter cập nhật thẻ tương ứng trong DOM và trả về `,c.jsx(t.code,{children:`this`}),` để chuỗi phương thức.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setTitle(title: string): this`})}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(type: MetaOpenGraphType | ''): this`}),` — loại: `,c.jsx(t.code,{children:`'website'`}),`, `,c.jsx(t.code,{children:`'article'`}),`, `,c.jsx(t.code,{children:`'book'`}),`, `,c.jsx(t.code,{children:`'music.song'`}),`, v.v.; `,c.jsx(t.code,{children:`''`}),` xóa giá trị.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setImage(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setDescription(description: string): this`})}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string): this`}),` — định dạng: `,c.jsx(t.code,{children:`'vi_VN'`}),`, `,c.jsx(t.code,{children:`'en_US'`}),`.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setSiteName(siteName: string): this`})}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaOg, MetaOpenGraphType } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};