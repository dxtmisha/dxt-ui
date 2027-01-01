import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesImport - External Token Resolver`}),`
`,c.jsx(n.h1,{id:`propertiesimport-class`,children:`PropertiesImport Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesImport`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesImport`}),` class is a specialized manager for resolving and integrating external file references within design token clusters. It allows developers to modularize property definitions across multiple files or directories, providing powerful mechanisms for deep-linking into specific data structures and recursive merging of independent token sets into a single unified configuration.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Modular Resolution`}),` — Transparently includes external `,c.jsx(n.code,{children:`.json`}),` files or entire directories into the property tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Deep-Linking`}),` — Supports fragment identifiers (e.g., `,c.jsx(n.code,{children:`#path.to.node`}),`) to import only specific subsets of an external file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Directory Import`}),` — Automatically maps folder structures to property namespaces when a directory is referenced.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context-Aware Resolution`}),` — Tracks the current directory level to resolve relative file paths correctly during deep traversal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized Merging`}),` — Ensures that imported data is passed through `,c.jsx(n.code,{children:`PropertiesStandard`}),` before being merged into the parent tree.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`PropertiesImport(properties, root)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — initial property list (token tree) to be processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`root: string[]`}),` — base path segments for resolving relative file references.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Prepare raw data and path context
const initialProperties = { 
  button: { type: 'file', value: 'components/button.json' } 
}
const rootPath = ['src', 'tokens']

// 2. Create the importer instance
const importer = new PropertiesImport(initialProperties, rootPath)

// 3. Trigger the resolution of external references
const resolvedData = importer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(properties, root): PropertyList`}),` — resolves and merges all external file references within the property cluster.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-external-resolution-flow`,children:`The External Resolution Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesImport`}),` manages a multi-stage resolution pipeline:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Detection`}),`: As it traverses the tree, it specifically targets items where the `,c.jsx(n.code,{children:`value`}),` is a string and the type metadata matches `,c.jsx(n.code,{children:`PropertyType.file`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Link Parsing`}),`: It splits the reference string (e.g., `,c.jsx(n.code,{children:`theme/colors.json#primary`}),`) into a physical file `,c.jsx(n.code,{children:`path`}),` and an optional internal `,c.jsx(n.code,{children:`link`}),` fragment.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IO Execution`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single File`}),`: Reads the target file via `,c.jsx(n.code,{children:`PropertiesCache`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Directory`}),`: Maps all `,c.jsx(n.code,{children:`.json`}),` files in the folder to child properties named after the filenames.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Extraction`}),`: If a fragment identifier (`,c.jsx(n.code,{children:`#`}),`) was present, it navigates through the read object to return only the requested sub-path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardization & Recusion`}),`: The extracted data is passed to `,c.jsx(n.code,{children:`PropertiesStandard`}),` for normalization and then recursively passed back to `,c.jsx(n.code,{children:`to()`}),` to resolve any `,c.jsx(n.em,{children:`nested`}),` imports within the newly included file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Merging`}),`: The finalized data is recursively merged into the parent structure using `,c.jsx(n.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};