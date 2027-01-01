import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToVar - CSS Variable Converter`}),`
`,c.jsx(t.h1,{id:`stylestovar-class`,children:`StylesToVar Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesToVar`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesToVar`}),` class is used to convert design properties into CSS variables. It can handle individual variables or process all nested variables within a branch.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Batch Variable Processing`}),` — Can iterate through a branch and generate CSS variable declarations for all sub-properties marked as variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Individual Variable Generation`}),` — Can also be used to generate a single variable for the current property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Color-to-RGB Transformation`}),` — Automatically converts color values into RGB format (wrapped in `,c.jsx(t.code,{children:`ui.toColorRbg`}),`) for better compatibility with opacity management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Opacity Support`}),` — Generates additional `,c.jsx(t.code,{children:`-opacity`}),` variables if the property has opacity data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value Normalization`}),` — Ensures values are correctly escaped and defaults to `,c.jsx(t.code,{children:`unset`}),` if the value is missing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the `,c.jsx(t.code,{children:`StylesToVar`}),` converter with the required property branch.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — not typically used for variable blocks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — indicates if this is the first element (optional).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const converter = new StylesToVar(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the generation of one or multiple CSS variables based on the property structure.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};