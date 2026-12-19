import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/StylesToProperty - CSS Property Generator`}),`
`,c.jsx(n.h1,{id:`stylestoproperty-class`,children:`StylesToProperty Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesToProperty`}),` class is responsible for converting design properties into standard CSS properties or SCSS mixin calls. It handles variable generation, special property formatting, and auxiliary values for things like opacity.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard CSS Properties`}),` — Generates property-value pairs (e.g., `,c.jsx(n.code,{children:`margin-top: 10px;`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SCSS Mixin Integration`}),` — Automatically converts specific properties into mixin calls if they are registered in `,c.jsx(n.code,{children:`styleTypes`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CSS Variable Generation`}),` — Can generate custom CSS variables if the `,c.jsx(n.code,{children:`varKey`}),` flag is set on the property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auxiliary Value Initialization`}),` — Automatically includes initialization calls for opacity-related properties if the base property is missing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sorting and Spacing`}),` — Adds vertical spacing between properties if their sort index changes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`StylesToProperty`}),` converter with the required property branch.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — not typically used for properties as they are leaf nodes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — indicates if this is the first element (optional).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StylesToProperty } from '@dxtmisha/scripts'

const converter = new StylesToProperty(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the transformation, including variable generation and mixin resolution.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};