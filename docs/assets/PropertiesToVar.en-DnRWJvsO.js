import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToVar - CSS Variable Value Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestovar-class`,children:`PropertiesToVar Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToVar`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToVar`}),` class converts design tokens representing variables into standard CSS custom properties (`,c.jsx(n.code,{children:`--var-name: values`}),`). It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CSS Variable Synthesis`}),` — Converts variable token names into double-dash prefixed custom properties (`,c.jsx(n.code,{children:`--prefix-name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Math Expression Wrapping`}),` — Automatically wraps standard mathematical expressions (`,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`-`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`/`}),`) inside `,c.jsx(n.code,{children:`calc(...)`}),` blocks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reference Expansion`}),` — Resolves brace references into nested CSS `,c.jsx(n.code,{children:`var(...)`}),` formats, supporting default fallbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Opacity Flag Resolution`}),` — Safely detects color variables containing opacity attributes, tagging them with transparency metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the resolved variable definitions to the `,c.jsx(n.code,{children:`020-var`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVar(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`resolving-operations`,children:`Resolving Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to retrieve variable type nodes, synthesize variable names, format their CSS values, and resolve color transparency.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(property: PropertyItemsItem): string`}),` — Constructs standard CSS property naming keys (e.g. `,c.jsx(n.code,{children:`--sys-color-primary`}),`) scoped by ancestor namespaces.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCalculator(value: string, full?: boolean): string`}),` — Wraps mathematical equations in `,c.jsx(n.code,{children:`calc()`}),` statements if not already formatted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toLink(value: string): string`}),` — Normalizes link index keys to standard variable name segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValue(value: string, defaultValue?: PropertyItem['_default']): string`}),` — Resolves nested brace references into standard CSS `,c.jsx(n.code,{children:`var(--name, fallback)`}),` values recursively.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNone(parents: PropertyItemsParent[]): boolean`}),` — Returns true if any parent element is of type `,c.jsx(n.code,{children:`PropertyType.none`}),`, representing a hidden property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isColorWithOpacity(property: PropertyItemsItem): boolean`}),` — Safely traverses color references to verify if transparency properties are active.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};