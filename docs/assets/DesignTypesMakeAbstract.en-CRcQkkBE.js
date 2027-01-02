import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMakeAbstract - Abstract AI Type Definition Generator`}),`
`,c.jsx(t.h1,{id:`class-designtypesmakeabstract`,children:`Class DesignTypesMakeAbstract`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesMakeAbstract`}),` abstract base class establishes the standard interface and pipeline for scanning TypeScript declaration files, tracking modifications via MD5 hashes, and producing AI-optimized type guidelines (`,c.jsx(t.code,{children:`ai-types.md`}),`).`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — instance of `,c.jsx(t.code,{children:`DesignTypesAi`}),` for AI-assisted transformation and directory resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — input directory path containing emitted declaration files. Defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — input directory path containing compiled JavaScript artifacts. Defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getDistDir()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMakeAbstract } from '@dxtmisha/scripts'

class CustomTypesMake extends DesignTypesMakeAbstract {
  getFullContent(): string {
    return ''
  }

  getFullJsContent(): string {
    return ''
  }

  async make(): Promise<this> {
    return this
  }

  makeSave(): this {
    return this
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`abstract-getfullcontent-string`,children:c.jsx(t.code,{children:`abstract getFullContent(): string`})}),`
`,c.jsx(t.p,{children:`Reads processed declaration files, combines them into a single string, and cleans repetitive boilerplate.`}),`
`,c.jsx(t.h3,{id:`abstract-getfulljscontent-string`,children:c.jsx(t.code,{children:`abstract getFullJsContent(): string`})}),`
`,c.jsx(t.p,{children:`Retrieves and combines the contents of all filtered compiled JavaScript files.`}),`
`,c.jsx(t.h3,{id:`abstract-make-promisethis`,children:c.jsx(t.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Executes the complete generation cycle, including MD5 cache validation, AI transformation, and saving output.`}),`
`,c.jsx(t.h3,{id:`abstract-makesave-this`,children:c.jsx(t.code,{children:`abstract makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Compiles the full combined type definition content and writes it directly to `,c.jsx(t.code,{children:`ai-types.md`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};