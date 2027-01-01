import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToLink - Reference Value Link Resolver`}),`
`,c.jsx(n.h1,{id:`propertiestolink-class`,children:`PropertiesToLink Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToLink`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToLink`}),` class resolves internal brace references (such as `,c.jsx(n.code,{children:`{design.component.property}`}),`) in the design token tree and replaces them with their actual values. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Link Resolving`}),` — Resolves multi-depth nested references by traversing the design token tree iteratively.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Circular Reference Protection`}),` — Caps depth traversal and flags processed references to avoid infinite loops.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Brace Syntax Matching`}),` — Validates link reference tokens matching the `,c.jsx(n.code,{children:`^{...}$`}),` pattern.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the resolved properties structure to the `,c.jsx(n.code,{children:`004-link`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToLink(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`resolving-operations`,children:`Resolving Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to run a maximum of 32 passes resolving references until no more changes are found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(design?: string, component?: string, properties?, parent?: string[]): boolean`}),` — Recursively scans properties, discovers links, resolves their source items, and queues them for splice injection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isType(item: PropertyItem): boolean`}),` — Checks if the property matches linkable types (e.g. `,c.jsx(n.code,{children:`link`}),`, `,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`property`}),`, `,c.jsx(n.code,{children:`selector`}),`, `,c.jsx(n.code,{children:`virtual`}),`, `,c.jsx(n.code,{children:`scss`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(value: PropertyItem['value']): value is string`}),` — Checks if the value is a valid reference string matching the brace pattern.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isIgnore(value: string): boolean`}),` — Checks if the reference is flagged to be ignored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLink(value: string): boolean`}),` — Checks if the reference link has already been resolved.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isData(value: PropertyItem['value']): value is PropertyList`}),` — Determines if the reference points to a complex object node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(parent: string[], items: PropertyLinkItem[]): void`}),` — Splices resolved values back into their referencing parent nodes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addIgnore(value: string): void`}),` — Appends a value to the ignore array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLink(value: string): void`}),` — Registers a link as processed.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};