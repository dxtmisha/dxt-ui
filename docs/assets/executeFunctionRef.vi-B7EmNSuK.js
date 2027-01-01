import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/executeFunctionRef - Giải quyết hàm và tham chiếu`}),`
`,c.jsx(r.h1,{id:`executefunctionref`,children:c.jsx(r.code,{children:`executeFunctionRef`})}),`
`,c.jsxs(r.p,{children:[`Một hàm tiện ích thực thi đối số nếu nó là một hàm, và mở gói (unwrap) biến Vue `,c.jsx(r.code,{children:`Ref`}),` kết quả nếu nó có tính phản ứng. Nếu đối số là một `,c.jsx(r.code,{children:`Ref`}),` phản ứng hoặc một giá trị thông thường, nó sẽ mở gói hoặc trả về trực tiếp. Điều này rất hữu ích để giải quyết các giá trị có thể là tĩnh, phản ứng hoặc được trả về động từ một hàm getter.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`data: RefOrNormalOrFunction<T>`}),` — Một biến phản ứng (`,c.jsx(r.code,{children:`Ref`}),`), một giá trị thông thường, hoặc một hàm trả về chúng.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Trả về:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`T`}),` — Giá trị đã được giải quyết và mở gói hoàn toàn.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeFunctionRef } from '@dxtmisha/functional'

const count = ref(10)
const normalValue = 20
const getter = () => ref(30)

console.log(executeFunctionRef(count))       // 10
console.log(executeFunctionRef(normalValue)) // 20
console.log(executeFunctionRef(getter))      // 30
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};