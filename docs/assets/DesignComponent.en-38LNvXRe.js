import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignComponent - Design Component Generator`}),`
`,c.jsx(n.h1,{id:`designcomponent-class`,children:`DesignComponent Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignComponent`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignComponent`}),` class is a specialized implementation of `,c.jsx(n.code,{children:`DesignCommand`}),` dedicated to the automated creation and maintenance of design system components. It orchestrates the generation of diverse file types—from styles and component logic to documentation and integration metadata.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full-Cycle Scaffolding`}),` — Automatically generates 10+ essential files for a new component (Vue, SCSS, TS, MDX).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Prop Resolution`}),` — Uses `,c.jsx(n.code,{children:`DesignTypescript`}),` to bake component properties directly into generated files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Storybook Automation`}),` — Generates `,c.jsx(n.code,{children:`.stories.ts`}),` and `,c.jsx(n.code,{children:`.mdx`}),` files with automated render and import resolution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI-Enhanced Wiki`}),` — Creates specialized companion components for AI-driven documentation search and display.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Workspace Integration`}),` — Seamlessly registers new components in the root `,c.jsx(n.code,{children:`package.json`}),` and the library's global export list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Style Token Mapping`}),` — Transform project structures into SCSS style tokens automatically.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize a generator instance, use the constructor. Note that it sets up the target directory based on the project configuration.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — The identifier for the component (e.g., `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'input'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — Optional configuration flags.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const generator = new DesignComponent('button')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Starts the comprehensive generation process for all component-related files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is executed, the following file hierarchy is created or updated within the component's directory:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),` — Stores primary mapping data for the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — The TypeScript definition for component props, resolved from constructor templates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleToken.scss`}),` — SCSS style tokens based on the component's design structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].vue`}),` — The primary Vue component file with pre-configured classes and styles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name]AiWiki.vue`}),` — A companion component for AI-enhanced wiki documentation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — The component's entry point for public exports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki.ts`}),` & `,c.jsx(n.code,{children:`wikiData.ts`}),` — Metadata and structured property information for the documentation site.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].stories.ts`}),` — Automated Storybook stories with dynamic component resolution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].mdx`}),` — Markdown documentation for Storybook with pre-filled slots and props data.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`integration-process`,children:`Integration Process`}),`
`,c.jsx(n.p,{children:`The class ensures that the new component is fully integrated into the design system environment:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Update`}),`: Adds an entry to the root `,c.jsx(n.code,{children:`package.json`}),` under `,c.jsx(n.code,{children:`exports`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Library Export`}),`: Creates a proxy file in the library directory to enable global component imports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Wiki Description Matching`}),`: Scans `,c.jsx(n.code,{children:`wikiDescriptions`}),` to automatically populate Storybook stories with relevant examples.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};