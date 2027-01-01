import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructureStyles - Component Style Compiler`}),`
`,c.jsx(n.h1,{id:`designstructurestyles-class`,children:`DesignStructureStyles Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignStructureStyles`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignStructureStyles`}),` class is responsible for converting a component's structural design tokens into a standardized array of CSS property strings. By leveraging the `,c.jsx(n.code,{children:`StylesProperties`}),` engine, it ensures that every component inherits its base visual identity directly from the design system's central theme configuration.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token-to-CSS Transformation`}),` — Automatically maps abstract design tokens to concrete CSS properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`BEM Selector Scoping`}),` — Wraps generated styles in a component-level selector (`,c.jsx(n.code,{children:`& { ... }`}),`) to ensure style isolation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hierarchical Inheritance`}),` — Utilizes parent structural metadata to resolve nested property variables accurately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized Formatting`}),` — Applies consistent indentation and line breaks, ensuring generated style files remain readable.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize the style compiler, provide the identifier of the component whose styles needs to be generated. The class will automatically load the relevant structural metadata.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — The identifier of the component (e.g., `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const compiler = new DesignStructureStyles('button')
const stylesArray = compiler.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Triggers the transformation process and returns the array of CSS property strings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-style-compilation-flow`,children:`The Style Compilation Flow`}),`
`,c.jsx(n.p,{children:`When the compiler is initialized, it follows a structured pipeline:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Loading`}),`: It uses the parent `,c.jsx(n.code,{children:`DesignStructureItemAbstract`}),` logic to fetch the specific `,c.jsx(n.code,{children:`PropertyItemsItem`}),` associated with the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Contextual Selection`}),`: The engine wraps all output properties within a self-referencing CSS selector (`,c.jsx(n.code,{children:`& { ... }`}),`) to maintain compatibility with CSS-in-JS and preprocessors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Property Resolution`}),`: It instantiates `,c.jsx(n.code,{children:`StylesProperties`}),`, passing the collected metadata. This sub-engine then traverses every token, resolving theme variables, units, and fallbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Output Buffering`}),`: The final list of properties is joined into a flat array of strings, ready for injection into a CSS file or a style tag.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`integration-with-theme-engine`,children:`Integration with Theme Engine`}),`
`,c.jsx(n.p,{children:`This class acts as the bridge between raw design data and the final visual representation. By centralizing the style compilation logic, the system ensures that changes to the theme's core architecture (such as variable naming conventions or unit logic) are automatically propagated to all components during the next build cycle.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};