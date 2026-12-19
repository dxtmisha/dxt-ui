import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/2. Mạng xã hội`}),`
`,c.jsx(n.h1,{id:`mạng-xã-hội-kết-nối-và-tích-hợp`,children:`Mạng xã hội: Kết nối và tích hợp`}),`
`,c.jsxs(n.p,{children:[`Gói `,c.jsx(n.code,{children:`@dxtmisha/media`}),` tích hợp một hệ thống con mạng xã hội toàn diện bao gồm hơn 35 nền tảng quốc tế và khu vực phổ biến (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, Discord, YouTube, v.v.). Gói cung cấp các biểu tượng vector SVG thương hiệu chính thức, tiền tố/hậu tố định dạng URL, trích xuất tên người dùng, mặt nạ nhập liệu và khả năng ghi đè biểu tượng tùy chỉnh linh hoạt.`]}),`
`,c.jsx(n.h2,{id:`các-cách-tiếp-cận-kết-nối`,children:`Các cách tiếp cận kết nối`}),`
`,c.jsx(n.p,{children:`Tùy theo yêu cầu của ứng dụng, bạn có thể tích hợp các tài nguyên mạng xã hội theo ba cách:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Từ điển biểu tượng & Đăng ký (`,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`)`]}),` — truy xuất biểu tượng thương hiệu vector qua từ điển `,c.jsx(n.code,{children:`socialIcons`}),` hoặc khởi tạo toàn bộ qua `,c.jsx(n.code,{children:`registerSocialIcons()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Quản lý & Phân tích URL qua `,c.jsx(n.code,{children:`MediaSocial`})]}),` — tự động tạo liên kết hồ sơ chuẩn (`,c.jsx(n.code,{children:`getUrl`}),`) hoặc trích xuất tên người dùng thuần (`,c.jsx(n.code,{children:`getValue`}),`) cho các biểu mẫu và trường nhập liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sổ đăng ký biểu tượng tùy chỉnh`}),` — ghi đè các biểu tượng mặc định hoặc thêm các biểu tượng thương hiệu riêng trên toàn bộ ứng dụng.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`module-socialsts-dxtmishamediasocials`,children:[`Module `,c.jsx(n.code,{children:`socials.ts`}),` (`,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Module `,c.jsx(n.code,{children:`socials.ts`}),` đóng vai trò là nguồn tài nguyên chính của các biểu tượng vector SVG thương hiệu mạng xã hội. Module này cung cấp:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Từ điển `,c.jsx(n.code,{children:`socialIcons`}),` ánh xạ theo các mã enum `,c.jsx(n.code,{children:`InputSocialType`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Hàm khởi tạo hàng loạt `,c.jsx(n.code,{children:`registerSocialIcons()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lưu ý: Các biểu tượng mạng xã hội riêng lẻ không được xuất dưới dạng biến riêng biệt; toàn bộ biểu tượng được truy cập thông qua từ điển `,c.jsx(n.code,{children:`socialIcons`}),` hoặc phương thức của lớp `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(n.h3,{id:`1-hàm-registersocialicons`,children:[`1. Hàm `,c.jsx(n.code,{children:`registerSocialIcons()`})]}),`
`,c.jsxs(n.p,{children:[`Hàm `,c.jsx(n.code,{children:`registerSocialIcons()`}),` tự động đăng ký toàn bộ hơn 35 biểu tượng SVG thương hiệu mặc định từ từ điển `,c.jsx(n.code,{children:`socialIcons`}),` vào sổ đăng ký tĩnh `,c.jsx(n.code,{children:`MediaSocial`}),` chỉ với một lệnh gọi:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { registerSocialIcons } from '@dxtmisha/media/socials'

// Đăng ký toàn bộ biểu tượng mạng xã hội mặc định vào MediaSocial
registerSocialIcons()
`})}),`
`,c.jsxs(n.p,{children:[`Sau khi gọi hàm này, phương thức `,c.jsx(n.code,{children:`MediaSocial.get(code)`}),` sẽ trả về biểu tượng SVG đã đăng ký, được các thành phần biểu mẫu như `,c.jsx(n.code,{children:`D1InputSocial`}),` tự động sử dụng.`]}),`
`,c.jsxs(n.h3,{id:`2-từ-điển-socialicons`,children:[`2. Từ điển `,c.jsx(n.code,{children:`socialIcons`})]}),`
`,c.jsxs(n.p,{children:[`Đối tượng `,c.jsx(n.code,{children:`socialIcons`}),` là một từ điển có kiểu dữ liệu (`,c.jsx(n.code,{children:`InputSocialIcons`}),`), có khóa là các giá trị enum của `,c.jsx(n.code,{children:`InputSocialType`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { socialIcons } from '@dxtmisha/media/socials'
import { InputSocialType } from '@dxtmisha/media'

// Truy cập trực tiếp biểu tượng qua khóa enum
const githubSvg = socialIcons[InputSocialType.github]
const telegramSvg = socialIcons[InputSocialType.telegram]
const linkedinSvg = socialIcons[InputSocialType.linkedin]
`})}),`
`,c.jsx(n.p,{children:`Trong template Vue 3:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="social-links">
    <a href="https://github.com/dxtmisha" target="_blank" v-html="socialIcons['github']" />
    <a href="https://t.me/dxtmisha" target="_blank" v-html="socialIcons['telegram']" />
  </div>
</template>

<script setup lang="ts">
import { socialIcons } from '@dxtmisha/media/socials'
<\/script>
`})}),`
`,c.jsxs(n.h2,{id:`quản-lý-url-với-mediasocial`,children:[`Quản lý URL với `,c.jsx(n.code,{children:`MediaSocial`})]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocial`}),` cung cấp các phương thức tiện ích để xây dựng liên kết hồ sơ chuẩn và trích xuất tên người dùng thuần mà không cần viết biểu thức chính quy (Regex).`]}),`
`,c.jsxs(n.h3,{id:`tạo-liên-kết-hồ-sơ-geturl`,children:[`Tạo liên kết hồ sơ (`,c.jsx(n.code,{children:`getUrl`}),`)`]}),`
`,c.jsx(n.p,{children:`Tạo liên kết hồ sơ hợp lệ từ mã mạng xã hội và tên người dùng:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Trả về 'https://github.com/dxtmisha'
const githubUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')

// Trả về 'https://t.me/dxtmisha'
const tgUrl = MediaSocial.getUrl(InputSocialType.telegram, 'dxtmisha')

// Nếu giá trị nhập vào đã có sẵn tiền tố, hàm sẽ trả về nguyên vẹn giá trị đó
const existingUrl = MediaSocial.getUrl(InputSocialType.github, 'https://github.com/dxtmisha')
// Trả về: 'https://github.com/dxtmisha'
`})}),`
`,c.jsxs(n.h3,{id:`trích-xuất-tên-người-dùng-getvalue`,children:[`Trích xuất tên người dùng (`,c.jsx(n.code,{children:`getValue`}),`)`]}),`
`,c.jsx(n.p,{children:`Trích xuất tên người dùng thuần từ một liên kết hồ sơ đầy đủ bằng cách loại bỏ tiền tố và hậu tố:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Trả về 'dxtmisha'
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')

// Trả về 'dxtmisha'
const githubUser = MediaSocial.getValue(InputSocialType.github, 'https://github.com/dxtmisha')
`})}),`
`,c.jsx(n.h2,{id:`đăng-ký-biểu-tượng-mạng-xã-hội-tùy-chỉnh`,children:`Đăng ký biểu tượng mạng xã hội tùy chỉnh`}),`
`,c.jsxs(n.p,{children:[`Nếu dự án yêu cầu kiểu biểu tượng đơn sắc, màu chủ đạo riêng theo thiết kế hoặc thương hiệu đặc biệt, hãy sử dụng `,c.jsx(n.code,{children:`MediaSocial.addIcon`}),` hoặc `,c.jsx(n.code,{children:`MediaSocial.addIcons`}),`:`]}),`
`,c.jsx(n.h3,{id:`thay-thế-một-biểu-tượng-đơn-lẻ`,children:`Thay thế một biểu tượng đơn lẻ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Ghi đè biểu tượng Telegram bằng mã SVG tùy chỉnh
MediaSocial.addIcon(
  InputSocialType.telegram,
  '<svg class="custom-telegram" viewBox="0 0 24 24"><path d="..."/></svg>'
)
`})}),`
`,c.jsx(n.h3,{id:`thay-thế-hàng-loạt`,children:`Thay thế hàng loạt`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

MediaSocial.addIcons({
  [InputSocialType.github]: '<svg class="brand-gh">...</svg>',
  [InputSocialType.x]: '<svg class="brand-x">...</svg>'
})
`})}),`
`,c.jsxs(n.p,{children:[`Sau khi đăng ký, bất kỳ thành phần nào gọi `,c.jsx(n.code,{children:`MediaSocial.get(code)`}),` hoặc sử dụng `,c.jsx(n.code,{children:`D1InputSocial`}),` đều sẽ hiển thị biểu tượng tùy chỉnh ngay lập tức.`]}),`
`,c.jsx(n.h2,{id:`tra-cứu-danh-mục-mạng-xã-hội--siêu-dữ-liệu`,children:`Tra cứu danh mục mạng xã hội & Siêu dữ liệu`}),`
`,c.jsx(n.p,{children:`Bạn có thể truy vấn danh sách tất cả các nền tảng hoặc tra cứu cấu hình chi tiết:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Lấy thông tin cấu hình của một nền tảng
const linkedin = MediaSocial.get(InputSocialType.linkedin)
console.log(linkedin?.name)   // 'LinkedIn'
console.log(linkedin?.prefix) // 'https://www.linkedin.com/in/'
console.log(linkedin?.icon)   // Chuỗi mã SVG vector

// Lấy mảng toàn bộ hơn 35 nền tảng được hỗ trợ
const allSocials = MediaSocial.getList()
`})}),`
`,c.jsx(n.h2,{id:`tích-hợp-với-các-thành-phần-giao-diện-dxt-ui`,children:`Tích hợp với các thành phần giao diện DXT UI`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MediaSocial`}),` hoạt động trơn tru với các thành phần biểu mẫu như `,c.jsx(n.code,{children:`D1InputSocial`}),` trong gói `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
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
`,c.jsx(n.h2,{id:`bảng-tham-chiếu-các-nền-tảng-được-hỗ-trợ`,children:`Bảng tham chiếu các nền tảng được hỗ trợ`}),`
`,c.jsxs(n.p,{children:[`Enum `,c.jsx(n.code,{children:`InputSocialType`}),` định nghĩa hơn 35 nền tảng mạng xã hội:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`GitHub (`,c.jsx(n.code,{children:`github`}),`)`]}),` — `,c.jsx(n.code,{children:`https://github.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Telegram (`,c.jsx(n.code,{children:`telegram`}),`)`]}),` — `,c.jsx(n.code,{children:`https://t.me/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`LinkedIn (`,c.jsx(n.code,{children:`linkedin`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.linkedin.com/in/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`X / Twitter (`,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`twitter`}),`)`]}),` — `,c.jsx(n.code,{children:`https://x.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Discord (`,c.jsx(n.code,{children:`discord`}),`)`]}),` — `,c.jsx(n.code,{children:`https://discord.gg/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`YouTube (`,c.jsx(n.code,{children:`youtube`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.youtube.com/@`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Instagram (`,c.jsx(n.code,{children:`instagram`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.instagram.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Facebook (`,c.jsx(n.code,{children:`facebook`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.facebook.com/`})]}),`
`,c.jsx(n.li,{children:c.jsxs(n.strong,{children:[`WeChat (`,c.jsx(n.code,{children:`wechat`}),`)`]})}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Zalo (`,c.jsx(n.code,{children:`zalo`}),`)`]}),` — `,c.jsx(n.code,{children:`https://zalo.me/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`VK (`,c.jsx(n.code,{children:`vk`}),`)`]}),` — `,c.jsx(n.code,{children:`https://vk.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`TikTok (`,c.jsx(n.code,{children:`tiktok`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.tiktok.com/@`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reddit (`,c.jsx(n.code,{children:`reddit`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.reddit.com/user/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Medium (`,c.jsx(n.code,{children:`medium`}),`)`]}),` — `,c.jsx(n.code,{children:`https://medium.com/@`})]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};