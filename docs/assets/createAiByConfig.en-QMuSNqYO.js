import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/createAiByConfig - Initialize Ai Client from Config`}),`
`,c.jsx(n.h1,{id:`createaibyconfig`,children:c.jsx(n.code,{children:`createAiByConfig`})}),`
`,c.jsxs(n.p,{children:[`Synchronously initializes an `,c.jsx(n.code,{children:`AiSingle`}),` client instance using `,c.jsx(n.code,{children:`design.config.json`}),` settings loaded through `,c.jsx(n.code,{children:`PropertiesConfig`}),` (`,c.jsx(n.code,{children:`@dxtmisha/config`}),`). Exposed via the dedicated `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),` entry point so Node-only `,c.jsx(n.code,{children:`@dxtmisha/config`}),` (`,c.jsx(n.code,{children:`node:fs`}),`) is never bundled into the main `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` entry.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Imports `,c.jsx(n.code,{children:`PropertiesConfig`}),` from `,c.jsx(n.code,{children:`@dxtmisha/config`}),` through the separate `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),` entry point.`]}),`
`,c.jsxs(n.li,{children:[`Reads `,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),`, and `,c.jsx(n.code,{children:`aiConfig`}),` via `,c.jsx(n.code,{children:`PropertiesConfig.getAiType()`}),`, `,c.jsx(n.code,{children:`getAiKey()`}),`, `,c.jsx(n.code,{children:`getAiModel()`}),`, and `,c.jsx(n.code,{children:`getAiConfig()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trims string fields (`,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),`), omits empty or non-string values, and forwards `,c.jsx(n.code,{children:`aiConfig`}),` to `,c.jsx(n.code,{children:`options`}),` only when it is a non-empty plain object.`]}),`
`,c.jsxs(n.li,{children:[`Does `,c.jsx(n.strong,{children:`not`}),` register providers in `,c.jsx(n.code,{children:`AiProviders`}),` automatically — register the required provider wrappers beforehand with `,c.jsx(n.code,{children:`AiProviders.add(...)`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiSingle`}),` — Configured `,c.jsx(n.code,{children:`AiSingle`}),` client instance.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = createAiByConfig()
const reply = await ai.generate('Summarize this module.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};