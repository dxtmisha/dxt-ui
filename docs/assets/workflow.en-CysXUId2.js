import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/4. Full Workflow`}),`
`,c.jsx(t.h1,{id:`full-development-workflow-aidd-workflow`,children:`Full Development Workflow (AIDD Workflow)`}),`
`,c.jsxs(t.p,{children:[`To keep the AI-Driven Development (AIDD) ecosystem synchronized and effective when implementing or maintaining packages across the `,c.jsx(t.code,{children:`dxt-ui`}),` library, developers follow a standardized engineering workflow.`]}),`
`,c.jsx(t.h2,{id:`step-1-writing-source-code`,children:`Step 1: Writing Source Code`}),`
`,c.jsx(t.p,{children:`Standard development of logic, components, and utilities within the monorepo:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Build Vue 3 components strictly using `,c.jsx(t.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Extract business logic and state management into external Composables (`,c.jsx(t.code,{children:`executeUseGlobal`}),`, `,c.jsx(t.code,{children:`executeUseLocal`}),`, `,c.jsx(t.code,{children:`executeUseProvide`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Apply SCSS tokens and mixins from `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` without inline styles or raw media queries.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`step-2-code-documentation-tsdoc--jsdoc`,children:`Step 2: Code Documentation (TSDoc / JSDoc)`}),`
`,c.jsx(t.p,{children:`Prepare the public API for machine analysis and automated AI metadata generation:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`JSDoc Descriptions`}),` — Document exported classes, methods, functions, properties, and interfaces according to bilingual standards (English / Russian).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Special Tags`}),` — Use tags that the generator preserves in `,c.jsx(t.code,{children:`ai-types.md`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@example`}),` — Canonical usage examples for methods or components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@note`}),` — Architectural notes, initialization constraints, and side effects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@warning`}),` — Runtime environment limitations (e.g., SSR safety or DOM-only operations).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@remarks`}),` — Expanded technical rationale for complex logic.
`,c.jsxs(t.em,{children:[`(Search tags `,c.jsx(t.code,{children:`@keywords`}),` do not need to be written manually — the `,c.jsx(t.code,{children:`dxt-types`}),` generator synthesizes them automatically via AI in Step 3).`]})]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`/**
 * Executes a localized HTTP request with automatic session token binding and error center routing.
 *
 * Выполняет локализованный HTTP-запрос с автоматической привязкой токена сессии и маршрутизацией через центр ошибок.
 * @example
 * const data = await apiRequest.get('/user/profile')
 *
 * @note Automatically attaches Bearer authorization headers when session token is active.
 * @warning Do not call directly in component templates; use executeUseLocal service wrappers.
 * @param url request endpoint url / url адрес эндпоинта запроса
 * @param options request configuration / конфигурация запроса
 * @returns parsed response data / распарсенные данные ответа
 */
export async function fetchApi<T>(url: string, options?: RequestOptions): Promise<T> {
  // ...
}
`})}),`
`,c.jsx(t.h2,{id:`step-3-generating-package-types--metadata`,children:`Step 3: Generating Package Types & Metadata`}),`
`,c.jsx(t.p,{children:`Once code authoring is complete, run the type and metadata generator inside the package directory:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(t.p,{children:`The command automatically:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Compiles `,c.jsx(t.code,{children:`.d.ts`}),` declaration files into a temporary directory.`]}),`
`,c.jsx(t.li,{children:`Filters out private and protected members.`}),`
`,c.jsxs(t.li,{children:[`Generates a compact `,c.jsx(t.code,{children:`ai-types.md`}),` file with optimized signatures and `,c.jsx(t.code,{children:`@keywords`}),` tags.`]}),`
`,c.jsxs(t.li,{children:[`Generates `,c.jsx(t.code,{children:`ai-description.md`}),` with package purpose, study triggers, and the `,c.jsx(t.code,{children:`## Mandatory Rules`}),` block from `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Updates MCP resource definitions in `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`step-4-capturing-visual-context-optional-for-ui`,children:`Step 4: Capturing Visual Context (Optional for UI)`}),`
`,c.jsxs(t.p,{children:[`For UI component libraries (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`) or visual components, capture visual interface state:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsxs(t.p,{children:[`The utility automatically boots the local dev server, connects via headless browser, captures high-resolution screenshots (`,c.jsx(t.code,{children:`ai-screenshot/*.webp`}),`), and exports the rendered DOM (`,c.jsx(t.code,{children:`screenshot-code.html`}),`) and computed CSS (`,c.jsx(t.code,{children:`screenshot-styles.css`}),`).`]}),`
`,c.jsx(t.h2,{id:`step-5-aggregating-the-global-prompt`,children:`Step 5: Aggregating the Global Prompt`}),`
`,c.jsx(t.p,{children:`To synchronize all changes into the root system prompt, run in the monorepo root:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-prompt`}),` script aggregates metadata across all updated packages and dependencies, rewriting `,c.jsx(t.code,{children:`ai-prompt.md`}),` and `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`step-6-task-delegation--experience-retention`,children:`Step 6: Task Delegation & Experience Retention`}),`
`,c.jsx(t.p,{children:`When interacting with AI assistants:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The AI reads the updated `,c.jsx(t.code,{children:`ai-prompt.md`}),` and `,c.jsx(t.code,{children:`ai-types.md`}),`, producing precise, hallucination-free code.`]}),`
`,c.jsxs(t.li,{children:[`If specific engineering constraints or lessons arise during the task, use the `,c.jsx(t.strong,{children:`"Remember"`}),` trigger so the agent updates `,c.jsx(t.code,{children:`ai-memory.md`}),` for future sessions.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};