import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/setResponseCookie - Ghi cookie vào header phản hồi`}),`
`,c.jsx(t.h1,{id:`setresponsecookie`,children:c.jsx(t.code,{children:`setResponseCookie`})}),`
`,c.jsxs(t.p,{children:[`Ghi cookie vào header `,c.jsx(t.code,{children:`Set-Cookie`}),` của phản hồi. Nếu đã có cookie cùng khóa thì cookie đó được thay thế thay vì bị trùng (khi môi trường hỗ trợ `,c.jsx(t.code,{children:`Headers.getSetCookie`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers: Headers`}),` — header của phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — tên cookie dùng để tìm giá trị sẵn có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookie: string`}),` — chuỗi `,c.jsx(t.code,{children:`Set-Cookie`}),` đầy đủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setResponseCookie } from '@dxtmisha/nitro-basic'

const headers = new Headers()

setResponseCookie(headers, 'theme', 'theme=dark; Path=/')
setResponseCookie(headers, 'theme', 'theme=light; Path=/') // thay cookie đầu tiên
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};