import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSub - Nested Interpolation Value Resolver`}),`
`,c.jsx(n.h1,{id:`propertiestosub-class`,children:`PropertiesToSub Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToSub`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToSub`}),` class resolves nested brace interpolation expressions (such as `,c.jsx(n.code,{children:`calc({ref.width} * 2)`}),`) within token values recursively. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested Value Resolution`}),` — Recursively resolves sub-braces containing variable references within larger string values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Circular Check Safeguards`}),` — Caps lookup operations at 24 iterations to prevent infinite lookups on circular definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Brace Stripping`}),` — Automatically strips outer braces when the token has `,c.jsx(n.code,{children:`fullValue`}),` set to true.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves resolved sub-values to the `,c.jsx(n.code,{children:`006-sub`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSub(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`resolving-operations`,children:`Resolving Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find and resolve all properties with sub-values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(value: PropertyItem['value']): boolean`}),` — Returns true if the token value contains a nested sub-value brace pattern.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(design: string, component: string, value: string): string`}),` — Iteratively resolves brace interpolation markers using the global properties items registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read({ design, component, item }: PropertyItemsItem): void`}),` — Resolves sub-values for a single property item and strips braces if `,c.jsx(n.code,{children:`fullValue`}),` is flagged.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};