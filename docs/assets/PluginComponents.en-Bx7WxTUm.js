import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginComponents - Automatic component imports`}),`
`,c.jsx(r.h1,{id:`plugincomponents-class`,children:`PluginComponents Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`PluginComponents`}),` class `,c.jsx(r.strong,{children:`injects component imports`}),` into Vue SFC files based on the components they use.`]}),`
`,c.jsx(r.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(r.p,{children:c.jsx(r.code,{children:`new PluginComponents(code, pluginData)`})}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`make(): void`}),` — scans the file and adds the missing imports.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginCode, PluginComponents } from '@dxtmisha/constructor'

const code = new PluginCode(id, source)

new PluginComponents(code, data).make()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};