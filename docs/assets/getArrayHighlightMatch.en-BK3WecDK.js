import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getArrayHighlightMatch - Structured highlight matches`}),`
`,l.jsx(n.h1,{id:`getarrayhighlightmatch`,children:l.jsx(n.code,{children:`getArrayHighlightMatch`})}),`
`,l.jsxs(n.p,{children:[`A utility for splitting a string into an array of objects for highlighting matches. Each object contains the `,l.jsx(n.code,{children:`text`}),` and a boolean `,l.jsx(n.code,{children:`isMatch`}),` indicating if it matches the search query. This is useful for UI frameworks like Vue or React to render highlighted text without using `,l.jsx(n.code,{children:`v-html`}),`.`]}),`
`,l.jsxs(n.p,{children:[`Zero-length matches are ignored. With Unicode flags `,l.jsx(n.code,{children:`u`}),` or `,l.jsx(n.code,{children:`v`}),`, the search advances over a complete code point, including emoji, without changing the input RegExp's state.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — The initial value or string to process.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`search?: string | RegExp`}),` — The search string (supports space-separated multi-word search) or regular expression.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`HighlightMatchItem[]`}),` (`,l.jsx(n.code,{children:`{ text: string, isMatch: boolean }[]`}),`) — An array of text segments with match status.`]}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};