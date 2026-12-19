import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/4. Full Workflow`}),`
`,c.jsx(n.h1,{id:`full-development-workflow-aidd-workflow`,children:`Full Development Workflow (AIDD Workflow)`}),`
`,c.jsxs(n.p,{children:[`To keep the AI-Driven Development (AIDD) ecosystem synchronized and effective when implementing or maintaining packages across the `,c.jsx(n.code,{children:`dxt-ui`}),` library, developers follow a standardized engineering workflow.`]}),`
`,c.jsx(n.h2,{id:`step-1-writing-source-code`,children:`Step 1: Writing Source Code`}),`
`,c.jsx(n.p,{children:`Standard development of logic, components, and utilities within the monorepo:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Build Vue 3 components strictly using `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Extract business logic and state management into external Composables (`,c.jsx(n.code,{children:`executeUseGlobal`}),`, `,c.jsx(n.code,{children:`executeUseLocal`}),`, `,c.jsx(n.code,{children:`executeUseProvide`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Apply SCSS tokens and mixins from `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` without inline styles or raw media queries.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`step-2-code-documentation-tsdoc--jsdoc`,children:`Step 2: Code Documentation (TSDoc / JSDoc)`}),`
`,c.jsx(n.p,{children:`Prepare the public API for machine analysis and automated AI metadata generation:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`JSDoc Descriptions`}),` — Document exported classes, methods, functions, properties, and interfaces according to bilingual standards (English / Russian).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Special Tags`}),` — Use tags that the generator preserves in `,c.jsx(n.code,{children:`ai-types.md`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@example`}),` — Canonical usage examples for methods or components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@note`}),` — Architectural notes, initialization constraints, and side effects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@warning`}),` — Runtime environment limitations (e.g., SSR safety or DOM-only operations).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@remarks`}),` — Expanded technical rationale for complex logic.
`,c.jsxs(n.em,{children:[`(Search tags `,c.jsx(n.code,{children:`@keywords`}),` do not need to be written manually — the `,c.jsx(n.code,{children:`dxt-types`}),` generator synthesizes them automatically via AI in Step 3).`]})]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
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
`,c.jsx(n.h2,{id:`step-3-generating-package-types--metadata`,children:`Step 3: Generating Package Types & Metadata`}),`
`,c.jsx(n.p,{children:`Once code authoring is complete, run the type and metadata generator inside the package directory:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(n.p,{children:`The command automatically:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Compiles `,c.jsx(n.code,{children:`.d.ts`}),` declaration files into a temporary directory.`]}),`
`,c.jsx(n.li,{children:`Filters out private and protected members.`}),`
`,c.jsxs(n.li,{children:[`Generates a compact `,c.jsx(n.code,{children:`ai-types.md`}),` file with optimized signatures and `,c.jsx(n.code,{children:`@keywords`}),` tags.`]}),`
`,c.jsxs(n.li,{children:[`Generates `,c.jsx(n.code,{children:`ai-description.md`}),` with package purpose, study triggers, and the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` block from `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Updates MCP resource definitions in `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`step-4-capturing-visual-context-optional-for-ui`,children:`Step 4: Capturing Visual Context (Optional for UI)`}),`
`,c.jsxs(n.p,{children:[`For UI component libraries (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`) or visual components, capture visual interface state:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsxs(n.p,{children:[`The utility automatically boots the local dev server, connects via headless browser, captures high-resolution screenshots (`,c.jsx(n.code,{children:`ai-screenshot/*.webp`}),`), and exports the rendered DOM (`,c.jsx(n.code,{children:`screenshot-code.html`}),`) and computed CSS (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`).`]}),`
`,c.jsx(n.h2,{id:`step-5-aggregating-the-global-prompt`,children:`Step 5: Aggregating the Global Prompt`}),`
`,c.jsx(n.p,{children:`To synchronize all changes into the root system prompt, run in the monorepo root:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-prompt`}),` script aggregates metadata across all updated packages and dependencies, rewriting `,c.jsx(n.code,{children:`ai-prompt.md`}),` and `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`step-6-task-delegation--experience-retention`,children:`Step 6: Task Delegation & Experience Retention`}),`
`,c.jsx(n.p,{children:`When interacting with AI assistants:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`The AI reads the updated `,c.jsx(n.code,{children:`ai-prompt.md`}),` and `,c.jsx(n.code,{children:`ai-types.md`}),`, producing precise, hallucination-free code.`]}),`
`,c.jsxs(n.li,{children:[`If specific engineering constraints or lessons arise during the task, use the `,c.jsx(n.strong,{children:`"Remember"`}),` trigger so the agent updates `,c.jsx(n.code,{children:`ai-memory.md`}),` for future sessions.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};