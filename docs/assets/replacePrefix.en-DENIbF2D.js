import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/replacePrefix - Replace URL prefix for social network`}),`
`,c.jsx(t.h1,{id:`replaceprefix`,children:c.jsx(t.code,{children:`replacePrefix`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`replacePrefix`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Replaces a recognized domain prefix pattern in a string with a canonical full URL prefix based on the social network configuration (`,c.jsx(t.code,{children:`InputSocialItem`}),`). It automatically strips redundant leading slashes (`,c.jsx(t.code,{children:`/`}),`) and handle symbols (`,c.jsx(t.code,{children:`@`}),`) from the remainder to form a standardized profile URL.`]}),`
`,c.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(t.p,{children:[`When users input social network handles, they often enter varying formats: plain usernames (`,c.jsx(t.code,{children:`dxtmisha`}),`), prefixed handles (`,c.jsx(t.code,{children:`@dxtmisha`}),`), domains with extra slashes (`,c.jsx(t.code,{children:`github.com///dxtmisha`}),`), or full URLs (`,c.jsx(t.code,{children:`github.com/@dxtmisha`}),`). `,c.jsx(t.code,{children:`replacePrefix`}),` normalizes these variations into a canonical link using the configured `,c.jsx(t.code,{children:`prefixClear`}),` and `,c.jsx(t.code,{children:`prefix`}),` properties.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefix Normalization:`}),` Replaces matched domain prefix (`,c.jsx(t.code,{children:`prefixClear`}),`) with the full canonical URL (`,c.jsx(t.code,{children:`prefix`}),`, e.g. `,c.jsx(t.code,{children:`https://github.com/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Separator & At-Sign Cleanup:`}),` Strips redundant leading slashes and `,c.jsx(t.code,{children:`@`}),` symbols (`,c.jsx(t.code,{children:`///`}),`, `,c.jsx(t.code,{children:`@@`}),`, `,c.jsx(t.code,{children:`/@/@`}),`) from the remaining handle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Path & Query Preservation:`}),` Preserves subpaths, query parameters (`,c.jsx(t.code,{children:`?tab=repositories`}),`), and hash fragments (`,c.jsx(t.code,{children:`#readme`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Destructive:`}),` Returns the input value unchanged if `,c.jsx(t.code,{children:`prefixClear`}),` or `,c.jsx(t.code,{children:`prefix`}),` is missing, or if the string does not match `,c.jsx(t.code,{children:`prefixClear`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Contract & Pattern Guidelines:`}),` The `,c.jsx(t.code,{children:`prefixClear`}),` regular expression in `,c.jsx(t.code,{children:`InputSocialItem`}),` should start with an anchor `,c.jsx(t.code,{children:`^`}),` and must not use stateful flags (`,c.jsx(t.code,{children:`g`}),` or `,c.jsx(t.code,{children:`y`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — The input URL, link, or handle to format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: InputSocialItem`}),` — Social network configuration containing `,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`prefixClear`}),`, and metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMatched?: boolean`}),` — Optional flag indicating whether the `,c.jsx(t.code,{children:`prefixClear`}),` pattern was already matched (bypasses internal RegExp check for performance optimization).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Returns the formatted URL with the full prefix, or the original string if no prefix was matched or replaced.`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType, type InputSocialItem } from '@dxtmisha/media'

const githubItem: InputSocialItem = {
  code: InputSocialType.github,
  name: 'GitHub',
  prefixClear: /^github\\.com(?:\\/|$)/i,
  prefix: 'https://github.com/'
}

// Standard replacement
replacePrefix('github.com/dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com', githubItem) // 'https://github.com/'

// Stripping leading @ and multiple slashes
replacePrefix('github.com/@dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com///dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com/@/@dxtmisha', githubItem) // 'https://github.com/dxtmisha'

// Preserving subpaths, query parameters, and fragments
replacePrefix('github.com/dxtmisha/dxt-ui?tab=stars#readme', githubItem)
// 'https://github.com/dxtmisha/dxt-ui?tab=stars#readme'

// Non-matching values or missing prefix config returned unchanged
replacePrefix('gitlab.com/dxtmisha', githubItem) // 'gitlab.com/dxtmisha'
replacePrefix('dxtmisha', githubItem) // 'dxtmisha'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};