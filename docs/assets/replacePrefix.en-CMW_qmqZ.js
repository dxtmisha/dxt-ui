import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Functions/replacePrefix - Replace URL prefix for social network`}),`
`,c.jsx(n.h1,{id:`replaceprefix`,children:c.jsx(n.code,{children:`replacePrefix`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`replacePrefix`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Replaces a recognized domain prefix pattern in a string with a canonical full URL prefix based on the social network configuration (`,c.jsx(n.code,{children:`InputSocialItem`}),`). It automatically strips redundant leading slashes (`,c.jsx(n.code,{children:`/`}),`) and handle symbols (`,c.jsx(n.code,{children:`@`}),`) from the remainder to form a standardized profile URL.`]}),`
`,c.jsx(n.h2,{id:`overview`,children:`Overview`}),`
`,c.jsxs(n.p,{children:[`When users input social network handles, they often enter varying formats: plain usernames (`,c.jsx(n.code,{children:`dxtmisha`}),`), prefixed handles (`,c.jsx(n.code,{children:`@dxtmisha`}),`), domains with extra slashes (`,c.jsx(n.code,{children:`github.com///dxtmisha`}),`), or full URLs (`,c.jsx(n.code,{children:`github.com/@dxtmisha`}),`). `,c.jsx(n.code,{children:`replacePrefix`}),` normalizes these variations into a canonical link using the configured `,c.jsx(n.code,{children:`prefixClear`}),` and `,c.jsx(n.code,{children:`prefix`}),` properties.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Normalization:`}),` Replaces matched domain prefix (`,c.jsx(n.code,{children:`prefixClear`}),`) with the full canonical URL (`,c.jsx(n.code,{children:`prefix`}),`, e.g. `,c.jsx(n.code,{children:`https://github.com/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Separator & At-Sign Cleanup:`}),` Strips redundant leading slashes and `,c.jsx(n.code,{children:`@`}),` symbols (`,c.jsx(n.code,{children:`///`}),`, `,c.jsx(n.code,{children:`@@`}),`, `,c.jsx(n.code,{children:`/@/@`}),`) from the remaining handle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Path & Query Preservation:`}),` Preserves subpaths, query parameters (`,c.jsx(n.code,{children:`?tab=repositories`}),`), and hash fragments (`,c.jsx(n.code,{children:`#readme`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Destructive:`}),` Returns the input value unchanged if `,c.jsx(n.code,{children:`prefixClear`}),` or `,c.jsx(n.code,{children:`prefix`}),` is missing, or if the string does not match `,c.jsx(n.code,{children:`prefixClear`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Contract & Pattern Guidelines:`}),` The `,c.jsx(n.code,{children:`prefixClear`}),` regular expression in `,c.jsx(n.code,{children:`InputSocialItem`}),` should start with an anchor `,c.jsx(n.code,{children:`^`}),` and must not use stateful flags (`,c.jsx(n.code,{children:`g`}),` or `,c.jsx(n.code,{children:`y`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — The input URL, link, or handle to format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: InputSocialItem`}),` — Social network configuration containing `,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`prefixClear`}),`, and metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMatched?: boolean`}),` — Optional flag indicating whether the `,c.jsx(n.code,{children:`prefixClear`}),` pattern was already matched (bypasses internal RegExp check for performance optimization).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Returns the formatted URL with the full prefix, or the original string if no prefix was matched or replaced.`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType, type InputSocialItem } from '@dxtmisha/media'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};