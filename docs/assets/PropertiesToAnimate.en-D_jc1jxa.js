import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/PropertiesToAnimate - Animation Property Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestoanimate-class`,children:`PropertiesToAnimate Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` class is a concrete transformer designed to process animation configurations. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),` and maps keyframes and frames into standardized, cacheable structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Frame Identification`}),` — Automatically detects properties of type `,c.jsx(n.code,{children:`PropertyType.animate`}),` and maps their underlying keyframes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hierarchical Naming`}),` — Combines parent path segments to generate descriptive, unique names for child animation elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Outputs processed properties to the `,c.jsx(n.code,{children:`044-animate`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Instantiate `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` with a `,c.jsx(n.code,{children:`PropertiesItems`}),` collection, then call the execution method:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToAnimate, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToAnimate(items)
transformer.to() // Runs init() and writes to cache
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`lifecycle--helpers`,children:`Lifecycle & Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to resolve animation keyframe groups and rewrite frame properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Generates a unique, hyphenated name from path ancestors if `,c.jsx(n.code,{children:`fullName`}),` is not set on the item.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};