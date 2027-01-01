import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryMedia - Media Connection Generator`}),`
`,c.jsx(t.h1,{id:`librarymedia-class`,children:`LibraryMedia Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`LibraryMedia`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryMedia`}),` class is responsible for generating connection files for media data (primarily icons) and the main style entry point for the design system project. This ensures that assets are indexed and optimized for use within the library.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Icon Connection`}),` — Scans for icons and generates an asynchronous loading mechanism via dynamic imports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Style Integration`}),` — Connects the main project SCSS files to the build tool.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Icon Manager Integration`}),` — Automatically registers assets with the global `,c.jsx(t.code,{children:`Icons`}),` manager from the functional library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Management`}),` — Supports method chaining and clean asset registration through automated code generation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`LibraryMedia(items)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryMedia
const mediaGenerator = new LibraryMedia(items)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Triggers the generation of media and style connection files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`make`}),` method generates several files to integrate assets into the library:`]}),`
`,c.jsxs(t.h3,{id:`1-media-connection-mediats`,children:[`1. Media Connection (`,c.jsx(t.code,{children:`media.ts`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Registers all icons from the `,c.jsx(t.code,{children:`icons`}),` directory using dynamic imports to optimize performance.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Generated Code Profile:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name:`}),` `,c.jsx(t.code,{children:`[Design]MakeIcons`}),` (e.g., `,c.jsx(t.code,{children:`dxtMakeIcons`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Action:`}),` Adds icon paths to the `,c.jsx(t.code,{children:`Icons`}),` global registry.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example Structure:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'

// Dynamic imports for each icon
const iconArrow = async () => (await import('../../icons/arrow.svg'))?.default
const iconSearch = async () => (await import('../../icons/search.svg'))?.default

export const dxtMakeIcons = (): void => {
  Icons.add('arrow', iconArrow)
  Icons.add('search', iconSearch)
}
`})}),`
`,c.jsxs(t.h3,{id:`2-style-entry-stylets`,children:[`2. Style Entry (`,c.jsx(t.code,{children:`style.ts`}),`)`]}),`
`,c.jsx(t.p,{children:`Serves as the main SCSS entry point, connecting project-specific styles to the library.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example Structure:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import '../styles/ProjectName/main.scss'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};