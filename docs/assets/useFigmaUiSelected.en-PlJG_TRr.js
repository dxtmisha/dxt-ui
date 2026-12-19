import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaUiSelected - Managing selected frames in UI`}),`
`,c.jsx(n.h1,{id:`usefigmauiselected`,children:c.jsx(n.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(n.p,{children:`A composable for managing and observing the list of frame identifiers selected by the user within the plugin's interface. It provides tools for checking selection state and toggling selections.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected: ComputedRef<string[]>`}),` — A computed reference to the list of selected frame IDs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: ComputedRef<boolean>`}),` — A reactive flag indicating if the selection list is being fetched.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — A helper function that returns a computed boolean indicating if a specific frame is selected.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — A function to add or remove a frame from the selection list.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Check if a frame is selected
const active = isSelected('1:123')

// Toggle selection
toggleSelected('1:123', !active.value)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};