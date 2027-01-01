import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/2. Mạng xã hội`}),`
`,c.jsx(t.h1,{id:`mạng-xã-hội-kết-nối-và-tích-hợp`,children:`Mạng xã hội: Kết nối và tích hợp`}),`
`,c.jsxs(t.p,{children:[`Gói `,c.jsx(t.code,{children:`@dxtmisha/media`}),` tích hợp một hệ thống con mạng xã hội toàn diện bao gồm hơn 35 nền tảng quốc tế và khu vực phổ biến (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, Discord, YouTube, v.v.). Gói cung cấp các biểu tượng vector SVG thương hiệu chính thức, tiền tố/hậu tố định dạng URL, trích xuất tên người dùng, mặt nạ nhập liệu và khả năng ghi đè biểu tượng tùy chỉnh linh hoạt.`]}),`
`,c.jsx(t.h2,{id:`các-cách-tiếp-cận-kết-nối`,children:`Các cách tiếp cận kết nối`}),`
`,c.jsx(t.p,{children:`Tùy theo yêu cầu của ứng dụng, bạn có thể tích hợp các tài nguyên mạng xã hội theo ba cách:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Từ điển biểu tượng & Đăng ký (`,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`)`]}),` — truy xuất biểu tượng thương hiệu vector qua từ điển `,c.jsx(t.code,{children:`socialIcons`}),` hoặc khởi tạo toàn bộ qua `,c.jsx(t.code,{children:`registerSocialIcons()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Quản lý & Phân tích URL qua `,c.jsx(t.code,{children:`MediaSocial`})]}),` — tự động tạo liên kết hồ sơ chuẩn (`,c.jsx(t.code,{children:`getUrl`}),`) hoặc trích xuất tên người dùng thuần (`,c.jsx(t.code,{children:`getValue`}),`) cho các biểu mẫu và trường nhập liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sổ đăng ký biểu tượng tùy chỉnh`}),` — ghi đè các biểu tượng mặc định hoặc thêm các biểu tượng thương hiệu riêng trên toàn bộ ứng dụng.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`module-socialsts-dxtmishamediasocials`,children:[`Module `,c.jsx(t.code,{children:`socials.ts`}),` (`,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Module `,c.jsx(t.code,{children:`socials.ts`}),` đóng vai trò là nguồn tài nguyên chính của các biểu tượng vector SVG thương hiệu mạng xã hội. Module này cung cấp:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Từ điển `,c.jsx(t.code,{children:`socialIcons`}),` ánh xạ theo các mã enum `,c.jsx(t.code,{children:`InputSocialType`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Hàm khởi tạo hàng loạt `,c.jsx(t.code,{children:`registerSocialIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lưu ý: Các biểu tượng mạng xã hội riêng lẻ không được xuất dưới dạng biến riêng biệt; toàn bộ biểu tượng được truy cập thông qua từ điển `,c.jsx(t.code,{children:`socialIcons`}),` hoặc phương thức của lớp `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(t.h3,{id:`1-hàm-registersocialicons`,children:[`1. Hàm `,c.jsx(t.code,{children:`registerSocialIcons()`})]}),`
`,c.jsxs(t.p,{children:[`Hàm `,c.jsx(t.code,{children:`registerSocialIcons()`}),` tự động đăng ký toàn bộ hơn 35 biểu tượng SVG thương hiệu mặc định từ từ điển `,c.jsx(t.code,{children:`socialIcons`}),` vào sổ đăng ký tĩnh `,c.jsx(t.code,{children:`MediaSocial`}),` chỉ với một lệnh gọi:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { registerSocialIcons } from '@dxtmisha/media/socials'

// Đăng ký toàn bộ biểu tượng mạng xã hội mặc định vào MediaSocial
registerSocialIcons()
`})}),`
`,c.jsxs(t.p,{children:[`Sau khi gọi hàm này, phương thức `,c.jsx(t.code,{children:`MediaSocial.get(code)`}),` sẽ trả về biểu tượng SVG đã đăng ký, được các thành phần biểu mẫu như `,c.jsx(t.code,{children:`D1InputSocial`}),` tự động sử dụng.`]}),`
`,c.jsxs(t.h3,{id:`2-từ-điển-socialicons`,children:[`2. Từ điển `,c.jsx(t.code,{children:`socialIcons`})]}),`
`,c.jsxs(t.p,{children:[`Đối tượng `,c.jsx(t.code,{children:`socialIcons`}),` là một từ điển có kiểu dữ liệu (`,c.jsx(t.code,{children:`InputSocialIcons`}),`), có khóa là các giá trị enum của `,c.jsx(t.code,{children:`InputSocialType`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { socialIcons } from '@dxtmisha/media/socials'
import { InputSocialType } from '@dxtmisha/media'

// Truy cập trực tiếp biểu tượng qua khóa enum
const githubSvg = socialIcons[InputSocialType.github]
const telegramSvg = socialIcons[InputSocialType.telegram]
const linkedinSvg = socialIcons[InputSocialType.linkedin]
`})}),`
`,c.jsx(t.p,{children:`Trong template Vue 3:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <div class="social-links">
    <a href="https://github.com/dxtmisha" target="_blank" v-html="socialIcons['github']" />
    <a href="https://t.me/dxtmisha" target="_blank" v-html="socialIcons['telegram']" />
  </div>
</template>

<script setup lang="ts">
import { socialIcons } from '@dxtmisha/media/socials'
<\/script>
`})}),`
`,c.jsxs(t.h2,{id:`quản-lý-url-với-mediasocial`,children:[`Quản lý URL với `,c.jsx(t.code,{children:`MediaSocial`})]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaSocial`}),` cung cấp các phương thức tiện ích để xây dựng liên kết hồ sơ chuẩn và trích xuất tên người dùng thuần mà không cần viết biểu thức chính quy (Regex).`]}),`
`,c.jsxs(t.h3,{id:`tạo-liên-kết-hồ-sơ-geturl`,children:[`Tạo liên kết hồ sơ (`,c.jsx(t.code,{children:`getUrl`}),`)`]}),`
`,c.jsx(t.p,{children:`Tạo liên kết hồ sơ hợp lệ từ mã mạng xã hội và tên người dùng:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Trả về 'https://github.com/dxtmisha'
const githubUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')

// Trả về 'https://t.me/dxtmisha'
const tgUrl = MediaSocial.getUrl(InputSocialType.telegram, 'dxtmisha')

// Nếu giá trị nhập vào đã có sẵn tiền tố, hàm sẽ trả về nguyên vẹn giá trị đó
const existingUrl = MediaSocial.getUrl(InputSocialType.github, 'https://github.com/dxtmisha')
// Trả về: 'https://github.com/dxtmisha'
`})}),`
`,c.jsxs(t.h3,{id:`trích-xuất-tên-người-dùng-getvalue`,children:[`Trích xuất tên người dùng (`,c.jsx(t.code,{children:`getValue`}),`)`]}),`
`,c.jsx(t.p,{children:`Trích xuất tên người dùng thuần từ một liên kết hồ sơ đầy đủ bằng cách loại bỏ tiền tố và hậu tố:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Trả về 'dxtmisha'
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')

// Trả về 'dxtmisha'
const githubUser = MediaSocial.getValue(InputSocialType.github, 'https://github.com/dxtmisha')
`})}),`
`,c.jsx(t.h2,{id:`đăng-ký-biểu-tượng-mạng-xã-hội-tùy-chỉnh`,children:`Đăng ký biểu tượng mạng xã hội tùy chỉnh`}),`
`,c.jsxs(t.p,{children:[`Nếu dự án yêu cầu kiểu biểu tượng đơn sắc, màu chủ đạo riêng theo thiết kế hoặc thương hiệu đặc biệt, hãy sử dụng `,c.jsx(t.code,{children:`MediaSocial.addIcon`}),` hoặc `,c.jsx(t.code,{children:`MediaSocial.addIcons`}),`:`]}),`
`,c.jsx(t.h3,{id:`thay-thế-một-biểu-tượng-đơn-lẻ`,children:`Thay thế một biểu tượng đơn lẻ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Ghi đè biểu tượng Telegram bằng mã SVG tùy chỉnh
MediaSocial.addIcon(
  InputSocialType.telegram,
  '<svg class="custom-telegram" viewBox="0 0 24 24"><path d="..."/></svg>'
)
`})}),`
`,c.jsx(t.h3,{id:`thay-thế-hàng-loạt`,children:`Thay thế hàng loạt`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

MediaSocial.addIcons({
  [InputSocialType.github]: '<svg class="brand-gh">...</svg>',
  [InputSocialType.x]: '<svg class="brand-x">...</svg>'
})
`})}),`
`,c.jsxs(t.p,{children:[`Sau khi đăng ký, bất kỳ thành phần nào gọi `,c.jsx(t.code,{children:`MediaSocial.get(code)`}),` hoặc sử dụng `,c.jsx(t.code,{children:`D1InputSocial`}),` đều sẽ hiển thị biểu tượng tùy chỉnh ngay lập tức.`]}),`
`,c.jsx(t.h2,{id:`tra-cứu-danh-mục-mạng-xã-hội--siêu-dữ-liệu`,children:`Tra cứu danh mục mạng xã hội & Siêu dữ liệu`}),`
`,c.jsx(t.p,{children:`Bạn có thể truy vấn danh sách tất cả các nền tảng hoặc tra cứu cấu hình chi tiết:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Lấy thông tin cấu hình của một nền tảng
const linkedin = MediaSocial.get(InputSocialType.linkedin)
console.log(linkedin?.name)   // 'LinkedIn'
console.log(linkedin?.prefix) // 'https://www.linkedin.com/in/'
console.log(linkedin?.icon)   // Chuỗi mã SVG vector

// Lấy mảng toàn bộ hơn 35 nền tảng được hỗ trợ
const allSocials = MediaSocial.getList()
`})}),`
`,c.jsx(t.h2,{id:`tích-hợp-với-các-thành-phần-giao-diện-dxt-ui`,children:`Tích hợp với các thành phần giao diện DXT UI`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MediaSocial`}),` hoạt động trơn tru với các thành phần biểu mẫu như `,c.jsx(t.code,{children:`D1InputSocial`}),` trong gói `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <d1-input-social
    v-model="socialHandle"
    :type="InputSocialType.telegram"
    label="Tài khoản Telegram"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { InputSocialType } from '@dxtmisha/media'

