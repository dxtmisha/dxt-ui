import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesConstructor - Finding the project root`}),`
`,c.jsx(t.h1,{id:`propertiesconstructor-class`,children:`PropertiesConstructor Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesConstructor`}),` class is a `,c.jsx(t.strong,{children:`static utility`}),` for resolving constructor package paths: it finds the project root that contains `,c.jsx(t.code,{children:`@dxtmisha`}),` modules.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — walks up from `,c.jsx(t.code,{children:`rootProject`}),` (the current root by default), at most `,c.jsx(t.code,{children:`maxDepth`}),` levels (`,c.jsx(t.code,{children:`10`}),`), and returns the found path.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertiesConstructor } from '@dxtmisha/scripts'

const root = PropertiesConstructor.getRootProject()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};