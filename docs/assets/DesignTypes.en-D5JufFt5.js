import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypes - AI Type Generator`}),`
`,c.jsx(t.h1,{id:`designtypes-class`,children:`DesignTypes Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypes`}),` class is a specialized utility designed to bridge the gap between complex codebase type definitions and AI coding assistants. It automates the extraction, sanitation, and compression of TypeScript declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`), using AI to generate a hyper-minimalized version of the project's type system that provides maximum context with minimum token usage.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Discovery`}),` — Recursively scans distribution directories to find relevant type declaration files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Filtering`}),` — Automatically excludes internal constructor props and non-essential logic types while preserving public APIs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-Driven Compression`}),` — Uses LLM prompts to strip unnecessary metadata (imports, Russian comments, empty lines) and consolidate definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Output`}),` — Combines multiple fragmented declaration files into a single, cohesive type library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context Optimization`}),` — Prioritizes interfaces, enums, and type aliases that are most critical for AI understanding.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Initialize the generator by specifying the source directory where the compiled declaration files are located.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — The path to the input directory (default is `,c.jsx(t.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypes } from '@dxtmisha/scripts'

const generator = new DesignTypes('packages/core/dist')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<this>`}),` — executes the complete generation pipeline: declaration build, MD5 caching, AI processing, descriptions, MCP, and output saving.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeSave(): Promise<this>`}),` — generates and saves final type definitions and metadata from cache without running AI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-type-generation-pipeline`,children:`The Type Generation Pipeline`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is executed, the class coordinates a multi-stage workflow:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`File Filtering (`,c.jsx(t.code,{children:`getListByFilter`}),`)`]}),`: The engine scans the directory for `,c.jsx(t.code,{children:`.d.ts`}),` files, filtering out internal implementation details like `,c.jsx(t.code,{children:`props.d.ts`}),` or `,c.jsx(t.code,{children:`types.d.ts`}),` within constructor folders.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Content Validation (`,c.jsx(t.code,{children:`isContent`}),`)`]}),`: It verifies that each file actually contains meaningful type definitions (interfaces, types, or enums) before processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Consolidation (`,c.jsx(t.code,{children:`toOneFile`}),`)`]}),`: All identified file contents are merged into a single large string, tagged with their original file paths for context.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`AI Transformation (`,c.jsx(t.code,{children:`toAiEdit`}),`)`]}),`: The merged content is sent to an AI assistant with specific instructions to strip boilerplate, remove non-English comments, and minimize syntax.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Persistence (`,c.jsx(t.code,{children:`save`}),`)`]}),`: The final, high-density type library is saved to the configured output path (usually specified in `,c.jsx(t.code,{children:`UI_FILE_AI_TYPES`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`.gitignore Integration (`,c.jsx(t.code,{children:`initGitIgnore`}),`)`]}),`: Automatically adds generated files (`,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-description.md`}),`, `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`) to the package's `,c.jsx(t.code,{children:`.gitignore`}),` under the `,c.jsx(t.code,{children:`# AI Resources`}),` section.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`use-case-ai-context-injection`,children:`Use Case: AI Context Injection`}),`
`,c.jsx(t.p,{children:`The primary goal of this class is to create a "knowledge artifact" that can be injected into the system prompt of LLMs working on the project. By providing a clean, compressed overview of all available types and interfaces, the AI can write type-safe code and understand component architectures with significantly higher accuracy and lower cost.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};