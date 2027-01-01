import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginMap - Source map của mã đã sửa`}),`
`,c.jsx(r.h1,{id:`lớp-pluginmap`,children:`Lớp PluginMap`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`PluginMap`}),` tạo `,c.jsx(r.strong,{children:`source map`}),` cho mã mà plugin đã sửa, dựa trên phần đầu và phần cuối chung giữa bản gốc và bản mới.`]}),`
`,c.jsx(r.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(r.p,{children:c.jsx(r.code,{children:`new PluginMap(code: PluginCode)`})}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get(): SourceMap | null`}),` — source map của các thay đổi.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginCode, PluginMap } from '@dxtmisha/constructor'

const code = new PluginCode(id, source).addStart('// generated\\n')
const map = new PluginMap(code).get()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};