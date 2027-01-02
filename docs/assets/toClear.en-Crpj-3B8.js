import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/toClear - Clear URL protocol, www prefix, and leading @ symbols`}),`
`,c.jsx(t.h1,{id:`toclear`,children:c.jsx(t.code,{children:`toClear`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`toClear`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A utility function for sanitizing and normalizing URLs and usernames. Strips web protocols (`,c.jsx(t.code,{children:`http`}),`, `,c.jsx(t.code,{children:`https`}),`), protocol slashes (`,c.jsx(t.code,{children:`//`}),`, `,c.jsx(t.code,{children:`///`}),`), `,c.jsx(t.code,{children:`www.`}),` subdomains, and leading `,c.jsx(t.code,{children:`@`}),` characters, converting the domain portion to lowercase while strictly preserving the casing of paths, queries, and user handles.`]}),`
`,c.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(t.p,{children:[`When processing user input in social profile fields, users often provide data in various formats: full web links (`,c.jsx(t.code,{children:`https://github.com/dxtmisha`}),`), addresses with subdomains (`,c.jsx(t.code,{children:`www.instagram.com/my_profile`}),`), protocol-relative URLs (`,c.jsx(t.code,{children:`//vk.com/id123`}),`), usernames prefixed with `,c.jsx(t.code,{children:`@`}),` (`,c.jsx(t.code,{children:`@dxtmisha`}),`, `,c.jsx(t.code,{children:`@@user`}),`), or bare usernames (`,c.jsx(t.code,{children:`john_doe`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`toClear`}),` cleans and standardizes input values into a unified format:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Web Prefix Stripping:`}),` Clears `,c.jsx(t.code,{children:`http:`}),`, `,c.jsx(t.code,{children:`https:`}),`, protocol slashes (2 or more, including `,c.jsx(t.code,{children:`//`}),`, `,c.jsx(t.code,{children:`///`}),`), `,c.jsx(t.code,{children:`www.`}),` subdomains, and any chain of leading `,c.jsx(t.code,{children:`@`}),` symbols.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Case Normalization:`}),` Calls `,c.jsx(t.a,{href:`?path=/docs/dxtmisha-en-media-functions-tolower--docs`,children:c.jsx(t.code,{children:`toLower`})}),` under the hood to lowercase authority/domain portions per `,c.jsx(t.strong,{children:`RFC 3986`}),`, while preserving original casing in paths, queries, and usernames (e.g., `,c.jsx(t.code,{children:`github.com/DxTMiShA`}),` or `,c.jsx(t.code,{children:`@MyProfile`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Path `,c.jsx(t.code,{children:`@`}),` Preservation:`]}),` Retains `,c.jsx(t.code,{children:`@`}),` symbols that appear inside URL path segments after the domain (e.g., `,c.jsx(t.code,{children:`tiktok.com/@CoolUser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Slash Safety:`}),` Preserves single leading slashes (e.g., `,c.jsx(t.code,{children:`/dxtmisha`}),`), stripping only multiple protocol-relative slashes (2 or more).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Nullish & Numeric Coercion:`}),` Trims surrounding whitespace, safely returns an empty string `,c.jsx(t.code,{children:`''`}),` for `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or when invoked without arguments `,c.jsx(t.code,{children:`toClear()`}),`, and cleanly converts numbers to strings (preserving `,c.jsx(t.code,{children:`0`}),` and negative values).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ReDoS Protection & Linear Time ($O(n)$):`}),` Built with non-backtracking regular expressions with no nested quantifiers, guaranteeing complete resilience against Regular Expression Denial of Service attacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pure & Idempotent:`}),` A pure, deterministic utility with zero side-effects (`,c.jsx(t.code,{children:`toClear(toClear(val)) === toClear(val)`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: InputSocialValue`}),` — The URL, string, number, `,c.jsx(t.code,{children:`null`}),`, or `,c.jsx(t.code,{children:`undefined`}),` to sanitize.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Sanitized string without protocols, `,c.jsx(t.code,{children:`www.`}),`, and leading `,c.jsx(t.code,{children:`@`}),` symbols, or an empty string `,c.jsx(t.code,{children:`''`}),` if input is nullish.`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Standard web protocols (http / https)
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};