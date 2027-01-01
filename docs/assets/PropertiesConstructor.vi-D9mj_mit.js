import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesConstructor - Tìm thư mục gốc dự án`}),`
`,c.jsx(r.h1,{id:`lớp-propertiesconstructor`,children:`Lớp PropertiesConstructor`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`PropertiesConstructor`}),` là `,c.jsx(r.strong,{children:`tiện ích tĩnh`}),` để xác định đường dẫn gói constructor: tìm thư mục gốc dự án có chứa các module `,c.jsx(r.code,{children:`@dxtmisha`}),`.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — đi ngược từ `,c.jsx(r.code,{children:`rootProject`}),` (mặc định là gốc hiện tại), tối đa `,c.jsx(r.code,{children:`maxDepth`}),` cấp (`,c.jsx(r.code,{children:`10`}),`), rồi trả về đường dẫn tìm được.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PropertiesConstructor } from '@dxtmisha/scripts'

const root = PropertiesConstructor.getRootProject()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};