import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/CookieBlockInstance - Phiên bản trạng thái truy cập Cookie`}),`
`,c.jsx(n.h1,{id:`lớp-cookieblockinstance`,children:`Lớp CookieBlockInstance`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CookieBlockInstance`}),` chịu trách nhiệm quản lý trạng thái truy cập cookie ở cấp độ phiên bản (instance). Nó cung cấp một trạng thái cục bộ để chặn hoặc cho phép các thao tác cookie, điều này rất quan trọng để cách ly các yêu cầu trong Server-Side Rendering (SSR) hoặc khi cần nhiều ngữ cảnh độc lập.`]}),`
`,c.jsxs(n.p,{children:[`Bao gồm tích hợp chặt chẽ với `,c.jsx(n.code,{children:`DataStorage`}),` để lưu trữ trạng thái chặn đáng tin cậy.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dựa trên phiên bản (Instance-Based)`}),` — cho phép tạo các phiên bản riêng biệt với trạng thái chặn của riêng chúng`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp DataStorage`}),` — tự động lưu trữ trạng thái chặn bằng cách sử dụng lớp `,c.jsx(n.code,{children:`DataStorage`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích với SSR`}),` — được thiết kế để hoạt động trơn tru trong môi trường phía máy chủ bằng cách tận dụng mô hình singleton-mỗi-yêu-cầu khi được bao bọc bởi `,c.jsx(n.code,{children:`CookieBlock`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật trạng thái truy cập cookie. Khi đặt thành `,c.jsx(n.code,{children:`true`}),`, chặn tất cả hoạt động ghi cookie trong ngữ cảnh của phiên bản này.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: boolean = true`}),` — trạng thái mới cần thiết lập (mặc định là `,c.jsx(n.code,{children:`true`}),`)`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): boolean`}),` — Trả về trạng thái truy cập cookie hiện tại. `,c.jsx(n.code,{children:`true`}),` nếu cookie bị chặn, `,c.jsx(n.code,{children:`false`}),` nếu ngược lại`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsxs(n.p,{children:[`Mặc dù `,c.jsx(n.code,{children:`CookieBlockInstance`}),` có thể được sử dụng trực tiếp, nhưng thông thường nó được truy cập thông qua lớp bọc tĩnh `,c.jsx(n.code,{children:`CookieBlock`}),`. Tuy nhiên, đối với logic chuyên biệt, bạn có thể khởi tạo nó theo cách thủ công:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const cookieBlock = new CookieBlockInstance()

// Lấy trạng thái hiện tại
console.log(cookieBlock.get()) // false (mặc định)

// Đặt trạng thái thành bị chặn
cookieBlock.set(true)

console.log(cookieBlock.get()) // true
`})}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`sử-dụng-trực-tiếp`,children:`Sử dụng trực tiếp`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`sử-dụng-qua-cookieblock`,children:`Sử dụng qua CookieBlock`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// CookieBlock tự động tạo phiên bản cách ly cho mỗi yêu cầu
CookieBlock.set(true)

// Trạng thái có thể truy cập qua các phương thức tĩnh
if (CookieBlock.get()) {
  console.log('Cookies bị chặn trong ngữ cảnh hiện tại')
}
`})}),`
`,c.jsx(n.h3,{id:`đồng-bộ-hóa-giữa-các-phiên-bản`,children:`Đồng bộ hóa giữa các phiên bản`}),`
`,c.jsxs(n.p,{children:[`Tất cả các phiên bản `,c.jsx(n.code,{children:`CookieBlockInstance`}),` trong cùng một môi trường client đều chia sẻ kho lưu trữ `,c.jsx(n.code,{children:`DataStorage`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const block1 = new CookieBlockInstance()
const block2 = new CookieBlockInstance()

block1.set(true)

console.log(block1.get()) // true
console.log(block2.get()) // true (đã đồng bộ qua DataStorage)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};