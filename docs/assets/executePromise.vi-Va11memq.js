import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/executePromise - Thực thi Promise hoặc hàm`}),`
`,c.jsx(t.h1,{id:`executepromise`,children:c.jsx(t.code,{children:`executePromise`})}),`
`,c.jsx(t.p,{children:`Một tiện ích mạnh mẽ để thực thi và chờ đợi kết quả từ các nguồn linh hoạt một cách an toàn. Nó xử lý các giá trị đồng bộ, Promise và các hàm (cả đồng bộ và bất đồng bộ) bằng cách đảm bảo kết quả cuối cùng luôn được giải quyết và trả về dưới dạng Promise.`}),`
`,c.jsxs(t.p,{children:[`Bên dưới, nó tận dụng `,c.jsx(t.code,{children:`executeFunction`}),` để thực thi các hàm và sau đó đảm bảo rằng nếu kết quả là một `,c.jsx(t.code,{children:`Promise`}),`, nó sẽ được chờ đợi (await) đúng cách.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback`}),` — Hàm, promise hoặc giá trị. Lời gọi không có đối số trả về `,c.jsx(t.code,{children:`undefined`}),` nếu kiểu kết quả cho phép giá trị này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...args: Args`}),` (tùy chọn) — Các đối số được truyền vào hàm nếu `,c.jsx(t.code,{children:`callback`}),` có thể gọi được.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<Awaited<T>>`}),` — Promise trả về giá trị đã tính hoặc đã cung cấp, bao gồm `,c.jsx(t.code,{children:`undefined`}),` khi nguồn có thể vắng mặt.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executePromise } from '@dxtmisha/functional-basic'

// 1. Chờ đợi một hàm bất đồng bộ
const fetchData = async (id: number) => {
  return await fetch(\`/api/user/\${id}\`).then(res => res.json())
}
const user = await executePromise(fetchData, 123)

// 2. Xử lý một hàm đồng bộ
const getName = () => 'John Doe'
const name = await executePromise(getName) // trả về Promise giải quyết thành 'John Doe'

// 3. Giải quyết một giá trị tĩnh
const result = await executePromise('Dữ liệu tức thời')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};