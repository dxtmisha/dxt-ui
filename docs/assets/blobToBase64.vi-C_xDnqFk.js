import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/blobToBase64 - Chuyển đổi Blob thành Base64`}),`
`,l.jsx(n.h1,{id:`blobtobase64`,children:l.jsx(n.code,{children:`blobToBase64`})}),`
`,l.jsxs(n.p,{children:[`Tiện ích đẳng hình (isomorphic) bất đồng bộ giúp chuyển đổi các đối tượng nhị phân `,l.jsx(n.code,{children:`Blob`}),` hoặc `,l.jsx(n.code,{children:`File`}),` thành chuỗi mã hóa Base64, hỗ trợ cả định dạng Data URL lẫn chuỗi Base64 thô trên cả trình duyệt và máy chủ (SSR).`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Kiến trúc đẳng hình hai cơ chế`}),` — Tự động nhận diện môi trường qua `,l.jsx(n.code,{children:`isDomRuntime()`}),`: sử dụng `,l.jsx(n.code,{children:`FileReader`}),` trên trình duyệt và `,l.jsx(n.code,{children:`Buffer`}),` của Node.js kết hợp `,l.jsx(n.code,{children:`blob.arrayBuffer()`}),` trong môi trường máy chủ/SSR.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Định dạng dữ liệu linh hoạt`}),` — Mặc định tạo Data URL chuẩn RFC 2397 (ví dụ `,l.jsx(n.code,{children:`data:image/png;base64,...`}),`) để gán trực tiếp vào thẻ ảnh `,l.jsx(n.code,{children:`src`}),`, hoặc trả về chuỗi Base64 thuần túy khi truyền `,l.jsx(n.code,{children:`clean = true`}),` phục vụ truyền tải qua JSON API.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xử lý an toàn giá trị rỗng & null`}),` — Trả về `,l.jsx(n.code,{children:`undefined`}),` một cách an toàn cho `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`new Blob([])`}),` rỗng và mảng nhị phân 0 byte mà không gây sập ứng dụng.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Bảo toàn MIME Type`}),` — Giữ nguyên định dạng `,l.jsx(n.code,{children:`blob.type`}),` ban đầu trong chuỗi Data URL được tạo.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ Unicode và dữ liệu nhị phân toàn diện`}),` — Mã hóa chuẩn xác các ký tự UTF-8 (tiếng Việt có dấu, ký tự Cyrillic, CJK, Emoji) cũng như mảng byte nhị phân tùy ý mà không làm sai lệch dữ liệu.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Khả năng chịu lỗi cao`}),` — Đóng gói toàn bộ quá trình đọc trong khối `,l.jsx(n.code,{children:`try...catch`}),`, ngăn ngừa ngoại lệ khi file lỗi hoặc thiếu API môi trường.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`blob?: Blob | null`}),` — Đối tượng `,l.jsx(n.code,{children:`Blob`}),` hoặc `,l.jsx(n.code,{children:`File`}),` cần chuyển đổi. Trả về `,l.jsx(n.code,{children:`undefined`}),` nếu không truyền hoặc rỗng.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`clean: boolean = false`}),` — Nếu `,l.jsx(n.code,{children:`true`}),`, loại bỏ tiền tố sơ đồ Data URL (`,l.jsx(n.code,{children:`data:<mime>;base64,`}),`) và chỉ trả về chuỗi mã hóa Base64.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`Promise<string | undefined>`}),` — Promise chứa chuỗi Base64 / Data URL hoặc `,l.jsx(n.code,{children:`undefined`}),` nếu dữ liệu rỗng hoặc chuyển đổi thất bại.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { blobToBase64 } from '@dxtmisha/functional-basic'

// 1. Tạo liên kết xem trước ảnh cho thẻ src (Data URL)
const fileInput = document.querySelector<HTMLInputElement>('#avatar')
const file = fileInput?.files?.[0]

const previewUrl = await blobToBase64(file)
if (previewUrl) {
// Gán trực tiếp vào <img :src="previewUrl" />
console.log(previewUrl) // 'data:image/png;base64,iVBORw0KGgo...'
}

// 2. Chuỗi Base64 thuần túy gửi lên REST API
const rawBase64 = await blobToBase64(file, true)
if (rawBase64) {
await fetch('/api/upload', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ fileData: rawBase64 })
})
}

// 3. An toàn khi dữ liệu truyền vào là null hoặc undefined
const emptyResult = await blobToBase64(null)
console.log(emptyResult) // undefined
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};