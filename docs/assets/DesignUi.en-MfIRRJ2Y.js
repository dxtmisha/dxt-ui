import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignUi - UI Infrastructure Orchestrator`}),`
`,c.jsx(t.h1,{id:`designui-class`,children:`DesignUi Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignUi`}),` class is the central orchestrator responsible for initializing and synchronizing the entire infrastructure of the UI library. It coordinates high-level tasks such as rebuilding styles, generating documentation, updating component architectures, and configuring package distribution metadata.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Orchestration`}),` — Manages the execution flow of multiple specialized generators (Styles, Wiki, Components).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Initialization`}),` — Supports initializing either a single specific component or the entire library suite.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Management`}),` — Automatically purges property caches to ensure all generated assets use the latest design system tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Auto-Configuration`}),` — Dynamically updates `,c.jsx(t.code,{children:`package.json`}),` export maps to reflect the current build state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Library-Level Synthesis`}),` — Triggers global updates for plugins, media assets, and type definitions across the entire workspace.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Initialize the orchestrator by optionally providing a component name. If no name is provided, the class operates on all components found in the library.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — The identifier of a specific component to process (optional, default is `,c.jsx(t.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignUi } from '@dxtmisha/scripts/ui'

// To update everything:
const ui = new DesignUi()
ui.make()

// To update a specific component:
const buttonUi = new DesignUi('button')
buttonUi.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Executes the full initialization pipeline, sequentially triggering all infrastructure updates.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-ui-initialization-pipeline`,children:`The UI Initialization Pipeline`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is called, `,c.jsx(t.code,{children:`DesignUi`}),` coordinates a comprehensive multi-stage update:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Environment Reset`}),`: Clears the `,c.jsx(t.code,{children:`PropertiesCache`}),` to prevent stale tokens from affecting the new build.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Infrastructure Generation`}),`: Triggers global `,c.jsx(t.code,{children:`Styles`}),` and `,c.jsx(t.code,{children:`DesignWiki`}),` generation to prepare the visual and documentation foundations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Component Syncing`}),`: Executes `,c.jsx(t.code,{children:`DesignComponent`}),` for the target component(s), resolving their structural metadata and generating source files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Distribution Preparation`}),`: Updates `,c.jsx(t.code,{children:`package.json`}),` with the latest export mappings for CSS, SCSS, and script modules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Library Synthesis`}),`: Sequentially triggers dedicated library-level generators:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryMedia`}),`: Synchronizes icon and flag assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryList`}),`: Compiles the component registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryPlugin`}),`: Rebuilds the Vue/framework integration plugins.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiWiki`}),`: Generates AI-optimized documentation artifacts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryTypes`}),`: Compiles global type definitions.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`role-in-the-ecosystem`,children:`Role in the Ecosystem`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignUi`}),` acts as the primary entry point for developers and automated build tools. By abstracting the complexity of dozen of specialized classes, it provides a stable "one-click" interface for keeping the UI library synchronized with the design system's evolving specifications.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};