import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/forEach - Lặp qua tập hợp (Array, Object, Map, Set)`}),`
`,c.jsx(n.h1,{id:`foreach`,children:c.jsx(n.code,{children:`forEach`})}),`
`,c.jsxs(n.p,{children:[`Hàm thực hiện chức năng được chỉ định một lần cho mỗi phần tử trong tập hợp (`,c.jsx(n.code,{children:`Array`}),`, `,c.jsx(n.code,{children:`Object`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) và trả về một mảng chứa kết quả thực thi hàm (bỏ qua các giá trị `,c.jsx(n.code,{children:`undefined`}),` trừ khi `,c.jsx(n.code,{children:`saveUndefined`}),` là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: D`}),` — Đối tượng hoặc tập hợp để lặp (`,c.jsx(n.code,{children:`D extends ForEachData<T> = readonly T[] | Record<string, T> | Map<unknown, T> | Set<T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (item: T, key: K, collection: D) => R`}),` — Một hàm callback được thực thi cho mỗi phần tử (`,c.jsx(n.code,{children:`key`}),` có kiểu `,c.jsx(n.code,{children:`number`}),` cho mảng, `,c.jsx(n.code,{children:`string`}),` cho đối tượng, `,c.jsx(n.code,{children:`K`}),` cho `,c.jsx(n.code,{children:`Map`}),`, và `,c.jsx(n.code,{children:`S`}),` cho `,c.jsx(n.code,{children:`Set`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveUndefined?: S`}),` — Nếu `,c.jsx(n.code,{children:`true`}),`, hàm sẽ giữ lại các giá trị `,c.jsx(n.code,{children:`undefined`}),` trong mảng kết quả (mặc định sẽ bị lọc bỏ).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ForEachReturn<R, S>`}),` (`,c.jsx(n.code,{children:`(S extends true ? R : Exclude<R, undefined>)[]`}),`) — một mảng với kết quả thực thi hàm. Khi `,c.jsx(n.code,{children:`saveUndefined: false`}),` (hoặc mặc định), kiểu dữ liệu tự động loại trừ `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`Exclude<R, undefined>[]`}),`). Khi `,c.jsx(n.code,{children:`saveUndefined: true`}),`, kiểu trả về giữ lại `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`(R | undefined)[]`}),`).`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsx(n.p,{children:`Hàm này là một công cụ vạn năng để lặp, biến đổi và lọc nhiều cấu trúc dữ liệu khác nhau cùng một lúc trong một lượt duyệt duy nhất O(N).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tính năng:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ tập hợp đa dạng`}),` — hoạt động trực tiếp với `,c.jsx(n.code,{children:`Array`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),` và các đối tượng từ điển (`,c.jsx(n.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu thập kết quả (filterMap / compactMap)`}),` — khác với `,c.jsx(n.code,{children:`Array.prototype.forEach`}),` tiêu chuẩn, hàm này thu thập các giá trị trả về vào một mảng mới tương tự `,c.jsx(n.code,{children:`map`}),`, nhưng không tạo các mảng phân bổ trung gian.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc thông minh undefined`}),` — theo mặc định, tất cả các giá trị `,c.jsx(n.code,{children:`undefined`}),` (ví dụ: nếu callback không trả về gì hoặc trả về `,c.jsx(n.code,{children:`undefined`}),`) sẽ bị lọc bỏ khỏi mảng kết quả, và kiểu dữ liệu trả về được thu hẹp về `,c.jsx(n.code,{children:`Exclude<R, undefined>[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tham số saveUndefined`}),` — nếu truyền `,c.jsx(n.code,{children:`true`}),` làm đối số thứ ba, mảng sẽ giữ lại tất cả các kết quả, bao gồm cả `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp đồng đối số thống nhất`}),` — tất cả các hàm callback đều nhận `,c.jsx(n.code,{children:`(item, key, collection)`}),`. Đối với `,c.jsx(n.code,{children:`Set`}),`, phần tử chính nó được truyền làm khóa (`,c.jsx(n.code,{children:`item`}),`), hoàn toàn ăn khớp với tiêu chuẩn ECMAScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống biến đổi độ dài`}),` — đối với mảng, độ dài được lưu vào biến trước vòng lặp, ngăn ngừa việc lặp vô hạn nếu các phần tử được thêm vào trong quá trình lặp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn đối tượng`}),` — duyệt qua các thuộc tính đối tượng bằng `,c.jsx(n.code,{children:`for...in`}),` kết hợp kiểm tra `,c.jsx(n.code,{children:`Object.hasOwn`}),`, loại bỏ các thuộc tính kế thừa từ prototype và tránh tạo mảng khóa tạm thời.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { forEach } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};