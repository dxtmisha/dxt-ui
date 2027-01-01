import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/5. Documentation Generation`}),`
`,c.jsx(t.h1,{id:`types--documentation-generation-dxt-types`,children:`Types & Documentation Generation (dxt-types)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-types`}),` command and its core underlying class `,c.jsx(t.code,{children:`DesignTypes`}),` manage the compilation, sanitization, token compression, and generation of the complete AI artifact suite for any monorepo package.`]}),`
`,c.jsxs(t.p,{children:[`The engine transforms massive TypeScript declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`) into a concise, token-efficient `,c.jsx(t.code,{children:`ai-types.md`}),` type reference, constructs the architectural `,c.jsx(t.code,{children:`ai-description.md`}),` profile, and registers Model Context Protocol (MCP) resources.`]}),`
`,c.jsx(t.h2,{id:`architectural-generation-pipeline`,children:`Architectural Generation Pipeline`}),`
`,c.jsx(t.p,{children:`The generation pipeline follows structured execution stages:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`1. Declaration Compilation (`,c.jsx(t.code,{children:`DesignTypesBuild`}),`)`]}),`
The script builds TypeScript declarations into an isolated temporary directory (e.g., `,c.jsx(t.code,{children:`ai-types-temp/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`2. Filtering and Structure Sanitization (`,c.jsx(t.code,{children:`DesignTypesMake`}),`)`]}),`
The engine removes implementation bodies, private (`,c.jsx(t.code,{children:`private`}),`) and protected (`,c.jsx(t.code,{children:`protected`}),`) members, preserving strictly the public API interface.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`3. AI Optimization (`,c.jsx(t.code,{children:`DesignTypesAi`}),`)`]}),`
The AI model analyzes type contracts and compiled JavaScript, strips redundant verbosity, standardizes concise English JSDoc descriptions, and outputs `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`4. Domain Resource Processing (`,c.jsx(t.code,{children:`DesignTypesPrompts`}),`)`]}),`
The utility parses the package's `,c.jsx(t.code,{children:`ai-resources/`}),` directory, collecting headers and summaries of specialized rule documents.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`5. Package Profile Creation (`,c.jsx(t.code,{children:`DesignTypesDescription`}),`)`]}),`
Generates `,c.jsx(t.code,{children:`ai-description.md`}),` containing the package description, study triggers, and the `,c.jsx(t.code,{children:`## Mandatory Rules`}),` list.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`6. MCP Resource Registration (`,c.jsx(t.code,{children:`DesignTypesMcp`}),`)`]}),`
Generates `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` containing URI declarations for all package types, overviews, screenshots, and prompt guidelines for MCP clients.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`7. Artifact Cleanup`}),`
The temporary compilation directory is automatically wiped upon completion.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`governing-generation-via-jsdoc-tags`,children:`Governing Generation via JSDoc Tags`}),`
`,c.jsxs(t.p,{children:[`The pipeline automatically filters out boilerplate comments while `,c.jsx(t.strong,{children:`guaranteeing the preservation and transfer`}),` of specialized architectural tags to `,c.jsx(t.code,{children:`ai-types.md`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@example`}),` (Usage Examples)`]}),` — Demonstrates canonical code patterns for calling a method, service, or component.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@note`}),` (Architectural Notes)`]}),` — Records side effects, initialization constraints, and lifecycle behavior.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@warning`}),` (Warnings and Constraints)`]}),` — Highlights critical execution boundaries (e.g., "DOM-only" or "SSR safety").`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@remarks`}),` (Extended Comments)`]}),` — Conveys detailed technical rationale for intricate engineering logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@keywords`}),` (Search Tags)`]}),` — Associative search terms enabling AI agents to pinpoint the required interface via text search without full-file scans.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`structure-of-ai-descriptionmd`,children:`Structure of ai-description.md`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ai-description.md`}),` file serves as the package summary for the global prompt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Description`}),` — 1-2 concise sentences summarizing the technical role of the library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Triggers for Studying ai-types.md`}),` — Clear technical conditions under which an AI assistant must inspect `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key Capabilities`}),` — Comma-separated list of core capabilities (strictly 1-3 words per item).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mandatory Rules`}),` — Registry of domain guidelines from `,c.jsx(t.code,{children:`ai-resources/`}),` with concise triggers.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`execution-modes`,children:`Execution Modes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Standard Generation with AI:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(t.p,{children:`Performs complete compilation and invokes AI models for optimal text compression and description synthesis.`}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Fast Offline Save (`,c.jsx(t.code,{children:`dxt-types-save`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsx(t.p,{children:`Fast mode assembling existing cached types and updating MCP definitions without making external AI API network requests.`}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};