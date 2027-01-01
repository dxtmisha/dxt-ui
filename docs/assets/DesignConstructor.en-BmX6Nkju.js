import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignConstructor - Design Constructor Generator`}),`
`,c.jsx(n.h1,{id:`designconstructor-class`,children:`DesignConstructor Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignConstructor`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignConstructor`}),` class is a specialized implementation of `,c.jsx(n.code,{children:`DesignCommand`}),` focused on generating the internal logic and "constructors" for components. It automates the creation of property definitions, TypeScript types, and styling hooks that form the foundation of a component's behavioral layer.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constructor Scaffolding`}),` — Automatically generates the entire file set required for a component's behavioral logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Safety Automation`}),` — Generates `,c.jsx(n.code,{children:`props.ts`}),`, `,c.jsx(n.code,{children:`types.ts`}),`, and `,c.jsx(n.code,{children:`basicTypes.ts`}),` to ensure strict typing across the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Styling Foundation`}),` — Creates the initial `,c.jsx(n.code,{children:`style.scss`}),` file compatible with the constructor's class system.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Logic Generation`}),` — Produces both `,c.jsx(n.code,{children:`.ts`}),` and `,c.jsx(n.code,{children:`.tsx`}),` files for flexible component logic implementation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`System Integration`}),` — Automatically updates `,c.jsx(n.code,{children:`package.json`}),` and creates library exports for the new constructor.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize a generator instance, use the constructor. It automatically resolves the target directory within the `,c.jsx(n.code,{children:`src/constructors`}),` folder.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — The unique identifier for the component (e.g., `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — Optional configuration key-value pairs.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const generator = new DesignConstructor('button')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Executes the full sequence of directory creation, file generation, and system registration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`generated-files-structure`,children:`Generated Files Structure`}),`
`,c.jsxs(n.p,{children:[`When initialized, `,c.jsx(n.code,{children:`DesignConstructor`}),` processes several template-driven files:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),` — Mapping configuration for the constructor's internal properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — Property definitions including types and default values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` & `,c.jsx(n.code,{children:`basicTypes.ts`}),` — TypeScript interfaces and type definitions for component state and configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style.scss`}),` — Initial style definitions linked to the constructor's class structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Constructors.ts`}),` — The main logic implementation file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),` — The visual/render layer implementation using TSX.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — The entry point for the constructor's exports.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle-of-execution`,children:`Lifecycle of Execution`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make()`}),` process executes in a precise order to maintain data integrity:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Directory Setup`}),`: Resolves and confirms the target path in the `,c.jsx(n.code,{children:`src/constructors`}),` directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Generation`}),`: Sequentially calls specialized `,c.jsx(n.code,{children:`make[File]()`}),` methods to transform templates into project code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Internal Integration`}),`: Updates the project's root `,c.jsx(n.code,{children:`package.json`}),` mapping to expose the new constructor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Library Publication`}),`: Generates an export file in the library's root directory to enable global consumption.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};