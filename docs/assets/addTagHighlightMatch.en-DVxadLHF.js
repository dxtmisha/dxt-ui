import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/addTagHighlightMatch - Highlight matches in a string`}),`
`,l.jsx(n.h1,{id:`addtaghighlightmatch`,children:l.jsx(n.code,{children:`addTagHighlightMatch`})}),`
`,l.jsxs(n.p,{children:[`A utility for highlighting matches in a string by wrapping them in a `,l.jsx(n.code,{children:`<span>`}),` HTML tag with a specified class. It uses `,l.jsx(n.code,{children:`getSeparatingSearchExp`}),` to support multi-word search (space-separated).`]}),`
`,l.jsxs(n.p,{children:[`Use `,l.jsx(n.code,{children:`shouldEscape: true`}),` when rendering external text as HTML: text is escaped while generated highlight spans are retained. The default `,l.jsx(n.code,{children:`shouldEscape: false`}),` mode is intended for trusted content. `,l.jsx(n.code,{children:`value`}),` is converted to text; a `,l.jsx(n.code,{children:`search`}),` value other than a string or `,l.jsx(n.code,{children:`RegExp`}),` disables highlighting. `,l.jsx(n.code,{children:`SearchListData`}),` enables escaping explicitly.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — The initial value to process.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`search?: unknown`}),` — The search string (one or more words separated by spaces) or a regular expression.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options: AddTagHighlightMatchOptions = {}`}),` — Configuration options:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`className?: string`}),` — The CSS class to be added to the `,l.jsx(n.code,{children:`<span>`}),` tag (default: `,l.jsx(n.code,{children:`'sys-highlight-match'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`shouldEscape?: boolean`}),` — Whether to escape the string before adding highlighting (default: `,l.jsx(n.code,{children:`false`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`shouldRemoveTag?: boolean`}),` — Whether to strip existing HTML tags from the string (default: `,l.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`string`}),` — The string with HTML tags added for highlighting.`]}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};