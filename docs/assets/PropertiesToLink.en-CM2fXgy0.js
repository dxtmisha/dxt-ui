import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToLink - Reference Value Link Resolver`}),`
`,c.jsx(t.h1,{id:`propertiestolink-class`,children:`PropertiesToLink Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToLink`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToLink`}),` class resolves internal brace references (such as `,c.jsx(t.code,{children:`{design.component.property}`}),`) in the design token tree and replaces them with their actual values. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Link Resolving`}),` — Resolves multi-depth nested references by traversing the design token tree iteratively.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Circular Reference Protection`}),` — Caps depth traversal and flags processed references to avoid infinite loops.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Brace Syntax Matching`}),` — Validates link reference tokens matching the `,c.jsx(t.code,{children:`^{...}$`}),` pattern.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the resolved properties structure to the `,c.jsx(t.code,{children:`004-link`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToLink(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`resolving-operations`,children:`Resolving Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to run a maximum of 32 passes resolving references until no more changes are found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(design?: string, component?: string, properties?, parent?: string[]): boolean`}),` — Recursively scans properties, discovers links, resolves their source items, and queues them for splice injection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isType(item: PropertyItem): boolean`}),` — Checks if the property matches linkable types (e.g. `,c.jsx(t.code,{children:`link`}),`, `,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`property`}),`, `,c.jsx(t.code,{children:`selector`}),`, `,c.jsx(t.code,{children:`virtual`}),`, `,c.jsx(t.code,{children:`scss`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(value: PropertyItem['value']): value is string`}),` — Checks if the value is a valid reference string matching the brace pattern.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isIgnore(value: string): boolean`}),` — Checks if the reference is flagged to be ignored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLink(value: string): boolean`}),` — Checks if the reference link has already been resolved.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isData(value: PropertyItem['value']): value is PropertyList`}),` — Determines if the reference points to a complex object node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(parent: string[], items: PropertyLinkItem[]): void`}),` — Splices resolved values back into their referencing parent nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addIgnore(value: string): void`}),` — Appends a value to the ignore array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLink(value: string): void`}),` — Registers a link as processed.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};