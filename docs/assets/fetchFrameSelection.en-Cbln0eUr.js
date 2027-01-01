import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma/Functions/fetchFrameSelection - Fetching current selection`}),`
`,c.jsx(t.h1,{id:`fetchframeselection`,children:c.jsx(t.code,{children:`fetchFrameSelection`})}),`
`,c.jsx(t.p,{children:`A utility for retrieving and observing the list of elements currently selected by the user in Figma. It provides detailed information about the current selection, including names, IDs, and screenshots.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (value: UiFigmaFramesList) => void`}),` — A function called whenever the selection is updated.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { fetchFrameSelection } from '@dxtmisha/figma'

fetchFrameSelection((frames) => {
  console.log('Current selection updated:', frames)
})
`})}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Represents a simplified frame element for the UI.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — The name of the frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — The unique identifier of the element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Uint8Array | string`}),` — The image of the frame (optional).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframeslist`,children:c.jsx(t.code,{children:`UiFigmaFramesList`})}),`
`,c.jsxs(t.p,{children:[`A list of `,c.jsx(t.code,{children:`UiFigmaFramesItem`}),` objects.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};