import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/5. Documentation Generation`}),`
`,c.jsx(n.h1,{id:`types--documentation-generation-dxt-types`,children:`Types & Documentation Generation (dxt-types)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-types`}),` command and its core underlying class `,c.jsx(n.code,{children:`DesignTypes`}),` manage the compilation, sanitization, token compression, and generation of the complete AI artifact suite for any monorepo package.`]}),`
`,c.jsxs(n.p,{children:[`The engine transforms massive TypeScript declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`) into a concise, token-efficient `,c.jsx(n.code,{children:`ai-types.md`}),` type reference, constructs the architectural `,c.jsx(n.code,{children:`ai-description.md`}),` profile, and registers Model Context Protocol (MCP) resources.`]}),`
`,c.jsx(n.h2,{id:`architectural-generation-pipeline`,children:`Architectural Generation Pipeline`}),`
`,c.jsx(n.p,{children:`The generation pipeline follows structured execution stages:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`1. Declaration Compilation (`,c.jsx(n.code,{children:`DesignTypesBuild`}),`)`]}),`
The script builds TypeScript declarations into an isolated temporary directory (e.g., `,c.jsx(n.code,{children:`ai-types-temp/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`2. Filtering and Structure Sanitization (`,c.jsx(n.code,{children:`DesignTypesMake`}),`)`]}),`
The engine removes implementation bodies, private (`,c.jsx(n.code,{children:`private`}),`) and protected (`,c.jsx(n.code,{children:`protected`}),`) members, preserving strictly the public API interface.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`3. AI Optimization (`,c.jsx(n.code,{children:`DesignTypesAi`}),`)`]}),`
The AI model analyzes type contracts and compiled JavaScript, strips redundant verbosity, standardizes concise English JSDoc descriptions, and outputs `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`4. Domain Resource Processing (`,c.jsx(n.code,{children:`DesignTypesPrompts`}),`)`]}),`
The utility parses the package's `,c.jsx(n.code,{children:`ai-resources/`}),` directory, collecting headers and summaries of specialized rule documents.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`5. Package Profile Creation (`,c.jsx(n.code,{children:`DesignTypesDescription`}),`)`]}),`
Generates `,c.jsx(n.code,{children:`ai-description.md`}),` containing the package description, study triggers, and the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` list.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`6. MCP Resource Registration (`,c.jsx(n.code,{children:`DesignTypesMcp`}),`)`]}),`
Generates `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` containing URI declarations for all package types, overviews, screenshots, and prompt guidelines for MCP clients.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`7. Artifact Cleanup`}),`
The temporary compilation directory is automatically wiped upon completion.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`governing-generation-via-jsdoc-tags`,children:`Governing Generation via JSDoc Tags`}),`
`,c.jsxs(n.p,{children:[`The pipeline automatically filters out boilerplate comments while `,c.jsx(n.strong,{children:`guaranteeing the preservation and transfer`}),` of specialized architectural tags to `,c.jsx(n.code,{children:`ai-types.md`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@example`}),` (Usage Examples)`]}),` — Demonstrates canonical code patterns for calling a method, service, or component.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@note`}),` (Architectural Notes)`]}),` — Records side effects, initialization constraints, and lifecycle behavior.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@warning`}),` (Warnings and Constraints)`]}),` — Highlights critical execution boundaries (e.g., "DOM-only" or "SSR safety").`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@remarks`}),` (Extended Comments)`]}),` — Conveys detailed technical rationale for intricate engineering logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@keywords`}),` (Search Tags)`]}),` — Associative search terms enabling AI agents to pinpoint the required interface via text search without full-file scans.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`structure-of-ai-descriptionmd`,children:`Structure of ai-description.md`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ai-description.md`}),` file serves as the package summary for the global prompt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Description`}),` — 1-2 concise sentences summarizing the technical role of the library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Triggers for Studying ai-types.md`}),` — Clear technical conditions under which an AI assistant must inspect `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Capabilities`}),` — Comma-separated list of core capabilities (strictly 1-3 words per item).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Rules`}),` — Registry of domain guidelines from `,c.jsx(n.code,{children:`ai-resources/`}),` with concise triggers.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`execution-modes`,children:`Execution Modes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Standard Generation with AI:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(n.p,{children:`Performs complete compilation and invokes AI models for optimal text compression and description synthesis.`}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Fast Offline Save (`,c.jsx(n.code,{children:`dxt-types-save`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsx(n.p,{children:`Fast mode assembling existing cached types and updating MCP definitions without making external AI API network requests.`}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};