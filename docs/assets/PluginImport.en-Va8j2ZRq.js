import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginImport - Style import in the entry file`}),`
`,c.jsx(t.h1,{id:`pluginimport-class`,children:`PluginImport Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PluginImport`}),` class `,c.jsx(t.strong,{children:`adds the package style import`}),` to the entry file.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginImport(packageName, code)`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`importStyle(): this`}),` — prepends the `,c.jsx(t.code,{children:`style.css`}),` import unless it is already there.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — resulting content.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginImport } from '@dxtmisha/constructor'

const code = new PluginImport('@dxtmisha/d1', "console.log('start')").importStyle().get()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};