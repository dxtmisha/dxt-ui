import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/isUrlPrefix - Match URL prefix pattern`}),`
`,c.jsx(t.h1,{id:`isurlprefix`,children:c.jsx(t.code,{children:`isUrlPrefix`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`isUrlPrefix`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(t.p,{children:`A helper function that checks whether a string or URL matches a specified URL prefix regular expression pattern. It safely handles optional or undefined patterns, returning a strictly boolean primitive.`}),`
`,c.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isUrlPrefix`}),` is used internally across social network URL resolvers and input handlers to verify if an incoming handle, link, or user input already starts with a recognized domain or scheme prefix before further normalization.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Optional Pattern:`}),` Gracefully returns `,c.jsx(t.code,{children:`false`}),` if `,c.jsx(t.code,{children:`prefix`}),` is `,c.jsx(t.code,{children:`undefined`}),` or nullish without throwing runtime errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pattern Verification:`}),` Leverages standard regular expression matching (`,c.jsx(t.code,{children:`RegExp.test`}),`) to evaluate anchored prefixes and protocols.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pure & Deterministic:`}),` Operates without mutating input values or side effects, maintaining $O(1)$ performance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — The string or URL value to test.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: RegExp`}),` — The optional URL prefix regular expression pattern.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the string matches the prefix pattern, and `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Domain prefix patterns
const githubPrefix = /^github\\.com(?:\\/|$)/i
isUrlPrefix('github.com/dxtmisha', githubPrefix) // true
isUrlPrefix('github.com', githubPrefix) // true
isUrlPrefix('github.com/dxtmisha/dxt-ui', githubPrefix) // true
isUrlPrefix('gitlab.com/dxtmisha', githubPrefix) // false
isUrlPrefix('mygithub.com', githubPrefix) // false

// Protocol prefixes
const telegramPrefix = /^https?:\\/\\/t\\.me(?:\\/|$)/i
isUrlPrefix('https://t.me/channel', telegramPrefix) // true
isUrlPrefix('http://t.me/channel', telegramPrefix) // true
isUrlPrefix('tg://resolve?domain=channel', telegramPrefix) // false

// Undefined or missing pattern
isUrlPrefix('github.com', undefined) // false

// Unicode and diacritics
const zaloPrefix = /^zalo\\.me(?:\\/|$)/i
isUrlPrefix('zalo.me/tiếngviệt', zaloPrefix) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};