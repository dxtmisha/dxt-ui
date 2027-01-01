import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginData - Dữ liệu hệ thống thiết kế của plugin`}),`
`,c.jsx(n.h1,{id:`lớp-plugindata`,children:`Lớp PluginData`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PluginData`}),` lưu `,c.jsx(n.strong,{children:`siêu dữ liệu của hệ thống thiết kế`}),` cho plugin Vite: tên, biểu thức tìm kiếm và danh sách component.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginData(design, packageName, componentsReg, styleVarsReg, componentsList)`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasComponent(code) / hasVars(code): boolean`}),` — mã có dùng component hoặc biến hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponents(code): PluginComponentImports`}),` — component được dùng nhưng chưa import.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesign() / getPackageName(): string`}),` — tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyleModification() / getStyleVarsReg()`}),` — bảng thay thế style và biểu thức tìm biến.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginData } from '@dxtmisha/constructor'

const data = new PluginData('d1', '@dxtmisha/d1', componentsReg, styleVarsReg, componentsList)

data.getDesign() // 'd1'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};