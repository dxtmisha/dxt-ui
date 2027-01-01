import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/replaceRecursive - Hợp nhất đệ quy các đối tượng hoặc mảng`}),`
`,c.jsx(t.h1,{id:`replacerecursive`,children:c.jsx(t.code,{children:`replaceRecursive`})}),`
`,c.jsxs(t.p,{children:[`Thực hiện hợp nhất sâu (đệ quy) đối tượng đích với dữ liệu từ một đối tượng hoặc mảng thay thế. Khi bật tham số `,c.jsx(t.code,{children:`isMerge`}),` (mặc định là `,c.jsx(t.code,{children:`true`}),`), các mảng ở cùng khóa sẽ được nối lại và loại bỏ phần tử trùng lặp qua `,c.jsx(t.code,{children:`uniqueArray`}),`; ngược lại, mảng từ `,c.jsx(t.code,{children:`replacement`}),` sẽ ghi đè mảng ban đầu.`]}),`
`,c.jsxs(t.p,{children:[`Tích hợp sẵn cơ chế bảo vệ chống `,c.jsx(t.strong,{children:`Prototype Pollution`}),` thông qua `,c.jsx(t.code,{children:`forOwn`}),` (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), tự động bỏ qua các khóa nguy hiểm (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) trong quá trình duyệt.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo:`}),` Phương thức này chỉ dành riêng cho việc xử lý các đối tượng và mảng thuần túy dạng JSON (chẳng hạn như dữ liệu nhận qua API hoặc tệp cấu hình); các thực thể lớp dựng sẵn (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) và hàm (function) không được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`target?: ObjectItem<I> | null`}),` — Đối tượng đích mà các phần tử sẽ được thay thế hoặc hợp nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: ObjectOrArray<I> | readonly I[] | null`}),` — Đối tượng hoặc mảng (bao gồm cả mảng chỉ đọc `,c.jsx(t.code,{children:`readonly`}),`) chứa các phần tử được trích xuất để thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMerge?: boolean = true`}),` — Cờ hợp nhất các mảng cùng tên không trùng lặp (mặc định là `,c.jsx(t.code,{children:`true`}),`). Nếu là `,c.jsx(t.code,{children:`false`}),`, các mảng từ `,c.jsx(t.code,{children:`replacement`}),` sẽ ghi đè hoàn toàn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableCopy?: boolean = false`}),` — Vô hiệu hóa sao chép sâu `,c.jsx(t.code,{children:`target`}),` (được dùng nội bộ trong đệ quy để tránh sao chép lặp lại, hoặc dùng bên ngoài khi cập nhật trực tiếp một đối tượng tích lũy cục bộ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<I = unknown>`}),` — Kiểu giá trị của các phần tử.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ObjectItem<I>`}),` — Một đối tượng mới là kết quả hợp nhất mà không làm biến đổi `,c.jsx(t.code,{children:`target`}),` (hoặc chính tham chiếu `,c.jsx(t.code,{children:`target`}),` đã cập nhật nếu `,c.jsx(t.code,{children:`disableCopy`}),` là `,c.jsx(t.code,{children:`true`}),`). Nếu `,c.jsx(t.code,{children:`target`}),` không phải là đối tượng, trả về bản sao của `,c.jsx(t.code,{children:`replacement`}),` (nếu là đối tượng) hoặc `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceRecursive } from '@dxtmisha/functional-basic'

const target = { a: [1, 2], b: { x: 1 } }
const source = { a: [2, 3], b: { y: 2 } }

console.log(replaceRecursive(target, source))
// { a: [1, 2, 3], b: { x: 1, y: 2 } }

console.log(replaceRecursive(target, source, false))
// { a: [2, 3], b: { x: 1, y: 2 } }

// Hợp nhất trực tiếp vào bộ tích lũy cục bộ mà không sao chép target
const accumulator: Record<string, unknown> = { count: 1 }
replaceRecursive(accumulator, { active: true }, true, true)
// accumulator -> { count: 1, active: true }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};