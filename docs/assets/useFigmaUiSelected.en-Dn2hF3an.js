import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaUiSelected - Managing selected frames in UI`}),`
`,c.jsx(r.h1,{id:`usefigmauiselected`,children:c.jsx(r.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(r.p,{children:`A composable for managing and observing the list of frame identifiers selected by the user within the plugin's interface. It provides tools for checking selection state and toggling selections.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Returns:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selected: ComputedRef<string[]>`}),` — A computed reference to the list of selected frame IDs.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`loading: ComputedRef<boolean>`}),` — A reactive flag indicating if the selection list is being fetched.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — A helper function that returns a computed boolean indicating if a specific frame is selected.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — A function to add or remove a frame from the selection list.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Check if a frame is selected
const active = isSelected('1:123')

// Toggle selection
toggleSelected('1:123', !active.value)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};