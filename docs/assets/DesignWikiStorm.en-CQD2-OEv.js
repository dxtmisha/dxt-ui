import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignWikiStorm - IDE Metadata Generator`}),`
`,c.jsx(t.h1,{id:`designwikistorm-class`,children:`DesignWikiStorm Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignWikiStorm`}),` class is a specialized utility designed to bridge the gap between the design system's code and developer productivity tools. It automates the generation of `,c.jsx(t.code,{children:`web-types.json`}),`, a standardized metadata format used by JetBrains IDEs (WebStorm, IntelliJ IDEA) to provide advanced IntelliSense, auto-completion, and documentation tooltips for Vue components.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Web-Types Standard Compliance`}),` — Generates metadata strictly adhering to the official Web-Types JSON schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IntelliSense Optimization`}),` — Transforms component properties, events, and slots into IDE-friendly definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Directory Discovery`}),` — Recursively scans the library to identify all components and their respective metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Versioning`}),` — Automatically synchronizes the generated metadata version with the current `,c.jsx(t.code,{children:`package.json`}),` version.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Framework Integration`}),` — Specifically configured for Vue.js, ensuring that component tags and attributes are correctly recognized in `,c.jsx(t.code,{children:`.vue`}),` files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the generator by specifying the target directory where the `,c.jsx(t.code,{children:`web-types.json`}),` file should be stored.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — The path to the output directory (default is `,c.jsx(t.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignWikiStorm } from '@dxtmisha/scripts/ui'

const generator = new DesignWikiStorm('dist')
await generator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Triggers the main generation process.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-web-types-generation-workflow`,children:`The Web-Types Generation Workflow`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is called, the class coordinates a multi-stage data synthesis:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context Acquisition`}),`: It loads the `,c.jsx(t.code,{children:`package.json`}),` to retrieve the library name and current version.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Schema Bootstrapping`}),`: It initializes an object based on the Web-Types schema, setting the framework to Vue and defining the documentation markup as Markdown.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Component Iteration`}),`: It iterates through every component registered in `,c.jsx(t.code,{children:`LibraryItems`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Member Analysis`}),`: For each component, it instantiates `,c.jsx(t.code,{children:`DesignWikiStormItem`}),`, which performs deep analysis of the component's source files to extract:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tags`}),`: Component names (e.g., `,c.jsx(t.code,{children:`d1-button`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attributes`}),`: Property names, types, and default values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Events`}),`: Emitted event names and their payloads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Slots`}),`: Available customization points and their scoped variables.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistence`}),`: The final consolidated metadata object is written to `,c.jsx(t.code,{children:`web-types.json`}),` in the specified directory.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`impact-on-developer-experience`,children:`Impact on Developer Experience`}),`
`,c.jsxs(t.p,{children:[`By generating `,c.jsx(t.code,{children:`web-types.json`}),`, the design system ensures that developers using JetBrains tools receive the same level of support as they would with native HTML elements. Property types are validated in real-time within the IDE, and documentation comments are displayed directly in the code editor, significantly reducing the need to consult external wiki pages.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};