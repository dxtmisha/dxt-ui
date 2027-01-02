import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToMulti - Multi-Value Property Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestomulti-class`,children:`PropertiesToMulti Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToMulti`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToMulti`}),` class converts design tokens that contain multiple custom properties or states into standardized structures where values are grouped appropriately under their key names. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Value Conversion`}),` — Finds properties with type `,c.jsx(t.code,{children:`property`}),` that hold complex nested values and restructures them.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State Promotion`}),` — Resolves underlying values (like variables or states) and maps them into state modifier structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the transformed structures to the `,c.jsx(t.code,{children:`012-multi`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMulti(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`transform-operations`,children:`Transform Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to retrieve multi-value properties and rewrite their children.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): PropertyItemsItem[]`}),` — Filters all active items, returning only property variables that possess non-empty, complex value objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(name: string, properties: PropertyList, isVar: boolean): void`}),` — Restructures child values, promoting their properties into state structures and adjusting the output property type based on `,c.jsx(t.code,{children:`isVar`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};