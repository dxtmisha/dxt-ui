import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/Plugin - Vite plugin of a design system`}),`
`,c.jsx(n.h1,{id:`plugin-class`,children:`Plugin Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Plugin`}),` class is the `,c.jsx(n.strong,{children:`base of the Vite plugin`}),` that automates component imports, style token injection and source maps of a design system. It is also exported from `,c.jsx(n.code,{children:`@dxtmisha/constructor/plugin`}),`.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new Plugin(design, packageName, componentsReg, styleVarsReg, componentsList, name?, options?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — design name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageName: string`}),` — package name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsReg: RegExp`}),` — finds components in the code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleVarsReg: RegExp`}),` — finds style variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsList: PluginComponentImports`}),` — components that can be imported.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — plugin name, `,c.jsx(n.code,{children:`'vite-plugin-design-ui'`}),` by default.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: PluginOptions`}),` — `,c.jsx(n.code,{children:`style`}),`, `,c.jsx(n.code,{children:`styleNamespace`}),`, `,c.jsx(n.code,{children:`styleMain`}),`, `,c.jsx(n.code,{children:`styleClean`}),`, `,c.jsx(n.code,{children:`styleCleanKeep`}),`, `,c.jsx(n.code,{children:`styleCleanRemove`}),`, `,c.jsx(n.code,{children:`component`}),`, `,c.jsx(n.code,{children:`map`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): VitePlugin`}),` — returns the Vite plugin.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Plugin } from '@dxtmisha/constructor/plugin'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};