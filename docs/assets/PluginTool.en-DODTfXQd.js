import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginTool - File type checks of the plugin`}),`
`,c.jsx(r.h1,{id:`plugintool-class`,children:`PluginTool Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`PluginTool`}),` class is a `,c.jsx(r.strong,{children:`static utility`}),` that identifies file types and build modes in the Vite plugin.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isVue / isScss / isCss / isJs(id: string): boolean`}),` — type of a user file.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isSrc(id: string): boolean`}),` — source file outside `,c.jsx(r.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isDev(mode: string): boolean`}),` — development mode.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginTool } from '@dxtmisha/constructor'

PluginTool.isVue('/project/src/App.vue') // true
PluginTool.isDev('development') // true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};