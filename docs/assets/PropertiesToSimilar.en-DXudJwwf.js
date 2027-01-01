import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSimilar - Relative Property Attribute Inheritor`}),`
`,c.jsx(n.h1,{id:`propertiestosimilar-class`,children:`PropertiesToSimilar Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToSimilar`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToSimilar`}),` class searches parent levels of the design token tree to locate similar properties (having matching names) and inherits their type and renaming rules. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Attribute Inheritance`}),` — Allows leaf tokens to inherit renaming formats and property variables from matching sibling/ancestor paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Exception Filtering`}),` — Automatically blocks inheritance from nodes designated as `,c.jsx(n.code,{children:`classType`}),` or `,c.jsx(n.code,{children:`subclass`}),` namespaces.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Upward Search`}),` — Recursively scans parent ancestors in reverse order (bottom-up) to find suitable attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the updated tokens structure to the `,c.jsx(n.code,{children:`010-similar`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSimilar(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`inheritance-operations`,children:`Inheritance Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to loop through all properties and apply inherited values from ancestors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(name: string, item: PropertyItem, parents: PropertyItemsParent[]): PropertyItem | undefined`}),` — Evaluates matching parent structures to find a source token candidate for attribute inheritance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(item: PropertyItem): boolean`}),` — Validates whether a token item is a variable or property candidate suitable for inheritance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isException(item?: PropertyItem): boolean`}),` — Returns true if the token type matches one of the blocked namespace exceptions.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};