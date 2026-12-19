import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/10. Configuration (design.config.json)`}),`
`,c.jsx(n.h1,{id:`designconfigjson-configuration-for-ai--type-generation`,children:`design.config.json Configuration for AI & Type Generation`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`design.config.json`}),` file serves as the centralized configuration hub for managing AI documentation generation, TypeScript declaration (`,c.jsx(n.code,{children:`.d.ts`}),`) compilation, source file scanning, and AI model parameters.`]}),`
`,c.jsxs(n.p,{children:[`The configuration file resides at the monorepo root or at individual package roots. Packages can override base settings and inherit them through the `,c.jsx(n.code,{children:`"extends"`}),` inheritance mechanism.`]}),`
`,c.jsx(n.h2,{id:`minimal-configuration-example-for-ai`,children:`Minimal Configuration Example for AI`}),`
`,c.jsxs(n.p,{children:[`To enable the `,c.jsx(n.code,{children:`dxt-types`}),` generator and the `,c.jsx(n.code,{children:`dxt-prompt`}),` system prompt builder, specifying provider credentials is sufficient:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(n.h2,{id:`complete-configuration-example-for-dts--ai-types`,children:`Complete Configuration Example for .d.ts & AI Types`}),`
`,c.jsx(n.p,{children:`Below is a complete configuration example covering all parameters that govern TypeScript declaration compilation and AI context building:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "extends": "../../design.config.json",
  "packagePrefix": "@dxtmisha",
  "typesPaths": [
    "src"
  ],
  "typesMatch": [
    "Button",
    "Input"
  ],
  "typesExclude": [
    "\\\\.wiki\\\\.(d\\\\.)?ts$",
    "wiki/",
    "library/"
  ],
  "typesWithoutVue": false,
  "typesDir": "ai-types-temp",
  "distDir": "dist",
  "aiResourcesDir": "ai-resources",
  "promptScanDepth": 6,
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  },
  "aiTypesConcurrency": 8
}
`})}),`
`,c.jsx(n.h2,{id:`parameter-reference-for-ai--type-generation`,children:`Parameter Reference for AI & Type Generation`}),`
`,c.jsx(n.h3,{id:`1-ai-provider-connection-settings`,children:`1. AI Provider Connection Settings`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiType`})}),` (`,c.jsx(n.code,{children:`string`}),`, default: `,c.jsx(n.code,{children:`'gemini'`}),`) — AI provider backend for JSDoc normalization and summary generation (see `,c.jsx(n.em,{children:`«11. Supported AI Providers»`}),` for full reference). Supported options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gemini`}),` — Official Google Gemini API (via `,c.jsx(n.code,{children:`@google/genai`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gemini-cli`}),` — Local Gemini CLI invocations (`,c.jsx(n.code,{children:`gemini`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`antigravity-cli`}),` — Google Antigravity CLI invocations (`,c.jsx(n.code,{children:`agy`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude`}),` — Official Anthropic Claude API (via `,c.jsx(n.code,{children:`@anthropic-ai/sdk`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude-cli`}),` — Terminal Claude Code CLI invocations (`,c.jsx(n.code,{children:`claude`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude-agent`}),` — Autonomous agent mode via Anthropic Claude Agent SDK (`,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`openai`}),` — OpenAI models (GPT-4o, GPT-4o-mini, and compatible endpoints).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`zai`}),` — xAI Grok models (via `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` and Vercel AI SDK).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiModel`})}),` (`,c.jsx(n.code,{children:`string`}),`) — Model identifier string (e.g., `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gpt-4o`}),`, `,c.jsx(n.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(n.code,{children:`grok-4.5`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiKey`})}),` (`,c.jsx(n.code,{children:`string`}),`) — API authentication key for the selected AI provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiConfig`})}),` (`,c.jsx(n.code,{children:`object`}),`) — Custom generation options (e.g., response temperature `,c.jsx(n.code,{children:`temperature: 0.2`}),`, token limits, custom headers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiTypesConcurrency`})}),` (`,c.jsx(n.code,{children:`number`}),`, default: `,c.jsx(n.code,{children:`8`}),`) — Maximum number of TypeScript declaration files processed by the AI model concurrently during `,c.jsx(n.code,{children:`dxt-types`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-typescript--dts-compilation-parameters`,children:`2. TypeScript & .d.ts Compilation Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesPaths`})}),` (`,c.jsx(n.code,{children:`string[]`}),`, default: `,c.jsx(n.code,{children:`['src']`}),`) — Array of source directories scanned for TypeScript declarations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesMatch`})}),` (`,c.jsx(n.code,{children:`string | string[]`}),`) — Substrings or regex patterns to filter and selectively include specific components or files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesExclude`})}),` (`,c.jsx(n.code,{children:`string | string[]`}),`) — Array of regex patterns or directory paths to exclude auxiliary files, test helpers, and internal wikis from type scanning (e.g., `,c.jsx(n.code,{children:`["\\\\.wiki\\\\.(d\\\\.)?ts$", "wiki/", "library/"]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesWithoutVue`})}),` (`,c.jsx(n.code,{children:`boolean`}),`, default: `,c.jsx(n.code,{children:`false`}),`) — Compilation mode toggle. Set to `,c.jsx(n.code,{children:`true`}),` for pure TypeScript/JavaScript packages without `,c.jsx(n.code,{children:`.vue`}),` components to bypass `,c.jsx(n.code,{children:`vue-tsc`}),` in favor of standard `,c.jsx(n.code,{children:`tsc`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, default: `,c.jsx(n.code,{children:`'ai-types-temp'`}),`) — Temporary directory name where `,c.jsx(n.code,{children:`dxt-types`}),` extracts raw `,c.jsx(n.code,{children:`.d.ts`}),` files prior to AST sanitization and private member stripping.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`distDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, default: `,c.jsx(n.code,{children:`'dist'`}),`) — Path to the compiled bundle directory, used by the generator to verify export signatures.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-system-prompt-integration`,children:`3. System Prompt Integration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiResourcesDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, default: `,c.jsx(n.code,{children:`'ai-resources'`}),`) — Directory containing specialized topic guidelines. `,c.jsx(n.code,{children:`dxt-types`}),` scans this folder and populates the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` block in `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`promptScanDepth`})}),` (`,c.jsx(n.code,{children:`number`}),`, default: `,c.jsx(n.code,{children:`6`}),`) — Maximum directory recursion depth when discovering packages and compiling `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`packagePrefix`})}),` (`,c.jsx(n.code,{children:`string`}),`) — Monorepo scope prefix (e.g., `,c.jsx(n.code,{children:`@dxtmisha`}),` or `,c.jsx(n.code,{children:`@my-org`}),`) for resolving package imports in prompts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance--secure-local-keys-local`,children:`Inheritance & Secure Local Keys (.local)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Inheritance (`,c.jsx(n.code,{children:`extends`}),`):`]}),`
In monorepo setups, the base configuration resides at the repository root, while individual packages in `,c.jsx(n.code,{children:`packages/*`}),` inherit from it via `,c.jsx(n.code,{children:`"extends": "../../design.config.json"`}),`, overriding only package-specific settings (`,c.jsx(n.code,{children:`typesWithoutVue`}),`, `,c.jsx(n.code,{children:`typesPaths`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Local Keys (`,c.jsx(n.code,{children:`design.config.local.json`}),`):`]}),`
To prevent committing personal API keys (`,c.jsx(n.code,{children:`aiKey`}),`) to Git, create a `,c.jsx(n.code,{children:`design.config.local.json`}),` file adjacent to the main config. The scripts automatically merge local properties over base values. Ensure `,c.jsx(n.code,{children:`*.local.json`}),` is listed in `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};