import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryMedia - Media Connection Generator`}),`
`,c.jsx(n.h1,{id:`librarymedia-class`,children:`LibraryMedia Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`LibraryMedia`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryMedia`}),` class is responsible for generating connection files for media data (primarily icons) and the main style entry point for the design system project. This ensures that assets are indexed and optimized for use within the library.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Icon Connection`}),` — Scans for icons and generates an asynchronous loading mechanism via dynamic imports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Style Integration`}),` — Connects the main project SCSS files to the build tool.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Icon Manager Integration`}),` — Automatically registers assets with the global `,c.jsx(n.code,{children:`Icons`}),` manager from the functional library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle Management`}),` — Supports method chaining and clean asset registration through automated code generation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`LibraryMedia(items)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryMedia
const mediaGenerator = new LibraryMedia(items)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Triggers the generation of media and style connection files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make`}),` method generates several files to integrate assets into the library:`]}),`
`,c.jsxs(n.h3,{id:`1-media-connection-mediats`,children:[`1. Media Connection (`,c.jsx(n.code,{children:`media.ts`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Registers all icons from the `,c.jsx(n.code,{children:`icons`}),` directory using dynamic imports to optimize performance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Generated Code Profile:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Name:`}),` `,c.jsx(n.code,{children:`[Design]MakeIcons`}),` (e.g., `,c.jsx(n.code,{children:`dxtMakeIcons`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Action:`}),` Adds icon paths to the `,c.jsx(n.code,{children:`Icons`}),` global registry.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example Structure:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'

// Dynamic imports for each icon
const iconArrow = async () => (await import('../../icons/arrow.svg'))?.default
const iconSearch = async () => (await import('../../icons/search.svg'))?.default

export const dxtMakeIcons = (): void => {
  Icons.add('arrow', iconArrow)
  Icons.add('search', iconSearch)
}
`})}),`
`,c.jsxs(n.h3,{id:`2-style-entry-stylets`,children:[`2. Style Entry (`,c.jsx(n.code,{children:`style.ts`}),`)`]}),`
`,c.jsx(n.p,{children:`Serves as the main SCSS entry point, connecting project-specific styles to the library.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example Structure:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import '../styles/ProjectName/main.scss'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};