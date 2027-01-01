import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesProperties - Property Conversion Dispatcher`}),`
`,c.jsx(t.h1,{id:`stylesproperties-class`,children:`StylesProperties Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesProperties`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesProperties`}),` class acts as a central dispatcher for converting design properties into SCSS. It iterates through property branches and delegates the actual transformation to specialized `,c.jsx(t.code,{children:`StylesTo*`}),` classes based on the property's variable type.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Based Dispatching`}),` — Automatically selects the correct converter (e.g., `,c.jsx(t.code,{children:`StylesToVar`}),`, `,c.jsx(t.code,{children:`StylesToProperty`}),`, `,c.jsx(t.code,{children:`StylesToSelector`}),`) based on the `,c.jsx(t.code,{children:`PropertyType`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Processing`}),` — Handles nested property structures by recursively initializing itself for sub-branches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auxiliary Block Management`}),` — Intelligently wraps selectors and virtual elements in `,c.jsx(t.code,{children:`& { ... }`}),` blocks when they are part of a larger nested structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Indentation Tracking`}),` — Manages and increases indentation levels as it descends into nested property branches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State Preservation`}),` — Tracks whether it is processing the first element in a block to correctly manage vertical spacing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`StylesProperties(space, property, parent)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent?: PropertyItem`}),` — the parent property item (optional).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize StylesProperties
const dispatcher = new StylesProperties(indentation, propertyBranch, parentItem)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — The main entry point. Iterates through the properties in the current branch and returns an array of SCSS strings representing the converted rules.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};