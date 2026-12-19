import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/applyTemplate - Applying a template to text`}),`
`,l.jsx(n.h1,{id:`applytemplate`,children:l.jsx(n.code,{children:`applyTemplate`})}),`
`,l.jsxs(n.p,{children:[`A high-performance utility for applying templates to text, substituting positional markers (`,l.jsx(n.code,{children:`%d`}),`..`,l.jsx(n.code,{children:`%v`}),`), paired block tags (`,l.jsx(n.code,{children:`[tag]content[/tag]`}),`, `,l.jsx(n.code,{children:`{tag}content{/tag}`}),`), and named placeholders (`,l.jsx(n.code,{children:`[key]`}),`, `,l.jsx(n.code,{children:`{key}`}),`) with values from an object or array.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Dual Bracket Syntax`}),` — Interoperably supports both square brackets `,l.jsx(n.code,{children:`[key]`}),` and curly braces `,l.jsx(n.code,{children:`{key}`}),` in the same template string.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Block Tags & Content Substitution`}),` — Supports paired tags (`,l.jsx(n.code,{children:`[tag]content[/tag]`}),` or `,l.jsx(n.code,{children:`{tag}content{/tag}`}),`) with automatic interpolation of inner content via `,l.jsx(n.code,{children:`[content]`}),` or `,l.jsx(n.code,{children:`{content}`}),` macros.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`$O(1)$ Positional List Markers`}),` — Directly maps array elements to positional macros `,l.jsx(n.code,{children:`%d`}),` through `,l.jsx(n.code,{children:`%v`}),` (up to 19 positional arguments) via constant-time character code offset arithmetic.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Prototype Pollution Safe`}),` — Uses `,l.jsx(n.code,{children:`hasKey`}),` to strictly verify own object properties, ignoring inherited prototype properties (`,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, `,l.jsx(n.code,{children:`constructor`}),`, `,l.jsx(n.code,{children:`__proto__`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Replacement Token Safe`}),` — Treats dollar signs (`,l.jsx(n.code,{children:`$`}),`) in replacement values and tag content literally without unintended regex capture substitution bugs.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Fast-Path Bailouts`}),` — Bypasses regular expression execution instantly if the template string contains no `,l.jsx(n.code,{children:`%`}),`, brackets `,l.jsx(n.code,{children:`[`}),`/`,l.jsx(n.code,{children:`{`}),`, or tag slashes `,l.jsx(n.code,{children:`/`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`String Conversion`}),` — Uses `,l.jsx(n.code,{children:`String()`}),` for the original text and replacement values; preserves `,l.jsx(n.code,{children:`0`}),` and `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Isomorphic & SSR Ready`}),` — Pure functional implementation without dependencies on browser globals or DOM APIs.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`text: unknown`}),` — The original text or value containing template markers. Automatically coerced to string.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`replacement?: unknown`}),` — (Optional) An object or array with replacements. Other values are ignored; omitting the argument preserves the original text.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsxs(n.strong,{children:[`Replacement Formats (`,l.jsx(n.code,{children:`replacement`}),`):`]})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Array (`,l.jsx(n.code,{children:`readonly unknown[]`}),`)`]}),`: Used for positional markers `,l.jsx(n.code,{children:`%d`}),` (index 0) to `,l.jsx(n.code,{children:`%v`}),` (index 18). Missing or out-of-bounds items are replaced with empty strings `,l.jsx(n.code,{children:`''`}),`. Non-matching letters (e.g. `,l.jsx(n.code,{children:`%a`}),`, `,l.jsx(n.code,{children:`%w`}),`, `,l.jsx(n.code,{children:`%D`}),`) and standalone `,l.jsx(n.code,{children:`%`}),` signs are preserved intact.`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Object (`,l.jsx(n.code,{children:`Record<string, unknown>`}),`)`]}),`: Used for named markers in brackets `,l.jsx(n.code,{children:`[key]`}),` or `,l.jsx(n.code,{children:`{key}`}),`, as well as paired block tags `,l.jsx(n.code,{children:`[tag]content[/tag]`}),` or `,l.jsx(n.code,{children:`{tag}content{/tag}`}),`.`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Block tags`}),`: If the replacement string contains `,l.jsx(n.code,{children:`[content]`}),` or `,l.jsx(n.code,{children:`{content}`}),`, it is replaced with the inner content of the tag. If omitted, the tag and its content are replaced entirely with the value.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Missing keys`}),`: Keys not present in the object are left unchanged in the template.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Falsy values`}),`: Numeric `,l.jsx(n.code,{children:`0`}),` and boolean `,l.jsx(n.code,{children:`false`}),` are preserved as `,l.jsx(n.code,{children:`'0'`}),` and `,l.jsx(n.code,{children:`'false'`}),`, while `,l.jsx(n.code,{children:`null`}),` and `,l.jsx(n.code,{children:`undefined`}),` become empty strings `,l.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`string`}),` — Formatted string with applied template replacements.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`,l.jsxs(n.p,{children:[`The function returns a string without HTML encoding. Use interpolation or `,l.jsx(n.code,{children:`textContent`}),` for text output; HTML templates require trusted markup and appropriate handling of values at the output boundary. Blocks are replaced first, then single keys; this is a simple template format rather than a recursive parser.`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};