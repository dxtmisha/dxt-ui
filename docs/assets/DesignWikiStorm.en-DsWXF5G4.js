import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignWikiStorm - IDE Metadata Generator`}),`
`,c.jsx(n.h1,{id:`designwikistorm-class`,children:`DesignWikiStorm Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignWikiStorm`}),` class is a specialized utility designed to bridge the gap between the design system's code and developer productivity tools. It automates the generation of `,c.jsx(n.code,{children:`web-types.json`}),`, a standardized metadata format used by JetBrains IDEs (WebStorm, IntelliJ IDEA) to provide advanced IntelliSense, auto-completion, and documentation tooltips for Vue components.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Web-Types Standard Compliance`}),` — Generates metadata strictly adhering to the official Web-Types JSON schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IntelliSense Optimization`}),` — Transforms component properties, events, and slots into IDE-friendly definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Directory Discovery`}),` — Recursively scans the library to identify all components and their respective metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Versioning`}),` — Automatically synchronizes the generated metadata version with the current `,c.jsx(n.code,{children:`package.json`}),` version.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Framework Integration`}),` — Specifically configured for Vue.js, ensuring that component tags and attributes are correctly recognized in `,c.jsx(n.code,{children:`.vue`}),` files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the generator by specifying the target directory where the `,c.jsx(n.code,{children:`web-types.json`}),` file should be stored.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — The path to the output directory (default is `,c.jsx(n.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignWikiStorm } from '@dxtmisha/scripts'

const generator = new DesignWikiStorm('dist')
await generator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — Triggers the main generation process.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-web-types-generation-workflow`,children:`The Web-Types Generation Workflow`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is called, the class coordinates a multi-stage data synthesis:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context Acquisition`}),`: It loads the `,c.jsx(n.code,{children:`package.json`}),` to retrieve the library name and current version.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Schema Bootstrapping`}),`: It initializes an object based on the Web-Types schema, setting the framework to Vue and defining the documentation markup as Markdown.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Component Iteration`}),`: It iterates through every component registered in `,c.jsx(n.code,{children:`LibraryItems`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Member Analysis`}),`: For each component, it instantiates `,c.jsx(n.code,{children:`DesignWikiStormItem`}),`, which performs deep analysis of the component's source files to extract:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tags`}),`: Component names (e.g., `,c.jsx(n.code,{children:`d1-button`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Attributes`}),`: Property names, types, and default values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Events`}),`: Emitted event names and their payloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Slots`}),`: Available customization points and their scoped variables.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistence`}),`: The final consolidated metadata object is written to `,c.jsx(n.code,{children:`web-types.json`}),` in the specified directory.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`impact-on-developer-experience`,children:`Impact on Developer Experience`}),`
`,c.jsxs(n.p,{children:[`By generating `,c.jsx(n.code,{children:`web-types.json`}),`, the design system ensures that developers using JetBrains tools receive the same level of support as they would with native HTML elements. Property types are validated in real-time within the IDE, and documentation comments are displayed directly in the code editor, significantly reducing the need to consult external wiki pages.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};