import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesBuildAbstract - Abstract TypeScript Declaration Compiler`}),`
`,c.jsx(n.h1,{id:`class-designtypesbuildabstract`,children:`Class DesignTypesBuildAbstract`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesBuildAbstract`}),` abstract base class defines the interface and foundational architecture for compiling TypeScript and Vue source files into declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`) inside a temporary directory prior to AI optimization and documentation processing.`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`temporaryDirectory: string`}),` — directory path for storing temporary declaration files. Defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesBuildAbstract } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`abstract-is-boolean`,children:c.jsx(n.code,{children:`abstract is(): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the temporary compilation directory exists on disk.`}),`
`,c.jsx(n.h3,{id:`abstract-clean-this`,children:c.jsx(n.code,{children:`abstract clean(): this`})}),`
`,c.jsx(n.p,{children:`Cleans or deletes the temporary compilation directory and all emitted declarations.`}),`
`,c.jsx(n.h3,{id:`abstract-build-this`,children:c.jsx(n.code,{children:`abstract build(): this`})}),`
`,c.jsx(n.p,{children:`Compiles TypeScript declarations from source files into the temporary directory.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};