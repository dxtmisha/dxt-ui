import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/figma-code/Functions/makeFigmaTexts - Track text elements`}),`
`,l.jsx(n.h1,{id:`makefigmatexts`,children:l.jsx(n.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(n.p,{children:[`A utility for automating the tracking of selection changes in Figma. It sets up a global `,l.jsx(n.code,{children:`selectionchange`}),` event listener that collects text element data and screenshots of the current page, sending this information to the plugin's UI.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Parameters:`}),`
None.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Initialization in the main part of the plugin (typically code.ts)
makeFigmaTexts()

// Now, every time the user changes the selection, 
// the UI will receive updated text data and screenshots.
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};