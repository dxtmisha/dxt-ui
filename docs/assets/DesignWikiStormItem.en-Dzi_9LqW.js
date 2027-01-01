import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignWikiStormItem - Component IDE Metadata Resolver`}),`
`,c.jsx(n.h1,{id:`designwikistormitem-class`,children:`DesignWikiStormItem Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignWikiStormItem`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignWikiStormItem`}),` class is a granular resolver responsible for extracting, analyzing, and formatting metadata for a single UI component. It acts as the bridge between internal Storybook-oriented documentation and the `,c.jsx(n.code,{children:`web-types.json`}),` format, ensuring that every property and description is correctly mapped for IDE IntelliSense.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Storeybook-to-WebTypes Mapping`}),` — Automatically converts `,c.jsx(n.code,{children:`WikiStorybook`}),` objects into JetBrains-compatible tag definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Module Resolution`}),` — Calculates the correct module paths for components to support "Jump to Definition" in IDEs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context-Aware Documentation`}),` — Preserves and formats component descriptions, property types, and default values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AST-Like Data Retrieval`}),` — Programmatically imports and parses `,c.jsx(n.code,{children:`wikiData.ts`}),` files to retrieve live component metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Attribute Synthesis`}),` — Iteratively builds attribute lists by resolving complex types into human-readable IDE strings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Initialize the resolver by providing the project context, the structural path, and the component's library metadata.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`project: string`}),` — The name of the project (e.g., `,c.jsx(n.code,{children:`'@dxtmisha/ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[]`}),` — Segments of the file system path leading to the component folder.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: LibraryData`}),` — Core metadata of the component (name, alias, directory).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolver = new DesignWikiStormItem(
  '@dxtmisha/ui',
  ['packages', 'core', 'src', 'components'],
  componentData
)
await resolver.init()
const tagMetadata = resolver.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information-acquisition`,children:`Information Acquisition`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Promise<WebTypesVueComponentItem | undefined>`}),` — Returns the consolidated tag definition containing the name, description, source, and attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProp(item: WikiStorybookProp): WebTypesPropItem`}),` — Transforms a single Storybook property into a Web-Types property definition.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProps(): WebTypesPropItem[]`}),` — Compiles the full list of component properties (props).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSlots(): Promise<WebTypesSlots | undefined>`}),` — Returns component slots for Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEvents(): Promise<WebTypesEventItem[] | undefined>`}),` — Returns component events (emits) for Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirName(): string`}),` — Returns the component directory name.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): Promise<this>`}),` — Asynchronously initializes the internal `,c.jsx(n.code,{children:`WikiStorybook`}),` instance by loading the component's documentation data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-metadata-extraction-flow`,children:`The Metadata Extraction Flow`}),`
`,c.jsx(n.p,{children:`When the resolver is initialized and queried, it follows a structured data pipeline:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Wiki Data Loading (`,c.jsx(n.code,{children:`initWiki`}),`)`]}),`: It resolves the file path to the component's `,c.jsx(n.code,{children:`wikiData.ts`}),` and performs a dynamic import to fetch live metadata (props, defaults, design tokens).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tag Synthesis (`,c.jsx(n.code,{children:`get`}),`)`]}),`: It constructs the IDE tag name by combining the design system alias with the internal component name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Source Mapping`}),`: It defines the `,c.jsx(n.code,{children:`module`}),` and `,c.jsx(n.code,{children:`symbol`}),` properties, allowing IDEs to link the metadata back to the actual source code.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Attribute Compilation (`,c.jsx(n.code,{children:`getAttributes`}),`)`]}),`: It traverses every property defined in the wiki, resolving its documentation comment, TypeScript type, and default value into a standardized JSON structure.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`role-in-the-ide-engine`,children:`Role in the IDE Engine`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignWikiStormItem`}),` is the "workhorse" of the metadata generation suite. While `,c.jsx(n.code,{children:`DesignWikiStorm`}),` manages the overall file structure, this class handles the complexity of individual component analysis, ensuring that specialized UI logic is accurately represented in a format that development tools can understand.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};