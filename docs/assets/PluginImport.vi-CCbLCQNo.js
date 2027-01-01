import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginImport - Import style vào tệp entry`}),`
`,c.jsx(t.h1,{id:`lớp-pluginimport`,children:`Lớp PluginImport`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PluginImport`}),` `,c.jsx(t.strong,{children:`thêm câu lệnh import style của gói`}),` vào tệp entry.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginImport(packageName, code)`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`importStyle(): this`}),` — chèn import `,c.jsx(t.code,{children:`style.css`}),` vào đầu nếu chưa có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — nội dung kết quả.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginImport } from '@dxtmisha/constructor'

const code = new PluginImport('@dxtmisha/d1', "console.log('start')").importStyle().get()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};