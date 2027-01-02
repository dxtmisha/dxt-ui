import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginTool - File type checks of the plugin`}),`
`,c.jsx(t.h1,{id:`plugintool-class`,children:`PluginTool Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PluginTool`}),` class is a `,c.jsx(t.strong,{children:`static utility`}),` that identifies file types and build modes in the Vite plugin.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVue / isScss / isCss / isJs(id: string): boolean`}),` — type of a user file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSrc(id: string): boolean`}),` — source file outside `,c.jsx(t.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDev(mode: string): boolean`}),` — development mode.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginTool } from '@dxtmisha/constructor'

PluginTool.isVue('/project/src/App.vue') // true
PluginTool.isDev('development') // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};