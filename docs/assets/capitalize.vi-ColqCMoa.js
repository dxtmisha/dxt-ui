import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/capitalize - Viết hoa chữ cái đầu tiên của một chuỗi`}),`
`,l.jsx(n.h1,{id:`capitalize`,children:l.jsx(n.code,{children:`capitalize`})}),`
`,l.jsx(n.p,{children:`Chuyển đổi ký tự đầu tiên của chuỗi được cung cấp thành chữ hoa trong khi vẫn giữ nguyên trạng thái viết hoa/thường của tất cả các ký tự phía sau. Hoàn toàn đẳng hình (isomorphic), hỗ trợ ngữ cảnh địa phương (locale) và an toàn tuyệt đối với các ký tự thuộc bình diện Unicode mở rộng (astral plane).`}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ ký tự Astral Plane & Emoji`}),` — Xử lý chính xác các ký tự vượt ngoài phạm vi Basic Multilingual Plane (BMP, mã điểm Unicode > `,l.jsx(n.code,{children:`0xFFFF`}),`, bao gồm các cặp đại diện surrogate pairs, bảng chữ cái SMP và biểu tượng cảm xúc emoji), tránh việc cắt đôi byte UTF-16 làm hỏng chuỗi.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Viết hoa theo ngữ cảnh địa phương (Locale-Aware)`}),` — Hỗ trợ chính xác các quy tắc ngữ cảnh ngôn ngữ (ví dụ chữ `,l.jsx(n.code,{children:`'i'`}),` có dấu chấm trong tiếng Thổ Nhĩ Kỳ `,l.jsx(n.code,{children:`'i'`}),` -> `,l.jsx(n.code,{children:`'İ'`}),` thay vì `,l.jsx(n.code,{children:`'I'`}),`) thông qua mã thẻ BCP 47 trực tiếp (ví dụ `,l.jsx(n.code,{children:`'tr-TR'`}),`) hoặc thông qua cài đặt toàn cục lấy từ `,l.jsx(n.code,{children:`Geo.getLocation()`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Bảo toàn kiểu literal trong TypeScript`}),` — Tích hợp kiểu tiện ích `,l.jsx(n.code,{children:`Capitalize<T>`}),` nguyên bản của TypeScript cho các chuỗi cố định (`,l.jsx(n.code,{children:`'user'`}),` -> `,l.jsx(n.code,{children:`'User'`}),`), mang lại khả năng suy luận kiểu và tự động hoàn thiện mã chặt chẽ cho tên sự kiện, lớp CSS hoặc khóa thuộc tính.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Ép kiểu an toàn, chống crash ứng dụng`}),` — Tận dụng `,l.jsx(n.code,{children:`toString()`}),` để chuyển đổi an toàn các kiểu dữ liệu không phải chuỗi, bao gồm số (`,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`-42`}),`), boolean (`,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`true`}),`), `,l.jsx(n.code,{children:`null`}),` và `,l.jsx(n.code,{children:`undefined`}),` mà không phát sinh ngoại lệ runtime.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thuần túy, tất định và tương thích SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào DOM, thực thi với thời gian $O(n)$ và bộ nhớ kết quả $O(n)$ cho chuỗi có độ dài $n$ trên môi trường Node.js, Nitro, Bun và trình duyệt.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: T`}),` — Chuỗi hoặc giá trị đầu vào cần viết hoa ký tự đầu. Nếu bỏ trống hoặc là nullish, chuỗi rỗng sẽ được trả về.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`locale: boolean | string = false`}),` — Nếu là `,l.jsx(n.code,{children:`true`}),`, sử dụng địa phương toàn cục hiện tại từ `,l.jsx(n.code,{children:`Geo.getLocation()`}),`; nếu là một chuỗi, sử dụng chuỗi đó làm thẻ locale BCP 47 cụ thể (ví dụ: `,l.jsx(n.code,{children:`'tr-TR'`}),`).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`T extends string ? Capitalize<T> : string`}),` — Chuỗi với chữ cái đầu tiên đã được viết hoa.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { capitalize, Geo } from '@dxtmisha/functional-basic'

// 1. Viết hoa cơ bản
console.log(capitalize('hello'))     // 'Hello'
console.log(capitalize('helloWorld')) // 'HelloWorld' (giữ nguyên phần còn lại của chuỗi)
console.log(capitalize('A'))          // 'A'
console.log(capitalize(''))           // ''

// 2. Viết hoa theo ngữ cảnh ngôn ngữ (tiếng Thổ Nhĩ Kỳ)
console.log(capitalize('istanbul', false))     // 'Istanbul'
console.log(capitalize('istanbul', 'tr-TR'))   // 'İstanbul'

// Sử dụng locale toàn cục thông qua Geo
Geo.set('tr-TR')
console.log(capitalize('i', true))             // 'İ'

// 3. Ký tự Unicode mở rộng và cặp đại diện (> 0xFFFF)
console.log(capitalize('𐐨abc'))                // '𐐀abc' (chữ Deseret 'ee' -> 'Ee')
console.log(capitalize('🚀rocket'))             // '🚀rocket' (emoji được bảo toàn nguyên vẹn)

// 4. Ép kiểu an toàn cho các giá trị không phải chuỗi
console.log(capitalize(0))                     // '0'
console.log(capitalize(false))                 // 'False'
console.log(capitalize(null))                  // ''
console.log(capitalize(undefined))             // ''

// 5. Suy luận kiểu literal trong TypeScript
const status = capitalize('active' as const)
// Kiểu của status chính xác là 'Active'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};