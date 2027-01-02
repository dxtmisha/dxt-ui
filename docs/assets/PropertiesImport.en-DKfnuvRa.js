import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesImport - External Token Resolver`}),`
`,c.jsx(t.h1,{id:`propertiesimport-class`,children:`PropertiesImport Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesImport`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesImport`}),` class is a specialized manager for resolving and integrating external file references within design token clusters. It allows developers to modularize property definitions across multiple files or directories, providing powerful mechanisms for deep-linking into specific data structures and recursive merging of independent token sets into a single unified configuration.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Modular Resolution`}),` — Transparently includes external `,c.jsx(t.code,{children:`.json`}),` files or entire directories into the property tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Deep-Linking`}),` — Supports fragment identifiers (e.g., `,c.jsx(t.code,{children:`#path.to.node`}),`) to import only specific subsets of an external file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Directory Import`}),` — Automatically maps folder structures to property namespaces when a directory is referenced.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context-Aware Resolution`}),` — Tracks the current directory level to resolve relative file paths correctly during deep traversal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized Merging`}),` — Ensures that imported data is passed through `,c.jsx(t.code,{children:`PropertiesStandard`}),` before being merged into the parent tree.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PropertiesImport(properties, root)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — initial property list (token tree) to be processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`root: string[]`}),` — base path segments for resolving relative file references.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Prepare raw data and path context
const initialProperties = { 
  button: { type: 'file', value: 'components/button.json' } 
}
const rootPath = ['src', 'tokens']

// 2. Create the importer instance
const importer = new PropertiesImport(initialProperties, rootPath)

// 3. Trigger the resolution of external references
const resolvedData = importer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(properties, root): PropertyList`}),` — resolves and merges all external file references within the property cluster.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-external-resolution-flow`,children:`The External Resolution Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesImport`}),` manages a multi-stage resolution pipeline:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Detection`}),`: As it traverses the tree, it specifically targets items where the `,c.jsx(t.code,{children:`value`}),` is a string and the type metadata matches `,c.jsx(t.code,{children:`PropertyType.file`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Link Parsing`}),`: It splits the reference string (e.g., `,c.jsx(t.code,{children:`theme/colors.json#primary`}),`) into a physical file `,c.jsx(t.code,{children:`path`}),` and an optional internal `,c.jsx(t.code,{children:`link`}),` fragment.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IO Execution`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single File`}),`: Reads the target file via `,c.jsx(t.code,{children:`PropertiesCache`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Directory`}),`: Maps all `,c.jsx(t.code,{children:`.json`}),` files in the folder to child properties named after the filenames.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Extraction`}),`: If a fragment identifier (`,c.jsx(t.code,{children:`#`}),`) was present, it navigates through the read object to return only the requested sub-path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardization & Recusion`}),`: The extracted data is passed to `,c.jsx(t.code,{children:`PropertiesStandard`}),` for normalization and then recursively passed back to `,c.jsx(t.code,{children:`to()`}),` to resolve any `,c.jsx(t.em,{children:`nested`}),` imports within the newly included file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Merging`}),`: The finalized data is recursively merged into the parent structure using `,c.jsx(t.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};