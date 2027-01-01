import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSub - Nested Interpolation Value Resolver`}),`
`,c.jsx(t.h1,{id:`propertiestosub-class`,children:`PropertiesToSub Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToSub`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToSub`}),` class resolves nested brace interpolation expressions (such as `,c.jsx(t.code,{children:`calc({ref.width} * 2)`}),`) within token values recursively. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nested Value Resolution`}),` — Recursively resolves sub-braces containing variable references within larger string values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Circular Check Safeguards`}),` — Caps lookup operations at 24 iterations to prevent infinite lookups on circular definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Brace Stripping`}),` — Automatically strips outer braces when the token has `,c.jsx(t.code,{children:`fullValue`}),` set to true.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves resolved sub-values to the `,c.jsx(t.code,{children:`006-sub`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSub(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`resolving-operations`,children:`Resolving Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find and resolve all properties with sub-values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(value: PropertyItem['value']): boolean`}),` — Returns true if the token value contains a nested sub-value brace pattern.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(design: string, component: string, value: string): string`}),` — Iteratively resolves brace interpolation markers using the global properties items registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read({ design, component, item }: PropertyItemsItem): void`}),` — Resolves sub-values for a single property item and strips braces if `,c.jsx(t.code,{children:`fullValue`}),` is flagged.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};