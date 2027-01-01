import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMakeFile - Files of type declaration generation`}),`
`,c.jsx(t.h1,{id:`designtypesmakefile-class`,children:`DesignTypesMakeFile Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesMakeFile`}),` class handles the `,c.jsx(t.strong,{children:`file side of type generation`}),`: it scans the temporary and distribution directories, keeps cached copies with an MD5 header and writes the result.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new DesignTypesMakeFile(ai, dir?, dirDist?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — AI helper of the generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — temporary types directory, from `,c.jsx(t.code,{children:`PropertiesConfig`}),` by default.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — distribution directory, from `,c.jsx(t.code,{children:`PropertiesConfig`}),` by default.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reading`,children:`Reading`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListByFilter(): DesignTypesList`}),` — `,c.jsx(t.code,{children:`.d.ts`}),` files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListByFilterJs(): DesignTypesList`}),` — `,c.jsx(t.code,{children:`.js`}),` files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListCache(): DesignTypesList`}),` — `,c.jsx(t.code,{children:`.d.ts`}),` files from the cache directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListAi(files: DesignTypesList): DesignTypesList`}),` — files with cleaned content read from the cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile(path: string, directory?: string): string | undefined`}),` — reads one file.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`writing`,children:`Writing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toOneFile(list: DesignTypesList): string`}),` — joins files into one string with a path comment before each.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`save(content: string): void`}),` — saves the generated content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveFile(item: DesignTypesItem, isProcessed?: boolean): void`}),` — caches one file with an MD5 header.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveList(files: DesignTypesList): DesignTypesList`}),` — caches the files and returns those that are new, changed or not yet processed by AI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesMakeFile } from '@dxtmisha/scripts'

const file = new DesignTypesMakeFile(ai)
const changed = file.saveList(file.getListByFilter())

file.save(file.toOneFile(file.getListAi(changed)))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};