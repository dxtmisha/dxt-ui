import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/6. Library Integration`}),`
`,c.jsx(n.h1,{id:`integrating-aidd-into-libraries--packages`,children:`Integrating AIDD into Libraries & Packages`}),`
`,c.jsx(n.p,{children:`For a component library, UI kit, or utility package to seamlessly interact with AI assistants under the AI-Driven Development (AIDD) paradigm, the package must directly supply structured, machine-readable metadata.`}),`
`,c.jsxs(n.p,{children:[`When such a library is installed into a project, the AI assistant automatically gains access to curated public type definitions (`,c.jsx(n.code,{children:`ai-types.md`}),`), package architectural profiles (`,c.jsx(n.code,{children:`ai-description.md`}),`), specialized topic guidelines (`,c.jsx(n.code,{children:`ai-resources/`}),`), visual snapshots (`,c.jsx(n.code,{children:`ai-screenshot/`}),`), and MCP resources (`,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`). This enables the AI to utilize the library with zero hallucinations and without requiring developers to manually copy and paste source code into the chat.`]}),`
`,c.jsx(n.h2,{id:`step-1-installing-the-scripts-package`,children:`Step 1: Installing the Scripts Package`}),`
`,c.jsxs(n.p,{children:[`Install the `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` package into your library's `,c.jsx(n.code,{children:`devDependencies`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/scripts --save-dev
`})}),`
`,c.jsx(n.h2,{id:`step-2-configuring-designconfigjson`,children:`Step 2: Configuring design.config.json`}),`
`,c.jsxs(n.p,{children:[`All AI metadata generation workflows are managed through the `,c.jsx(n.code,{children:`design.config.json`}),` configuration file located at the library root (or inherited via `,c.jsx(n.code,{children:`"extends"`}),`).`]}),`
`,c.jsx(n.p,{children:`The configuration is created exclusively on the library side to define AI provider settings for intelligent signature and JSDoc formatting:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(n.p,{children:`Configuration Properties:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiType`})}),` — Supported AI provider: `,c.jsx(n.code,{children:`gemini`}),` (including `,c.jsx(n.code,{children:`gemini-cli`}),`), `,c.jsx(n.code,{children:`openai`}),`, `,c.jsx(n.code,{children:`claude`}),` (including `,c.jsx(n.code,{children:`claude-cli`}),` and `,c.jsx(n.code,{children:`claude-agent`}),`), and `,c.jsx(n.code,{children:`zai`}),` (Zhipu AI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiModel`})}),` — Model identifier (e.g. `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gpt-4o`}),`, `,c.jsx(n.code,{children:`claude-3-7-sonnet`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiKey`})}),` — API key for the selected AI provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiConfig`})}),` — Provider-specific generation options (e.g. response temperature `,c.jsx(n.code,{children:`temperature: 0.2`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`step-3-configuring-packagejson-build-scripts`,children:`Step 3: Configuring package.json Build Scripts`}),`
`,c.jsxs(n.p,{children:[`Add type and visual context generation commands to the `,c.jsx(n.code,{children:`scripts`}),` section of the library's `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "build": "vite build && vue-tsc --emitDeclarationOnly",
    "types": "npm run build && dxt-types",
    "types:save": "dxt-types-save",
    "screenshot": "dxt-screenshot"
  }
}
`})}),`
`,c.jsxs(n.p,{children:[`Critical Rule: Build the bundle before generating types. The `,c.jsx(n.code,{children:`dxt-types`}),` command must run strictly after building the package bundle (`,c.jsx(n.code,{children:`npm run build && dxt-types`}),`).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Why this is required:`}),` The AI generator analyzes the compiled, production-ready package. The compiled bundle is significantly cleaner than raw source code: it is free of intermediate scaffolding, private internal helpers, and unexported symbols. Analyzing the compiled bundle ensures the cleanest and most accurate public API contract for the AI.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Command Summary:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`npm run types`})}),` — Full type compilation, AST sanitization of private members, AI-powered JSDoc normalization, and generation of `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-description.md`}),`, and `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`npm run types:save`})}),` — Fast regeneration of metadata and MCP resources from the existing type cache without invoking external AI APIs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`npm run screenshot`})}),` — Launches a local dev server in a headless browser, capturing UI component screenshots (`,c.jsx(n.code,{children:`ai-screenshot/*.webp`}),`), rendered DOM (`,c.jsx(n.code,{children:`screenshot-code.html`}),`), and computed CSS styles (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`) for multimodal AI models.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`step-4-authoring-code-metadata-and-specialized-guides`,children:`Step 4: Authoring Code Metadata and Specialized Guides`}),`
`,c.jsx(n.p,{children:`High-accuracy AI interactions depend on well-structured source code annotations and documentation files:`}),`
`,c.jsx(n.h3,{id:`1-jsdoc-annotations-special-tags--automatic-keywords`,children:`1. JSDoc Annotations (Special Tags & Automatic @keywords)`}),`
`,c.jsx(n.p,{children:`Annotate all public methods, functions, interfaces, and components with clear JSDoc comments:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@example`})}),` — Practical usage examples for methods or component templates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@note`})}),` — Architectural caveats, lifecycle rules, and side effects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@warning`})}),` — Execution environment constraints (e.g., browser-only execution or template lifecycle warnings).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@remarks`})}),` — Expanded technical rationale for complex logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Automatic `,c.jsx(n.code,{children:`@keywords`}),` Generation:`]}),` Search tags and synonyms (`,c.jsx(n.code,{children:`@keywords`}),`) are `,c.jsx(n.strong,{children:`generated automatically by the AI`}),` during `,c.jsx(n.code,{children:`npm run types`}),` (`,c.jsx(n.code,{children:`dxt-types`}),`). Developers do not need to write `,c.jsx(n.code,{children:`@keywords`}),` manually: the language model analyzes the function semantics and automatically enhances signatures in `,c.jsx(n.code,{children:`ai-types.md`}),` with associative search keys for rapid AI retrieval.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
 * Executes a localized HTTP request with automatic session token binding.
 *
 * Выполняет локализованный HTTP-запрос с автоматической привязкой токена сессии.
 * @example
 * const user = await fetchApi<UserProfile>('/api/user/me')
 *
 * @note Automatically attaches Bearer token from active session storage.
 * @warning Do not invoke directly in component template render cycle.
 * @param url request endpoint URL / URL адрес эндпоинта
 * @param options request options / параметры запроса
 * @returns parsed response data / распарсенные данные ответа
 */
export async function fetchApi<T>(url: string, options?: RequestOptions): Promise<T>;
`})}),`
`,c.jsx(n.h3,{id:`2-library-architectural-manifesto-ai-docmd`,children:`2. Library Architectural Manifesto (ai-doc.md)`}),`
`,c.jsxs(n.p,{children:[`Create an `,c.jsx(n.code,{children:`ai-doc.md`}),` file in the library root. It documents foundational coding rules and patterns for consumers of the library:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Architectural philosophy (e.g. "all UI components are strictly presentation-only; logic must reside in composables").`}),`
`,c.jsx(n.li,{children:`Mandatory constraints (e.g. "never use raw hex colors; use design tokens from the package").`}),`
`,c.jsxs(n.li,{children:[`During documentation generation, `,c.jsx(n.code,{children:`ai-doc.md`}),` is automatically embedded into `,c.jsx(n.code,{children:`ai-description.md`}),` and consolidated into `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-specialized-topic-guides-ai-resources`,children:`3. Specialized Topic Guides (ai-resources/)`}),`
`,c.jsxs(n.p,{children:[`Place narrow topic guides into the library's `,c.jsx(n.code,{children:`ai-resources/`}),` directory (e.g. `,c.jsx(n.code,{children:`ai-resources/colors.md`}),`, `,c.jsx(n.code,{children:`ai-resources/skeleton.md`}),`, `,c.jsx(n.code,{children:`ai-resources/storage.md`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Format rules following the "Anti-Pattern vs Recommended Pattern" structure.`}),`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`dxt-types`}),` script automatically analyzes these files and populates the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` block in `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`step-5-configuring-library-gitignore`,children:`Step 5: Configuring Library .gitignore`}),`
`,c.jsx(n.p,{children:`Generated type artifacts and temporary compilation directories must be excluded from Git:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-gitignore`,children:`ai-types.md
ai-description.md
ai-types-temp
ai-tmp
ai-mcp-resources.json
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Important Rule:`}),` Do `,c.jsx(n.strong,{children:`NOT`}),` add `,c.jsx(n.code,{children:`ai-doc.md`}),` or the `,c.jsx(n.code,{children:`ai-resources/`}),` folder to `,c.jsx(n.code,{children:`.gitignore`}),`. These are hand-crafted source files that contain essential architectural knowledge and must be tracked in Git.`]}),`
`,c.jsx(n.h2,{id:`step-6-running-generation-and-verifying-outputs`,children:`Step 6: Running Generation and Verifying Outputs`}),`
`,c.jsx(n.p,{children:`Run the type compilation pipeline:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(n.p,{children:`Upon completion, the package root will contain:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-types.md`})}),` — Token-optimized TypeScript specifications with `,c.jsx(n.code,{children:`@keywords`}),` tags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-description.md`})}),` — Package capabilities overview with the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-mcp-resources.json`})}),` — Model Context Protocol resource registry.`]}),`
`]}),`
`,c.jsx(n.p,{children:`For UI packages, capture visual context:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsx(n.h2,{id:`step-7-publishing-and-distributing-the-package`,children:`Step 7: Publishing and Distributing the Package`}),`
`,c.jsx(n.p,{children:`To ensure downstream consumers and projects receive out-of-the-box AI integration, verify that AI metadata files are included in the published package bundle.`}),`
`,c.jsxs(n.p,{children:[`Check the `,c.jsx(n.code,{children:`files`}),` field in the library's `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "files": [
    "dist",
    "ai-types.md",
    "ai-description.md",
    "ai-resources",
    "ai-screenshot",
    "ai-mcp-resources.json",
    "ai-doc.md"
  ]
}
`})}),`
`,c.jsxs(n.p,{children:[`When client applications install the published package, running `,c.jsx(n.code,{children:`dxt-prompt`}),` automatically discovers `,c.jsx(n.code,{children:`ai-description.md`}),` and aggregates the library's contracts into the consolidated `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};