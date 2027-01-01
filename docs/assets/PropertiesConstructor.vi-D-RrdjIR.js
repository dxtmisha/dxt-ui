import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesConstructor - Tìm thư mục gốc dự án`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesconstructor`,children:`Lớp PropertiesConstructor`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesConstructor`}),` là `,c.jsx(t.strong,{children:`tiện ích tĩnh`}),` để xác định đường dẫn gói constructor: tìm thư mục gốc dự án có chứa các module `,c.jsx(t.code,{children:`@dxtmisha`}),`.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — đi ngược từ `,c.jsx(t.code,{children:`rootProject`}),` (mặc định là gốc hiện tại), tối đa `,c.jsx(t.code,{children:`maxDepth`}),` cấp (`,c.jsx(t.code,{children:`10`}),`), rồi trả về đường dẫn tìm được.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertiesConstructor } from '@dxtmisha/scripts'

const root = PropertiesConstructor.getRootProject()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};