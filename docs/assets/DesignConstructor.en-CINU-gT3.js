import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignConstructor - Design Constructor Generator`}),`
`,c.jsx(t.h1,{id:`designconstructor-class`,children:`DesignConstructor Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignConstructor`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignConstructor`}),` class is a specialized implementation of `,c.jsx(t.code,{children:`DesignCommand`}),` focused on generating the internal logic and "constructors" for components. It automates the creation of property definitions, TypeScript types, and styling hooks that form the foundation of a component's behavioral layer.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constructor Scaffolding`}),` — Automatically generates the entire file set required for a component's behavioral logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Safety Automation`}),` — Generates `,c.jsx(t.code,{children:`props.ts`}),`, `,c.jsx(t.code,{children:`types.ts`}),`, and `,c.jsx(t.code,{children:`basicTypes.ts`}),` to ensure strict typing across the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Styling Foundation`}),` — Creates the initial `,c.jsx(t.code,{children:`style.scss`}),` file compatible with the constructor's class system.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Logic Generation`}),` — Produces both `,c.jsx(t.code,{children:`.ts`}),` and `,c.jsx(t.code,{children:`.tsx`}),` files for flexible component logic implementation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`System Integration`}),` — Automatically updates `,c.jsx(t.code,{children:`package.json`}),` and creates library exports for the new constructor.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize a generator instance, use the constructor. It automatically resolves the target directory within the `,c.jsx(t.code,{children:`src/constructors`}),` folder.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — The unique identifier for the component (e.g., `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — Optional configuration key-value pairs.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const generator = new DesignConstructor('button')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Executes the full sequence of directory creation, file generation, and system registration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(t.p,{children:[`When initialized, `,c.jsx(t.code,{children:`DesignConstructor`}),` processes several template-driven files:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),` — Mapping configuration for the constructor's internal properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),` — Property definitions including types and default values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` & `,c.jsx(t.code,{children:`basicTypes.ts`}),` — TypeScript interfaces and type definitions for component state and configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style.scss`}),` — Initial style definitions linked to the constructor's class structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Constructors.ts`}),` — The main logic implementation file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),` — The visual/render layer implementation using TSX.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — The entry point for the constructor's exports.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle-of-execution`,children:`Lifecycle of Execution`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`make()`}),` process executes in a precise order to maintain data integrity:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Directory Setup`}),`: Resolves and confirms the target path in the `,c.jsx(t.code,{children:`src/constructors`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Generation`}),`: Sequentially calls specialized `,c.jsx(t.code,{children:`make[File]()`}),` methods to transform templates into project code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Internal Integration`}),`: Updates the project's root `,c.jsx(t.code,{children:`package.json`}),` mapping to expose the new constructor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Library Publication`}),`: Generates an export file in the library's root directory to enable global consumption.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};