import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignWikiStormItem - Component IDE Metadata Resolver`}),`
`,c.jsx(t.h1,{id:`designwikistormitem-class`,children:`DesignWikiStormItem Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignWikiStormItem`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignWikiStormItem`}),` class is a granular resolver responsible for extracting, analyzing, and formatting metadata for a single UI component. It acts as the bridge between internal Storybook-oriented documentation and the `,c.jsx(t.code,{children:`web-types.json`}),` format, ensuring that every property and description is correctly mapped for IDE IntelliSense.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Storeybook-to-WebTypes Mapping`}),` — Automatically converts `,c.jsx(t.code,{children:`WikiStorybook`}),` objects into JetBrains-compatible tag definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Module Resolution`}),` — Calculates the correct module paths for components to support "Jump to Definition" in IDEs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context-Aware Documentation`}),` — Preserves and formats component descriptions, property types, and default values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AST-Like Data Retrieval`}),` — Programmatically imports and parses `,c.jsx(t.code,{children:`wikiData.ts`}),` files to retrieve live component metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attribute Synthesis`}),` — Iteratively builds attribute lists by resolving complex types into human-readable IDE strings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Initialize the resolver by providing the project context, the structural path, and the component's library metadata.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`project: string`}),` — The name of the project (e.g., `,c.jsx(t.code,{children:`'@dxtmisha/ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[]`}),` — Segments of the file system path leading to the component folder.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: LibraryData`}),` — Core metadata of the component (name, alias, directory).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolver = new DesignWikiStormItem(
  '@dxtmisha/ui',
  ['packages', 'core', 'src', 'components'],
  componentData
)
await resolver.init()
const tagMetadata = resolver.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information-acquisition`,children:`Information Acquisition`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Promise<WebTypesVueComponentItem | undefined>`}),` — Returns the consolidated tag definition containing the name, description, source, and attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProp(item: WikiStorybookProp): WebTypesPropItem`}),` — Transforms a single Storybook property into a Web-Types property definition.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProps(): WebTypesPropItem[]`}),` — Compiles the full list of component properties (props).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSlots(): Promise<WebTypesSlots | undefined>`}),` — Returns component slots for Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEvents(): Promise<WebTypesEventItem[] | undefined>`}),` — Returns component events (emits) for Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirName(): string`}),` — Returns the component directory name.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): Promise<this>`}),` — Asynchronously initializes the internal `,c.jsx(t.code,{children:`WikiStorybook`}),` instance by loading the component's documentation data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-metadata-extraction-flow`,children:`The Metadata Extraction Flow`}),`
`,c.jsx(t.p,{children:`When the resolver is initialized and queried, it follows a structured data pipeline:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Wiki Data Loading (`,c.jsx(t.code,{children:`initWiki`}),`)`]}),`: It resolves the file path to the component's `,c.jsx(t.code,{children:`wikiData.ts`}),` and performs a dynamic import to fetch live metadata (props, defaults, design tokens).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tag Synthesis (`,c.jsx(t.code,{children:`get`}),`)`]}),`: It constructs the IDE tag name by combining the design system alias with the internal component name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Source Mapping`}),`: It defines the `,c.jsx(t.code,{children:`module`}),` and `,c.jsx(t.code,{children:`symbol`}),` properties, allowing IDEs to link the metadata back to the actual source code.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Attribute Compilation (`,c.jsx(t.code,{children:`getAttributes`}),`)`]}),`: It traverses every property defined in the wiki, resolving its documentation comment, TypeScript type, and default value into a standardized JSON structure.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`role-in-the-ide-engine`,children:`Role in the IDE Engine`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignWikiStormItem`}),` is the "workhorse" of the metadata generation suite. While `,c.jsx(t.code,{children:`DesignWikiStorm`}),` manages the overall file structure, this class handles the complexity of individual component analysis, ensuring that specialized UI logic is accurately represented in a format that development tools can understand.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};