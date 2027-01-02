import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/# About the Library`}),`
`,c.jsx(t.h1,{id:`ui-figma-ecosystem`,children:`UI Figma Ecosystem`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`UI Figma`}),` system is a comprehensive infrastructure for developing Figma plugins. It is designed to bridge the gap between the "Code Side" (plugin backend) and the "UI Side" (frontend), providing seamless interaction, reactive data management, and full type safety.`]}),`
`,c.jsx(t.p,{children:`The ecosystem is built on a three-tier architecture, where each layer handles a specific part of the plugin lifecycle.`}),`
`,c.jsx(t.h2,{id:`three-layers-of-interaction`,children:`Three Layers of Interaction`}),`
`,c.jsx(t.h3,{id:`1-communication-core-dxtmishafigma`,children:`1. Communication Core (@dxtmisha/figma)`}),`
`,c.jsx(t.p,{children:`The fundamental package that defines interaction protocols. It contains:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Message type constants.`}),`
`,c.jsx(t.li,{children:`Shared data types and interfaces.`}),`
`,c.jsx(t.li,{children:`Abstract messenger classes to standardize data exchange.`}),`
`,c.jsx(t.li,{children:`Utilities for routing messages between the UI and the Figma sandbox.`}),`
`]}),`
`,c.jsx(t.h3,{id:`2-plugin-logic-dxtmishafigma-code`,children:`2. Plugin Logic (@dxtmisha/figma-code)`}),`
`,c.jsx(t.p,{children:`A package running in the Figma execution environment (Sandbox). This is the "brain" of the plugin, with direct access to the Figma API:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Element Analysis`}),`: `,c.jsx(t.code,{children:`FigmaItem`}),` and `,c.jsx(t.code,{children:`FigmaFrame`}),` classes for deep document structure exploration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Persistence`}),`: `,c.jsx(t.code,{children:`FigmaStorage`}),` for working with PluginData (storing data directly in the `,c.jsx(t.code,{children:`.fig`}),` file).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Exporting`}),`: Tools for automated screenshot creation and asset export.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronization`}),`: `,c.jsx(t.code,{children:`FigmaTopLevelFrames`}),` and `,c.jsx(t.code,{children:`FigmaFramesSelected`}),` classes for passing the current document state to the UI.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-reactive-interface-dxtmishafigma-ref`,children:`3. Reactive Interface (@dxtmisha/figma-ref)`}),`
`,c.jsx(t.p,{children:`A package for developing the user interface using Vue 3. It transforms asynchronous plugin responses into convenient reactive references (composables):`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive Stores`}),`: `,c.jsx(t.code,{children:`useFigmaStorage`}),` and `,c.jsx(t.code,{children:`useFigmaClientStorage`}),` (`,c.jsx(t.code,{children:`@dxtmisha/figma-ref`}),`) for instant data binding between UI and Figma storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Observers`}),`: `,c.jsx(t.code,{children:`useFigmaUiFrames`}),` for automatic updates of the available frame list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selection Management`}),`: `,c.jsx(t.code,{children:`useFigmaUiSelected`}),` for linking UI-selected elements with Figma's active selection.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`system-features`,children:`System Features`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Seamless Interaction`}),`
Developers no longer need to manually manage `,c.jsx(t.code,{children:`postMessage`}),` calls and event listeners. The system handles routing and type validation automatically.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Out-of-the-box Reactivity`}),`
Using the Vue Composition API allows you to build plugin interfaces as easily as standard web applications, with data automatically persisting in the Figma document.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Type Safety`}),`
All messages and data structures are strictly typed, eliminating errors when passing data between isolated environments (UI and Sandbox).`]}),`
`,c.jsx(t.h2,{id:`why-use-this-ecosystem`,children:`Why Use This Ecosystem?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Development Speed`}),`: Ready-made foundation for typical tasks (selection, settings, screenshots).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Architecture`}),`: Clear separation of concerns between business logic and the user interface.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scalability`}),`: Easy to add new features thanks to the modular structure and the Messenger pattern.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};