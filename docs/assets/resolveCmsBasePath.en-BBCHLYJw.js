import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/resolveCmsBasePath - Normalize CMS Base Path`}),`
`,c.jsx(t.h1,{id:`resolvecmsbasepath`,children:c.jsx(t.code,{children:`resolveCmsBasePath`})}),`
`,c.jsxs(t.p,{children:[`Normalizes a base URL path prefix for CMS API routes. Ensures a `,c.jsx(t.strong,{children:`consistent, leading-slash-normalized prefix`}),` without trailing slashes or duplicate leading slashes, returning an empty string for root-only paths (`,c.jsx(t.code,{children:`/`}),`) so route concatenation such as `,c.jsx(t.code,{children:"`${basePath}/test`"}),` or `,c.jsx(t.code,{children:"`${basePath}/**`"}),` never produces double slashes.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fallback to default`}),`: If `,c.jsx(t.code,{children:`basePath`}),` is `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, not a string, or contains only whitespace, returns `,c.jsx(t.code,{children:`'/api/cms'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Linear slash normalization`}),`: Splits by `,c.jsx(t.code,{children:`'/'`}),` and filters empty segments (`,c.jsx(t.code,{children:`trimmed.split('/').filter(Boolean)`}),`) in $O(n)$ without regular expressions, collapsing duplicate slashes (`,c.jsx(t.code,{children:`///api//cms///`}),` -> `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Root handling`}),`: When the input consists solely of slashes (`,c.jsx(t.code,{children:`'/'`}),`, `,c.jsx(t.code,{children:`'///'`}),`), returns `,c.jsx(t.code,{children:`''`}),` (empty string) so route patterns like `,c.jsx(t.code,{children:"${basePath}/**"}),` resolve to `,c.jsx(t.code,{children:`'/**'`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`basePath?: string | null`}),` — Raw base URL path prefix to normalize (defaults to `,c.jsx(t.code,{children:`'/api/cms'`}),` when omitted, `,c.jsx(t.code,{children:`null`}),`, or blank).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Normalized path prefix starting with `,c.jsx(t.code,{children:`'/'`}),` and without trailing slashes, or `,c.jsx(t.code,{children:`''`}),` when representing the root path `,c.jsx(t.code,{children:`'/'`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resolveCmsBasePath } from '@dxtmisha/cms-nitro'

// Default fallback
resolveCmsBasePath() // '/api/cms'
resolveCmsBasePath(null) // '/api/cms'
resolveCmsBasePath('   ') // '/api/cms'

// Normalization of leading and trailing slashes
resolveCmsBasePath('/api/cms/') // '/api/cms'
resolveCmsBasePath('  custom/cms///  ') // '/custom/cms'
resolveCmsBasePath('///v1/cms///') // '/v1/cms'

// Root path normalization for route concatenation
resolveCmsBasePath('/') // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};