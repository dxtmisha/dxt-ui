import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/setRef - Cập nhật giá trị`}),`
`,c.jsx(r.h1,{id:`setref`,children:c.jsx(r.code,{children:`setRef`})}),`
`,c.jsxs(r.p,{children:[`Một hàm tiện ích cập nhật giá trị của một `,c.jsx(r.code,{children:`Ref`}),` phản ứng. Nó bao gồm một kiểm tra tích hợp để đảm bảo rằng việc cập nhật chỉ xảy ra nếu giá trị mới khác với giá trị hiện tại, ngăn chặn các kích hoạt phản ứng không cần thiết.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`item: Ref<T>`}),` — Phần tử `,c.jsx(r.code,{children:`Ref`}),` phản ứng cần được cập nhật.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: T`}),` — Giá trị mới để gán cho `,c.jsx(r.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`void`})]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRef } from '@dxtmisha/functional'

const status = ref('idle')

// Cập nhật giá trị thành 'loading'
setRef(status, 'loading')

// Cuộc gọi này sẽ bị bỏ qua vì giá trị đã là 'loading'
setRef(status, 'loading')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};