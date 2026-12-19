import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignUi - UI Infrastructure Orchestrator`}),`
`,c.jsx(n.h1,{id:`designui-class`,children:`DesignUi Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignUi`}),` class is the central orchestrator responsible for initializing and synchronizing the entire infrastructure of the UI library. It coordinates high-level tasks such as rebuilding styles, generating documentation, updating component architectures, and configuring package distribution metadata.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Orchestration`}),` — Manages the execution flow of multiple specialized generators (Styles, Wiki, Components).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Initialization`}),` — Supports initializing either a single specific component or the entire library suite.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Management`}),` — Automatically purges property caches to ensure all generated assets use the latest design system tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Auto-Configuration`}),` — Dynamically updates `,c.jsx(n.code,{children:`package.json`}),` export maps to reflect the current build state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Library-Level Synthesis`}),` — Triggers global updates for plugins, media assets, and type definitions across the entire workspace.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Initialize the orchestrator by optionally providing a component name. If no name is provided, the class operates on all components found in the library.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — The identifier of a specific component to process (optional, default is `,c.jsx(n.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignUi } from '@dxtmisha/scripts'

// To update everything:
const ui = new DesignUi()
ui.make()

// To update a specific component:
const buttonUi = new DesignUi('button')
buttonUi.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Executes the full initialization pipeline, sequentially triggering all infrastructure updates.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-ui-initialization-pipeline`,children:`The UI Initialization Pipeline`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is called, `,c.jsx(n.code,{children:`DesignUi`}),` coordinates a comprehensive multi-stage update:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Environment Reset`}),`: Clears the `,c.jsx(n.code,{children:`PropertiesCache`}),` to prevent stale tokens from affecting the new build.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Infrastructure Generation`}),`: Triggers global `,c.jsx(n.code,{children:`Styles`}),` and `,c.jsx(n.code,{children:`DesignWiki`}),` generation to prepare the visual and documentation foundations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Component Syncing`}),`: Executes `,c.jsx(n.code,{children:`DesignComponent`}),` for the target component(s), resolving their structural metadata and generating source files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Distribution Preparation`}),`: Updates `,c.jsx(n.code,{children:`package.json`}),` with the latest export mappings for CSS, SCSS, and script modules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Library Synthesis`}),`: Sequentially triggers dedicated library-level generators:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryMedia`}),`: Synchronizes icon and flag assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryList`}),`: Compiles the component registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryPlugin`}),`: Rebuilds the Vue/framework integration plugins.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiWiki`}),`: Generates AI-optimized documentation artifacts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryTypes`}),`: Compiles global type definitions.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`role-in-the-ecosystem`,children:`Role in the Ecosystem`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignUi`}),` acts as the primary entry point for developers and automated build tools. By abstracting the complexity of dozen of specialized classes, it provides a stable "one-click" interface for keeping the UI library synchronized with the design system's evolving specifications.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};