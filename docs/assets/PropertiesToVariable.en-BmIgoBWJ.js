import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToVariable - Property Type Resolver`}),`
`,c.jsx(n.h1,{id:`propertiestovariable-class`,children:`PropertiesToVariable Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToVariable`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToVariable`}),` class analyzes properties in the design token tree to dynamically resolve and assign their matching `,c.jsx(n.code,{children:`PropertyType`}),` classifications based on hierarchy, names, and values. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Type Inference`}),` — Assigns exact property type flags (e.g. `,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`property`}),`, `,c.jsx(n.code,{children:`selector`}),`, `,c.jsx(n.code,{children:`subclass`}),`, `,c.jsx(n.code,{children:`none`}),`) to tokens by checking CSS compatibility lists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hierarchical Classification`}),` — Walks parent nodes to inherit classifications and resolves component and design top-level wrappers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Selectors and Pseudo-Elements Detection`}),` — Compares token names against lists of standard CSS selectors and pseudo-elements (like `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`::before`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves resolved variable types to the `,c.jsx(n.code,{children:`008-variable`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVariable(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`type-resolution-operations`,children:`Type Resolution Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to iterate through all properties and assign their resolved type classifications.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCategory(item: PropertyItem): PropertyType | undefined`}),` — Infers type based on categories like `,c.jsx(n.code,{children:`root`}),` or `,c.jsx(n.code,{children:`theme`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByMain(design: string, component: string | undefined, name: string): PropertyType | undefined`}),` — Checks if the token represents the main design or component namespace wrapper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByProperty(name: string): PropertyType | undefined`}),` — Matches the token name against a standard list of CSS properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySelector(name: string): PropertyType | undefined`}),` — Matches the token name against standard CSS pseudo-classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySubclass(item: PropertyItem): PropertyType | undefined`}),` — Identifies subclass structures based on empty configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByVarParent(parent?: PropertyItem): PropertyType | undefined`}),` — Inherits `,c.jsx(n.code,{children:`var`}),` classification if the parent element has variable type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByNone(item: PropertyItem): PropertyType | undefined`}),` — Returns type `,c.jsx(n.code,{children:`none`}),` if the token has explicit hidden type config.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByVirtual(name: string): PropertyType | undefined`}),` — Matches the token name against standard CSS pseudo-elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findType(name: string, item: PropertyItem): PropertyType`}),` — Central orchestrator that runs all sub-matchers to determine the exact property type fallback.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};