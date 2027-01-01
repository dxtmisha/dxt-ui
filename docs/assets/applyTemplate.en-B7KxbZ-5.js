import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/applyTemplate - Applying a template to text`}),`
`,l.jsx(t.h1,{id:`applytemplate`,children:l.jsx(t.code,{children:`applyTemplate`})}),`
`,l.jsxs(t.p,{children:[`A high-performance utility for applying templates to text, substituting positional markers (`,l.jsx(t.code,{children:`%d`}),`..`,l.jsx(t.code,{children:`%v`}),`), paired block tags (`,l.jsx(t.code,{children:`[tag]content[/tag]`}),`, `,l.jsx(t.code,{children:`{tag}content{/tag}`}),`), and named placeholders (`,l.jsx(t.code,{children:`[key]`}),`, `,l.jsx(t.code,{children:`{key}`}),`) with values from an object or array.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Dual Bracket Syntax`}),` — Interoperably supports both square brackets `,l.jsx(t.code,{children:`[key]`}),` and curly braces `,l.jsx(t.code,{children:`{key}`}),` in the same template string.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Block Tags & Content Substitution`}),` — Supports paired tags (`,l.jsx(t.code,{children:`[tag]content[/tag]`}),` or `,l.jsx(t.code,{children:`{tag}content{/tag}`}),`) with automatic interpolation of inner content via `,l.jsx(t.code,{children:`[content]`}),` or `,l.jsx(t.code,{children:`{content}`}),` macros.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`$O(1)$ Positional List Markers`}),` — Directly maps array elements to positional macros `,l.jsx(t.code,{children:`%d`}),` through `,l.jsx(t.code,{children:`%v`}),` (up to 19 positional arguments) via constant-time character code offset arithmetic.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Prototype Pollution Safe`}),` — Uses `,l.jsx(t.code,{children:`hasKey`}),` to strictly verify own object properties, ignoring inherited prototype properties (`,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),`, `,l.jsx(t.code,{children:`constructor`}),`, `,l.jsx(t.code,{children:`__proto__`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Replacement Token Safe`}),` — Treats dollar signs (`,l.jsx(t.code,{children:`$`}),`) in replacement values and tag content literally without unintended regex capture substitution bugs.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Fast-Path Bailouts`}),` — Bypasses regular expression execution instantly if the template string contains no `,l.jsx(t.code,{children:`%`}),`, brackets `,l.jsx(t.code,{children:`[`}),`/`,l.jsx(t.code,{children:`{`}),`, or tag slashes `,l.jsx(t.code,{children:`/`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`String Conversion`}),` — Uses `,l.jsx(t.code,{children:`String()`}),` for the original text and replacement values; preserves `,l.jsx(t.code,{children:`0`}),` and `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Isomorphic & SSR Ready`}),` — Pure functional implementation without dependencies on browser globals or DOM APIs.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`text: unknown`}),` — The original text or value containing template markers. Automatically coerced to string.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`replacement?: unknown`}),` — (Optional) An object or array with replacements. Other values are ignored; omitting the argument preserves the original text.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsxs(t.strong,{children:[`Replacement Formats (`,l.jsx(t.code,{children:`replacement`}),`):`]})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Array (`,l.jsx(t.code,{children:`readonly unknown[]`}),`)`]}),`: Used for positional markers `,l.jsx(t.code,{children:`%d`}),` (index 0) to `,l.jsx(t.code,{children:`%v`}),` (index 18). Missing or out-of-bounds items are replaced with empty strings `,l.jsx(t.code,{children:`''`}),`. Non-matching letters (e.g. `,l.jsx(t.code,{children:`%a`}),`, `,l.jsx(t.code,{children:`%w`}),`, `,l.jsx(t.code,{children:`%D`}),`) and standalone `,l.jsx(t.code,{children:`%`}),` signs are preserved intact.`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Object (`,l.jsx(t.code,{children:`Record<string, unknown>`}),`)`]}),`: Used for named markers in brackets `,l.jsx(t.code,{children:`[key]`}),` or `,l.jsx(t.code,{children:`{key}`}),`, as well as paired block tags `,l.jsx(t.code,{children:`[tag]content[/tag]`}),` or `,l.jsx(t.code,{children:`{tag}content{/tag}`}),`.`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Block tags`}),`: If the replacement string contains `,l.jsx(t.code,{children:`[content]`}),` or `,l.jsx(t.code,{children:`{content}`}),`, it is replaced with the inner content of the tag. If omitted, the tag and its content are replaced entirely with the value.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Missing keys`}),`: Keys not present in the object are left unchanged in the template.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Falsy values`}),`: Numeric `,l.jsx(t.code,{children:`0`}),` and boolean `,l.jsx(t.code,{children:`false`}),` are preserved as `,l.jsx(t.code,{children:`'0'`}),` and `,l.jsx(t.code,{children:`'false'`}),`, while `,l.jsx(t.code,{children:`null`}),` and `,l.jsx(t.code,{children:`undefined`}),` become empty strings `,l.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`string`}),` — Formatted string with applied template replacements.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { applyTemplate } from '@dxtmisha/functional-basic'

// 1. Positional markers using an array (%d..%v)
applyTemplate('Hello, %d %e!', ['John', 'Doe'])
// => 'Hello, John Doe!'

applyTemplate('Coordinates: %d, %e, %f', [10, 20, 30])
// => 'Coordinates: 10, 20, 30'

// 2. Named markers using an object ([key] and {key})
applyTemplate('Price: [price] {currency}', { price: 100, currency: 'USD' })
// => 'Price: 100 USD'

applyTemplate('User: [name] <{email}>', { name: 'Alice', email: 'alice@example.com' })
// => 'User: Alice <alice@example.com>'

// 3. Paired block tags with [content] / {content} macro interpolation
const tags = {
link: '<a href="https://example.com">[content]</a>',
bold: '<b>{content}</b>'
}
applyTemplate('Click [link]here[/link] or {bold}read more{/bold}.', tags)
// => 'Click <a href="https://example.com">here</a> or <b>read more</b>.'

// 4. Block tags without [content] replace the whole tag and its content
const badges = { badge: '<span class="badge" />' }
applyTemplate('Item [badge]new[/badge]', badges)
// => 'Item <span class="badge" />'

// 5. Preserving valid falsy values (0 and false)
applyTemplate('Count: [count], Active: [active]', { count: 0, active: false })
// => 'Count: 0, Active: false'

applyTemplate('Offset: %d, Enabled: %e', [0, false])
// => 'Offset: 0, Enabled: false'

// 6. Handling nullish values and missing keys
applyTemplate('Missing: [none], Empty: [empty]', { empty: null })
// => 'Missing: [none], Empty: '

// 7. Out-of-bounds array indices and non-matching markers
applyTemplate('Items: %d, %e, %f, %g', ['first', 'second'])
// => 'Items: first, second, , '

applyTemplate('Letters: %a %b %D 100%', ['val'])
// => 'Letters: %a %b %D 100%'

// 8. Dollar sign ($) safety in values and content
applyTemplate('Total: [price]', { price: '$500 USD' })
// => 'Total: $500 USD'

applyTemplate('Cost: [highlight]$100 + $20[/highlight]', {
highlight: '<span class="price">[content]</span>'
})
// => 'Cost: <span class="price">$100 + $20</span>'

// 9. Multilingual and Unicode support
applyTemplate('Привет, [имя]! %d новых сообщений 🚀', { имя: 'Алексей' })
// => 'Привет, Алексей! %d новых сообщений 🚀'

applyTemplate('Xin chào %d, bạn có %e thông báo.', ['Nguyễn', 3])
// => 'Xin chào Nguyễn, bạn có 3 thông báo.'
`}),`
`,l.jsxs(t.p,{children:[`The function returns a string without HTML encoding. Use interpolation or `,l.jsx(t.code,{children:`textContent`}),` for text output; HTML templates require trusted markup and appropriate handling of values at the output boundary. Blocks are replaced first, then single keys; this is a simple template format rather than a recursive parser.`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};