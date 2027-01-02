import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/setupFrameSelection - Setup bidirectional selection`}),`
`,c.jsx(t.h1,{id:`setupframeselection`,children:c.jsx(t.code,{children:`setupFrameSelection`})}),`
`,c.jsx(t.p,{children:`Sets up bidirectional frame selection management between the Figma backend and the plugin UI. This single function handles both automatic tracking of what the user is currently looking at and programmatic selection from the interface.`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selection Tracking`}),` — Automatically calls `,c.jsx(t.code,{children:`makeFigmaFrameSelection()`}),`, which starts observing user selection changes in Figma and sends detailed data (names, IDs, screenshots) to the UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Remote Control`}),` — Registers a listener for the `,c.jsx(t.code,{children:`UI_FIGMA_FRAME_SET_SELECTION`}),` message. When the UI sends this message with an ID, the backend finds the object, selects it, and zooms the viewport to focus on it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Call this during plugin backend initialization
setupFrameSelection()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};