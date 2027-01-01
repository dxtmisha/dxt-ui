import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSimilar - Relative Property Attribute Inheritor`}),`
`,c.jsx(t.h1,{id:`propertiestosimilar-class`,children:`PropertiesToSimilar Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToSimilar`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToSimilar`}),` class searches parent levels of the design token tree to locate similar properties (having matching names) and inherits their type and renaming rules. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attribute Inheritance`}),` — Allows leaf tokens to inherit renaming formats and property variables from matching sibling/ancestor paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Exception Filtering`}),` — Automatically blocks inheritance from nodes designated as `,c.jsx(t.code,{children:`classType`}),` or `,c.jsx(t.code,{children:`subclass`}),` namespaces.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Upward Search`}),` — Recursively scans parent ancestors in reverse order (bottom-up) to find suitable attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the updated tokens structure to the `,c.jsx(t.code,{children:`010-similar`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSimilar(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`inheritance-operations`,children:`Inheritance Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to loop through all properties and apply inherited values from ancestors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(name: string, item: PropertyItem, parents: PropertyItemsParent[]): PropertyItem | undefined`}),` — Evaluates matching parent structures to find a source token candidate for attribute inheritance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(item: PropertyItem): boolean`}),` — Validates whether a token item is a variable or property candidate suitable for inheritance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isException(item?: PropertyItem): boolean`}),` — Returns true if the token type matches one of the blocked namespace exceptions.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};