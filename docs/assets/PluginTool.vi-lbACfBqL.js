import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginTool - Kiểm tra loại tệp của plugin`}),`
`,c.jsx(r.h1,{id:`lớp-plugintool`,children:`Lớp PluginTool`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`PluginTool`}),` là `,c.jsx(r.strong,{children:`tiện ích tĩnh`}),` nhận biết loại tệp và chế độ build trong plugin Vite.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isVue / isScss / isCss / isJs(id: string): boolean`}),` — loại tệp của người dùng.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isSrc(id: string): boolean`}),` — tệp nguồn nằm ngoài `,c.jsx(r.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isDev(mode: string): boolean`}),` — chế độ phát triển.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginTool } from '@dxtmisha/constructor'

PluginTool.isVue('/project/src/App.vue') // true
PluginTool.isDev('development') // true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};