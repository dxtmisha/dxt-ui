import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useMountedRef - Trạng thái mount của component`}),`
`,c.jsx(r.h1,{id:`usemountedref`,children:c.jsx(r.code,{children:`useMountedRef`})}),`
`,c.jsxs(r.p,{children:[`Composable theo dõi việc `,c.jsx(r.strong,{children:`instance component Vue hiện tại`}),` đã được mount trên client hay chưa. Giá trị là `,c.jsx(r.code,{children:`false`}),` khi SSR và lúc setup ban đầu, thành `,c.jsx(r.code,{children:`true`}),` sau khi mount và trở lại `,c.jsx(r.code,{children:`false`}),` khi unmount.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Trả về:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`ShallowRef<boolean>`}),` — `,c.jsx(r.code,{children:`true`}),` khi component đang được mount.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useMountedRef } from '@dxtmisha/functional'
import { watch } from 'vue'

const isMounted = useMountedRef()

watch(isMounted, (value) => {
  if (value) {
    // có thể chạy mã chỉ dành cho trình duyệt
  }
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};