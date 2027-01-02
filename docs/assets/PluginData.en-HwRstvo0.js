import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginData - Design system data of the plugin`}),`
`,c.jsx(t.h1,{id:`plugindata-class`,children:`PluginData Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PluginData`}),` class stores the `,c.jsx(t.strong,{children:`metadata of a design system`}),` used by the Vite plugin: names, search expressions and the component list.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginData(design, packageName, componentsReg, styleVarsReg, componentsList)`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasComponent(code) / hasVars(code): boolean`}),` — whether the code uses components or variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponents(code): PluginComponentImports`}),` — used components that are not imported yet.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesign() / getPackageName(): string`}),` — names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyleModification() / getStyleVarsReg()`}),` — style replacement map and variable expression.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginData } from '@dxtmisha/constructor'

const data = new PluginData('d1', '@dxtmisha/d1', componentsReg, styleVarsReg, componentsList)

data.getDesign() // 'd1'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};