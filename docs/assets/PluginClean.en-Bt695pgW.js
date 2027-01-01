import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginClean - Removing unused CSS variables`}),`
`,c.jsx(n.h1,{id:`pluginclean-class`,children:`PluginClean Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PluginClean`}),` class removes `,c.jsx(n.strong,{children:`unused CSS custom properties`}),` from the built CSS files. A property counts as used when its name appears anywhere besides its declaration, including JS chunks and HTML assets.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginClean(bundle, keep?, remove?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bundle: Rolldown.OutputBundle`}),` — build output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keep?: readonly PluginCleanMatch[]`}),` — names that must stay.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: readonly PluginCleanMatch[]`}),` — names configured for removal.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — processes all CSS assets of the bundle.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginClean } from '@dxtmisha/constructor'

const cleanPlugin = {
  name: 'clean-variables',
  generateBundle(_options, bundle) {
    new PluginClean(bundle, [/^--d1-sys-/]).make()
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};