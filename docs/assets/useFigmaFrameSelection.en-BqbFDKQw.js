import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaFrameSelection - Observing frame selection (full info)`}),`
`,c.jsx(n.h1,{id:`usefigmaframeselection`,children:c.jsx(n.code,{children:`useFigmaFrameSelection`})}),`
`,c.jsxs(n.p,{children:[`A composable for retrieving and observing the detailed list of frames currently selected in Figma. Unlike `,c.jsx(n.code,{children:`useFigmaUiSelected`}),` (which only manages IDs in the UI), this composable provides full information about the selection, including names and screenshots, by listening to Figma's `,c.jsx(n.code,{children:`selectionchange`}),` events.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selection: ComputedRef<UiFigmaFramesList>`}),` — A computed reference to the list of selected frames (names, IDs, and screenshots).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelection(id: string): void`}),` — A method to programmatically change the selection in Figma to a specific element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: ComputedRef<boolean>`}),` — A reactive flag indicating if the selection data is being fetched.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { selection, setSelection, loading } = useFigmaFrameSelection()

// 'selection' updates whenever the user changes their selection in Figma
// 'setSelection' can be used to programmatically change the selection:
setSelection('12:34')
`})}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Represents a simplified frame element for the UI.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — The name of the frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — The unique identifier of the element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Uint8Array | string`}),` — The image of the frame (optional).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframeslist`,children:c.jsx(n.code,{children:`UiFigmaFramesList`})}),`
`,c.jsxs(n.p,{children:[`A list of `,c.jsx(n.code,{children:`UiFigmaFramesItem`}),` objects.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};