import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesBuild - TypeScript and Vue Declaration Compiler Engine`}),`
`,c.jsx(n.h1,{id:`class-designtypesbuild`,children:`Class DesignTypesBuild`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesBuild`}),` class compiles TypeScript source files and Vue Single File Components (`,c.jsx(n.code,{children:`.vue`}),`) into declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`) inside a temporary directory prior to generating AI type references and documentation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TypeScript and Vue Support`}),`: Automatically detects `,c.jsx(n.code,{children:`.vue`}),` components and runs `,c.jsx(n.code,{children:`vue-tsc`}),` to extract component typings, or uses the TypeScript Compiler API for standard TypeScript packages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Filtering`}),`: Respects scan directory paths (`,c.jsx(n.code,{children:`typesPaths`}),`), inclusion patterns (`,c.jsx(n.code,{children:`typesMatch`}),`), and exclusion rules (`,c.jsx(n.code,{children:`typesExclude`}),`) defined in `,c.jsx(n.code,{children:`design-ui.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Cleanup`}),`: Cleans the temporary directory prior to compilation and purges non-essential declaration files (tests, stories, internal entry points).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`temporaryDirectory: string`}),` — temporary compilation directory path. Defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesBuild } from '@dxtmisha/scripts'

const builder = new DesignTypesBuild()
builder.build()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`is-boolean`,children:c.jsx(n.code,{children:`is(): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the temporary compilation directory currently exists on disk.`}),`
`,c.jsx(n.h3,{id:`isvue-boolean`,children:c.jsx(n.code,{children:`isVue(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Determines whether the project contains Vue components (`,c.jsx(n.code,{children:`.vue`}),`) requiring `,c.jsx(n.code,{children:`vue-tsc`}),` compilation.`]}),`
`,c.jsx(n.h3,{id:`build-this`,children:c.jsx(n.code,{children:`build(): this`})}),`
`,c.jsxs(n.p,{children:[`Executes the declaration compilation process, automatically selecting `,c.jsx(n.code,{children:`vue-tsc`}),` when Vue files are present or the standard TypeScript compiler otherwise.`]}),`
`,c.jsx(n.h3,{id:`clean-this`,children:c.jsx(n.code,{children:`clean(): this`})}),`
`,c.jsx(n.p,{children:`Deletes the temporary compilation directory and all files within it.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};