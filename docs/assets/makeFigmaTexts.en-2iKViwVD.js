import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/makeFigmaTexts - Track text elements`}),`
`,l.jsx(t.h1,{id:`makefigmatexts`,children:l.jsx(t.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(t.p,{children:[`A utility for automating the tracking of selection changes in Figma. It sets up a global `,l.jsx(t.code,{children:`selectionchange`}),` event listener that collects text element data and screenshots of the current page, sending this information to the plugin's UI.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Parameters:`}),`
None.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Initialization in the main part of the plugin (typically code.ts)
makeFigmaTexts()

// Now, every time the user changes the selection, 
// the UI will receive updated text data and screenshots.
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};