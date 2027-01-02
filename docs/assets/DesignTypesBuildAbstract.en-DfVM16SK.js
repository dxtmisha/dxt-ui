import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesBuildAbstract - Abstract TypeScript Declaration Compiler`}),`
`,c.jsx(t.h1,{id:`class-designtypesbuildabstract`,children:`Class DesignTypesBuildAbstract`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesBuildAbstract`}),` abstract base class defines the interface and foundational architecture for compiling TypeScript and Vue source files into declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`) inside a temporary directory prior to AI optimization and documentation processing.`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`temporaryDirectory: string`}),` — directory path for storing temporary declaration files. Defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesBuildAbstract } from '@dxtmisha/scripts'

class CustomTypesBuild extends DesignTypesBuildAbstract {
  is(): boolean {
    // Check directory existence
    return false
  }

  clean(): this {
    // Clean temporary directory
    return this
  }

  build(): this {
    // Compile type declarations
    return this
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`abstract-is-boolean`,children:c.jsx(t.code,{children:`abstract is(): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the temporary compilation directory exists on disk.`}),`
`,c.jsx(t.h3,{id:`abstract-clean-this`,children:c.jsx(t.code,{children:`abstract clean(): this`})}),`
`,c.jsx(t.p,{children:`Cleans or deletes the temporary compilation directory and all emitted declarations.`}),`
`,c.jsx(t.h3,{id:`abstract-build-this`,children:c.jsx(t.code,{children:`abstract build(): this`})}),`
`,c.jsx(t.p,{children:`Compiles TypeScript declarations from source files into the temporary directory.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};