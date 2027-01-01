import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToMulti - Multi-Value Property Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestomulti-class`,children:`PropertiesToMulti Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToMulti`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToMulti`}),` class converts design tokens that contain multiple custom properties or states into standardized structures where values are grouped appropriately under their key names. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Value Conversion`}),` — Finds properties with type `,c.jsx(n.code,{children:`property`}),` that hold complex nested values and restructures them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State Promotion`}),` — Resolves underlying values (like variables or states) and maps them into state modifier structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the transformed structures to the `,c.jsx(n.code,{children:`012-multi`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMulti(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`transform-operations`,children:`Transform Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to retrieve multi-value properties and rewrite their children.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): PropertyItemsItem[]`}),` — Filters all active items, returning only property variables that possess non-empty, complex value objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(name: string, properties: PropertyList, isVar: boolean): void`}),` — Restructures child values, promoting their properties into state structures and adjusting the output property type based on `,c.jsx(n.code,{children:`isVar`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};