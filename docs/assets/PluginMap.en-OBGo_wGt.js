import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginMap - Source map of modified code`}),`
`,c.jsx(t.h1,{id:`pluginmap-class`,children:`PluginMap Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PluginMap`}),` class generates a `,c.jsx(t.strong,{children:`source map`}),` for the code changed by the plugin, based on the common prefix and suffix of the original and modified text.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginMap(code: PluginCode)`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): SourceMap | null`}),` — the source map of the changes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginCode, PluginMap } from '@dxtmisha/constructor'

const code = new PluginCode(id, source).addStart('// generated\\n')
const map = new PluginMap(code).get()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};