import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/2. AI Types and Prompts Generation`}),`
`,c.jsx(t.h1,{id:`ai-types--system-prompt-generation`,children:`AI Types & System Prompt Generation`}),`
`,c.jsxs(t.p,{children:[`In the `,c.jsx(t.strong,{children:`DXT UI`}),` ecosystem, preparing machine-readable context and training AI coding assistants is completely automated via two complementary CLI utilities: `,c.jsx(t.code,{children:`dxt-types`}),` (`,c.jsx(t.code,{children:`design-types.ts`}),`) and `,c.jsx(t.code,{children:`dxt-prompt`}),` (`,c.jsx(t.code,{children:`design-prompt.ts`}),`).`]}),`
`,c.jsx(t.p,{children:`These tools eliminate the manual burden of copying documentation, creating strictly typed, token-optimized code contracts and consolidated system rulebooks.`}),`
`,c.jsx(t.h2,{id:`key-advantages-of-automation`,children:`Key Advantages of Automation`}),`
`,c.jsx(t.h3,{id:`1-zero-hallucinations-via-pure-type-contracts`,children:`1. Zero Hallucinations via Pure Type Contracts`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-types`}),` command extracts TypeScript declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`), strips private members and implementation details, and preserves strictly the public API. AI assistants rely exclusively on genuine library exports.`]}),`
`,c.jsx(t.h3,{id:`2-single-source-of-truth`,children:`2. Single Source of Truth`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-prompt`}),` command recursively traverses local packages and installed `,c.jsx(t.code,{children:`node_modules`}),` dependencies, compiles metadata, and writes `,c.jsx(t.code,{children:`ai-prompt.md`}),` in the monorepo root, initializing context automatically at the start of any AI session.`]}),`
`,c.jsx(t.h3,{id:`3-native-model-context-protocol-mcp-support`,children:`3. Native Model Context Protocol (MCP) Support`}),`
`,c.jsxs(t.p,{children:[`Both scripts automatically synthesize resource manifests (`,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` and `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`), allowing modern AI coding assistants to connect via the MCP protocol.`]}),`
`,c.jsx(t.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsxs(t.h3,{id:`part-1-package-types-and-profile-generation-dxt-types`,children:[`Part 1. Package Types and Profile Generation (`,c.jsx(t.code,{children:`dxt-types`}),`)`]}),`
`,c.jsx(t.h4,{id:`step-11-run-type-generation-in-the-package-directory`,children:`Step 1.1. Run Type Generation in the Package Directory`}),`
`,c.jsx(t.p,{children:`After adding or modifying functions, components, or interfaces, run inside the package folder:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(t.p,{children:`The script automatically executes the following actions:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Compiles TypeScript declarations into an isolated temporary folder.`}),`
`,c.jsxs(t.li,{children:[`Strips internal implementation details, `,c.jsx(t.code,{children:`private`}),`, and `,c.jsx(t.code,{children:`protected`}),` members.`]}),`
`,c.jsxs(t.li,{children:[`Optimizes JSDoc descriptions using AI, preserving critical architectural tags (`,c.jsx(t.code,{children:`@example`}),`, `,c.jsx(t.code,{children:`@note`}),`, `,c.jsx(t.code,{children:`@warning`}),`, `,c.jsx(t.code,{children:`@remarks`}),`, `,c.jsx(t.code,{children:`@keywords`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Generates the `,c.jsx(t.code,{children:`ai-types.md`}),` file containing compressed type contracts.`]}),`
`,c.jsxs(t.li,{children:[`Synthesizes the library profile `,c.jsx(t.code,{children:`ai-description.md`}),` with the `,c.jsx(t.code,{children:`## Mandatory Rules`}),` block from `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Writes the resource specification `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`DesignTypes: making AI types...
DesignTypes: AI types saved.
`})}),`
`,c.jsxs(t.h4,{id:`step-12-fast-offline-save-without-ai-dxt-types-save`,children:[`Step 1.2. Fast Offline Save Without AI (`,c.jsx(t.code,{children:`dxt-types-save`}),`)`]}),`
`,c.jsx(t.p,{children:`If you need to assemble types from an existing cache without invoking AI APIs:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(t.h4,{id:`cli-options-for-dxt-types`,children:[`CLI Options for `,c.jsx(t.code,{children:`dxt-types`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types [--prompts DIR] [--dir DIR] [--dist DIR]
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`)`]}),`: Path to local rule prompts (defaults to `,c.jsx(t.code,{children:`ai-resources`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`)`]}),`: Temporary directory for intermediate declarations (defaults to `,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`--dist`})}),`: Package compiled JS/DTS output folder (defaults to `,c.jsx(t.code,{children:`dist`}),`).`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`part-2-global-prompt-consolidation-dxt-prompt`,children:[`Part 2. Global Prompt Consolidation (`,c.jsx(t.code,{children:`dxt-prompt`}),`)`]}),`
`,c.jsx(t.h4,{id:`step-21-run-the-system-prompt-generator`,children:`Step 2.1. Run the System Prompt Generator`}),`
`,c.jsxs(t.p,{children:[`From the monorepo root, run `,c.jsx(t.code,{children:`dxt-prompt`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsx(t.p,{children:`The script builds the consolidated global context:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Recursively scans configured module directories (`,c.jsx(t.code,{children:`packages/*`}),`, `,c.jsx(t.code,{children:`node_modules/@dxtmisha/*`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Collects package descriptions (`,c.jsx(t.code,{children:`ai-description.md`}),`), guides (`,c.jsx(t.code,{children:`ai-doc.md`}),`), type links (`,c.jsx(t.code,{children:`ai-types.md`}),`), and screenshots (`,c.jsx(t.code,{children:`ai-screenshot/`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Merges the system role, AI Code Promise principles (`,c.jsx(t.code,{children:`aiCodeGlobalPrompt`}),`), and Vue Style Guide standards (`,c.jsx(t.code,{children:`aiCodeVuePrompt`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Embeds high-priority overrides from `,c.jsx(t.code,{children:`ai-instruction.md`}),` (if present).`]}),`
`,c.jsxs(t.li,{children:[`Injects the mandatory final self-audit checklist (`,c.jsx(t.code,{children:`Self-Audit`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Saves the resulting `,c.jsx(t.code,{children:`ai-prompt.md`}),` in the project root.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Generating AI prompt...
end
`})}),`
`,c.jsx(t.h4,{id:`step-22-generation-with-consolidated-mcp-registry`,children:`Step 2.2. Generation with Consolidated MCP Registry`}),`
`,c.jsxs(t.p,{children:[`To assemble the consolidated `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` resource manifest, add the `,c.jsx(t.code,{children:`--mcp`}),` (`,c.jsx(t.code,{children:`-m`}),`) option:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsx(t.h2,{id:`tool-architecture-under-the-hood`,children:`Tool Architecture Under the Hood`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Type Generation Engine (`,c.jsx(t.code,{children:`DesignTypes`}),`)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesBuild`}),` — Manages temporary compilation of TypeScript declarations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesMake`}),` — Sanitizes AST declarations and removes private entities.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesAi`}),` — Interacts with language models for JSDoc normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesPrompts`}),` — Caches and parses domain rules from `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesDescription`}),` — Synthesizes technical overviews in `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesMcp`}),` — Registers MIME-typed resources in `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Prompt Aggregation Engine (`,c.jsx(t.code,{children:`LibraryAiPrompt`}),`)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiPromptItem`}),` — Scans individual packages and gathers metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiMcp`}),` — Aggregates the global `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` resource registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiWiki`}),` — Synchronizes MDX documentation structures.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`advantages-over-manual-context-management`,children:`Advantages Over Manual Context Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Synchronization`}),`: AI context always matches active source code accurately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Up to 80% Token Savings`}),`: Type sanitization and lazy loading prevent context window exhaustion.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tool-Agnostic Operation`}),`: Generated `,c.jsx(t.code,{children:`ai-prompt.md`}),` operates uniformly across Antigravity, Cursor, Windsurf, Claude Code, and GitHub Copilot.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};