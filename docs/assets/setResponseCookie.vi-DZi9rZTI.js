import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/setResponseCookie - Ghi cookie vào header phản hồi`}),`
`,c.jsx(r.h1,{id:`setresponsecookie`,children:c.jsx(r.code,{children:`setResponseCookie`})}),`
`,c.jsxs(r.p,{children:[`Ghi cookie vào header `,c.jsx(r.code,{children:`Set-Cookie`}),` của phản hồi. Nếu đã có cookie cùng khóa thì cookie đó được thay thế thay vì bị trùng (khi môi trường hỗ trợ `,c.jsx(r.code,{children:`Headers.getSetCookie`}),`).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`headers: Headers`}),` — header của phản hồi.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`key: string`}),` — tên cookie dùng để tìm giá trị sẵn có.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cookie: string`}),` — chuỗi `,c.jsx(r.code,{children:`Set-Cookie`}),` đầy đủ.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setResponseCookie } from '@dxtmisha/nitro-basic'

const headers = new Headers()

setResponseCookie(headers, 'theme', 'theme=dark; Path=/')
setResponseCookie(headers, 'theme', 'theme=light; Path=/') // thay cookie đầu tiên
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};