import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToVariable - Property Type Resolver`}),`
`,c.jsx(t.h1,{id:`propertiestovariable-class`,children:`PropertiesToVariable Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToVariable`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToVariable`}),` class analyzes properties in the design token tree to dynamically resolve and assign their matching `,c.jsx(t.code,{children:`PropertyType`}),` classifications based on hierarchy, names, and values. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Type Inference`}),` — Assigns exact property type flags (e.g. `,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`property`}),`, `,c.jsx(t.code,{children:`selector`}),`, `,c.jsx(t.code,{children:`subclass`}),`, `,c.jsx(t.code,{children:`none`}),`) to tokens by checking CSS compatibility lists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hierarchical Classification`}),` — Walks parent nodes to inherit classifications and resolves component and design top-level wrappers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selectors and Pseudo-Elements Detection`}),` — Compares token names against lists of standard CSS selectors and pseudo-elements (like `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`::before`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves resolved variable types to the `,c.jsx(t.code,{children:`008-variable`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVariable(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`type-resolution-operations`,children:`Type Resolution Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to iterate through all properties and assign their resolved type classifications.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCategory(item: PropertyItem): PropertyType | undefined`}),` — Infers type based on categories like `,c.jsx(t.code,{children:`root`}),` or `,c.jsx(t.code,{children:`theme`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByMain(design: string, component: string | undefined, name: string): PropertyType | undefined`}),` — Checks if the token represents the main design or component namespace wrapper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByProperty(name: string): PropertyType | undefined`}),` — Matches the token name against a standard list of CSS properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySelector(name: string): PropertyType | undefined`}),` — Matches the token name against standard CSS pseudo-classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySubclass(item: PropertyItem): PropertyType | undefined`}),` — Identifies subclass structures based on empty configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByVarParent(parent?: PropertyItem): PropertyType | undefined`}),` — Inherits `,c.jsx(t.code,{children:`var`}),` classification if the parent element has variable type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByNone(item: PropertyItem): PropertyType | undefined`}),` — Returns type `,c.jsx(t.code,{children:`none`}),` if the token has explicit hidden type config.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByVirtual(name: string): PropertyType | undefined`}),` — Matches the token name against standard CSS pseudo-elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findType(name: string, item: PropertyItem): PropertyType`}),` — Central orchestrator that runs all sub-matchers to determine the exact property type fallback.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};