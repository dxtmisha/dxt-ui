import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginClean - Xóa biến CSS không dùng`}),`
`,c.jsx(t.h1,{id:`lớp-pluginclean`,children:`Lớp PluginClean`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PluginClean`}),` xóa `,c.jsx(t.strong,{children:`biến CSS tùy chỉnh không được dùng`}),` khỏi các tệp CSS đã build. Biến được coi là đang dùng khi tên xuất hiện ở bất kỳ đâu ngoài khai báo, kể cả trong JS chunk và HTML.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginClean(bundle, keep?, remove?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bundle: Rolldown.OutputBundle`}),` — kết quả build.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keep?: readonly PluginCleanMatch[]`}),` — tên cần giữ lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: readonly PluginCleanMatch[]`}),` — tên được cấu hình để xóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — xử lý mọi tệp CSS trong bundle.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginClean } from '@dxtmisha/constructor'

const cleanPlugin = {
  name: 'clean-variables',
  generateBundle(_options, bundle) {
    new PluginClean(bundle, [/^--d1-sys-/]).make()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};