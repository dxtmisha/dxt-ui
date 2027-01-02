import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/10. Configuration (design.config.json)`}),`
`,c.jsx(t.h1,{id:`designconfigjson-configuration-for-ai--type-generation`,children:`design.config.json Configuration for AI & Type Generation`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`design.config.json`}),` file serves as the centralized configuration hub for managing AI documentation generation, TypeScript declaration (`,c.jsx(t.code,{children:`.d.ts`}),`) compilation, source file scanning, and AI model parameters.`]}),`
`,c.jsxs(t.p,{children:[`The configuration file resides at the monorepo root or at individual package roots. Packages can override base settings and inherit them through the `,c.jsx(t.code,{children:`"extends"`}),` inheritance mechanism.`]}),`
`,c.jsx(t.h2,{id:`minimal-configuration-example-for-ai`,children:`Minimal Configuration Example for AI`}),`
`,c.jsxs(t.p,{children:[`To enable the `,c.jsx(t.code,{children:`dxt-types`}),` generator and the `,c.jsx(t.code,{children:`dxt-prompt`}),` system prompt builder, specifying provider credentials is sufficient:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(t.h2,{id:`complete-configuration-example-for-dts--ai-types`,children:`Complete Configuration Example for .d.ts & AI Types`}),`
`,c.jsx(t.p,{children:`Below is a complete configuration example covering all parameters that govern TypeScript declaration compilation and AI context building:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.h2,{id:`parameter-reference-for-ai--type-generation`,children:`Parameter Reference for AI & Type Generation`}),`
`,c.jsx(t.h3,{id:`1-ai-provider-connection-settings`,children:`1. AI Provider Connection Settings`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiType`})}),` (`,c.jsx(t.code,{children:`string`}),`, default: `,c.jsx(t.code,{children:`'gemini'`}),`) — AI provider backend for JSDoc normalization and summary generation (see `,c.jsx(t.em,{children:`«11. Supported AI Providers»`}),` for full reference). Supported options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gemini`}),` — Official Google Gemini API (via `,c.jsx(t.code,{children:`@google/genai`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gemini-cli`}),` — Local Gemini CLI invocations (`,c.jsx(t.code,{children:`gemini`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`antigravity-cli`}),` — Google Antigravity CLI invocations (`,c.jsx(t.code,{children:`agy`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`claude`}),` — Official Anthropic Claude API (via `,c.jsx(t.code,{children:`@anthropic-ai/sdk`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`claude-cli`}),` — Terminal Claude Code CLI invocations (`,c.jsx(t.code,{children:`claude`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`claude-agent`}),` — Autonomous agent mode via Anthropic Claude Agent SDK (`,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`openai`}),` — OpenAI models (GPT-4o, GPT-4o-mini, and compatible endpoints).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`zai`}),` — xAI Grok models (via `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` and Vercel AI SDK).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiModel`})}),` (`,c.jsx(t.code,{children:`string`}),`) — Model identifier string (e.g., `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gpt-4o`}),`, `,c.jsx(t.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(t.code,{children:`grok-4.5`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiKey`})}),` (`,c.jsx(t.code,{children:`string`}),`) — API authentication key for the selected AI provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiConfig`})}),` (`,c.jsx(t.code,{children:`object`}),`) — Custom generation options (e.g., response temperature `,c.jsx(t.code,{children:`temperature: 0.2`}),`, token limits, custom headers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiTypesConcurrency`})}),` (`,c.jsx(t.code,{children:`number`}),`, default: `,c.jsx(t.code,{children:`8`}),`) — Maximum number of TypeScript declaration files processed by the AI model concurrently during `,c.jsx(t.code,{children:`dxt-types`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-typescript--dts-compilation-parameters`,children:`2. TypeScript & .d.ts Compilation Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesPaths`})}),` (`,c.jsx(t.code,{children:`string[]`}),`, default: `,c.jsx(t.code,{children:`['src']`}),`) — Array of source directories scanned for TypeScript declarations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesMatch`})}),` (`,c.jsx(t.code,{children:`string | string[]`}),`) — Substrings or regex patterns to filter and selectively include specific components or files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesExclude`})}),` (`,c.jsx(t.code,{children:`string | string[]`}),`) — Array of regex patterns or directory paths to exclude auxiliary files, test helpers, and internal wikis from type scanning (e.g., `,c.jsx(t.code,{children:`["\\\\.wiki\\\\.(d\\\\.)?ts$", "wiki/", "library/"]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesWithoutVue`})}),` (`,c.jsx(t.code,{children:`boolean`}),`, default: `,c.jsx(t.code,{children:`false`}),`) — Compilation mode toggle. Set to `,c.jsx(t.code,{children:`true`}),` for pure TypeScript/JavaScript packages without `,c.jsx(t.code,{children:`.vue`}),` components to bypass `,c.jsx(t.code,{children:`vue-tsc`}),` in favor of standard `,c.jsx(t.code,{children:`tsc`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesDir`})}),` (`,c.jsx(t.code,{children:`string`}),`, default: `,c.jsx(t.code,{children:`'ai-types-temp'`}),`) — Temporary directory name where `,c.jsx(t.code,{children:`dxt-types`}),` extracts raw `,c.jsx(t.code,{children:`.d.ts`}),` files prior to AST sanitization and private member stripping.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`distDir`})}),` (`,c.jsx(t.code,{children:`string`}),`, default: `,c.jsx(t.code,{children:`'dist'`}),`) — Path to the compiled bundle directory, used by the generator to verify export signatures.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-system-prompt-integration`,children:`3. System Prompt Integration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiResourcesDir`})}),` (`,c.jsx(t.code,{children:`string`}),`, default: `,c.jsx(t.code,{children:`'ai-resources'`}),`) — Directory containing specialized topic guidelines. `,c.jsx(t.code,{children:`dxt-types`}),` scans this folder and populates the `,c.jsx(t.code,{children:`## Mandatory Rules`}),` block in `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`promptScanDepth`})}),` (`,c.jsx(t.code,{children:`number`}),`, default: `,c.jsx(t.code,{children:`6`}),`) — Maximum directory recursion depth when discovering packages and compiling `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`packagePrefix`})}),` (`,c.jsx(t.code,{children:`string`}),`) — Monorepo scope prefix (e.g., `,c.jsx(t.code,{children:`@dxtmisha`}),` or `,c.jsx(t.code,{children:`@my-org`}),`) for resolving package imports in prompts.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance--secure-local-keys-local`,children:`Inheritance & Secure Local Keys (.local)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Inheritance (`,c.jsx(t.code,{children:`extends`}),`):`]}),`
In monorepo setups, the base configuration resides at the repository root, while individual packages in `,c.jsx(t.code,{children:`packages/*`}),` inherit from it via `,c.jsx(t.code,{children:`"extends": "../../design.config.json"`}),`, overriding only package-specific settings (`,c.jsx(t.code,{children:`typesWithoutVue`}),`, `,c.jsx(t.code,{children:`typesPaths`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Local Keys (`,c.jsx(t.code,{children:`design.config.local.json`}),`):`]}),`
To prevent committing personal API keys (`,c.jsx(t.code,{children:`aiKey`}),`) to Git, create a `,c.jsx(t.code,{children:`design.config.local.json`}),` file adjacent to the main config. The scripts automatically merge local properties over base values. Ensure `,c.jsx(t.code,{children:`*.local.json`}),` is listed in `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};