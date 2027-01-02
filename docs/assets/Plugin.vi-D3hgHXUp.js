import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/Plugin - Plugin Vite của hệ thống thiết kế`}),`
`,c.jsx(t.h1,{id:`lớp-plugin`,children:`Lớp Plugin`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Plugin`}),` là `,c.jsx(t.strong,{children:`nền tảng của plugin Vite`}),` tự động import component, chèn token style và tạo source map cho hệ thống thiết kế. Lớp cũng được export từ `,c.jsx(t.code,{children:`@dxtmisha/constructor/plugin`}),`.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new Plugin(design, packageName, componentsReg, styleVarsReg, componentsList, name?, options?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — tên thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — tên gói.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsReg: RegExp`}),` — tìm component trong mã.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleVarsReg: RegExp`}),` — tìm biến style.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsList: PluginComponentImports`}),` — các component có thể import.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — tên plugin, mặc định `,c.jsx(t.code,{children:`'vite-plugin-design-ui'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: PluginOptions`}),` — `,c.jsx(t.code,{children:`style`}),`, `,c.jsx(t.code,{children:`styleNamespace`}),`, `,c.jsx(t.code,{children:`styleMain`}),`, `,c.jsx(t.code,{children:`styleClean`}),`, `,c.jsx(t.code,{children:`styleCleanKeep`}),`, `,c.jsx(t.code,{children:`styleCleanRemove`}),`, `,c.jsx(t.code,{children:`component`}),`, `,c.jsx(t.code,{children:`map`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): VitePlugin`}),` — trả về plugin Vite.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Plugin } from '@dxtmisha/constructor/plugin'

const plugin = new Plugin(
  'd1',
  '@dxtmisha/d1',
  componentsReg,
  styleVarsReg,
  componentsList,
  'vite-plugin-d1',
  { styleClean: true }
)

export default { plugins: [plugin.init()] }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};