import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/arrFill - Tạo mảng được điền giá trị`}),`
`,l.jsx(t.h1,{id:`arrfill`,children:l.jsx(t.code,{children:`arrFill`})}),`
`,l.jsx(t.p,{children:`Tiện ích hiệu năng cao giúp tạo và trả về một mảng đặc (dense array) với kích thước được chỉ định, chứa toàn bộ các giá trị hoặc tham chiếu giống nhau.`}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Cấp phát bộ nhớ gốc $O(n)$ nhanh chóng`}),` — Tận dụng trực tiếp phương thức `,l.jsx(t.code,{children:`Array(count).fill(value)`}),` của engine JavaScript để cấp phát bộ nhớ liên tục và khởi tạo phần tử tức thì.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đảm bảo mảng đặc (Dense Array)`}),` — Khác với `,l.jsx(t.code,{children:`new Array(count)`}),` tạo mảng thưa chứa các ô trống (holes) bị bỏ qua khi duyệt, `,l.jsx(t.code,{children:`arrFill`}),` tạo mảng đặc với mọi chỉ mục được khởi tạo đầy đủ, đảm bảo duyệt qua được bởi `,l.jsx(t.code,{children:`.map()`}),`, `,l.jsx(t.code,{children:`.filter()`}),`, `,l.jsx(t.code,{children:`.forEach()`}),` và vòng lặp `,l.jsx(t.code,{children:`for...of`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Chia sẻ tham chiếu (Reference Sharing)`}),` — Khi điền các đối tượng phức tạp (đối tượng, mảng, hàm), mọi vị trí trong mảng đều trỏ tới cùng một thể hiện bộ nhớ, giúp tối ưu hóa dung lượng khi tạo skeleton, placeholder hoặc dữ liệu mặc định.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Bảo toàn kiểu TypeScript nghiêm ngặt`}),` — Giữ nguyên tham số kiểu tổng quát `,l.jsx(t.code,{children:`T`}),`, trả về mảng có kiểu rõ ràng `,l.jsx(t.code,{children:`T[]`}),` mà không làm mở rộng kiểu hoặc yêu cầu ép kiểu thủ công.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xử lý an toàn giá trị biên`}),` — Trả về mảng rỗng `,l.jsx(t.code,{children:`[]`}),` khi `,l.jsx(t.code,{children:`count === 0`}),`, và tuân thủ đặc tả ECMAScript khi ném ngoại lệ `,l.jsx(t.code,{children:`RangeError`}),` chuẩn nếu độ dài không hợp lệ (số âm, số thập phân, `,l.jsx(t.code,{children:`NaN`}),`, `,l.jsx(t.code,{children:`Infinity`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào DOM hoặc trình duyệt, an toàn tuyệt đối cho Server-Side Rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Giá trị hoặc tham chiếu đối tượng để điền vào từng phần tử của mảng.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`count: number`}),` — Số lượng phần tử của mảng cần tạo.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`T[]`}),` — Mảng đặc có độ dài `,l.jsx(t.code,{children:`count`}),` chứa giá trị được chỉ định ở mỗi phần tử.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};