import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/setupFrameSelection - Setup bidirectional selection`}),`
`,c.jsx(r.h1,{id:`setupframeselection`,children:c.jsx(r.code,{children:`setupFrameSelection`})}),`
`,c.jsx(r.p,{children:`Sets up bidirectional frame selection management between the Figma backend and the plugin UI. This single function handles both automatic tracking of what the user is currently looking at and programmatic selection from the interface.`}),`
`,c.jsxs(r.ol,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Selection Tracking`}),` — Automatically calls `,c.jsx(r.code,{children:`makeFigmaFrameSelection()`}),`, which starts observing user selection changes in Figma and sends detailed data (names, IDs, screenshots) to the UI.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Remote Control`}),` — Registers a listener for the `,c.jsx(r.code,{children:`UI_FIGMA_FRAME_SET_SELECTION`}),` message. When the UI sends this message with an ID, the backend finds the object, selects it, and zooms the viewport to focus on it.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`void`})]}),`
`,c.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Call this during plugin backend initialization
setupFrameSelection()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};