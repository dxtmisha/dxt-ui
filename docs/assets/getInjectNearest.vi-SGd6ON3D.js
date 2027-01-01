import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getInjectNearest - Giá trị inject khác rỗng gần nhất`}),`
`,c.jsx(n.h1,{id:`getinjectnearest`,children:c.jsx(n.code,{children:`getInjectNearest`})}),`
`,c.jsxs(n.p,{children:[`Tìm ngược lên chuỗi `,c.jsx(n.strong,{children:`provide/inject`}),` của Vue giá trị gần nhất khác `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),`, đồng thời mở gói `,c.jsx(n.code,{children:`Ref`}),` và `,c.jsx(n.code,{children:`ComputedRef`}),` ở mỗi cấp. Các giá trị falsy (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) được giữ nguyên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: InjectionKey<RefOrNormal<T>> | string`}),` — khóa inject.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D | (() => D)`}),` — giá trị hoặc hàm tạo được trả về khi không tìm thấy gì.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`InjectedValue`}),` — giá trị tìm được, hoặc `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getInjectNearest } from '@dxtmisha/functional'

// một tổ tiên cung cấp 'theme', tổ tiên gần hơn cung cấp undefined
const theme = getInjectNearest<string, string>('theme', 'light')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};