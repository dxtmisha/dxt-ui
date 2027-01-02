import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToAnimate - Animation Property Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestoanimate-class`,children:`PropertiesToAnimate Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` class is a concrete transformer designed to process animation configurations. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` and maps keyframes and frames into standardized, cacheable structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Frame Identification`}),` — Automatically detects properties of type `,c.jsx(t.code,{children:`PropertyType.animate`}),` and maps their underlying keyframes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hierarchical Naming`}),` — Combines parent path segments to generate descriptive, unique names for child animation elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Outputs processed properties to the `,c.jsx(t.code,{children:`044-animate`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Instantiate `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` with a `,c.jsx(t.code,{children:`PropertiesItems`}),` collection, then call the execution method:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToAnimate(items)
transformer.to() // Runs init() and writes to cache
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`lifecycle--helpers`,children:`Lifecycle & Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to resolve animation keyframe groups and rewrite frame properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Generates a unique, hyphenated name from path ancestors if `,c.jsx(t.code,{children:`fullName`}),` is not set on the item.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};