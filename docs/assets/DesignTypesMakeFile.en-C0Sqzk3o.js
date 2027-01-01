import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMakeFile - Files of type declaration generation`}),`
`,c.jsx(n.h1,{id:`designtypesmakefile-class`,children:`DesignTypesMakeFile Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesMakeFile`}),` class handles the `,c.jsx(n.strong,{children:`file side of type generation`}),`: it scans the temporary and distribution directories, keeps cached copies with an MD5 header and writes the result.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new DesignTypesMakeFile(ai, dir?, dirDist?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — AI helper of the generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — temporary types directory, from `,c.jsx(n.code,{children:`PropertiesConfig`}),` by default.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — distribution directory, from `,c.jsx(n.code,{children:`PropertiesConfig`}),` by default.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reading`,children:`Reading`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListByFilter(): DesignTypesList`}),` — `,c.jsx(n.code,{children:`.d.ts`}),` files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListByFilterJs(): DesignTypesList`}),` — `,c.jsx(n.code,{children:`.js`}),` files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListCache(): DesignTypesList`}),` — `,c.jsx(n.code,{children:`.d.ts`}),` files from the cache directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListAi(files: DesignTypesList): DesignTypesList`}),` — files with cleaned content read from the cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile(path: string, directory?: string): string | undefined`}),` — reads one file.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`writing`,children:`Writing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toOneFile(list: DesignTypesList): string`}),` — joins files into one string with a path comment before each.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`save(content: string): void`}),` — saves the generated content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveFile(item: DesignTypesItem, isProcessed?: boolean): void`}),` — caches one file with an MD5 header.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveList(files: DesignTypesList): DesignTypesList`}),` — caches the files and returns those that are new, changed or not yet processed by AI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesMakeFile } from '@dxtmisha/scripts'

const file = new DesignTypesMakeFile(ai)
const changed = file.saveList(file.getListByFilter())

file.save(file.toOneFile(file.getListAi(changed)))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};