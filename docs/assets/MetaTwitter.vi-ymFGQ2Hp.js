import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/MetaTwitter - Thẻ meta Twitter Card`}),`
`,c.jsx(t.h1,{id:`lớp-metatwitter`,children:`Lớp MetaTwitter`}),`
`,c.jsxs(t.p,{children:[`Kế thừa `,c.jsx(t.code,{children:`MetaManager`}),`. Quản lý các thẻ meta `,c.jsx(t.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` — được Twitter/X sử dụng để tạo thẻ khi chia sẻ liên kết.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để quản lý dữ liệu Twitter Card, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`new MetaTwitter()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tính năng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kế thừa`}),` — mở rộng `,c.jsx(t.code,{children:`MetaManager`}),`, sử dụng thuộc tính `,c.jsx(t.code,{children:`name`}),` tiêu chuẩn để quản lý các thẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu chuẩn`}),` — đi kèm với danh sách được định nghĩa sẵn của tất cả các thẻ giao thức `,c.jsx(t.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` chính.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaTwitter } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()
`})}),`
`,c.jsx(t.h2,{id:`thẻ-được-hỗ-trợ`,children:`Thẻ được hỗ trợ`}),`
`,c.jsxs(t.p,{children:[`Các phương thức tiện ích hỗ trợ `,c.jsx(t.code,{children:`twitter:card`}),`, `,c.jsx(t.code,{children:`twitter:site`}),`, `,c.jsx(t.code,{children:`twitter:creator`}),`, `,c.jsx(t.code,{children:`twitter:url`}),`, `,c.jsx(t.code,{children:`twitter:title`}),`, `,c.jsx(t.code,{children:`twitter:description`}),`, `,c.jsx(t.code,{children:`twitter:image`}),`. Những thẻ khác trong `,c.jsx(t.code,{children:`MetaTwitterTag`}),` có thể được truy cập qua các phương thức kế thừa `,c.jsx(t.code,{children:`get()`}),` và `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsx(t.h2,{id:`getter`,children:`Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCard(): MetaTwitterCard | ''`}),` — loại thẻ (`,c.jsx(t.code,{children:`'summary'`}),`, `,c.jsx(t.code,{children:`'summary_large_image'`}),`, `,c.jsx(t.code,{children:`'app'`}),`, `,c.jsx(t.code,{children:`'player'`}),`); `,c.jsx(t.code,{children:`''`}),` khi chưa đặt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSite(): string`}),` — @username của tài khoản website hoặc thương hiệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCreator(): string`}),` — @username của tác giả nội dung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(): string`}),` — URL trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — tiêu đề thẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — mô tả thẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — URL hình ảnh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`setter`,children:`Setter`}),`
`,c.jsxs(t.p,{children:[`Tất cả setter cập nhật thẻ trong DOM và trả về `,c.jsx(t.code,{children:`this`}),` để chuỗi phương thức.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCard(card: MetaTwitterCard | ''): this`}),` — loại thẻ; `,c.jsx(t.code,{children:`''`}),` xóa giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSite(site: string): this`}),` — @username website.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCreator(creator: string): this`}),` — @username tác giả.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setTitle(title: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setDescription(description: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setImage(image: string): this`})}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaTwitter, MetaTwitterCard } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()

twitter
  .setCard(MetaTwitterCard.summaryLargeImage)
  .setSite('@mycompany')
  .setCreator('@author')
  .setTitle('Tiêu đề bài đăng')
  .setDescription('Mô tả ngắn')
  .setUrl('https://example.com/post/1')
  .setImage('https://example.com/images/preview.jpg')

// Cho SSR
const html = twitter.html()
// '<meta name="twitter:card" content="summary_large_image">...'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};