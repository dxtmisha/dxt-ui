import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/2. AI Types and Prompts Generation`}),`
`,c.jsx(n.h1,{id:`ai-types--system-prompt-generation`,children:`AI Types & System Prompt Generation`}),`
`,c.jsxs(n.p,{children:[`In the `,c.jsx(n.strong,{children:`DXT UI`}),` ecosystem, preparing machine-readable context and training AI coding assistants is completely automated via two complementary CLI utilities: `,c.jsx(n.code,{children:`dxt-types`}),` (`,c.jsx(n.code,{children:`design-types.ts`}),`) and `,c.jsx(n.code,{children:`dxt-prompt`}),` (`,c.jsx(n.code,{children:`design-prompt.ts`}),`).`]}),`
`,c.jsx(n.p,{children:`These tools eliminate the manual burden of copying documentation, creating strictly typed, token-optimized code contracts and consolidated system rulebooks.`}),`
`,c.jsx(n.h2,{id:`key-advantages-of-automation`,children:`Key Advantages of Automation`}),`
`,c.jsx(n.h3,{id:`1-zero-hallucinations-via-pure-type-contracts`,children:`1. Zero Hallucinations via Pure Type Contracts`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-types`}),` command extracts TypeScript declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`), strips private members and implementation details, and preserves strictly the public API. AI assistants rely exclusively on genuine library exports.`]}),`
`,c.jsx(n.h3,{id:`2-single-source-of-truth`,children:`2. Single Source of Truth`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-prompt`}),` command recursively traverses local packages and installed `,c.jsx(n.code,{children:`node_modules`}),` dependencies, compiles metadata, and writes `,c.jsx(n.code,{children:`ai-prompt.md`}),` in the monorepo root, initializing context automatically at the start of any AI session.`]}),`
`,c.jsx(n.h3,{id:`3-native-model-context-protocol-mcp-support`,children:`3. Native Model Context Protocol (MCP) Support`}),`
`,c.jsxs(n.p,{children:[`Both scripts automatically synthesize resource manifests (`,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` and `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`), allowing modern AI coding assistants to connect via the MCP protocol.`]}),`
`,c.jsx(n.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsxs(n.h3,{id:`part-1-package-types-and-profile-generation-dxt-types`,children:[`Part 1. Package Types and Profile Generation (`,c.jsx(n.code,{children:`dxt-types`}),`)`]}),`
`,c.jsx(n.h4,{id:`step-11-run-type-generation-in-the-package-directory`,children:`Step 1.1. Run Type Generation in the Package Directory`}),`
`,c.jsx(n.p,{children:`After adding or modifying functions, components, or interfaces, run inside the package folder:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(n.p,{children:`The script automatically executes the following actions:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Compiles TypeScript declarations into an isolated temporary folder.`}),`
`,c.jsxs(n.li,{children:[`Strips internal implementation details, `,c.jsx(n.code,{children:`private`}),`, and `,c.jsx(n.code,{children:`protected`}),` members.`]}),`
`,c.jsxs(n.li,{children:[`Optimizes JSDoc descriptions using AI, preserving critical architectural tags (`,c.jsx(n.code,{children:`@example`}),`, `,c.jsx(n.code,{children:`@note`}),`, `,c.jsx(n.code,{children:`@warning`}),`, `,c.jsx(n.code,{children:`@remarks`}),`, `,c.jsx(n.code,{children:`@keywords`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Generates the `,c.jsx(n.code,{children:`ai-types.md`}),` file containing compressed type contracts.`]}),`
`,c.jsxs(n.li,{children:[`Synthesizes the library profile `,c.jsx(n.code,{children:`ai-description.md`}),` with the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` block from `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Writes the resource specification `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`DesignTypes: making AI types...
DesignTypes: AI types saved.
`})}),`
`,c.jsxs(n.h4,{id:`step-12-fast-offline-save-without-ai-dxt-types-save`,children:[`Step 1.2. Fast Offline Save Without AI (`,c.jsx(n.code,{children:`dxt-types-save`}),`)`]}),`
`,c.jsx(n.p,{children:`If you need to assemble types from an existing cache without invoking AI APIs:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(n.h4,{id:`cli-options-for-dxt-types`,children:[`CLI Options for `,c.jsx(n.code,{children:`dxt-types`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types [--prompts DIR] [--dir DIR] [--dist DIR]
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`)`]}),`: Path to local rule prompts (defaults to `,c.jsx(n.code,{children:`ai-resources`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`)`]}),`: Temporary directory for intermediate declarations (defaults to `,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`--dist`})}),`: Package compiled JS/DTS output folder (defaults to `,c.jsx(n.code,{children:`dist`}),`).`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`part-2-global-prompt-consolidation-dxt-prompt`,children:[`Part 2. Global Prompt Consolidation (`,c.jsx(n.code,{children:`dxt-prompt`}),`)`]}),`
`,c.jsx(n.h4,{id:`step-21-run-the-system-prompt-generator`,children:`Step 2.1. Run the System Prompt Generator`}),`
`,c.jsxs(n.p,{children:[`From the monorepo root, run `,c.jsx(n.code,{children:`dxt-prompt`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsx(n.p,{children:`The script builds the consolidated global context:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Recursively scans configured module directories (`,c.jsx(n.code,{children:`packages/*`}),`, `,c.jsx(n.code,{children:`node_modules/@dxtmisha/*`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Collects package descriptions (`,c.jsx(n.code,{children:`ai-description.md`}),`), guides (`,c.jsx(n.code,{children:`ai-doc.md`}),`), type links (`,c.jsx(n.code,{children:`ai-types.md`}),`), and screenshots (`,c.jsx(n.code,{children:`ai-screenshot/`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Merges the system role, AI Code Promise principles (`,c.jsx(n.code,{children:`aiCodeGlobalPrompt`}),`), and Vue Style Guide standards (`,c.jsx(n.code,{children:`aiCodeVuePrompt`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Embeds high-priority overrides from `,c.jsx(n.code,{children:`ai-instruction.md`}),` (if present).`]}),`
`,c.jsxs(n.li,{children:[`Injects the mandatory final self-audit checklist (`,c.jsx(n.code,{children:`Self-Audit`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Saves the resulting `,c.jsx(n.code,{children:`ai-prompt.md`}),` in the project root.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Generating AI prompt...
end
`})}),`
`,c.jsx(n.h4,{id:`step-22-generation-with-consolidated-mcp-registry`,children:`Step 2.2. Generation with Consolidated MCP Registry`}),`
`,c.jsxs(n.p,{children:[`To assemble the consolidated `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` resource manifest, add the `,c.jsx(n.code,{children:`--mcp`}),` (`,c.jsx(n.code,{children:`-m`}),`) option:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsx(n.h2,{id:`tool-architecture-under-the-hood`,children:`Tool Architecture Under the Hood`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Type Generation Engine (`,c.jsx(n.code,{children:`DesignTypes`}),`)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesBuild`}),` — Manages temporary compilation of TypeScript declarations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesMake`}),` — Sanitizes AST declarations and removes private entities.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesAi`}),` — Interacts with language models for JSDoc normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesPrompts`}),` — Caches and parses domain rules from `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesDescription`}),` — Synthesizes technical overviews in `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesMcp`}),` — Registers MIME-typed resources in `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Prompt Aggregation Engine (`,c.jsx(n.code,{children:`LibraryAiPrompt`}),`)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiPromptItem`}),` — Scans individual packages and gathers metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiMcp`}),` — Aggregates the global `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` resource registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiWiki`}),` — Synchronizes MDX documentation structures.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`advantages-over-manual-context-management`,children:`Advantages Over Manual Context Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Synchronization`}),`: AI context always matches active source code accurately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Up to 80% Token Savings`}),`: Type sanitization and lazy loading prevent context window exhaustion.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tool-Agnostic Operation`}),`: Generated `,c.jsx(n.code,{children:`ai-prompt.md`}),` operates uniformly across Antigravity, Cursor, Windsurf, Claude Code, and GitHub Copilot.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};