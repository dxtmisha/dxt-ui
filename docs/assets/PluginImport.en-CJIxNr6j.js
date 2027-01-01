import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginImport - Style import in the entry file`}),`
`,c.jsx(r.h1,{id:`pluginimport-class`,children:`PluginImport Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`PluginImport`}),` class `,c.jsx(r.strong,{children:`adds the package style import`}),` to the entry file.`]}),`
`,c.jsx(r.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(r.p,{children:c.jsx(r.code,{children:`new PluginImport(packageName, code)`})}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`importStyle(): this`}),` — prepends the `,c.jsx(r.code,{children:`style.css`}),` import unless it is already there.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get(): string`}),` — resulting content.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginImport } from '@dxtmisha/constructor'

const code = new PluginImport('@dxtmisha/d1', "console.log('start')").importStyle().get()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};