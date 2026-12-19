import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/8. Visual Context (Screenshots)`}),`
`,c.jsx(n.h1,{id:`visual-context-ai-screenshot`,children:`Visual Context (ai-screenshot)`}),`
`,c.jsxs(n.p,{children:[`One of the most powerful capabilities of the AIDD infrastructure in `,c.jsx(n.code,{children:`dxt-ui`}),` is providing artificial intelligence not only with textual TypeScript contracts, but also with the `,c.jsx(n.strong,{children:`visual context`}),` of the actual UI. This enables multimodal AI models to inspect component layouts, padding, elevation, and design token applications visually.`]}),`
`,c.jsxs(n.p,{children:[`This functionality is centered around the `,c.jsx(n.code,{children:`ai-screenshot/`}),` directory, populated automatically by the `,c.jsx(n.code,{children:`dxt-screenshot`}),` command (backed by the `,c.jsx(n.code,{children:`DesignScreenshot`}),` class).`]}),`
`,c.jsx(n.h2,{id:`how-it-works-under-the-hood`,children:`How It Works Under the Hood`}),`
`,c.jsx(n.p,{children:`The visual context generator operates fully autonomously via the following workflow:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Starting the Dev Server:`}),` The script launches the package's local development server (`,c.jsx(n.code,{children:`npm run dev`}),`) via a child process.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Intercepting the Local URL:`}),` The utility analyzes console output (stdout) in real time to capture the active host address (e.g., `,c.jsx(n.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Launching Headless Browser:`}),` Once the URL is acquired, a headless browser instance navigates to the target page.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Capturing UI State:`}),` The browser takes a high-resolution full-page screenshot saved as optimized `,c.jsx(n.code,{children:`.webp`}),` images, extracts the rendered DOM tree, and retrieves the applied CSS styles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Clean Teardown:`}),` The script terminates the dev server process gracefully and persists all artifacts into the `,c.jsx(n.code,{children:`ai-screenshot/`}),` folder.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`contents-of-the-ai-screenshot-directory`,children:`Contents of the ai-screenshot/ Directory`}),`
`,c.jsx(n.p,{children:`Upon completion, the package root contains:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-*.webp`})}),` — High-resolution, lightweight WebP image snapshots of the component interface.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-code.html`})}),` — The complete rendered DOM tree with all classes and attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-styles.css`})}),` — The computed CSS stylesheet applied to the rendered elements.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`integration-into-system-prompt--mcp`,children:`Integration into System Prompt & MCP`}),`
`,c.jsxs(n.p,{children:[`When executing `,c.jsx(n.code,{children:`dxt-prompt`}),`, paths to all files in `,c.jsx(n.code,{children:`ai-screenshot/`}),` are automatically embedded into the package entry in `,c.jsx(n.code,{children:`ai-prompt.md`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-code.html'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-styles.css'
`})}),`
`,c.jsxs(n.p,{children:[`Additionally, `,c.jsx(n.code,{children:`DesignTypesMcp`}),` converts screenshots into multimedia resources for the Model Context Protocol with accurate MIME types (`,c.jsx(n.code,{children:`image/webp`}),`, `,c.jsx(n.code,{children:`text/html`}),`, `,c.jsx(n.code,{children:`text/css`}),`), enabling multimodal agents to query visual assets dynamically.`]}),`
`,c.jsx(n.h2,{id:`showcase-design-requirements-for-multimodal-ai`,children:`Showcase Design Requirements for Multimodal AI`}),`
`,c.jsx(n.p,{children:`The primary objective of visual context in AIDD is enabling multimodal models to accurately match design mockups (e.g., Figma screenshots) with existing library components.`}),`
`,c.jsxs(n.p,{children:[`When a developer asks an AI assistant to build an interface based on a visual mockup, text-only models often struggle to match image elements with code abstractions, resulting in custom ad-hoc `,c.jsx(n.code,{children:`div`}),` layouts and arbitrary CSS classes. With access to a visual screenshot gallery, the AI instantly recognizes components: `,c.jsxs(n.em,{children:[`"This section in the design is our existing `,c.jsx(n.code,{children:`<MyCustomCard variant="elevated">`}),`, and the filter bar is `,c.jsx(n.code,{children:`<FilterPanel isCompact>`}),`"`]}),`.`]}),`
`,c.jsx(n.p,{children:`To achieve maximum accuracy, the component showcase (demo gallery) must adhere to key design rules:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit Component Name and Props Display:`}),`
Render the component name and applied props/variants directly alongside each component instance on the page (e.g., `,c.jsx(n.code,{children:`Button [variant="primary", size="sm"]`}),` or `,c.jsx(n.code,{children:`Input [disabled=true, isError=true]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Visual and Contract Framing:`}),`
Textual labels allow multimodal AI to capture both the visual styling (shadows, spacing, borders) and the exact combination of props that produced it in a single image.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Elimination of Custom Markup Recreation:`}),`
By recognizing the component visually, the AI directly utilizes existing design system components with correct props instead of generating redundant HTML and CSS from scratch.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`running-the-generator`,children:`Running the Generator`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Via npm script in the package root:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Via npx CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};