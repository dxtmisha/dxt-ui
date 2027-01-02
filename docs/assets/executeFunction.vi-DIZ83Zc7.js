import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/executeFunction - Thực thi hàm hoặc trả về giá trị`}),`
`,l.jsx(t.h1,{id:`executefunction`,children:l.jsx(t.code,{children:`executeFunction`})}),`
`,l.jsx(t.p,{children:`Tiện ích đẳng hình (isomorphic) nền tảng giúp thực thi một giá trị nếu nó là hàm, hoặc trả về trực tiếp giá trị đó nếu nó là giá trị tĩnh hoặc đối tượng.`}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Giải quyết giá trị đa hình`}),` — Xử lý đồng nhất các giá trị có thể được định nghĩa tĩnh hoặc được tính toán động thông qua hàm callback (`,l.jsx(t.code,{children:`T | (() => T)`}),`), loại bỏ các đoạn mã kiểm tra thủ công `,l.jsx(t.code,{children:`typeof value === 'function'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Chuyển tiếp đối số tùy ý`}),` — Hỗ trợ truyền bất kỳ số lượng đối số có kiểu dữ liệu (`,l.jsx(t.code,{children:`...args: Args`}),`) vào hàm callback với khả năng suy luận tham số TypeScript hoàn chỉnh mà không cần ép kiểu.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Bảo toàn các giá trị không thể gọi`}),` — Giữ nguyên vẹn các giá trị nguyên thủy (bao gồm `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`""`}),`, `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`), đối tượng, mảng, Map, Set và các thể hiện lớp theo tham chiếu gốc khi chúng không phải là hàm.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đảm bảo thực thi một cấp`}),` — Nếu callback trả về một hàm khác, chỉ hàm bên ngoài được gọi, đảm bảo tính tất định và không bị gọi đệ quy ngoài ý muốn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Không phụ thuộc & An toàn cho SSR`}),` — Hàm thuần túy với chi phí thực thi $O(1)$, hoàn toàn độc lập với DOM và chạy ổn định trên Node.js, Nitro, Bun, Cloudflare Workers và trình duyệt.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: T | ((...args: Args) => T)`}),` — Giá trị cần xử lý. Có thể là giá trị tĩnh, đối tượng hoặc một hàm trả về kiểu `,l.jsx(t.code,{children:`T`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`...args: Args`}),` — Các đối số được chuyển tiếp vào hàm nếu `,l.jsx(t.code,{children:`callback`}),` là hàm có thể gọi.`]}),`
`]}),`
`,l.jsx(t.p,{children:`Với hàm callback có tham số được định kiểu, hãy để TypeScript suy luận cả hai đối số kiểu hoặc chỉ định kiểu kết quả và bộ đối số.`}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`T`}),` — Kết quả từ việc thực thi hàm, hoặc chính giá trị ban đầu.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { executeFunction } from '@dxtmisha/functional-basic'

// 1. Giá trị nguyên thủy và đối tượng tĩnh
console.log(executeFunction('Xin chào')) // 'Xin chào'
console.log(executeFunction(42))         // 42
console.log(executeFunction(false))      // false

const config = { theme: 'dark' }
console.log(executeFunction(config) === config) // true (cùng tham chiếu)

// 2. Hàm không có đối số (tính toán lười biếng)
const computeExpensiveDefault = () => 100 * 2
console.log(executeFunction(computeExpensiveDefault)) // 200

// 3. Callback động với đối số được chuyển tiếp
const formatGreeting = (name: string, role: string) => \`\${role} \${name}\`
console.log(executeFunction(formatGreeting, 'Alice', 'Kỹ sư')) // 'Kỹ sư Alice'

// 4. Xử lý prop đa hình trong component (giá trị tĩnh hoặc getter)
function resolveProp<T>(prop: T | (() => T)): T {
return executeFunction(prop)
}
console.log(resolveProp('tiêu đề tĩnh')) // 'tiêu đề tĩnh'
console.log(resolveProp(() => 'tiêu đề động')) // 'tiêu đề động'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};