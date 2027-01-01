import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToRoot - At-Root Block Generator`}),`
`,c.jsx(n.h1,{id:`stylestoroot-class`,children:`StylesToRoot Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`StylesToRoot`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesToRoot`}),` class is used to wrap a block of nested rules within a CSS `,c.jsx(n.code,{children:`@at-root`}),` directive. This is useful for lifting rules out of their current scope to the root of the stylesheet.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`At-Root Wrapping`}),` — Automatically wraps the generated content within an `,c.jsx(n.code,{children:`@at-root`}),` block.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Selector Inclusion`}),` — Appends the property name (acting as a selector extension) to the `,c.jsx(n.code,{children:`@at-root`}),` directive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Indentation Management`}),` — Handles standard block indentation and leading empty lines.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`StylesToRoot`}),` converter with the required property and content callable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — a callable function that returns an array of strings representing the internal style rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — indicates if this is the first element (optional).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const converter = new StylesToRoot(property, '  ', contentCallable)
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the process of wrapping the content in the `,c.jsx(n.code,{children:`@at-root`}),` structure.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};