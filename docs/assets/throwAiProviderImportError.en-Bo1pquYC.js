import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/throwAiProviderImportError - Missing Provider SDK Error`}),`
`,c.jsx(t.h1,{id:`throwaiproviderimporterror`,children:c.jsx(t.code,{children:`throwAiProviderImportError`})}),`
`,c.jsxs(t.p,{children:[`Reports a failed provider SDK import through `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws `,c.jsx(t.code,{children:`ErrorCenterError`}),` with an installation hint. Cloud provider wrappers call it when their optional peer dependency cannot be loaded.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Reports the cause with `,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`, and a message naming the package to install.`]}),`
`,c.jsxs(t.li,{children:[`Keeps the original import error in `,c.jsx(t.code,{children:`details`}),` and `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Re-throws an incoming `,c.jsx(t.code,{children:`ErrorCenterError`}),` unchanged, without reporting it twice.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — Name of the SDK package that failed to load.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — Original import error.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`never`}),` — The function always throws.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { throwAiProviderImportError } from '@dxtmisha/ai'

try {
  await import('@ai-sdk/openai')
} catch (error) {
  throwAiProviderImportError('@ai-sdk/openai', error)
  // ErrorCenterError: Failed to load "@ai-sdk/openai". Make sure it is installed: npm install @ai-sdk/openai
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};