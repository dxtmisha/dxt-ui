import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getArrayHighlightMatch - Structured highlight matches`}),`
`,l.jsx(t.h1,{id:`getarrayhighlightmatch`,children:l.jsx(t.code,{children:`getArrayHighlightMatch`})}),`
`,l.jsxs(t.p,{children:[`A utility for splitting a string into an array of objects for highlighting matches. Each object contains the `,l.jsx(t.code,{children:`text`}),` and a boolean `,l.jsx(t.code,{children:`isMatch`}),` indicating if it matches the search query. This is useful for UI frameworks like Vue or React to render highlighted text without using `,l.jsx(t.code,{children:`v-html`}),`.`]}),`
`,l.jsxs(t.p,{children:[`Zero-length matches are ignored. With Unicode flags `,l.jsx(t.code,{children:`u`}),` or `,l.jsx(t.code,{children:`v`}),`, the search advances over a complete code point, including emoji, without changing the input RegExp's state.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — The initial value or string to process.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`search?: string | RegExp`}),` — The search string (supports space-separated multi-word search) or regular expression.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`HighlightMatchItem[]`}),` (`,l.jsx(t.code,{children:`{ text: string, isMatch: boolean }[]`}),`) — An array of text segments with match status.`]}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getArrayHighlightMatch } from '@dxtmisha/functional-basic'

const result = getArrayHighlightMatch('Hello world', 'hello')
/*
[
{ text: 'Hello', isMatch: true },
{ text: ' world', isMatch: false }
]
*/

// Render each segment.text as plain text.
// Use segment.isMatch to choose the highlighting class.
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};