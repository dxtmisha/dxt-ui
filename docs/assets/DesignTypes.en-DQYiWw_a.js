import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypes - AI Type Generator`}),`
`,c.jsx(n.h1,{id:`designtypes-class`,children:`DesignTypes Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypes`}),` class is a specialized utility designed to bridge the gap between complex codebase type definitions and AI coding assistants. It automates the extraction, sanitation, and compression of TypeScript declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`), using AI to generate a hyper-minimalized version of the project's type system that provides maximum context with minimum token usage.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Discovery`}),` — Recursively scans distribution directories to find relevant type declaration files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Filtering`}),` — Automatically excludes internal constructor props and non-essential logic types while preserving public APIs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI-Driven Compression`}),` — Uses LLM prompts to strip unnecessary metadata (imports, Russian comments, empty lines) and consolidate definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Output`}),` — Combines multiple fragmented declaration files into a single, cohesive type library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context Optimization`}),` — Prioritizes interfaces, enums, and type aliases that are most critical for AI understanding.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Initialize the generator by specifying the source directory where the compiled declaration files are located.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — The path to the input directory (default is `,c.jsx(n.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypes } from '@dxtmisha/scripts'

const generator = new DesignTypes('packages/core/dist')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<this>`}),` — executes the complete generation pipeline: declaration build, MD5 caching, AI processing, descriptions, MCP, and output saving.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeSave(): Promise<this>`}),` — generates and saves final type definitions and metadata from cache without running AI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-type-generation-pipeline`,children:`The Type Generation Pipeline`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is executed, the class coordinates a multi-stage workflow:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`File Filtering (`,c.jsx(n.code,{children:`getListByFilter`}),`)`]}),`: The engine scans the directory for `,c.jsx(n.code,{children:`.d.ts`}),` files, filtering out internal implementation details like `,c.jsx(n.code,{children:`props.d.ts`}),` or `,c.jsx(n.code,{children:`types.d.ts`}),` within constructor folders.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Content Validation (`,c.jsx(n.code,{children:`isContent`}),`)`]}),`: It verifies that each file actually contains meaningful type definitions (interfaces, types, or enums) before processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Consolidation (`,c.jsx(n.code,{children:`toOneFile`}),`)`]}),`: All identified file contents are merged into a single large string, tagged with their original file paths for context.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`AI Transformation (`,c.jsx(n.code,{children:`toAiEdit`}),`)`]}),`: The merged content is sent to an AI assistant with specific instructions to strip boilerplate, remove non-English comments, and minimize syntax.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Persistence (`,c.jsx(n.code,{children:`save`}),`)`]}),`: The final, high-density type library is saved to the configured output path (usually specified in `,c.jsx(n.code,{children:`UI_FILE_AI_TYPES`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`.gitignore Integration (`,c.jsx(n.code,{children:`initGitIgnore`}),`)`]}),`: Automatically adds generated files (`,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-description.md`}),`, `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`) to the package's `,c.jsx(n.code,{children:`.gitignore`}),` under the `,c.jsx(n.code,{children:`# AI Resources`}),` section.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`use-case-ai-context-injection`,children:`Use Case: AI Context Injection`}),`
`,c.jsx(n.p,{children:`The primary goal of this class is to create a "knowledge artifact" that can be injected into the system prompt of LLMs working on the project. By providing a clean, compressed overview of all available types and interfaces, the AI can write type-safe code and understand component architectures with significantly higher accuracy and lower cost.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};