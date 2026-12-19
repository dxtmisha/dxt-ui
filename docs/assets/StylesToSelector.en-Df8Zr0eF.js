import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/StylesToSelector - CSS Selector Generator`}),`
`,c.jsx(n.h1,{id:`stylestoselector-class`,children:`StylesToSelector Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesToSelector`}),` class is responsible for generating CSS selectors for sub-properties, such as pseudo-classes (`,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:active`}),`) or targeted component states. It intelligently determines whether to use a direct pseudo-class or a mixin.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Selector Generation`}),` — Automatically converts property names into appropriate CSS selectors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mixin Integration`}),` — Recognizes specific states like `,c.jsx(n.code,{children:`hover`}),`, `,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`focus`}),`, `,c.jsx(n.code,{children:`disabled`}),`, and `,c.jsx(n.code,{children:`readonly`}),`, and uses corresponding SCSS mixins.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context-Aware Class Resolution`}),` — Detects if the sub-property belongs to the main component class to optimize the mixin parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Indentation Management`}),` — Ensures correct block structure and vertical spacing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`StylesToSelector`}),` converter with the required property and content callable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — the indentation string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — a callable function that returns an array of strings representing the internal style rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — indicates if this is the first element (optional).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StylesToSelector } from '@dxtmisha/scripts'

const converter = new StylesToSelector(property, '  ', contentCallable)
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates selector resolution and block wrapping. Only generates output if internal content exists.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};