import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiWikiItem - AI Wiki Component Handler`}),`
`,c.jsx(t.h1,{id:`libraryaiwikiitem-class`,children:`LibraryAiWikiItem Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` class is a wrapper around component data, specifically designed to handle AI Wiki-related operations for a single component. It provides methods to check for the existence of AI Wiki files, generate component codes, and create import strings.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Status Checking`}),`: Determines if a component has an associated AI Wiki implementation file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Import Generation`}),`: Creates correct TypeScript import strings for the AI Wiki component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Management`}),`: Handles the resolution of paths to the component's AI Wiki file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` by providing a `,c.jsx(t.code,{children:`LibraryData`}),` object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: LibraryData`}),` — An object containing component metadata (name, design, directory, etc.).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const componentData = {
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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state`,children:`State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isAiWiki(): boolean`}),` — Checks if the corresponding `,c.jsx(t.code,{children:`*AiWiki.vue`}),` file exists in the component's directory.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Returns the full code identifier of the component (e.g., `,c.jsx(t.code,{children:`DxtButton`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentFileNameAiWiki(): string`}),` — Returns the expected filename for the AI Wiki implementation (e.g., `,c.jsx(t.code,{children:`DxtButtonAiWiki.vue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImport(): string`}),` — Generates a TypeScript import string for the AI Wiki component.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};