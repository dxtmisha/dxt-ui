import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/forEach - Lặp qua tập hợp (Array, Object, Map, Set)`}),`
`,c.jsx(t.h1,{id:`foreach`,children:c.jsx(t.code,{children:`forEach`})}),`
`,c.jsxs(t.p,{children:[`Hàm thực hiện chức năng được chỉ định một lần cho mỗi phần tử trong tập hợp (`,c.jsx(t.code,{children:`Array`}),`, `,c.jsx(t.code,{children:`Object`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) và trả về một mảng chứa kết quả thực thi hàm (bỏ qua các giá trị `,c.jsx(t.code,{children:`undefined`}),` trừ khi `,c.jsx(t.code,{children:`saveUndefined`}),` là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: D`}),` — Đối tượng hoặc tập hợp để lặp (`,c.jsx(t.code,{children:`D extends ForEachData<T> = readonly T[] | Record<string, T> | Map<unknown, T> | Set<T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (item: T, key: K, collection: D) => R`}),` — Một hàm callback được thực thi cho mỗi phần tử (`,c.jsx(t.code,{children:`key`}),` có kiểu `,c.jsx(t.code,{children:`number`}),` cho mảng, `,c.jsx(t.code,{children:`string`}),` cho đối tượng, `,c.jsx(t.code,{children:`K`}),` cho `,c.jsx(t.code,{children:`Map`}),`, và `,c.jsx(t.code,{children:`S`}),` cho `,c.jsx(t.code,{children:`Set`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveUndefined?: S`}),` — Nếu `,c.jsx(t.code,{children:`true`}),`, hàm sẽ giữ lại các giá trị `,c.jsx(t.code,{children:`undefined`}),` trong mảng kết quả (mặc định sẽ bị lọc bỏ).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ForEachReturn<R, S>`}),` (`,c.jsx(t.code,{children:`(S extends true ? R : Exclude<R, undefined>)[]`}),`) — một mảng với kết quả thực thi hàm. Khi `,c.jsx(t.code,{children:`saveUndefined: false`}),` (hoặc mặc định), kiểu dữ liệu tự động loại trừ `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`Exclude<R, undefined>[]`}),`). Khi `,c.jsx(t.code,{children:`saveUndefined: true`}),`, kiểu trả về giữ lại `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`(R | undefined)[]`}),`).`]}),`
`,c.jsx(t.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsx(t.p,{children:`Hàm này là một công cụ vạn năng để lặp, biến đổi và lọc nhiều cấu trúc dữ liệu khác nhau cùng một lúc trong một lượt duyệt duy nhất O(N).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tính năng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ tập hợp đa dạng`}),` — hoạt động trực tiếp với `,c.jsx(t.code,{children:`Array`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),` và các đối tượng từ điển (`,c.jsx(t.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập kết quả (filterMap / compactMap)`}),` — khác với `,c.jsx(t.code,{children:`Array.prototype.forEach`}),` tiêu chuẩn, hàm này thu thập các giá trị trả về vào một mảng mới tương tự `,c.jsx(t.code,{children:`map`}),`, nhưng không tạo các mảng phân bổ trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc thông minh undefined`}),` — theo mặc định, tất cả các giá trị `,c.jsx(t.code,{children:`undefined`}),` (ví dụ: nếu callback không trả về gì hoặc trả về `,c.jsx(t.code,{children:`undefined`}),`) sẽ bị lọc bỏ khỏi mảng kết quả, và kiểu dữ liệu trả về được thu hẹp về `,c.jsx(t.code,{children:`Exclude<R, undefined>[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham số saveUndefined`}),` — nếu truyền `,c.jsx(t.code,{children:`true`}),` làm đối số thứ ba, mảng sẽ giữ lại tất cả các kết quả, bao gồm cả `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp đồng đối số thống nhất`}),` — tất cả các hàm callback đều nhận `,c.jsx(t.code,{children:`(item, key, collection)`}),`. Đối với `,c.jsx(t.code,{children:`Set`}),`, phần tử chính nó được truyền làm khóa (`,c.jsx(t.code,{children:`item`}),`), hoàn toàn ăn khớp với tiêu chuẩn ECMAScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chống biến đổi độ dài`}),` — đối với mảng, độ dài được lưu vào biến trước vòng lặp, ngăn ngừa việc lặp vô hạn nếu các phần tử được thêm vào trong quá trình lặp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn đối tượng`}),` — duyệt qua các thuộc tính đối tượng bằng `,c.jsx(t.code,{children:`for...in`}),` kết hợp kiểm tra `,c.jsx(t.code,{children:`Object.hasOwn`}),`, loại bỏ các thuộc tính kế thừa từ prototype và tránh tạo mảng khóa tạm thời.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { forEach } from '@dxtmisha/functional-basic'

// 1. Mảng (Array)
const numbers = [1, 2, 3, 4]
const evens = forEach(numbers, item => (item % 2 === 0 ? item * 10 : undefined))
// [20, 40]

// 2. Đối tượng (Object / Record)
const user = { name: 'Alice', role: 'admin', age: 25 }
const pairs = forEach(user, (value, key) => \`\${key}=\${value}\`)
// ['name=Alice', 'role=admin', 'age=25']

// 3. Bản đồ (Map)
const map = new Map([['first', 10], ['second', 20]])
const mapResults = forEach(map, (value, key) => \`\${key}:\${value}\`)
// ['first:10', 'second:20']

// 4. Tập hợp (Set)
const set = new Set(['apple', 'banana'])
const setUpper = forEach(set, item => item.toUpperCase())
// ['APPLE', 'BANANA']

// 5. Giữ lại undefined (saveUndefined: true)
const withUndefined = forEach([1, 2, 3], item => (item % 2 === 0 ? item : undefined), true)
// [undefined, 2, undefined]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};