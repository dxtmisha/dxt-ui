import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/removeTag - Remove HTML and XML tags from a string`}),`
`,l.jsx(t.h1,{id:`removetag`,children:l.jsx(t.code,{children:`removeTag`})}),`
`,l.jsx(t.p,{children:`A high-performance utility for stripping all HTML/XML tags or specific target tags from a string while preserving inner text content.`}),`
`,l.jsxs(t.p,{children:[`The result is plain text. Removing tags can join adjacent parts into a string that resembles HTML. Use `,l.jsx(t.code,{children:`textContent`}),` or interpolation for text output; when generating HTML, encode the text with `,l.jsx(t.code,{children:`encodeAttribute`}),` or enable `,l.jsx(t.code,{children:`shouldEscape`}),` in the highlighter.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Full HTML/XML & Structure Support`}),` — Removes standard elements, self-closing void tags (`,l.jsx(t.code,{children:`<br/>`}),`, `,l.jsx(t.code,{children:`<img />`}),`), multiline elements, HTML comments (`,l.jsx(t.code,{children:`<!-- ... -->`}),`, `,l.jsx(t.code,{children:`<!-- ... --!>`}),`), `,l.jsx(t.code,{children:`<!DOCTYPE ...>`}),` (including quoted identifiers with `,l.jsx(t.code,{children:`>`}),`), `,l.jsx(t.code,{children:`<![CDATA[...]]>`}),`, and `,l.jsx(t.code,{children:`<?xml ...?>`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Targeted Tag Filtering`}),` — Strip only designated tags (e.g. `,l.jsx(t.code,{children:`'b'`}),` or `,l.jsx(t.code,{children:`['b', 'i']`}),`) while keeping the rest of the markup intact.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Minified HTML & Attribute Robustness`}),` — Accurately handles adjacent quoted attributes without whitespace (`,l.jsx(t.code,{children:`<img src="x"onerror="alert(1)">`}),`, `,l.jsx(t.code,{children:`<div class="a"id="b">`}),`) and attributes containing `,l.jsx(t.code,{children:`>`}),` or `,l.jsx(t.code,{children:`/>`}),` inside quotes.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Fast-Path Bailout`}),` — Instantly returns the input string if it contains no `,l.jsx(t.code,{children:`<`}),` character, bypassing regular expression execution entirely.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Attribute Handling`}),` — Distinguishes quoted and unquoted values, including attributes in incomplete markup.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Replacement Pattern Safe`}),` — Uses a replacer function `,l.jsx(t.code,{children:`() => replacement`}),` to treat special replacement strings (`,l.jsx(t.code,{children:`$&`}),`, `,l.jsx(t.code,{children:`$1`}),`, `,l.jsx(t.code,{children:`$$`}),`) literally, preventing unexpected regex capture insertions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Compiled Regex Caching`}),` — Automatically memoizes dynamic tag and content tag patterns in bounded caches (up to 128 entries each) with canonical key sorting to avoid recompilation overhead.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Isomorphic & SSR Ready`}),` — Pure function with zero DOM dependencies (`,l.jsx(t.code,{children:`window`}),`/`,l.jsx(t.code,{children:`document`}),`), fully safe for server-side rendering (SSR/SSG).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Search Highlight Cleanup`}),` — Perfectly complements `,l.jsx(t.code,{children:`addTagHighlightMatch`}),` by safely stripping `,l.jsx(t.code,{children:`<span class="sys-highlight-match">`}),` tags.`]}),`
`]}),`
`,l.jsxs(t.blockquote,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Note:`}),` By default (`,l.jsx(t.code,{children:`removeContent = true`}),`), executable and styling tags (`,l.jsx(t.code,{children:`<script>`}),`, `,l.jsx(t.code,{children:`<style>`}),`, `,l.jsx(t.code,{children:`<noscript>`}),`) or tags specified in `,l.jsx(t.code,{children:`removeContent`}),` are silently removed along with their inner content without applying `,l.jsx(t.code,{children:`replacement`}),`, preventing script code and CSS rules from leaking into plain text. Other formatting and layout tags preserve their inner text, and their tag markup is replaced with `,l.jsx(t.code,{children:`replacement`}),`. When `,l.jsx(t.code,{children:`tag`}),` is specified, only matching tags are processed, but executable tags continue to be stripped with their content unless `,l.jsx(t.code,{children:`removeContent: false`}),` is explicitly set.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — The initial value converted to text before processing.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options?: RemoveTagOptions`}),` — Options object to configure tag removal:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`tag?: string | string[]`}),` — Specific tag or list of tags to remove. If omitted (`,l.jsx(t.code,{children:`undefined`}),`), removes all HTML/XML tags.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`replacement?: string`}),` — Replacement string for removed tags (not applied to silently removed content blocks; default is `,l.jsx(t.code,{children:`''`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`removeContent?: boolean | string | string[]`}),` — Whether to remove the inner content of `,l.jsx(t.code,{children:`<script>`}),`, `,l.jsx(t.code,{children:`<style>`}),`, and `,l.jsx(t.code,{children:`<noscript>`}),` tags (or specific tags). Default is `,l.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`string`}),` — Cleaned string without tags. Returns an empty string `,l.jsx(t.code,{children:`''`}),` if `,l.jsx(t.code,{children:`value`}),` is `,l.jsx(t.code,{children:`null`}),` or `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { removeTag } from '@dxtmisha/functional-basic'

// 1. Remove all HTML tags (script and style blocks are removed with content by default)
removeTag('<p>Hello <b>world</b>!</p><script>alert(1)<\/script>')
// => 'Hello world!'

// 2. Remove nested and multiline tags
removeTag('<div class="card">
  <span>Content</span>
</div>')
// => '
  Content
'

// 3. Remove self-closing and void tags
removeTag('Line 1<br/>Line 2<hr><img src="pic.jpg" alt="photo" />')
// => 'Line 1Line 2'

// 4. Remove comments, DOCTYPE, and CDATA
removeTag('<!DOCTYPE html><!-- comment -->Hello <![CDATA[data]]>')
// => 'Hello '

// 5. Remove only specific tags (single tag or array)
removeTag('<b>Bold</b> and <i>Italic</i> and <p>Text</p>', { tag: 'b' })
// => 'Bold and <i>Italic</i> and <p>Text</p>'

removeTag('<b>Bold</b> and <i>Italic</i> and <p>Text</p>', { tag: ['b', 'i'] })
// => 'Bold and Italic and <p>Text</p>'

// 6. Minified HTML and adjacent quoted attributes without whitespace
removeTag('<img src="x"onerror="alert(1)">Hello')
// => 'Hello'

removeTag('<div class="a"id="b">Content</div>', { tag: 'div' })
// => 'Content'

// 7. Custom replacement string (safe for literal dollar signs)
removeTag('<p>Hello</p><p>world</p>', { replacement: ' ' })
// => ' Hello  world '

removeTag('<p>Item</p>', { replacement: '$100' })
// => '$100Item$100'

// 8. Preserving script/style inner content (removeContent = false)
removeTag('<p>Hello</p><script>alert(1)<\/script>', { removeContent: false })
// => 'Helloalert(1)'

// 9. Removing specific tags with their content (removeContent = 'pre' or array of tags)
removeTag('<p>Article</p><pre>const x = 10;</pre><code>var y = 20;</code>', { removeContent: 'pre' })
// => 'Articlevar y = 20;'

// 10. Cleaning search highlight matches
import { addTagHighlightMatch } from '@dxtmisha/functional-basic'

const highlighted = addTagHighlightMatch('Apple and Banana', 'apple')
// '<span class="sys-highlight-match">Apple</span> and Banana'

removeTag(highlighted, { tag: 'span' })
// 'Apple and Banana'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};