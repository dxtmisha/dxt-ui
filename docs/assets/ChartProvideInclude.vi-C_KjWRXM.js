import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartProvideInclude - Cung cấp context biểu đồ`}),`
`,c.jsx(r.h1,{id:`lớp-chartprovideinclude`,children:`Lớp ChartProvideInclude`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`ChartProvideInclude`}),` `,c.jsxs(r.strong,{children:[`cung cấp `,c.jsx(r.code,{children:`ChartContext`})]}),` cho các thành phần con của biểu đồ qua `,c.jsx(r.code,{children:`provide`}),` của Vue. Các callback trong context ủy quyền lười cho hệ thống con của biểu đồ chính.`]}),`
`,c.jsx(r.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.code,{children:`new ChartProvideInclude(context)`}),` — `,c.jsx(r.code,{children:`provide`}),` được gọi đồng bộ, nên hãy tạo đối tượng trong `,c.jsx(r.code,{children:`setup`}),` của component. Thành phần con đọc context bằng `,c.jsx(r.code,{children:`ChartContextInclude`}),`.`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartProvideInclude, type ChartContext } from '@dxtmisha/constructor'

const setupChart = (context: ChartContext) => new ChartProvideInclude(context)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};