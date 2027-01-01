import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/addTagHighlightMatch - Highlight matches in a string`}),`
`,l.jsx(t.h1,{id:`addtaghighlightmatch`,children:l.jsx(t.code,{children:`addTagHighlightMatch`})}),`
`,l.jsxs(t.p,{children:[`A utility for highlighting matches in a string by wrapping them in a `,l.jsx(t.code,{children:`<span>`}),` HTML tag with a specified class. It uses `,l.jsx(t.code,{children:`getSeparatingSearchExp`}),` to support multi-word search (space-separated).`]}),`
`,l.jsxs(t.p,{children:[`Use `,l.jsx(t.code,{children:`shouldEscape: true`}),` when rendering external text as HTML: text is escaped while generated highlight spans are retained. The default `,l.jsx(t.code,{children:`shouldEscape: false`}),` mode is intended for trusted content. `,l.jsx(t.code,{children:`value`}),` is converted to text; a `,l.jsx(t.code,{children:`search`}),` value other than a string or `,l.jsx(t.code,{children:`RegExp`}),` disables highlighting. `,l.jsx(t.code,{children:`SearchListData`}),` enables escaping explicitly.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — The initial value to process.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`search?: unknown`}),` — The search string (one or more words separated by spaces) or a regular expression.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options: AddTagHighlightMatchOptions = {}`}),` — Configuration options:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`className?: string`}),` — The CSS class to be added to the `,l.jsx(t.code,{children:`<span>`}),` tag (default: `,l.jsx(t.code,{children:`'sys-highlight-match'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`shouldEscape?: boolean`}),` — Whether to escape the string before adding highlighting (default: `,l.jsx(t.code,{children:`false`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`shouldRemoveTag?: boolean`}),` — Whether to strip existing HTML tags from the string (default: `,l.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`string`}),` — The string with HTML tags added for highlighting.`]}),`
`,l.jsx(c,{language:`typescript`,code:`
import { addTagHighlightMatch } from '@dxtmisha/functional-basic'

// Highlight a single word
addTagHighlightMatch('Hello world', 'hello')
// '<span class="sys-highlight-match">Hello</span> world'

// Highlight multiple words (OR logic)
addTagHighlightMatch('Apple and Banana', 'apple banana')
// '<span class="sys-highlight-match">Apple</span> and <span class="sys-highlight-match">Banana</span>'

// Custom class
addTagHighlightMatch('Test', 'test', { className: 'text-red' })
// '<span class="text-red">Test</span>'

// Tag removal (default behavior)
addTagHighlightMatch('<p>Hello <b>world</b></p>', 'world')
// 'Hello <span class="sys-highlight-match">world</span>'

// Preserving existing HTML tags
addTagHighlightMatch('<p>Hello <b>world</b></p>', 'world', { shouldRemoveTag: false })
// '<p>Hello <b><span class="sys-highlight-match">world</span></b></p>'

// With escaping while preserving raw HTML tags as text
addTagHighlightMatch('<b>bold</b>', 'bold', { shouldEscape: true, shouldRemoveTag: false })
// '&lt;b&gt;<span class="sys-highlight-match">bold</span>&lt;/b&gt;'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};