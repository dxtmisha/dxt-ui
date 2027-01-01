import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructureClasses - CSS Class Resolver`}),`
`,c.jsx(n.h1,{id:`designstructureclasses-class`,children:`DesignStructureClasses Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignStructureClasses`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignStructureClasses`}),` class is responsible for transforming a component's structural metadata into a flattened list of CSS class definitions. It identifies specific tokens marked as subclasses and recursively builds class names following BEM (Block Element Modifier) naming conventions, ensuring consistency across the design system's style architecture.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Class Discovery`}),` — Deeply traverses property trees to find nested elements and modifiers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`BEM Name Construction`}),` — Automatically joins parent and child identifiers using double underscores (`,c.jsx(n.code,{children:`__`}),`) for elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CamelCase Indexing`}),` — Generates clean, variable-friendly names for use in TypeScript/Vue logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full-Name Support`}),` — Allows specific tokens to ignore parent hierarchies and use global class names when required.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Property Mapping`}),` — Directly integrates with standard property metadata to determine which items contribute to the styling API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize the class resolver, provide the base component name. The class will automatically load the associated structural metadata via its parent abstraction.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — The identifier of the component to process (e.g., `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolver = new DesignStructureClasses('button')
const classes = resolver.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureClassesList`}),` — Returns the fully processed list of class mapping objects.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-class-resolution-workflow`,children:`The Class Resolution Workflow`}),`
`,c.jsx(n.p,{children:`When initialized, the class automatically executes its resolution logic:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Property Analysis`}),`: The engine scans the component's `,c.jsx(n.code,{children:`PropertyItem`}),` list for tags indicating a `,c.jsx(n.code,{children:`subclass`}),` type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Namespace Building`}),`: It tracks the hierarchy of names. For example, a `,c.jsx(n.code,{children:`label`}),` inside a `,c.jsx(n.code,{children:`button`}),` becomes `,c.jsx(n.code,{children:`button__label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Structuring`}),`: For each identified class, it creates an object containing:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`index`}),`: A CamelCase version of the name (e.g., `,c.jsx(n.code,{children:`buttonLabel`}),`) for code references.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`className`}),`: The actual CSS class string (e.g., `,c.jsx(n.code,{children:`button__label`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`full`}),`: A flag indicating if the name is an absolute global class.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flattening`}),`: The recursive tree is flattened into a single array, providing a fast lookup for template engines.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`integration-with-code-generators`,children:`Integration with Code Generators`}),`
`,c.jsxs(n.p,{children:[`This class provides the essential mapping used by `,c.jsx(n.code,{children:`DesignReplace`}),` to inject class definitions into component implementations. By centralizing the naming logic, it ensures that changes to naming conventions can be applied globally across all components without manual file edits.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};