import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartProvideInclude - Cung cấp context biểu đồ`}),`
`,c.jsx(t.h1,{id:`lớp-chartprovideinclude`,children:`Lớp ChartProvideInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartProvideInclude`}),` `,c.jsxs(t.strong,{children:[`cung cấp `,c.jsx(t.code,{children:`ChartContext`})]}),` cho các thành phần con của biểu đồ qua `,c.jsx(t.code,{children:`provide`}),` của Vue. Các callback trong context ủy quyền lười cho hệ thống con của biểu đồ chính.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartProvideInclude(context)`}),` — `,c.jsx(t.code,{children:`provide`}),` được gọi đồng bộ, nên hãy tạo đối tượng trong `,c.jsx(t.code,{children:`setup`}),` của component. Thành phần con đọc context bằng `,c.jsx(t.code,{children:`ChartContextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartProvideInclude, type ChartContext } from '@dxtmisha/constructor'

const setupChart = (context: ChartContext) => new ChartProvideInclude(context)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};