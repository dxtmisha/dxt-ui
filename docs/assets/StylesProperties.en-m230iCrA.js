import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/StylesProperties - Property Conversion Dispatcher`}),`
`,c.jsx(n.h1,{id:`stylesproperties-class`,children:`StylesProperties Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesProperties`}),` class acts as a central dispatcher for converting design properties into SCSS. It iterates through property branches and delegates the actual transformation to specialized `,c.jsx(n.code,{children:`StylesTo*`}),` classes based on the property's variable type.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Based Dispatching`}),` — Automatically selects the correct converter (e.g., `,c.jsx(n.code,{children:`StylesToVar`}),`, `,c.jsx(n.code,{children:`StylesToProperty`}),`, `,c.jsx(n.code,{children:`StylesToSelector`}),`) based on the `,c.jsx(n.code,{children:`PropertyType`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Processing`}),` — Handles nested property structures by recursively initializing itself for sub-branches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auxiliary Block Management`}),` — Intelligently wraps selectors and virtual elements in `,c.jsx(n.code,{children:`& { ... }`}),` blocks when they are part of a larger nested structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Indentation Tracking`}),` — Manages and increases indentation levels as it descends into nested property branches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State Preservation`}),` — Tracks whether it is processing the first element in a block to correctly manage vertical spacing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`StylesProperties(space, property, parent)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent?: PropertyItem`}),` — the parent property item (optional).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StylesProperties } from '@dxtmisha/scripts'

// 1. Initialize StylesProperties
const dispatcher = new StylesProperties(indentation, propertyBranch, parentItem)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — The main entry point. Iterates through the properties in the current branch and returns an array of SCSS strings representing the converted rules.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};