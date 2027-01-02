import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesBuild - TypeScript and Vue Declaration Compiler Engine`}),`
`,c.jsx(t.h1,{id:`class-designtypesbuild`,children:`Class DesignTypesBuild`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesBuild`}),` class compiles TypeScript source files and Vue Single File Components (`,c.jsx(t.code,{children:`.vue`}),`) into declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`) inside a temporary directory prior to generating AI type references and documentation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`TypeScript and Vue Support`}),`: Automatically detects `,c.jsx(t.code,{children:`.vue`}),` components and runs `,c.jsx(t.code,{children:`vue-tsc`}),` to extract component typings, or uses the TypeScript Compiler API for standard TypeScript packages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Filtering`}),`: Respects scan directory paths (`,c.jsx(t.code,{children:`typesPaths`}),`), inclusion patterns (`,c.jsx(t.code,{children:`typesMatch`}),`), and exclusion rules (`,c.jsx(t.code,{children:`typesExclude`}),`) defined in `,c.jsx(t.code,{children:`design-ui.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Cleanup`}),`: Cleans the temporary directory prior to compilation and purges non-essential declaration files (tests, stories, internal entry points).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`temporaryDirectory: string`}),` — temporary compilation directory path. Defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesBuild } from '@dxtmisha/scripts'

const builder = new DesignTypesBuild()
builder.build()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`is-boolean`,children:c.jsx(t.code,{children:`is(): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the temporary compilation directory currently exists on disk.`}),`
`,c.jsx(t.h3,{id:`isvue-boolean`,children:c.jsx(t.code,{children:`isVue(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Determines whether the project contains Vue components (`,c.jsx(t.code,{children:`.vue`}),`) requiring `,c.jsx(t.code,{children:`vue-tsc`}),` compilation.`]}),`
`,c.jsx(t.h3,{id:`build-this`,children:c.jsx(t.code,{children:`build(): this`})}),`
`,c.jsxs(t.p,{children:[`Executes the declaration compilation process, automatically selecting `,c.jsx(t.code,{children:`vue-tsc`}),` when Vue files are present or the standard TypeScript compiler otherwise.`]}),`
`,c.jsx(t.h3,{id:`clean-this`,children:c.jsx(t.code,{children:`clean(): this`})}),`
`,c.jsx(t.p,{children:`Deletes the temporary compilation directory and all files within it.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};