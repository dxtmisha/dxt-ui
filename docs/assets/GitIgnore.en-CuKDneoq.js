import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/GitIgnore - Managing .gitignore`}),`
`,c.jsx(n.h1,{id:`gitignore-class`,children:`GitIgnore Class`}),`
`,c.jsxs(n.p,{children:[`A utility class for managing and updating `,c.jsx(n.code,{children:`.gitignore`}),` entries. It allows flexible configuration of paths and comment headers through method chaining, writing modifications via `,c.jsx(n.code,{children:`make()`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-capabilities`,children:`Key Capabilities`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Normalization`}),` — automatically trims whitespace, filters empty strings, and deduplicates input paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Insertion`}),` — checks existing entries against incoming paths while ignoring slash variations to prevent duplicates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Section Comments`}),` — optionally adds a comment header `,c.jsx(n.code,{children:`# <comment>`}),` above new entries without duplicating existing comments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State Mutation API`}),` — manages paths (`,c.jsx(n.code,{children:`addPaths`}),`, `,c.jsx(n.code,{children:`setPaths`}),`), comments (`,c.jsx(n.code,{children:`setComment`}),`), and target file path (`,c.jsx(n.code,{children:`setGitignorePath`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`core-methods`,children:`Core Methods`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Processes and writes missing entries to the `,c.jsx(n.code,{children:`.gitignore`}),` file.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if new entries were written to the file, `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore([
  'ai-prompt.md',
  'ai-packages-types'
], 'AI Resources').make()
`})}),`
`,c.jsx(n.h3,{id:`state-mutation-methods`,children:`State Mutation Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPaths(paths: string | string[]): this`}),` — appends paths to the current path list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPaths(paths: string | string[]): this`}),` — replaces the current path list with new entries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaths(): string[]`}),` — returns the current array of paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setComment(comment?: string): this`}),` — sets the comment header for the added section.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComment(): string | undefined`}),` — returns the current comment header.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setGitignorePath(path: PropertiesFilePath): this`}),` — sets the target `,c.jsx(n.code,{children:`.gitignore`}),` file path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGitignorePath(): PropertiesFilePath`}),` — returns the current `,c.jsx(n.code,{children:`.gitignore`}),` file path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContent(): string`}),` — reads and caches the content of the `,c.jsx(n.code,{children:`.gitignore`}),` file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContent(): this`}),` — resets the cached file content.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Method Chaining Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore()
  .addPaths(['dist', 'temp'])
  .addPaths('coverage')
  .setComment('Build Outputs')
  .make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};