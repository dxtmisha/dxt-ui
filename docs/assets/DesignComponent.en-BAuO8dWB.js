import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignComponent - Design Component Generator`}),`
`,c.jsx(t.h1,{id:`designcomponent-class`,children:`DesignComponent Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignComponent`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignComponent`}),` class is a specialized implementation of `,c.jsx(t.code,{children:`DesignCommand`}),` dedicated to the automated creation and maintenance of design system components. It orchestrates the generation of diverse file types—from styles and component logic to documentation and integration metadata.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full-Cycle Scaffolding`}),` — Automatically generates 10+ essential files for a new component (Vue, SCSS, TS, MDX).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Prop Resolution`}),` — Uses `,c.jsx(t.code,{children:`DesignTypescript`}),` to bake component properties directly into generated files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Storybook Automation`}),` — Generates `,c.jsx(t.code,{children:`.stories.ts`}),` and `,c.jsx(t.code,{children:`.mdx`}),` files with automated render and import resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-Enhanced Wiki`}),` — Creates specialized companion components for AI-driven documentation search and display.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Workspace Integration`}),` — Seamlessly registers new components in the root `,c.jsx(t.code,{children:`package.json`}),` and the library's global export list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Style Token Mapping`}),` — Transform project structures into SCSS style tokens automatically.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize a generator instance, use the constructor. Note that it sets up the target directory based on the project configuration.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — The identifier for the component (e.g., `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'input'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — Optional configuration flags.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const generator = new DesignComponent('button')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Starts the comprehensive generation process for all component-related files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is executed, the following file hierarchy is created or updated within the component's directory:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),` — Stores primary mapping data for the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),` — The TypeScript definition for component props, resolved from constructor templates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleToken.scss`}),` — SCSS style tokens based on the component's design structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].vue`}),` — The primary Vue component file with pre-configured classes and styles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name]AiWiki.vue`}),` — A companion component for AI-enhanced wiki documentation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — The component's entry point for public exports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki.ts`}),` & `,c.jsx(t.code,{children:`wikiData.ts`}),` — Metadata and structured property information for the documentation site.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].stories.ts`}),` — Automated Storybook stories with dynamic component resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].mdx`}),` — Markdown documentation for Storybook with pre-filled slots and props data.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`integration-process`,children:`Integration Process`}),`
`,c.jsx(t.p,{children:`The class ensures that the new component is fully integrated into the design system environment:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Update`}),`: Adds an entry to the root `,c.jsx(t.code,{children:`package.json`}),` under `,c.jsx(t.code,{children:`exports`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Library Export`}),`: Creates a proxy file in the library directory to enable global component imports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Wiki Description Matching`}),`: Scans `,c.jsx(t.code,{children:`wikiDescriptions`}),` to automatically populate Storybook stories with relevant examples.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};