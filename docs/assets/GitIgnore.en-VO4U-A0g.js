import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/GitIgnore - Managing .gitignore`}),`
`,c.jsx(t.h1,{id:`gitignore-class`,children:`GitIgnore Class`}),`
`,c.jsxs(t.p,{children:[`A utility class for managing and updating `,c.jsx(t.code,{children:`.gitignore`}),` entries. It allows flexible configuration of paths and comment headers through method chaining, writing modifications via `,c.jsx(t.code,{children:`make()`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-capabilities`,children:`Key Capabilities`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Normalization`}),` — automatically trims whitespace, filters empty strings, and deduplicates input paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Insertion`}),` — checks existing entries against incoming paths while ignoring slash variations to prevent duplicates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Section Comments`}),` — optionally adds a comment header `,c.jsx(t.code,{children:`# <comment>`}),` above new entries without duplicating existing comments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State Mutation API`}),` — manages paths (`,c.jsx(t.code,{children:`addPaths`}),`, `,c.jsx(t.code,{children:`setPaths`}),`), comments (`,c.jsx(t.code,{children:`setComment`}),`), and target file path (`,c.jsx(t.code,{children:`setGitignorePath`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`core-methods`,children:`Core Methods`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Processes and writes missing entries to the `,c.jsx(t.code,{children:`.gitignore`}),` file.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if new entries were written to the file, `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore([
  'ai-prompt.md',
  'ai-packages-types'
], 'AI Resources').make()
`})}),`
`,c.jsx(t.h3,{id:`state-mutation-methods`,children:`State Mutation Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPaths(paths: string | string[]): this`}),` — appends paths to the current path list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPaths(paths: string | string[]): this`}),` — replaces the current path list with new entries.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaths(): string[]`}),` — returns the current array of paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setComment(comment?: string): this`}),` — sets the comment header for the added section.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComment(): string | undefined`}),` — returns the current comment header.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setGitignorePath(path: PropertiesFilePath): this`}),` — sets the target `,c.jsx(t.code,{children:`.gitignore`}),` file path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGitignorePath(): PropertiesFilePath`}),` — returns the current `,c.jsx(t.code,{children:`.gitignore`}),` file path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContent(): string`}),` — reads and caches the content of the `,c.jsx(t.code,{children:`.gitignore`}),` file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContent(): this`}),` — resets the cached file content.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Method Chaining Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore()
  .addPaths(['dist', 'temp'])
  .addPaths('coverage')
  .setComment('Build Outputs')
  .make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};