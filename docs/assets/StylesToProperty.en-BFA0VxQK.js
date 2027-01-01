import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToProperty - CSS Property Generator`}),`
`,c.jsx(t.h1,{id:`stylestoproperty-class`,children:`StylesToProperty Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesToProperty`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesToProperty`}),` class is responsible for converting design properties into standard CSS properties or SCSS mixin calls. It handles variable generation, special property formatting, and auxiliary values for things like opacity.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard CSS Properties`}),` — Generates property-value pairs (e.g., `,c.jsx(t.code,{children:`margin-top: 10px;`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SCSS Mixin Integration`}),` — Automatically converts specific properties into mixin calls if they are registered in `,c.jsx(t.code,{children:`styleTypes`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CSS Variable Generation`}),` — Can generate custom CSS variables if the `,c.jsx(t.code,{children:`varKey`}),` flag is set on the property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auxiliary Value Initialization`}),` — Automatically includes initialization calls for opacity-related properties if the base property is missing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sorting and Spacing`}),` — Adds vertical spacing between properties if their sort index changes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the `,c.jsx(t.code,{children:`StylesToProperty`}),` converter with the required property branch.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — not typically used for properties as they are leaf nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — indicates if this is the first element (optional).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const converter = new StylesToProperty(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the transformation, including variable generation and mixin resolution.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};