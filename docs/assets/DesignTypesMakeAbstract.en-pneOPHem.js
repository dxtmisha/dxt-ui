import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMakeAbstract - Abstract AI Type Definition Generator`}),`
`,c.jsx(n.h1,{id:`class-designtypesmakeabstract`,children:`Class DesignTypesMakeAbstract`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesMakeAbstract`}),` abstract base class establishes the standard interface and pipeline for scanning TypeScript declaration files, tracking modifications via MD5 hashes, and producing AI-optimized type guidelines (`,c.jsx(n.code,{children:`ai-types.md`}),`).`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — instance of `,c.jsx(n.code,{children:`DesignTypesAi`}),` for AI-assisted transformation and directory resolution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — input directory path containing emitted declaration files. Defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — input directory path containing compiled JavaScript artifacts. Defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getDistDir()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMakeAbstract } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`abstract-getfullcontent-string`,children:c.jsx(n.code,{children:`abstract getFullContent(): string`})}),`
`,c.jsx(n.p,{children:`Reads processed declaration files, combines them into a single string, and cleans repetitive boilerplate.`}),`
`,c.jsx(n.h3,{id:`abstract-getfulljscontent-string`,children:c.jsx(n.code,{children:`abstract getFullJsContent(): string`})}),`
`,c.jsx(n.p,{children:`Retrieves and combines the contents of all filtered compiled JavaScript files.`}),`
`,c.jsx(n.h3,{id:`abstract-make-promisethis`,children:c.jsx(n.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Executes the complete generation cycle, including MD5 cache validation, AI transformation, and saving output.`}),`
`,c.jsx(n.h3,{id:`abstract-makesave-this`,children:c.jsx(n.code,{children:`abstract makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Compiles the full combined type definition content and writes it directly to `,c.jsx(n.code,{children:`ai-types.md`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};