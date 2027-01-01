import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToSelector - CSS Selector Generator`}),`
`,c.jsx(t.h1,{id:`stylestoselector-class`,children:`StylesToSelector Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesToSelector`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesToSelector`}),` class is responsible for generating CSS selectors for sub-properties, such as pseudo-classes (`,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:active`}),`) or targeted component states. It intelligently determines whether to use a direct pseudo-class or a mixin.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Selector Generation`}),` — Automatically converts property names into appropriate CSS selectors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mixin Integration`}),` — Recognizes specific states like `,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`focus`}),`, `,c.jsx(t.code,{children:`disabled`}),`, and `,c.jsx(t.code,{children:`readonly`}),`, and uses corresponding SCSS mixins.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context-Aware Class Resolution`}),` — Detects if the sub-property belongs to the main component class to optimize the mixin parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Indentation Management`}),` — Ensures correct block structure and vertical spacing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the `,c.jsx(t.code,{children:`StylesToSelector`}),` converter with the required property and content callable.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — a callable function that returns an array of strings representing the internal style rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — indicates if this is the first element (optional).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const converter = new StylesToSelector(property, '  ', contentCallable)
const result = converter.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates selector resolution and block wrapping. Only generates output if internal content exists.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};