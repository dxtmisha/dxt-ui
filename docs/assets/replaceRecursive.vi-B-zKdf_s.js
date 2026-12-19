import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/replaceRecursive - Hợp nhất đệ quy các đối tượng hoặc mảng`}),`
`,c.jsx(n.h1,{id:`replacerecursive`,children:c.jsx(n.code,{children:`replaceRecursive`})}),`
`,c.jsxs(n.p,{children:[`Thực hiện hợp nhất sâu (đệ quy) đối tượng đích với dữ liệu từ một đối tượng hoặc mảng thay thế. Khi bật tham số `,c.jsx(n.code,{children:`isMerge`}),` (mặc định là `,c.jsx(n.code,{children:`true`}),`), các mảng ở cùng khóa sẽ được nối lại và loại bỏ phần tử trùng lặp qua `,c.jsx(n.code,{children:`uniqueArray`}),`; ngược lại, mảng từ `,c.jsx(n.code,{children:`replacement`}),` sẽ ghi đè mảng ban đầu.`]}),`
`,c.jsxs(n.p,{children:[`Tích hợp sẵn cơ chế bảo vệ chống `,c.jsx(n.strong,{children:`Prototype Pollution`}),` thông qua `,c.jsx(n.code,{children:`forOwn`}),` (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), tự động bỏ qua các khóa nguy hiểm (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) trong quá trình duyệt.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo:`}),` Phương thức này chỉ dành riêng cho việc xử lý các đối tượng và mảng thuần túy dạng JSON (chẳng hạn như dữ liệu nhận qua API hoặc tệp cấu hình); các thực thể lớp dựng sẵn (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) và hàm (function) không được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`target?: ObjectItem<I> | null`}),` — Đối tượng đích mà các phần tử sẽ được thay thế hoặc hợp nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: ObjectOrArray<I> | readonly I[] | null`}),` — Đối tượng hoặc mảng (bao gồm cả mảng chỉ đọc `,c.jsx(n.code,{children:`readonly`}),`) chứa các phần tử được trích xuất để thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMerge?: boolean = true`}),` — Cờ hợp nhất các mảng cùng tên không trùng lặp (mặc định là `,c.jsx(n.code,{children:`true`}),`). Nếu là `,c.jsx(n.code,{children:`false`}),`, các mảng từ `,c.jsx(n.code,{children:`replacement`}),` sẽ ghi đè hoàn toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableCopy?: boolean = false`}),` — Vô hiệu hóa sao chép sâu `,c.jsx(n.code,{children:`target`}),` (được dùng nội bộ trong đệ quy để tránh sao chép lặp lại, hoặc dùng bên ngoài khi cập nhật trực tiếp một đối tượng tích lũy cục bộ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<I = unknown>`}),` — Kiểu giá trị của các phần tử.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ObjectItem<I>`}),` — Một đối tượng mới là kết quả hợp nhất mà không làm biến đổi `,c.jsx(n.code,{children:`target`}),` (hoặc chính tham chiếu `,c.jsx(n.code,{children:`target`}),` đã cập nhật nếu `,c.jsx(n.code,{children:`disableCopy`}),` là `,c.jsx(n.code,{children:`true`}),`). Nếu `,c.jsx(n.code,{children:`target`}),` không phải là đối tượng, trả về bản sao của `,c.jsx(n.code,{children:`replacement`}),` (nếu là đối tượng) hoặc `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceRecursive } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};