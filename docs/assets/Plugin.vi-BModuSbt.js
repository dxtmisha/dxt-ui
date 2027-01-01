import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/Plugin - Plugin Vite của hệ thống thiết kế`}),`
`,c.jsx(n.h1,{id:`lớp-plugin`,children:`Lớp Plugin`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`Plugin`}),` là `,c.jsx(n.strong,{children:`nền tảng của plugin Vite`}),` tự động import component, chèn token style và tạo source map cho hệ thống thiết kế. Lớp cũng được export từ `,c.jsx(n.code,{children:`@dxtmisha/constructor/plugin`}),`.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new Plugin(design, packageName, componentsReg, styleVarsReg, componentsList, name?, options?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — tên thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageName: string`}),` — tên gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsReg: RegExp`}),` — tìm component trong mã.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleVarsReg: RegExp`}),` — tìm biến style.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsList: PluginComponentImports`}),` — các component có thể import.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — tên plugin, mặc định `,c.jsx(n.code,{children:`'vite-plugin-design-ui'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: PluginOptions`}),` — `,c.jsx(n.code,{children:`style`}),`, `,c.jsx(n.code,{children:`styleNamespace`}),`, `,c.jsx(n.code,{children:`styleMain`}),`, `,c.jsx(n.code,{children:`styleClean`}),`, `,c.jsx(n.code,{children:`styleCleanKeep`}),`, `,c.jsx(n.code,{children:`styleCleanRemove`}),`, `,c.jsx(n.code,{children:`component`}),`, `,c.jsx(n.code,{children:`map`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): VitePlugin`}),` — trả về plugin Vite.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Plugin } from '@dxtmisha/constructor/plugin'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};