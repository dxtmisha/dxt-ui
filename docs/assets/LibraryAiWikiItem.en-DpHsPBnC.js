import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiWikiItem - AI Wiki Component Handler`}),`
`,c.jsx(n.h1,{id:`libraryaiwikiitem-class`,children:`LibraryAiWikiItem Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` class is a wrapper around component data, specifically designed to handle AI Wiki-related operations for a single component. It provides methods to check for the existence of AI Wiki files, generate component codes, and create import strings.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Status Checking`}),`: Determines if a component has an associated AI Wiki implementation file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Import Generation`}),`: Creates correct TypeScript import strings for the AI Wiki component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Management`}),`: Handles the resolution of paths to the component's AI Wiki file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` by providing a `,c.jsx(n.code,{children:`LibraryData`}),` object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: LibraryData`}),` — An object containing component metadata (name, design, directory, etc.).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const componentData = {
  name: 'button',
  design: 'dxt',
  alias: 'dxt.button',
  codeFull: 'DxtButton',
  dir: 'DxtButton'
}

const aiItem = new LibraryAiWikiItem(componentData)

// Check status
if (aiItem.isAiWiki()) {
  const importStr = aiItem.getImport()
  // "import DxtButton from '../../components/DxtButton/DxtButtonAiWiki.vue'"
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state`,children:`State`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isAiWiki(): boolean`}),` — Checks if the corresponding `,c.jsx(n.code,{children:`*AiWiki.vue`}),` file exists in the component's directory.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Returns the full code identifier of the component (e.g., `,c.jsx(n.code,{children:`DxtButton`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentFileNameAiWiki(): string`}),` — Returns the expected filename for the AI Wiki implementation (e.g., `,c.jsx(n.code,{children:`DxtButtonAiWiki.vue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImport(): string`}),` — Generates a TypeScript import string for the AI Wiki component.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};