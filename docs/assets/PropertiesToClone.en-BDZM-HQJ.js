import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToClone - Parameter Inheritance Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestoclone-class`,children:`PropertiesToClone Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToClone`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToClone`}),` class duplicates configuration parameters and configuration structures from parent elements down into matching descendant properties. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cascading Configurations`}),` — Clones settings marked with `,c.jsx(t.code,{children:`settingClone`}),` down the property tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Traversal`}),` — Recursively scans and inherits attributes for similar properties in descendants.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Ignoring`}),` — Automatically ignores variable and property types when performing the cloning process to prevent overriding values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the state of processed properties to the `,c.jsx(t.code,{children:`007-01-clone`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToClone(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`cloning-operations`,children:`Cloning Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to traverse all properties and apply clones.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findItem(parent: PropertyItem, name: string): PropertyItem[]`}),` — Recursively searches descendant levels of a parent element for similar property records.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(original: PropertyItem, properties: PropertyItem[]): void`}),` — Performs the attribute injection, merging properties from the original item without overwriting existing data.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};