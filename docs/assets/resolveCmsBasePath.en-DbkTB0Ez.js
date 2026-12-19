import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Functions/resolveCmsBasePath - Normalize CMS Base Path`}),`
`,c.jsx(n.h1,{id:`resolvecmsbasepath`,children:c.jsx(n.code,{children:`resolveCmsBasePath`})}),`
`,c.jsxs(n.p,{children:[`Normalizes a base URL path prefix for CMS API routes. Ensures a `,c.jsx(n.strong,{children:`consistent, leading-slash-normalized prefix`}),` without trailing slashes or duplicate leading slashes, returning an empty string for root-only paths (`,c.jsx(n.code,{children:`/`}),`) so route concatenation such as `,c.jsx(n.code,{children:"`${basePath}/test`"}),` or `,c.jsx(n.code,{children:"`${basePath}/**`"}),` never produces double slashes.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fallback to default`}),`: If `,c.jsx(n.code,{children:`basePath`}),` is `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, not a string, or contains only whitespace, returns `,c.jsx(n.code,{children:`'/api/cms'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Linear slash normalization`}),`: Splits by `,c.jsx(n.code,{children:`'/'`}),` and filters empty segments (`,c.jsx(n.code,{children:`trimmed.split('/').filter(Boolean)`}),`) in $O(n)$ without regular expressions, collapsing duplicate slashes (`,c.jsx(n.code,{children:`///api//cms///`}),` -> `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Root handling`}),`: When the input consists solely of slashes (`,c.jsx(n.code,{children:`'/'`}),`, `,c.jsx(n.code,{children:`'///'`}),`), returns `,c.jsx(n.code,{children:`''`}),` (empty string) so route patterns like `,c.jsx(n.code,{children:"${basePath}/**"}),` resolve to `,c.jsx(n.code,{children:`'/**'`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`basePath?: string | null`}),` — Raw base URL path prefix to normalize (defaults to `,c.jsx(n.code,{children:`'/api/cms'`}),` when omitted, `,c.jsx(n.code,{children:`null`}),`, or blank).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Normalized path prefix starting with `,c.jsx(n.code,{children:`'/'`}),` and without trailing slashes, or `,c.jsx(n.code,{children:`''`}),` when representing the root path `,c.jsx(n.code,{children:`'/'`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsBasePath } from '@dxtmisha/cms-nitro'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};