import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructureStyles - Component Style Compiler`}),`
`,c.jsx(t.h1,{id:`designstructurestyles-class`,children:`DesignStructureStyles Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignStructureStyles`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignStructureStyles`}),` class is responsible for converting a component's structural design tokens into a standardized array of CSS property strings. By leveraging the `,c.jsx(t.code,{children:`StylesProperties`}),` engine, it ensures that every component inherits its base visual identity directly from the design system's central theme configuration.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token-to-CSS Transformation`}),` — Automatically maps abstract design tokens to concrete CSS properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`BEM Selector Scoping`}),` — Wraps generated styles in a component-level selector (`,c.jsx(t.code,{children:`& { ... }`}),`) to ensure style isolation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hierarchical Inheritance`}),` — Utilizes parent structural metadata to resolve nested property variables accurately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized Formatting`}),` — Applies consistent indentation and line breaks, ensuring generated style files remain readable.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize the style compiler, provide the identifier of the component whose styles needs to be generated. The class will automatically load the relevant structural metadata.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — The identifier of the component (e.g., `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const compiler = new DesignStructureStyles('button')
const stylesArray = compiler.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Triggers the transformation process and returns the array of CSS property strings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-style-compilation-flow`,children:`The Style Compilation Flow`}),`
`,c.jsx(t.p,{children:`When the compiler is initialized, it follows a structured pipeline:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Loading`}),`: It uses the parent `,c.jsx(t.code,{children:`DesignStructureItemAbstract`}),` logic to fetch the specific `,c.jsx(t.code,{children:`PropertyItemsItem`}),` associated with the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Contextual Selection`}),`: The engine wraps all output properties within a self-referencing CSS selector (`,c.jsx(t.code,{children:`& { ... }`}),`) to maintain compatibility with CSS-in-JS and preprocessors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Property Resolution`}),`: It instantiates `,c.jsx(t.code,{children:`StylesProperties`}),`, passing the collected metadata. This sub-engine then traverses every token, resolving theme variables, units, and fallbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Output Buffering`}),`: The final list of properties is joined into a flat array of strings, ready for injection into a CSS file or a style tag.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`integration-with-theme-engine`,children:`Integration with Theme Engine`}),`
`,c.jsx(t.p,{children:`This class acts as the bridge between raw design data and the final visual representation. By centralizing the style compilation logic, the system ensures that changes to the theme's core architecture (such as variable naming conventions or unit logic) are automatically propagated to all components during the next build cycle.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};