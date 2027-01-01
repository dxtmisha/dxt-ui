import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getInjectNearest - Giá trị inject khác rỗng gần nhất`}),`
`,c.jsx(t.h1,{id:`getinjectnearest`,children:c.jsx(t.code,{children:`getInjectNearest`})}),`
`,c.jsxs(t.p,{children:[`Tìm ngược lên chuỗi `,c.jsx(t.strong,{children:`provide/inject`}),` của Vue giá trị gần nhất khác `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),`, đồng thời mở gói `,c.jsx(t.code,{children:`Ref`}),` và `,c.jsx(t.code,{children:`ComputedRef`}),` ở mỗi cấp. Các giá trị falsy (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) được giữ nguyên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: InjectionKey<RefOrNormal<T>> | string`}),` — khóa inject.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D | (() => D)`}),` — giá trị hoặc hàm tạo được trả về khi không tìm thấy gì.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`InjectedValue`}),` — giá trị tìm được, hoặc `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getInjectNearest } from '@dxtmisha/functional'

// một tổ tiên cung cấp 'theme', tổ tiên gần hơn cung cấp undefined
const theme = getInjectNearest<string, string>('theme', 'light')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};