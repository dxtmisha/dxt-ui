import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/createAiByConfig - Initialize Ai Client from Config`}),`
`,c.jsx(t.h1,{id:`createaibyconfig`,children:c.jsx(t.code,{children:`createAiByConfig`})}),`
`,c.jsxs(t.p,{children:[`Synchronously initializes an `,c.jsx(t.code,{children:`AiSingle`}),` client instance using `,c.jsx(t.code,{children:`design.config.json`}),` settings loaded through `,c.jsx(t.code,{children:`PropertiesConfig`}),` (`,c.jsx(t.code,{children:`@dxtmisha/config`}),`). Exposed via the dedicated `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),` entry point so Node-only `,c.jsx(t.code,{children:`@dxtmisha/config`}),` (`,c.jsx(t.code,{children:`node:fs`}),`) is never bundled into the main `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` entry.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Imports `,c.jsx(t.code,{children:`PropertiesConfig`}),` from `,c.jsx(t.code,{children:`@dxtmisha/config`}),` through the separate `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),` entry point.`]}),`
`,c.jsxs(t.li,{children:[`Reads `,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),`, and `,c.jsx(t.code,{children:`aiConfig`}),` via `,c.jsx(t.code,{children:`PropertiesConfig.getAiType()`}),`, `,c.jsx(t.code,{children:`getAiKey()`}),`, `,c.jsx(t.code,{children:`getAiModel()`}),`, and `,c.jsx(t.code,{children:`getAiConfig()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trims string fields (`,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),`), omits empty or non-string values, and forwards `,c.jsx(t.code,{children:`aiConfig`}),` to `,c.jsx(t.code,{children:`options`}),` only when it is a non-empty plain object.`]}),`
`,c.jsxs(t.li,{children:[`Does `,c.jsx(t.strong,{children:`not`}),` register providers in `,c.jsx(t.code,{children:`AiProviders`}),` automatically — register the required provider wrappers beforehand with `,c.jsx(t.code,{children:`AiProviders.add(...)`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiSingle`}),` — Configured `,c.jsx(t.code,{children:`AiSingle`}),` client instance.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = createAiByConfig()
const reply = await ai.generate('Summarize this module.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};