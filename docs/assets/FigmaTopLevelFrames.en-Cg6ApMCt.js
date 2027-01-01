import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaTopLevelFrames - Managing top-level frames`}),`
`,c.jsxs(t.h1,{id:`class-figmatoplevelframes`,children:[`Class `,c.jsx(t.code,{children:`FigmaTopLevelFrames`})]}),`
`,c.jsx(t.p,{children:`A static utility class for managing and synchronizing the list of top-level frames and sections on the current Figma page. It formats the nodes into a simplified list for display in the plugin's UI.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated List Generation`}),` — Automatically identifies frames and sections at the root of the current page.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Visual Data`}),` — Exports JPG screenshots for each frame to provide a visual preview in the UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Message Integration`}),` — The `,c.jsx(t.code,{children:`send()`}),` method sets up listeners to automatically respond to UI requests for the frame list.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Since this is a static class, no instantiation is required. Typically, you only need to call the communication setup in your main plugin file.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames } from '@dxtmisha/figma-code'

// Setup listener for UI requests
FigmaTopLevelFrames.send()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(): Promise<UiFigmaFramesList>`}),` — Retrieves, formats, and caches the list of top-level frames.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Resets the cached list of top-level frames.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`communication`,children:`Communication`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static send(): void`}),` — Initializes `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` listeners to handle frame list requests from the UI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.h4,{id:`uifigmaframeslist`,children:c.jsx(t.code,{children:`UiFigmaFramesList`})}),`
`,c.jsx(t.p,{children:`An array of objects representing top-level frames.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — The frame's name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — The frame's unique ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Uint8Array | string`}),` — The exported JPG screenshot of the frame.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};