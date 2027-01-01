import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaStorage - Working with document storage`}),`
`,c.jsxs(t.h1,{id:`class-figmastorage`,children:[`Class `,c.jsx(t.code,{children:`FigmaStorage`})]}),`
`,c.jsxs(t.p,{children:[`A high-level wrapper for Figma's `,c.jsx(t.code,{children:`setPluginData`}),` and `,c.jsx(t.code,{children:`getPluginData`}),` APIs. It allows for storing structured data directly within the Figma document, either globally (`,c.jsx(t.code,{children:`figma.root`}),`) or attached to specific nodes. These data are shared among all users collaborating on the file.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Node-Specific Storage`}),` — Data can be bound to any Figma node (Frame, Group, etc.) or the document root.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shared Access`}),` — Unlike client storage, plugin data is saved inside the `,c.jsx(t.code,{children:`.fig`}),` file and is synchronized across all users.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instance Management`}),` — The class uses internal caching to ensure that multiple calls for the same key on the same node return the same instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Serialization`}),` — Handles JSON conversion for complex data structures transparently.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Access an instance using static methods. You can provide a raw node or a node ID.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorage } from '@dxtmisha/figma-code'

// Get instance for the entire document
const globalStorage = FigmaStorage.getInstance<object>('app-settings')

// Get instance for a specific node by ID
const nodeStorage = await FigmaStorage.getInstanceById<string>('element-name', '1:123')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsx(t.p,{children:`Methods for managing data stored in the document.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(defaultValue?: T | (() => T)): T | undefined`}),` — Retrieves data from the node. Sets a default value if the storage is empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Updates the data for the node and returns the new value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(): this`}),` — Clears the plugin data for the specified key on the node.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`instance-management-static`,children:`Instance Management (Static)`}),`
`,c.jsx(t.p,{children:`Methods for retrieving class instances.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance<T>(name: string, item: UiFigmaNode): FigmaStorage<T>`}),` — Returns an instance for a specific node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstanceById<T>(name: string, id?: string): Promise<FigmaStorage<T>>`}),` — Asynchronously retrieves an instance using a node ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Resets the registry of cached storage instances.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};