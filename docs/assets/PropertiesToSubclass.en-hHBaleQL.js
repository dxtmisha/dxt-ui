import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSubclass - BEM Subclass Selector Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestosubclass-class`,children:`PropertiesToSubclass Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToSubclass`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToSubclass`}),` class transforms design tokens designating subclasses (of type `,c.jsx(t.code,{children:`PropertyType.subclass`}),`) into nested BEM element class selectors (such as `,c.jsx(t.code,{children:`&__subclass`}),`). It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`BEM Selector Synthesis`}),` — Converts subclass token nodes into SCSS parent-nested element selectors (`,c.jsx(t.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hierarchy Detection`}),` — Checks parent levels to ensure BEM classes are nested correctly according to component structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the subclass selector mapping to the `,c.jsx(t.code,{children:`036-subclass`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSubclass(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`lifecycle--helpers`,children:`Lifecycle & Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find all variables of type `,c.jsx(t.code,{children:`subclass`}),` and rewrite their selectors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isParentState(parents: PropertyItemsItem['parents']): boolean`}),` — Determines if the immediate ancestor in the path matches a state/modifier layout wrapper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Resolves the sub-class selector, prepending BEM formatting (`,c.jsx(t.code,{children:`&__`}),` or `,c.jsx(t.code,{children:`& .`}),`) based on top-level configuration and ancestor paths.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};