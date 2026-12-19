import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Classes/FigmaStorage - Working with document storage`}),`
`,c.jsxs(n.h1,{id:`class-figmastorage`,children:[`Class `,c.jsx(n.code,{children:`FigmaStorage`})]}),`
`,c.jsxs(n.p,{children:[`A high-level wrapper for Figma's `,c.jsx(n.code,{children:`setPluginData`}),` and `,c.jsx(n.code,{children:`getPluginData`}),` APIs. It allows for storing structured data directly within the Figma document, either globally (`,c.jsx(n.code,{children:`figma.root`}),`) or attached to specific nodes. These data are shared among all users collaborating on the file.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Node-Specific Storage`}),` — Data can be bound to any Figma node (Frame, Group, etc.) or the document root.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shared Access`}),` — Unlike client storage, plugin data is saved inside the `,c.jsx(n.code,{children:`.fig`}),` file and is synchronized across all users.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instance Management`}),` — The class uses internal caching to ensure that multiple calls for the same key on the same node return the same instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Serialization`}),` — Handles JSON conversion for complex data structures transparently.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Access an instance using static methods. You can provide a raw node or a node ID.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaStorage } from '@dxtmisha/figma-code'

// Get instance for the entire document
const globalStorage = FigmaStorage.getInstance<object>('app-settings')

// Get instance for a specific node by ID
const nodeStorage = await FigmaStorage.getInstanceById<string>('element-name', '1:123')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsx(n.p,{children:`Methods for managing data stored in the document.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(defaultValue?: T | (() => T)): T | undefined`}),` — Retrieves data from the node. Sets a default value if the storage is empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Updates the data for the node and returns the new value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Clears the plugin data for the specified key on the node.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`instance-management-static`,children:`Instance Management (Static)`}),`
`,c.jsx(n.p,{children:`Methods for retrieving class instances.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance<T>(name: string, item: UiFigmaNode): FigmaStorage<T>`}),` — Returns an instance for a specific node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstanceById<T>(name: string, id?: string): Promise<FigmaStorage<T>>`}),` — Asynchronously retrieves an instance using a node ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Resets the registry of cached storage instances.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};