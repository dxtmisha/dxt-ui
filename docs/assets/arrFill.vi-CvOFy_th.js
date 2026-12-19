import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/arrFill - Tạo mảng được điền giá trị`}),`
`,l.jsx(n.h1,{id:`arrfill`,children:l.jsx(n.code,{children:`arrFill`})}),`
`,l.jsx(n.p,{children:`Tiện ích hiệu năng cao giúp tạo và trả về một mảng đặc (dense array) với kích thước được chỉ định, chứa toàn bộ các giá trị hoặc tham chiếu giống nhau.`}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Cấp phát bộ nhớ gốc $O(n)$ nhanh chóng`}),` — Tận dụng trực tiếp phương thức `,l.jsx(n.code,{children:`Array(count).fill(value)`}),` của engine JavaScript để cấp phát bộ nhớ liên tục và khởi tạo phần tử tức thì.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đảm bảo mảng đặc (Dense Array)`}),` — Khác với `,l.jsx(n.code,{children:`new Array(count)`}),` tạo mảng thưa chứa các ô trống (holes) bị bỏ qua khi duyệt, `,l.jsx(n.code,{children:`arrFill`}),` tạo mảng đặc với mọi chỉ mục được khởi tạo đầy đủ, đảm bảo duyệt qua được bởi `,l.jsx(n.code,{children:`.map()`}),`, `,l.jsx(n.code,{children:`.filter()`}),`, `,l.jsx(n.code,{children:`.forEach()`}),` và vòng lặp `,l.jsx(n.code,{children:`for...of`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Chia sẻ tham chiếu (Reference Sharing)`}),` — Khi điền các đối tượng phức tạp (đối tượng, mảng, hàm), mọi vị trí trong mảng đều trỏ tới cùng một thể hiện bộ nhớ, giúp tối ưu hóa dung lượng khi tạo skeleton, placeholder hoặc dữ liệu mặc định.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Bảo toàn kiểu TypeScript nghiêm ngặt`}),` — Giữ nguyên tham số kiểu tổng quát `,l.jsx(n.code,{children:`T`}),`, trả về mảng có kiểu rõ ràng `,l.jsx(n.code,{children:`T[]`}),` mà không làm mở rộng kiểu hoặc yêu cầu ép kiểu thủ công.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xử lý an toàn giá trị biên`}),` — Trả về mảng rỗng `,l.jsx(n.code,{children:`[]`}),` khi `,l.jsx(n.code,{children:`count === 0`}),`, và tuân thủ đặc tả ECMAScript khi ném ngoại lệ `,l.jsx(n.code,{children:`RangeError`}),` chuẩn nếu độ dài không hợp lệ (số âm, số thập phân, `,l.jsx(n.code,{children:`NaN`}),`, `,l.jsx(n.code,{children:`Infinity`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào DOM hoặc trình duyệt, an toàn tuyệt đối cho Server-Side Rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Giá trị hoặc tham chiếu đối tượng để điền vào từng phần tử của mảng.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`count: number`}),` — Số lượng phần tử của mảng cần tạo.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`T[]`}),` — Mảng đặc có độ dài `,l.jsx(n.code,{children:`count`}),` chứa giá trị được chỉ định ở mỗi phần tử.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { arrFill } from '@dxtmisha/functional-basic'

// 1. Giá trị nguyên thủy (chuỗi, số, boolean)
const tags = arrFill('badge', 3)
console.log(tags) // ['badge', 'badge', 'badge']

const counters = arrFill(0, 4)
console.log(counters) // [0, 0, 0, 0]

const flags = arrFill(false, 2)
console.log(flags) // [false, false]

// 2. Tạo phần tử giữ chỗ (skeleton loading)
const skeletonItems = arrFill({ loading: true }, 5)
console.log(skeletonItems.length) // 5

// 3. Duyệt mảng đặc so với mảng thưa
const denseArray = arrFill('item', 3)
const mapped = denseArray.map((item, index) => \`\${item}-\${index}\`)
console.log(mapped) // ['item-0', 'item-1', 'item-2']

// 4. Chia sẻ tham chiếu đối tượng
const initialConfig = { theme: 'dark' }
const configList = arrFill(initialConfig, 2)
console.log(configList[0] === configList[1]) // true (cùng một tham chiếu)

// 5. Trường hợp biên
const emptyList = arrFill('none', 0)
console.log(emptyList) // []
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};