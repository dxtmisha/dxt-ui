import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/getRequestHref - URL đầy đủ của request`}),`
`,c.jsx(r.h1,{id:`getrequesthref`,children:c.jsx(r.code,{children:`getRequestHref`})}),`
`,c.jsxs(r.p,{children:[`Trả về địa chỉ đầy đủ (`,c.jsx(r.code,{children:`href`}),`) của request đến, được chuẩn hóa qua hàm dựng `,c.jsx(r.code,{children:`URL`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`request: Request`}),` — request đến.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Trả về:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`string`}),` — URL đầy đủ.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getRequestHref } from '@dxtmisha/nitro-basic'

const request = new Request('https://example.com/catalog?page=2')

getRequestHref(request) // 'https://example.com/catalog?page=2'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};