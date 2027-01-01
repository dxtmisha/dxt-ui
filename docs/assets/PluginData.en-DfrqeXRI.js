import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginData - Design system data of the plugin`}),`
`,c.jsx(n.h1,{id:`plugindata-class`,children:`PluginData Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PluginData`}),` class stores the `,c.jsx(n.strong,{children:`metadata of a design system`}),` used by the Vite plugin: names, search expressions and the component list.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginData(design, packageName, componentsReg, styleVarsReg, componentsList)`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasComponent(code) / hasVars(code): boolean`}),` — whether the code uses components or variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponents(code): PluginComponentImports`}),` — used components that are not imported yet.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesign() / getPackageName(): string`}),` — names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyleModification() / getStyleVarsReg()`}),` — style replacement map and variable expression.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginData } from '@dxtmisha/constructor'

const data = new PluginData('d1', '@dxtmisha/d1', componentsReg, styleVarsReg, componentsList)

data.getDesign() // 'd1'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};