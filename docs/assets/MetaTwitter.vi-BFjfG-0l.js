import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/MetaTwitter - Thẻ meta Twitter Card`}),`
`,c.jsx(n.h1,{id:`lớp-metatwitter`,children:`Lớp MetaTwitter`}),`
`,c.jsxs(n.p,{children:[`Kế thừa `,c.jsx(n.code,{children:`MetaManager`}),`. Quản lý các thẻ meta `,c.jsx(n.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` — được Twitter/X sử dụng để tạo thẻ khi chia sẻ liên kết.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để quản lý dữ liệu Twitter Card, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`new MetaTwitter()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tính năng:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa`}),` — mở rộng `,c.jsx(n.code,{children:`MetaManager`}),`, sử dụng thuộc tính `,c.jsx(n.code,{children:`name`}),` tiêu chuẩn để quản lý các thẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu chuẩn`}),` — đi kèm với danh sách được định nghĩa sẵn của tất cả các thẻ giao thức `,c.jsx(n.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` chính.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaTwitter } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()
`})}),`
`,c.jsx(n.h2,{id:`thẻ-được-hỗ-trợ`,children:`Thẻ được hỗ trợ`}),`
`,c.jsxs(n.p,{children:[`Các phương thức tiện ích hỗ trợ `,c.jsx(n.code,{children:`twitter:card`}),`, `,c.jsx(n.code,{children:`twitter:site`}),`, `,c.jsx(n.code,{children:`twitter:creator`}),`, `,c.jsx(n.code,{children:`twitter:url`}),`, `,c.jsx(n.code,{children:`twitter:title`}),`, `,c.jsx(n.code,{children:`twitter:description`}),`, `,c.jsx(n.code,{children:`twitter:image`}),`. Những thẻ khác trong `,c.jsx(n.code,{children:`MetaTwitterTag`}),` có thể được truy cập qua các phương thức kế thừa `,c.jsx(n.code,{children:`get()`}),` và `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsx(n.h2,{id:`getter`,children:`Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCard(): MetaTwitterCard | ''`}),` — loại thẻ (`,c.jsx(n.code,{children:`'summary'`}),`, `,c.jsx(n.code,{children:`'summary_large_image'`}),`, `,c.jsx(n.code,{children:`'app'`}),`, `,c.jsx(n.code,{children:`'player'`}),`); `,c.jsx(n.code,{children:`''`}),` khi chưa đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSite(): string`}),` — @username của tài khoản website hoặc thương hiệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCreator(): string`}),` — @username của tác giả nội dung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(): string`}),` — URL trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — tiêu đề thẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — mô tả thẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — URL hình ảnh.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`setter`,children:`Setter`}),`
`,c.jsxs(n.p,{children:[`Tất cả setter cập nhật thẻ trong DOM và trả về `,c.jsx(n.code,{children:`this`}),` để chuỗi phương thức.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCard(card: MetaTwitterCard | ''): this`}),` — loại thẻ; `,c.jsx(n.code,{children:`''`}),` xóa giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSite(site: string): this`}),` — @username website.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCreator(creator: string): this`}),` — @username tác giả.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setTitle(title: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setDescription(description: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setImage(image: string): this`})}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaTwitter, MetaTwitterCard } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};