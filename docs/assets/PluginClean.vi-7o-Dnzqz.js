import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginClean - Xóa biến CSS không dùng`}),`
`,c.jsx(n.h1,{id:`lớp-pluginclean`,children:`Lớp PluginClean`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PluginClean`}),` xóa `,c.jsx(n.strong,{children:`biến CSS tùy chỉnh không được dùng`}),` khỏi các tệp CSS đã build. Biến được coi là đang dùng khi tên xuất hiện ở bất kỳ đâu ngoài khai báo, kể cả trong JS chunk và HTML.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginClean(bundle, keep?, remove?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bundle: Rolldown.OutputBundle`}),` — kết quả build.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keep?: readonly PluginCleanMatch[]`}),` — tên cần giữ lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: readonly PluginCleanMatch[]`}),` — tên được cấu hình để xóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — xử lý mọi tệp CSS trong bundle.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginClean } from '@dxtmisha/constructor'

const cleanPlugin = {
  name: 'clean-variables',
  generateBundle(_options, bundle) {
    new PluginClean(bundle, [/^--d1-sys-/]).make()
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};