import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/# About the Library`}),`
`,c.jsx(n.h1,{id:`ui-figma-ecosystem`,children:`UI Figma Ecosystem`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`UI Figma`}),` system is a comprehensive infrastructure for developing Figma plugins. It is designed to bridge the gap between the "Code Side" (plugin backend) and the "UI Side" (frontend), providing seamless interaction, reactive data management, and full type safety.`]}),`
`,c.jsx(n.p,{children:`The ecosystem is built on a three-tier architecture, where each layer handles a specific part of the plugin lifecycle.`}),`
`,c.jsx(n.h2,{id:`three-layers-of-interaction`,children:`Three Layers of Interaction`}),`
`,c.jsx(n.h3,{id:`1-communication-core-dxtmishafigma`,children:`1. Communication Core (@dxtmisha/figma)`}),`
`,c.jsx(n.p,{children:`The fundamental package that defines interaction protocols. It contains:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Message type constants.`}),`
`,c.jsx(n.li,{children:`Shared data types and interfaces.`}),`
`,c.jsx(n.li,{children:`Abstract messenger classes to standardize data exchange.`}),`
`,c.jsx(n.li,{children:`Utilities for routing messages between the UI and the Figma sandbox.`}),`
`]}),`
`,c.jsx(n.h3,{id:`2-plugin-logic-dxtmishafigma-code`,children:`2. Plugin Logic (@dxtmisha/figma-code)`}),`
`,c.jsx(n.p,{children:`A package running in the Figma execution environment (Sandbox). This is the "brain" of the plugin, with direct access to the Figma API:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Element Analysis`}),`: `,c.jsx(n.code,{children:`FigmaItem`}),` and `,c.jsx(n.code,{children:`FigmaFrame`}),` classes for deep document structure exploration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Persistence`}),`: `,c.jsx(n.code,{children:`FigmaStorage`}),` for working with PluginData (storing data directly in the `,c.jsx(n.code,{children:`.fig`}),` file).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Exporting`}),`: Tools for automated screenshot creation and asset export.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronization`}),`: `,c.jsx(n.code,{children:`FigmaTopLevelFrames`}),` and `,c.jsx(n.code,{children:`FigmaFramesSelected`}),` classes for passing the current document state to the UI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-reactive-interface-dxtmishafigma-ref`,children:`3. Reactive Interface (@dxtmisha/figma-ref)`}),`
`,c.jsx(n.p,{children:`A package for developing the user interface using Vue 3. It transforms asynchronous plugin responses into convenient reactive references (composables):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive Stores`}),`: `,c.jsx(n.code,{children:`useFigmaStorage`}),` and `,c.jsx(n.code,{children:`useFigmaClientStorage`}),` (`,c.jsx(n.code,{children:`@dxtmisha/figma-ref`}),`) for instant data binding between UI and Figma storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Observers`}),`: `,c.jsx(n.code,{children:`useFigmaUiFrames`}),` for automatic updates of the available frame list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Selection Management`}),`: `,c.jsx(n.code,{children:`useFigmaUiSelected`}),` for linking UI-selected elements with Figma's active selection.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`system-features`,children:`System Features`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Seamless Interaction`}),`
Developers no longer need to manually manage `,c.jsx(n.code,{children:`postMessage`}),` calls and event listeners. The system handles routing and type validation automatically.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Out-of-the-box Reactivity`}),`
Using the Vue Composition API allows you to build plugin interfaces as easily as standard web applications, with data automatically persisting in the Figma document.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Type Safety`}),`
All messages and data structures are strictly typed, eliminating errors when passing data between isolated environments (UI and Sandbox).`]}),`
`,c.jsx(n.h2,{id:`why-use-this-ecosystem`,children:`Why Use This Ecosystem?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Development Speed`}),`: Ready-made foundation for typical tasks (selection, settings, screenshots).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Architecture`}),`: Clear separation of concerns between business logic and the user interface.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scalability`}),`: Easy to add new features thanks to the modular structure and the Messenger pattern.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};