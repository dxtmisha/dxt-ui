import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaFramesSelected - Managing selected frames`}),`
`,c.jsxs(t.h1,{id:`class-figmaframesselected`,children:[`Class `,c.jsx(t.code,{children:`FigmaFramesSelected`})]}),`
`,c.jsx(t.p,{children:`A static utility class for managing a list of frame identifiers selected by the user within the plugin context. It handles data persistence using Figma's storage and ensures synchronization between the plugin logic and the user interface.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Persistence`}),` — The list of selected IDs is saved via `,c.jsx(t.code,{children:`FigmaStorage`}),`, allowing the selection to persist across plugin sessions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bi-directional Sync`}),` — The `,c.jsx(t.code,{children:`send()`}),` method initializes listeners for UI messages, enabling seamless updates to the selection list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Efficient Caching`}),` — Uses an internal cache to provide instant access to the selection list without frequent storage reads.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Since this is a static class, no instantiation is required. Typically, you only need to call the communication setup in your main plugin file.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaFramesSelected } from '@dxtmisha/figma-code'

// Setup listeners for UI messages
FigmaFramesSelected.send()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`selection-management`,children:`Selection Management`}),`
`,c.jsx(t.p,{children:`Methods for interacting with the current list of selected frame IDs.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: string): boolean`}),` — Checks if a specific frame ID is in the selection list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string[]`}),` — Retrieves the current list of selected frame IDs (uses cache).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(id: string): void`}),` — Adds a frame ID to the list and persists the change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: string): void`}),` — Removes a frame ID from the list and persists the change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Resets the cached list of selected frame IDs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggle(id: string, selected: boolean): void`}),` — Adds or removes an ID based on the `,c.jsx(t.code,{children:`selected`}),` flag.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`communication`,children:`Communication`}),`
`,c.jsx(t.p,{children:`Methods for synchronizing state with the UI.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(): void`}),` — Sets up `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` listeners to handle selection updates from the UI.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};