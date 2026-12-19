import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Functions/setupFrameSelection - Setup bidirectional selection`}),`
`,c.jsx(n.h1,{id:`setupframeselection`,children:c.jsx(n.code,{children:`setupFrameSelection`})}),`
`,c.jsx(n.p,{children:`Sets up bidirectional frame selection management between the Figma backend and the plugin UI. This single function handles both automatic tracking of what the user is currently looking at and programmatic selection from the interface.`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Selection Tracking`}),` — Automatically calls `,c.jsx(n.code,{children:`makeFigmaFrameSelection()`}),`, which starts observing user selection changes in Figma and sends detailed data (names, IDs, screenshots) to the UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Remote Control`}),` — Registers a listener for the `,c.jsx(n.code,{children:`UI_FIGMA_FRAME_SET_SELECTION`}),` message. When the UI sends this message with an ID, the backend finds the object, selects it, and zooms the viewport to focus on it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Call this during plugin backend initialization
setupFrameSelection()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};