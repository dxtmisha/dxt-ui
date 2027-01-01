import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToClone - Parameter Inheritance Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestoclone-class`,children:`PropertiesToClone Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToClone`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToClone`}),` class duplicates configuration parameters and configuration structures from parent elements down into matching descendant properties. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cascading Configurations`}),` — Clones settings marked with `,c.jsx(n.code,{children:`settingClone`}),` down the property tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Traversal`}),` — Recursively scans and inherits attributes for similar properties in descendants.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Ignoring`}),` — Automatically ignores variable and property types when performing the cloning process to prevent overriding values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the state of processed properties to the `,c.jsx(n.code,{children:`007-01-clone`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToClone(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`cloning-operations`,children:`Cloning Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to traverse all properties and apply clones.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findItem(parent: PropertyItem, name: string): PropertyItem[]`}),` — Recursively searches descendant levels of a parent element for similar property records.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(original: PropertyItem, properties: PropertyItem[]): void`}),` — Performs the attribute injection, merging properties from the original item without overwriting existing data.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};