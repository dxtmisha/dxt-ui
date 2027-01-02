import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginData - Dữ liệu hệ thống thiết kế của plugin`}),`
`,c.jsx(t.h1,{id:`lớp-plugindata`,children:`Lớp PluginData`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PluginData`}),` lưu `,c.jsx(t.strong,{children:`siêu dữ liệu của hệ thống thiết kế`}),` cho plugin Vite: tên, biểu thức tìm kiếm và danh sách component.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginData(design, packageName, componentsReg, styleVarsReg, componentsList)`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasComponent(code) / hasVars(code): boolean`}),` — mã có dùng component hoặc biến hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponents(code): PluginComponentImports`}),` — component được dùng nhưng chưa import.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesign() / getPackageName(): string`}),` — tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyleModification() / getStyleVarsReg()`}),` — bảng thay thế style và biểu thức tìm biến.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginData } from '@dxtmisha/constructor'

const data = new PluginData('d1', '@dxtmisha/d1', componentsReg, styleVarsReg, componentsList)

data.getDesign() // 'd1'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};