import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/SlotStaticInclude - Checking slot output`}),`
`,c.jsx(r.h1,{id:`slotstaticinclude-class`,children:`SlotStaticInclude Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`SlotStaticInclude`}),` class provides `,c.jsx(r.strong,{children:`stateless checks of slot output`}),`.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static hasContent(nodes: unknown): boolean`}),` — whether there is something to show; a slot with a false condition returns only comments.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { SlotStaticInclude } from '@dxtmisha/constructor'

if (SlotStaticInclude.hasContent(slots.default?.())) {
  // render the wrapper
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};