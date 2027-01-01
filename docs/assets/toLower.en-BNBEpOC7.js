import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/toLower - Convert URL protocol and domain to lowercase`}),`
`,c.jsx(t.h1,{id:`tolower`,children:c.jsx(t.code,{children:`toLower`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`toLower`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(t.p,{children:`A string and URL normalization utility that converts the protocol and domain portion of a URL to lowercase while strictly preserving the casing of path segments, query parameters, hash fragments, and user handles.`}),`
`,c.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(t.p,{children:[`According to `,c.jsx(t.strong,{children:`RFC 3986`}),`, the URI scheme (`,c.jsx(t.code,{children:`protocol`}),`) and host (`,c.jsx(t.code,{children:`domain`}),`) are case-insensitive, whereas path segments, usernames, and query strings may be case-sensitive depending on the destination server (for example, YouTube video IDs like `,c.jsx(t.code,{children:`/watch?v=B_123AbC`}),` or case-sensitive GitHub usernames).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`toLower`}),` prevents corrupting user profiles and case-sensitive resources by selectively lowercasing only the authority and scheme components.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selective Normalization:`}),` Lowercases only the protocol and domain, leaving paths, queries, and fragments untouched.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Broad Scheme & Pattern Support:`}),` Recognizes absolute schemes (`,c.jsx(t.code,{children:`https:`}),`, `,c.jsx(t.code,{children:`http:`}),`), protocol-relative URLs (`,c.jsx(t.code,{children:`//`}),`), `,c.jsx(t.code,{children:`www.`}),` prefixes, non-slashed protocols (`,c.jsx(t.code,{children:`skype:`}),`, `,c.jsx(t.code,{children:`mailto:`}),`, `,c.jsx(t.code,{children:`tel:`}),`), deep links (`,c.jsx(t.code,{children:`tg:`}),`, `,c.jsx(t.code,{children:`viber:`}),`), and bare domains followed by paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Accidental Domain Protection:`}),` Bare domain-like strings without a trailing slash (e.g. `,c.jsx(t.code,{children:`GITHUB.COM`}),` or user handles like `,c.jsx(t.code,{children:`FIRST.LAST`}),`) are left unchanged to avoid misinterpreting plain text as web addresses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Nullish & Numeric Coercion:`}),` Trims surrounding whitespace, safely returns an empty string `,c.jsx(t.code,{children:`''`}),` for `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or empty input, and cleanly converts numbers to strings (preserving `,c.jsx(t.code,{children:`0`}),` and negative values).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ReDoS Protection & Linear Time:`}),` Uses a single, non-backtracking regular expression ($O(n)$) without nested quantifiers, guaranteeing complete resilience against Regular Expression Denial of Service attacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pure & Deterministic:`}),` Stateless and idempotent (`,c.jsx(t.code,{children:`toLower(toLower(url)) === toLower(url)`}),`), without side effects or mutations.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: InputSocialValue`}),` — The URL, string, number, `,c.jsx(t.code,{children:`null`}),`, or `,c.jsx(t.code,{children:`undefined`}),` to normalize.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Returns the trimmed string with the URL protocol and domain converted to lowercase, or an empty string `,c.jsx(t.code,{children:`''`}),` if the input is nullish.`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Standard web URLs (protocol and domain lowercased, path preserved)
toLower('HTTPS://GITHUB.COM/DxTMiShA') // 'https://github.com/DxTMiShA'
toLower('HTTP://VK.COM/MyProfile') // 'http://vk.com/MyProfile'
toLower('https://INSTAGRAM.COM/p/B_123AbC/') // 'https://instagram.com/p/B_123AbC/'

// Protocol-relative and www-prefixed URLs
toLower('//CDN.EXAMPLE.COM/Assets/Logo.PNG') // '//cdn.example.com/Assets/Logo.PNG'
toLower('WWW.GITHUB.COM/DxTMiShA') // 'www.github.com/DxTMiShA'
toLower('WWW.SITE.COM') // 'www.site.com'

// Bare domains followed by a path
toLower('GITHUB.COM/DxTMiShA') // 'github.com/DxTMiShA'
toLower('MY-DOMAIN.ORG/Path/To/Page') // 'my-domain.org/Path/To/Page'

// Bare domain without slash (preserved as text)
toLower('GITHUB.COM') // 'GITHUB.COM'

// Non-slashed schemes (protocols lowercased, target preserved)
toLower('SKYPE:DxTMiShA') // 'skype:DxTMiShA'
toLower('MAILTO:Support@Example.com') // 'mailto:Support@Example.com'
toLower('TEL:+84987654321') // 'tel:+84987654321'

// Deep links and mobile app schemes
toLower('TG://resolve?domain=DxTMiShA') // 'tg://resolve?domain=DxTMiShA'
toLower('VIBER://chat?number=%2B84987654321') // 'viber://chat?number=%2B84987654321'

// URLs with ports, query parameters, and fragments
toLower('HTTPS://LOCALHOST:3000/ApiPath') // 'https://localhost:3000/ApiPath'
toLower('HTTPS://GITHUB.COM/Search?Q=TypeScript&Sort=Stars')
// 'https://github.com/Search?Q=TypeScript&Sort=Stars'
toLower('HTTPS://GITHUB.COM/dxtmisha#MySection')
// 'https://github.com/dxtmisha#MySection'

// Non-URL strings and handles (casing preserved)
toLower('@DxTMiShA') // '@DxTMiShA'
toLower('userName123') // 'userName123'

// Unicode and diacritic paths
toLower('HTTPS://VK.COM/Михаил') // 'https://vk.com/Михаил'
toLower('HTTPS://ZALO.ME/TiếngViệt') // 'https://zalo.me/TiếngViệt'

// Nullish, empty, and numeric values
toLower(null) // ''
toLower(undefined) // ''
toLower() // ''
toLower('   ') // ''
toLower(0) // '0'
toLower(-42) // '-42'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};