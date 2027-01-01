import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToVar - CSS Variable Value Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestovar-class`,children:`PropertiesToVar Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToVar`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToVar`}),` class converts design tokens representing variables into standard CSS custom properties (`,c.jsx(t.code,{children:`--var-name: values`}),`). It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CSS Variable Synthesis`}),` — Converts variable token names into double-dash prefixed custom properties (`,c.jsx(t.code,{children:`--prefix-name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Math Expression Wrapping`}),` — Automatically wraps standard mathematical expressions (`,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`-`}),`, `,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`/`}),`) inside `,c.jsx(t.code,{children:`calc(...)`}),` blocks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reference Expansion`}),` — Resolves brace references into nested CSS `,c.jsx(t.code,{children:`var(...)`}),` formats, supporting default fallbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Opacity Flag Resolution`}),` — Safely detects color variables containing opacity attributes, tagging them with transparency metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the resolved variable definitions to the `,c.jsx(t.code,{children:`020-var`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVar(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`resolving-operations`,children:`Resolving Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to retrieve variable type nodes, synthesize variable names, format their CSS values, and resolve color transparency.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(property: PropertyItemsItem): string`}),` — Constructs standard CSS property naming keys (e.g. `,c.jsx(t.code,{children:`--sys-color-primary`}),`) scoped by ancestor namespaces.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCalculator(value: string, full?: boolean): string`}),` — Wraps mathematical equations in `,c.jsx(t.code,{children:`calc()`}),` statements if not already formatted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toLink(value: string): string`}),` — Normalizes link index keys to standard variable name segments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValue(value: string, defaultValue?: PropertyItem['_default']): string`}),` — Resolves nested brace references into standard CSS `,c.jsx(t.code,{children:`var(--name, fallback)`}),` values recursively.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNone(parents: PropertyItemsParent[]): boolean`}),` — Returns true if any parent element is of type `,c.jsx(t.code,{children:`PropertyType.none`}),`, representing a hidden property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isColorWithOpacity(property: PropertyItemsItem): boolean`}),` — Safely traverses color references to verify if transparency properties are active.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};