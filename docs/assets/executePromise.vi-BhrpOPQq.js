import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/executePromise - Thực thi Promise hoặc hàm`}),`
`,c.jsx(n.h1,{id:`executepromise`,children:c.jsx(n.code,{children:`executePromise`})}),`
`,c.jsx(n.p,{children:`Một tiện ích mạnh mẽ để thực thi và chờ đợi kết quả từ các nguồn linh hoạt một cách an toàn. Nó xử lý các giá trị đồng bộ, Promise và các hàm (cả đồng bộ và bất đồng bộ) bằng cách đảm bảo kết quả cuối cùng luôn được giải quyết và trả về dưới dạng Promise.`}),`
`,c.jsxs(n.p,{children:[`Bên dưới, nó tận dụng `,c.jsx(n.code,{children:`executeFunction`}),` để thực thi các hàm và sau đó đảm bảo rằng nếu kết quả là một `,c.jsx(n.code,{children:`Promise`}),`, nó sẽ được chờ đợi (await) đúng cách.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback`}),` — Hàm, promise hoặc giá trị. Lời gọi không có đối số trả về `,c.jsx(n.code,{children:`undefined`}),` nếu kiểu kết quả cho phép giá trị này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...args: Args`}),` (tùy chọn) — Các đối số được truyền vào hàm nếu `,c.jsx(n.code,{children:`callback`}),` có thể gọi được.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<Awaited<T>>`}),` — Promise trả về giá trị đã tính hoặc đã cung cấp, bao gồm `,c.jsx(n.code,{children:`undefined`}),` khi nguồn có thể vắng mặt.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executePromise } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};