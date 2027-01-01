import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/makeFigmaFrameSelection - Tracking selection`}),`
`,c.jsx(t.h1,{id:`makefigmaframeselection`,children:c.jsx(t.code,{children:`makeFigmaFrameSelection`})}),`
`,c.jsxs(t.p,{children:[`Activates a global listener for the `,c.jsx(t.code,{children:`selectionchange`}),` event in Figma. It is used to synchronize the state of selected elements between the Figma sandbox (Backend) and the plugin's UI (Frontend).`]}),`
`,c.jsxs(t.p,{children:[`This function is designed to be used in the Figma plugin's code (Backend). It automatically subscribes to user selection changes. Each time the selection changes, data about the selected elements (including names, IDs, and JPG screenshots) are collected and sent to the User Interface (UI) via the `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),`. This eliminates the need to manually set up event listeners and handle image exports for each selected object.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { makeFigmaFrameSelection } from '@dxtmisha/figma-code'

// Initialization in the plugin code (Backend)
makeFigmaFrameSelection()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};