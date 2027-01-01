import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryItems - Component List Manager`}),`
`,c.jsx(n.h1,{id:`libraryitems-class`,children:`LibraryItems Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`LibraryItems`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryItems`}),` class is responsible for managing the list of components within the design system. It provides utilities to retrieve component data, count components, determine component paths, and write data to the library directory.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Component Management`}),` — Retrieves and organizes components by design groups.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Resolution`}),` — Determines the correct absolute paths for design system components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Writing Utility`}),` — Provides a standardized way to write TypeScript and JSON files to the library, including auto-generated headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design Configuration Integration`}),` — Seamlessly integrates with `,c.jsx(n.code,{children:`PropertiesConfig`}),` and `,c.jsx(n.code,{children:`PropertiesFile`}),` for project-specific settings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`LibraryItems`}),` class without arguments.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = new LibraryItems()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): LibraryAll`}),` — returns the full list of components organized by design groups.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentList(): LibraryData[]`}),` — returns a flat array of all components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCount(): number`}),` — returns the total number of components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentsPath(): string[]`}),` — returns the path elements for the components directory.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`write`,children:c.jsx(n.code,{children:`write`})}),`
`,c.jsx(n.p,{children:`Writes the provided data to a file within the library directory. Automatically adds a generation header for TypeScript files.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the file name (without extension).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string[]`}),` — an array of strings to write. Each string will be separated by a newline character.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string = 'ts'`}),` — the file extension. Defaults to `,c.jsx(n.code,{children:`ts`}),`. `,c.jsx(n.code,{children:`json`}),` is also supported.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`items.write('my-feature', [
  'export const active = true',
  'export const count = 10'
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};