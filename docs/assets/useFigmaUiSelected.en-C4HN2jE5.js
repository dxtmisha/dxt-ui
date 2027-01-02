import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaUiSelected - Managing selected frames in UI`}),`
`,c.jsx(t.h1,{id:`usefigmauiselected`,children:c.jsx(t.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(t.p,{children:`A composable for managing and observing the list of frame identifiers selected by the user within the plugin's interface. It provides tools for checking selection state and toggling selections.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected: ComputedRef<string[]>`}),` — A computed reference to the list of selected frame IDs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: ComputedRef<boolean>`}),` — A reactive flag indicating if the selection list is being fetched.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — A helper function that returns a computed boolean indicating if a specific frame is selected.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — A function to add or remove a frame from the selection list.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Check if a frame is selected
const active = isSelected('1:123')

// Toggle selection
toggleSelected('1:123', !active.value)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};