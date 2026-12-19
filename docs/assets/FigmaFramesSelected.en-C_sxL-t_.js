import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Classes/FigmaFramesSelected - Managing selected frames`}),`
`,c.jsxs(n.h1,{id:`class-figmaframesselected`,children:[`Class `,c.jsx(n.code,{children:`FigmaFramesSelected`})]}),`
`,c.jsx(n.p,{children:`A static utility class for managing a list of frame identifiers selected by the user within the plugin context. It handles data persistence using Figma's storage and ensures synchronization between the plugin logic and the user interface.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Persistence`}),` — The list of selected IDs is saved via `,c.jsx(n.code,{children:`FigmaStorage`}),`, allowing the selection to persist across plugin sessions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bi-directional Sync`}),` — The `,c.jsx(n.code,{children:`send()`}),` method initializes listeners for UI messages, enabling seamless updates to the selection list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Efficient Caching`}),` — Uses an internal cache to provide instant access to the selection list without frequent storage reads.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Since this is a static class, no instantiation is required. Typically, you only need to call the communication setup in your main plugin file.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaFramesSelected } from '@dxtmisha/figma-code'

// Setup listeners for UI messages
FigmaFramesSelected.send()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`selection-management`,children:`Selection Management`}),`
`,c.jsx(n.p,{children:`Methods for interacting with the current list of selected frame IDs.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: string): boolean`}),` — Checks if a specific frame ID is in the selection list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string[]`}),` — Retrieves the current list of selected frame IDs (uses cache).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(id: string): void`}),` — Adds a frame ID to the list and persists the change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: string): void`}),` — Removes a frame ID from the list and persists the change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Resets the cached list of selected frame IDs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggle(id: string, selected: boolean): void`}),` — Adds or removes an ID based on the `,c.jsx(n.code,{children:`selected`}),` flag.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`communication`,children:`Communication`}),`
`,c.jsx(n.p,{children:`Methods for synchronizing state with the UI.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(): void`}),` — Sets up `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` listeners to handle selection updates from the UI.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};