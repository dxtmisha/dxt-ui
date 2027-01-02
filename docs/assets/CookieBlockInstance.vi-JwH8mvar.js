import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/CookieBlockInstance - Phiên bản trạng thái truy cập Cookie`}),`
`,c.jsx(t.h1,{id:`lớp-cookieblockinstance`,children:`Lớp CookieBlockInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CookieBlockInstance`}),` chịu trách nhiệm quản lý trạng thái truy cập cookie ở cấp độ phiên bản (instance). Nó cung cấp một trạng thái cục bộ để chặn hoặc cho phép các thao tác cookie, điều này rất quan trọng để cách ly các yêu cầu trong Server-Side Rendering (SSR) hoặc khi cần nhiều ngữ cảnh độc lập.`]}),`
`,c.jsxs(t.p,{children:[`Bao gồm tích hợp chặt chẽ với `,c.jsx(t.code,{children:`DataStorage`}),` để lưu trữ trạng thái chặn đáng tin cậy.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dựa trên phiên bản (Instance-Based)`}),` — cho phép tạo các phiên bản riêng biệt với trạng thái chặn của riêng chúng`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp DataStorage`}),` — tự động lưu trữ trạng thái chặn bằng cách sử dụng lớp `,c.jsx(t.code,{children:`DataStorage`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tương thích với SSR`}),` — được thiết kế để hoạt động trơn tru trong môi trường phía máy chủ bằng cách tận dụng mô hình singleton-mỗi-yêu-cầu khi được bao bọc bởi `,c.jsx(t.code,{children:`CookieBlock`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật trạng thái truy cập cookie. Khi đặt thành `,c.jsx(t.code,{children:`true`}),`, chặn tất cả hoạt động ghi cookie trong ngữ cảnh của phiên bản này.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: boolean = true`}),` — trạng thái mới cần thiết lập (mặc định là `,c.jsx(t.code,{children:`true`}),`)`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): boolean`}),` — Trả về trạng thái truy cập cookie hiện tại. `,c.jsx(t.code,{children:`true`}),` nếu cookie bị chặn, `,c.jsx(t.code,{children:`false`}),` nếu ngược lại`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsxs(t.p,{children:[`Mặc dù `,c.jsx(t.code,{children:`CookieBlockInstance`}),` có thể được sử dụng trực tiếp, nhưng thông thường nó được truy cập thông qua lớp bọc tĩnh `,c.jsx(t.code,{children:`CookieBlock`}),`. Tuy nhiên, đối với logic chuyên biệt, bạn có thể khởi tạo nó theo cách thủ công:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const cookieBlock = new CookieBlockInstance()

// Lấy trạng thái hiện tại
console.log(cookieBlock.get()) // false (mặc định)

// Đặt trạng thái thành bị chặn
cookieBlock.set(true)

console.log(cookieBlock.get()) // true
`})}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`sử-dụng-trực-tiếp`,children:`Sử dụng trực tiếp`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const cookieBlock = new CookieBlockInstance()

// Lấy trạng thái hiện tại
console.log(cookieBlock.get()) // false (mặc định)

// Đặt trạng thái thành bị chặn
cookieBlock.set(true)

console.log(cookieBlock.get()) // true

// Mở chặn
cookieBlock.set(false)

console.log(cookieBlock.get()) // false
`})}),`
`,c.jsx(t.h3,{id:`sử-dụng-qua-cookieblock`,children:`Sử dụng qua CookieBlock`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// CookieBlock tự động tạo phiên bản cách ly cho mỗi yêu cầu
CookieBlock.set(true)

// Trạng thái có thể truy cập qua các phương thức tĩnh
if (CookieBlock.get()) {
  console.log('Cookies bị chặn trong ngữ cảnh hiện tại')
}
`})}),`
`,c.jsx(t.h3,{id:`đồng-bộ-hóa-giữa-các-phiên-bản`,children:`Đồng bộ hóa giữa các phiên bản`}),`
`,c.jsxs(t.p,{children:[`Tất cả các phiên bản `,c.jsx(t.code,{children:`CookieBlockInstance`}),` trong cùng một môi trường client đều chia sẻ kho lưu trữ `,c.jsx(t.code,{children:`DataStorage`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const block1 = new CookieBlockInstance()
const block2 = new CookieBlockInstance()

block1.set(true)

console.log(block1.get()) // true
console.log(block2.get()) // true (đã đồng bộ qua DataStorage)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};