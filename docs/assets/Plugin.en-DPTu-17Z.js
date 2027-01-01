import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/Plugin - Vite plugin of a design system`}),`
`,c.jsx(t.h1,{id:`plugin-class`,children:`Plugin Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Plugin`}),` class is the `,c.jsx(t.strong,{children:`base of the Vite plugin`}),` that automates component imports, style token injection and source maps of a design system. It is also exported from `,c.jsx(t.code,{children:`@dxtmisha/constructor/plugin`}),`.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new Plugin(design, packageName, componentsReg, styleVarsReg, componentsList, name?, options?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — design name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — package name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsReg: RegExp`}),` — finds components in the code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleVarsReg: RegExp`}),` — finds style variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsList: PluginComponentImports`}),` — components that can be imported.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — plugin name, `,c.jsx(t.code,{children:`'vite-plugin-design-ui'`}),` by default.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: PluginOptions`}),` — `,c.jsx(t.code,{children:`style`}),`, `,c.jsx(t.code,{children:`styleNamespace`}),`, `,c.jsx(t.code,{children:`styleMain`}),`, `,c.jsx(t.code,{children:`styleClean`}),`, `,c.jsx(t.code,{children:`styleCleanKeep`}),`, `,c.jsx(t.code,{children:`styleCleanRemove`}),`, `,c.jsx(t.code,{children:`component`}),`, `,c.jsx(t.code,{children:`map`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): VitePlugin`}),` — returns the Vite plugin.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Plugin } from '@dxtmisha/constructor/plugin'

const plugin = new Plugin(
  'd1',
  '@dxtmisha/d1',
  componentsReg,
  styleVarsReg,
  componentsList,
  'vite-plugin-d1',
  { styleClean: true }
)

export default { plugins: [plugin.init()] }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};