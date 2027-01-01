import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryFlags - Flags Connector Generator`}),`
`,c.jsx(n.h1,{id:`libraryflags-class`,children:`LibraryFlags Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`LibraryFlags`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryFlags`}),` class is responsible for generating files to connect country flags to the design system. It produces a TypeScript entry point for registering flags as icons and a JSON file containing a list of all available flag identifiers.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flag Connection Generation`}),` — Creates a TypeScript initialization file that registers flags as global icons.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Identifier List Generation`}),` — Produces a JSON file for metadata and automated flag selection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Naming Standardization`}),` — Automatically formats flag identifiers to follow the `,c.jsx(n.code,{children:`flag-[code]`}),` convention.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Processing`}),` — Scans and processes all available flags from the media library.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`LibraryFlags(items)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryFlags
const flagGenerator = new LibraryFlags(items)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Triggers the generation of the flag connection files (TS and JSON).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make`}),` method generates two main files to integrate flags into the library:`]}),`
`,c.jsxs(n.h3,{id:`1-flag-connection-flagsts`,children:[`1. Flag Connection (`,c.jsx(n.code,{children:`flags.ts`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Registers flags as global icons using the `,c.jsx(n.code,{children:`Icons`}),` manager.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example Structure:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'
import flags from '@dxtmisha/media/flags'

export const makeFlags = (): void => {
  Icons.add('flag-us', flags.UsSvg)
  Icons.add('flag-gb', flags.GbSvg)
}
`})}),`
`,c.jsxs(n.h3,{id:`2-flag-identifiers-flagsjson`,children:[`2. Flag Identifiers (`,c.jsx(n.code,{children:`flags.json`}),`)`]}),`
`,c.jsx(n.p,{children:`A simple array of strings containing all generated flag keys.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example Structure:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`["flag-us", "flag-gb"]
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};