import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSubclass - BEM Subclass Selector Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestosubclass-class`,children:`PropertiesToSubclass Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToSubclass`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToSubclass`}),` class transforms design tokens designating subclasses (of type `,c.jsx(n.code,{children:`PropertyType.subclass`}),`) into nested BEM element class selectors (such as `,c.jsx(n.code,{children:`&__subclass`}),`). It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`BEM Selector Synthesis`}),` — Converts subclass token nodes into SCSS parent-nested element selectors (`,c.jsx(n.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hierarchy Detection`}),` — Checks parent levels to ensure BEM classes are nested correctly according to component structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the subclass selector mapping to the `,c.jsx(n.code,{children:`036-subclass`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSubclass(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`lifecycle--helpers`,children:`Lifecycle & Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find all variables of type `,c.jsx(n.code,{children:`subclass`}),` and rewrite their selectors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isParentState(parents: PropertyItemsItem['parents']): boolean`}),` — Determines if the immediate ancestor in the path matches a state/modifier layout wrapper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Resolves the sub-class selector, prepending BEM formatting (`,c.jsx(n.code,{children:`&__`}),` or `,c.jsx(n.code,{children:`& .`}),`) based on top-level configuration and ancestor paths.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};