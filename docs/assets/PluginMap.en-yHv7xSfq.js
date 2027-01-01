import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginMap - Source map of modified code`}),`
`,c.jsx(r.h1,{id:`pluginmap-class`,children:`PluginMap Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`PluginMap`}),` class generates a `,c.jsx(r.strong,{children:`source map`}),` for the code changed by the plugin, based on the common prefix and suffix of the original and modified text.`]}),`
`,c.jsx(r.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(r.p,{children:c.jsx(r.code,{children:`new PluginMap(code: PluginCode)`})}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get(): SourceMap | null`}),` — the source map of the changes.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginCode, PluginMap } from '@dxtmisha/constructor'

const code = new PluginCode(id, source).addStart('// generated\\n')
const map = new PluginMap(code).get()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};