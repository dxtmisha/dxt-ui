import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructureClasses - CSS Class Resolver`}),`
`,c.jsx(t.h1,{id:`designstructureclasses-class`,children:`DesignStructureClasses Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignStructureClasses`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignStructureClasses`}),` class is responsible for transforming a component's structural metadata into a flattened list of CSS class definitions. It identifies specific tokens marked as subclasses and recursively builds class names following BEM (Block Element Modifier) naming conventions, ensuring consistency across the design system's style architecture.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Class Discovery`}),` — Deeply traverses property trees to find nested elements and modifiers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`BEM Name Construction`}),` — Automatically joins parent and child identifiers using double underscores (`,c.jsx(t.code,{children:`__`}),`) for elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CamelCase Indexing`}),` — Generates clean, variable-friendly names for use in TypeScript/Vue logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full-Name Support`}),` — Allows specific tokens to ignore parent hierarchies and use global class names when required.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Property Mapping`}),` — Directly integrates with standard property metadata to determine which items contribute to the styling API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize the class resolver, provide the base component name. The class will automatically load the associated structural metadata via its parent abstraction.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — The identifier of the component to process (e.g., `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolver = new DesignStructureClasses('button')
const classes = resolver.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureClassesList`}),` — Returns the fully processed list of class mapping objects.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-class-resolution-workflow`,children:`The Class Resolution Workflow`}),`
`,c.jsx(t.p,{children:`When initialized, the class automatically executes its resolution logic:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Property Analysis`}),`: The engine scans the component's `,c.jsx(t.code,{children:`PropertyItem`}),` list for tags indicating a `,c.jsx(t.code,{children:`subclass`}),` type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Namespace Building`}),`: It tracks the hierarchy of names. For example, a `,c.jsx(t.code,{children:`label`}),` inside a `,c.jsx(t.code,{children:`button`}),` becomes `,c.jsx(t.code,{children:`button__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Structuring`}),`: For each identified class, it creates an object containing:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`index`}),`: A CamelCase version of the name (e.g., `,c.jsx(t.code,{children:`buttonLabel`}),`) for code references.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`className`}),`: The actual CSS class string (e.g., `,c.jsx(t.code,{children:`button__label`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`full`}),`: A flag indicating if the name is an absolute global class.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flattening`}),`: The recursive tree is flattened into a single array, providing a fast lookup for template engines.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`integration-with-code-generators`,children:`Integration with Code Generators`}),`
`,c.jsxs(t.p,{children:[`This class provides the essential mapping used by `,c.jsx(t.code,{children:`DesignReplace`}),` to inject class definitions into component implementations. By centralizing the naming logic, it ensures that changes to naming conventions can be applied globally across all components without manual file edits.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};