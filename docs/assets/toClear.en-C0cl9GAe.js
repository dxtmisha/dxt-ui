import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/toClear - Clear URL protocol, www prefix, and leading @ symbols`}),`
`,c.jsx(n.h1,{id:`toclear`,children:c.jsx(n.code,{children:`toClear`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`toClear`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A utility function for sanitizing and normalizing URLs and usernames. Strips web protocols (`,c.jsx(n.code,{children:`http`}),`, `,c.jsx(n.code,{children:`https`}),`), protocol slashes (`,c.jsx(n.code,{children:`//`}),`, `,c.jsx(n.code,{children:`///`}),`), `,c.jsx(n.code,{children:`www.`}),` subdomains, and leading `,c.jsx(n.code,{children:`@`}),` characters, converting the domain portion to lowercase while strictly preserving the casing of paths, queries, and user handles.`]}),`
`,c.jsx(n.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(n.p,{children:[`When processing user input in social profile fields, users often provide data in various formats: full web links (`,c.jsx(n.code,{children:`https://github.com/dxtmisha`}),`), addresses with subdomains (`,c.jsx(n.code,{children:`www.instagram.com/my_profile`}),`), protocol-relative URLs (`,c.jsx(n.code,{children:`//vk.com/id123`}),`), usernames prefixed with `,c.jsx(n.code,{children:`@`}),` (`,c.jsx(n.code,{children:`@dxtmisha`}),`, `,c.jsx(n.code,{children:`@@user`}),`), or bare usernames (`,c.jsx(n.code,{children:`john_doe`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`toClear`}),` cleans and standardizes input values into a unified format:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Web Prefix Stripping:`}),` Clears `,c.jsx(n.code,{children:`http:`}),`, `,c.jsx(n.code,{children:`https:`}),`, protocol slashes (2 or more, including `,c.jsx(n.code,{children:`//`}),`, `,c.jsx(n.code,{children:`///`}),`), `,c.jsx(n.code,{children:`www.`}),` subdomains, and any chain of leading `,c.jsx(n.code,{children:`@`}),` symbols.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Case Normalization:`}),` Calls `,c.jsx(n.a,{href:`?path=/docs/dxtmisha-en-media-functions-tolower--docs`,children:c.jsx(n.code,{children:`toLower`})}),` under the hood to lowercase authority/domain portions per `,c.jsx(n.strong,{children:`RFC 3986`}),`, while preserving original casing in paths, queries, and usernames (e.g., `,c.jsx(n.code,{children:`github.com/DxTMiShA`}),` or `,c.jsx(n.code,{children:`@MyProfile`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Path `,c.jsx(n.code,{children:`@`}),` Preservation:`]}),` Retains `,c.jsx(n.code,{children:`@`}),` symbols that appear inside URL path segments after the domain (e.g., `,c.jsx(n.code,{children:`tiktok.com/@CoolUser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Slash Safety:`}),` Preserves single leading slashes (e.g., `,c.jsx(n.code,{children:`/dxtmisha`}),`), stripping only multiple protocol-relative slashes (2 or more).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Nullish & Numeric Coercion:`}),` Trims surrounding whitespace, safely returns an empty string `,c.jsx(n.code,{children:`''`}),` for `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or when invoked without arguments `,c.jsx(n.code,{children:`toClear()`}),`, and cleanly converts numbers to strings (preserving `,c.jsx(n.code,{children:`0`}),` and negative values).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ReDoS Protection & Linear Time ($O(n)$):`}),` Built with non-backtracking regular expressions with no nested quantifiers, guaranteeing complete resilience against Regular Expression Denial of Service attacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pure & Idempotent:`}),` A pure, deterministic utility with zero side-effects (`,c.jsx(n.code,{children:`toClear(toClear(val)) === toClear(val)`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: InputSocialValue`}),` — The URL, string, number, `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`undefined`}),` to sanitize.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Sanitized string without protocols, `,c.jsx(n.code,{children:`www.`}),`, and leading `,c.jsx(n.code,{children:`@`}),` symbols, or an empty string `,c.jsx(n.code,{children:`''`}),` if input is nullish.`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Standard web protocols (http / https)
toClear('https://github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('http://github.com/dxtmisha') // 'github.com/dxtmisha'

// Protocol-relative and multiple leading slashes (2 or more)
toClear('//github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('///github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('https:////github.com/dxtmisha') // 'github.com/dxtmisha'

// www subdomain with or without protocol
toClear('www.github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('https://www.github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('//www.github.com/dxtmisha') // 'github.com/dxtmisha'

// Leading @ characters (single or chained)
toClear('@dxtmisha') // 'dxtmisha'
toClear('@@dxtmisha') // 'dxtmisha'
toClear('https://@dxtmisha') // 'dxtmisha'
toClear('www.@dxtmisha') // 'dxtmisha'

// Domain lowercasing with path and handle casing preserved
toClear('HTTPS://GITHUB.COM/DxTMiShA') // 'github.com/DxTMiShA'
toClear('WWW.INSTAGRAM.COM/MyProfile') // 'instagram.com/MyProfile'
toClear('@CamelCaseUser') // 'CamelCaseUser'

// Retains @ inside URL paths after domain
toClear('https://www.tiktok.com/@CoolUser') // 'tiktok.com/@CoolUser'

// Strings without clearable prefixes remain untouched
toClear('dxtmisha') // 'dxtmisha'
toClear('john_doe') // 'john_doe'

// Non-http schemes are not stripped
toClear('skype:DxTMiShA') // 'skype:DxTMiShA'
toClear('mailto:support@example.com') // 'mailto:support@example.com'

// Unicode and Emoji support
toClear('https://вконтакте.рф/id123') // 'вконтакте.рф/id123'
toClear('https://zalo.me/nguyễn') // 'zalo.me/nguyễn'
toClear('https://t.me/🚀channel') // 't.me/🚀channel'
toClear('@🚀rocket') // '🚀rocket'

// Nullish values, invocation without arguments, and numbers
toClear() // ''
toClear(null) // ''
toClear(undefined) // ''
toClear('   ') // ''
toClear(0) // '0'
toClear(12345) // '12345'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};