const socialHandle = ref('dxtmisha')
<\/script>
`})}),`
`,c.jsx(t.h2,{id:`bảng-tham-chiếu-các-nền-tảng-được-hỗ-trợ`,children:`Bảng tham chiếu các nền tảng được hỗ trợ`}),`
`,c.jsxs(t.p,{children:[`Enum `,c.jsx(t.code,{children:`InputSocialType`}),` định nghĩa hơn 35 nền tảng mạng xã hội:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`GitHub (`,c.jsx(t.code,{children:`github`}),`)`]}),` — `,c.jsx(t.code,{children:`https://github.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Telegram (`,c.jsx(t.code,{children:`telegram`}),`)`]}),` — `,c.jsx(t.code,{children:`https://t.me/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`LinkedIn (`,c.jsx(t.code,{children:`linkedin`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.linkedin.com/in/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`X / Twitter (`,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`twitter`}),`)`]}),` — `,c.jsx(t.code,{children:`https://x.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Discord (`,c.jsx(t.code,{children:`discord`}),`)`]}),` — `,c.jsx(t.code,{children:`https://discord.gg/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`YouTube (`,c.jsx(t.code,{children:`youtube`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.youtube.com/@`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Instagram (`,c.jsx(t.code,{children:`instagram`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.instagram.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Facebook (`,c.jsx(t.code,{children:`facebook`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.facebook.com/`})]}),`
`,c.jsx(t.li,{children:c.jsxs(t.strong,{children:[`WeChat (`,c.jsx(t.code,{children:`wechat`}),`)`]})}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Zalo (`,c.jsx(t.code,{children:`zalo`}),`)`]}),` — `,c.jsx(t.code,{children:`https://zalo.me/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`VK (`,c.jsx(t.code,{children:`vk`}),`)`]}),` — `,c.jsx(t.code,{children:`https://vk.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`TikTok (`,c.jsx(t.code,{children:`tiktok`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.tiktok.com/@`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reddit (`,c.jsx(t.code,{children:`reddit`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.reddit.com/user/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Medium (`,c.jsx(t.code,{children:`medium`}),`)`]}),` — `,c.jsx(t.code,{children:`https://medium.com/@`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};