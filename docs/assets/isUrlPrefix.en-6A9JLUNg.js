import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/isUrlPrefix - Match URL prefix pattern`}),`
`,c.jsx(n.h1,{id:`isurlprefix`,children:c.jsx(n.code,{children:`isUrlPrefix`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`isUrlPrefix`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(n.p,{children:`A helper function that checks whether a string or URL matches a specified URL prefix regular expression pattern. It safely handles optional or undefined patterns, returning a strictly boolean primitive.`}),`
`,c.jsx(n.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isUrlPrefix`}),` is used internally across social network URL resolvers and input handlers to verify if an incoming handle, link, or user input already starts with a recognized domain or scheme prefix before further normalization.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Optional Pattern:`}),` Gracefully returns `,c.jsx(n.code,{children:`false`}),` if `,c.jsx(n.code,{children:`prefix`}),` is `,c.jsx(n.code,{children:`undefined`}),` or nullish without throwing runtime errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pattern Verification:`}),` Leverages standard regular expression matching (`,c.jsx(n.code,{children:`RegExp.test`}),`) to evaluate anchored prefixes and protocols.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pure & Deterministic:`}),` Operates without mutating input values or side effects, maintaining $O(1)$ performance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — The string or URL value to test.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: RegExp`}),` — The optional URL prefix regular expression pattern.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the string matches the prefix pattern, and `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Domain prefix patterns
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};