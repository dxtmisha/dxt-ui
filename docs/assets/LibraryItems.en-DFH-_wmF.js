import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryItems - Component List Manager`}),`
`,c.jsx(t.h1,{id:`libraryitems-class`,children:`LibraryItems Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`LibraryItems`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryItems`}),` class is responsible for managing the list of components within the design system. It provides utilities to retrieve component data, count components, determine component paths, and write data to the library directory.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Component Management`}),` — Retrieves and organizes components by design groups.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Resolution`}),` — Determines the correct absolute paths for design system components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Writing Utility`}),` — Provides a standardized way to write TypeScript and JSON files to the library, including auto-generated headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design Configuration Integration`}),` — Seamlessly integrates with `,c.jsx(t.code,{children:`PropertiesConfig`}),` and `,c.jsx(t.code,{children:`PropertiesFile`}),` for project-specific settings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the `,c.jsx(t.code,{children:`LibraryItems`}),` class without arguments.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = new LibraryItems()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): LibraryAll`}),` — returns the full list of components organized by design groups.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentList(): LibraryData[]`}),` — returns a flat array of all components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCount(): number`}),` — returns the total number of components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentsPath(): string[]`}),` — returns the path elements for the components directory.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`write`,children:c.jsx(t.code,{children:`write`})}),`
`,c.jsx(t.p,{children:`Writes the provided data to a file within the library directory. Automatically adds a generation header for TypeScript files.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the file name (without extension).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — an array of strings to write. Each string will be separated by a newline character.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string = 'ts'`}),` — the file extension. Defaults to `,c.jsx(t.code,{children:`ts`}),`. `,c.jsx(t.code,{children:`json`}),` is also supported.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`items.write('my-feature', [
  'export const active = true',
  'export const count = 10'
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};