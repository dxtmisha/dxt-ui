import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/makeFigmaTexts - Track text elements`}),`
`,l.jsx(r.h1,{id:`makefigmatexts`,children:l.jsx(r.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(r.p,{children:[`A utility for automating the tracking of selection changes in Figma. It sets up a global `,l.jsx(r.code,{children:`selectionchange`}),` event listener that collects text element data and screenshots of the current page, sending this information to the plugin's UI.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Parameters:`}),`
None.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Returns:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Initialization in the main part of the plugin (typically code.ts)
makeFigmaTexts()

// Now, every time the user changes the selection, 
// the UI will receive updated text data and screenshots.
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};