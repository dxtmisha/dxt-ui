import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryFlags - Flags Connector Generator`}),`
`,c.jsx(t.h1,{id:`libraryflags-class`,children:`LibraryFlags Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`LibraryFlags`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryFlags`}),` class is responsible for generating files to connect country flags to the design system. It produces a TypeScript entry point for registering flags as icons and a JSON file containing a list of all available flag identifiers.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flag Connection Generation`}),` — Creates a TypeScript initialization file that registers flags as global icons.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Identifier List Generation`}),` — Produces a JSON file for metadata and automated flag selection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Naming Standardization`}),` — Automatically formats flag identifiers to follow the `,c.jsx(t.code,{children:`flag-[code]`}),` convention.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Processing`}),` — Scans and processes all available flags from the media library.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`LibraryFlags(items)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryFlags
const flagGenerator = new LibraryFlags(items)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Triggers the generation of the flag connection files (TS and JSON).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`make`}),` method generates two main files to integrate flags into the library:`]}),`
`,c.jsxs(t.h3,{id:`1-flag-connection-flagsts`,children:[`1. Flag Connection (`,c.jsx(t.code,{children:`flags.ts`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Registers flags as global icons using the `,c.jsx(t.code,{children:`Icons`}),` manager.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example Structure:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'
import flags from '@dxtmisha/media/flags'

export const makeFlags = (): void => {
  Icons.add('flag-us', flags.UsSvg)
  Icons.add('flag-gb', flags.GbSvg)
}
`})}),`
`,c.jsxs(t.h3,{id:`2-flag-identifiers-flagsjson`,children:[`2. Flag Identifiers (`,c.jsx(t.code,{children:`flags.json`}),`)`]}),`
`,c.jsx(t.p,{children:`A simple array of strings containing all generated flag keys.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example Structure:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`["flag-us", "flag-gb"]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};