import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginClean - Removing unused CSS variables`}),`
`,c.jsx(t.h1,{id:`pluginclean-class`,children:`PluginClean Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PluginClean`}),` class removes `,c.jsx(t.strong,{children:`unused CSS custom properties`}),` from the built CSS files. A property counts as used when its name appears anywhere besides its declaration, including JS chunks and HTML assets.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginClean(bundle, keep?, remove?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bundle: Rolldown.OutputBundle`}),` — build output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keep?: readonly PluginCleanMatch[]`}),` — names that must stay.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: readonly PluginCleanMatch[]`}),` — names configured for removal.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — processes all CSS assets of the bundle.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginClean } from '@dxtmisha/constructor'

const cleanPlugin = {
  name: 'clean-variables',
  generateBundle(_options, bundle) {
    new PluginClean(bundle, [/^--d1-sys-/]).make()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};