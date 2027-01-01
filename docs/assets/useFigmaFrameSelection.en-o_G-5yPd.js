import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaFrameSelection - Observing frame selection (full info)`}),`
`,c.jsx(t.h1,{id:`usefigmaframeselection`,children:c.jsx(t.code,{children:`useFigmaFrameSelection`})}),`
`,c.jsxs(t.p,{children:[`A composable for retrieving and observing the detailed list of frames currently selected in Figma. Unlike `,c.jsx(t.code,{children:`useFigmaUiSelected`}),` (which only manages IDs in the UI), this composable provides full information about the selection, including names and screenshots, by listening to Figma's `,c.jsx(t.code,{children:`selectionchange`}),` events.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selection: ComputedRef<UiFigmaFramesList>`}),` — A computed reference to the list of selected frames (names, IDs, and screenshots).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelection(id: string): void`}),` — A method to programmatically change the selection in Figma to a specific element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: ComputedRef<boolean>`}),` — A reactive flag indicating if the selection data is being fetched.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { selection, setSelection, loading } = useFigmaFrameSelection()

// 'selection' updates whenever the user changes their selection in Figma
// 'setSelection' can be used to programmatically change the selection:
setSelection('12:34')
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