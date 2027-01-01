import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesConstructor - Finding the project root`}),`
`,c.jsx(r.h1,{id:`propertiesconstructor-class`,children:`PropertiesConstructor Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`PropertiesConstructor`}),` class is a `,c.jsx(r.strong,{children:`static utility`}),` for resolving constructor package paths: it finds the project root that contains `,c.jsx(r.code,{children:`@dxtmisha`}),` modules.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — walks up from `,c.jsx(r.code,{children:`rootProject`}),` (the current root by default), at most `,c.jsx(r.code,{children:`maxDepth`}),` levels (`,c.jsx(r.code,{children:`10`}),`), and returns the found path.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PropertiesConstructor } from '@dxtmisha/scripts'

const root = PropertiesConstructor.getRootProject()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};