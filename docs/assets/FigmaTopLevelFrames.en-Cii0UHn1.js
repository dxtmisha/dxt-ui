import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Classes/FigmaTopLevelFrames - Managing top-level frames`}),`
`,c.jsxs(n.h1,{id:`class-figmatoplevelframes`,children:[`Class `,c.jsx(n.code,{children:`FigmaTopLevelFrames`})]}),`
`,c.jsx(n.p,{children:`A static utility class for managing and synchronizing the list of top-level frames and sections on the current Figma page. It formats the nodes into a simplified list for display in the plugin's UI.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated List Generation`}),` — Automatically identifies frames and sections at the root of the current page.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Visual Data`}),` — Exports JPG screenshots for each frame to provide a visual preview in the UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Message Integration`}),` — The `,c.jsx(n.code,{children:`send()`}),` method sets up listeners to automatically respond to UI requests for the frame list.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Since this is a static class, no instantiation is required. Typically, you only need to call the communication setup in your main plugin file.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames } from '@dxtmisha/figma-code'

// Setup listener for UI requests
FigmaTopLevelFrames.send()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(): Promise<UiFigmaFramesList>`}),` — Retrieves, formats, and caches the list of top-level frames.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Resets the cached list of top-level frames.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`communication`,children:`Communication`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static send(): void`}),` — Initializes `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` listeners to handle frame list requests from the UI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h4,{id:`uifigmaframeslist`,children:c.jsx(n.code,{children:`UiFigmaFramesList`})}),`
`,c.jsx(n.p,{children:`An array of objects representing top-level frames.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — The frame's name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — The frame's unique ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Uint8Array | string`}),` — The exported JPG screenshot of the frame.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};