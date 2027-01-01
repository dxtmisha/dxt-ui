import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToContainer - Container Query Generator`}),`
`,c.jsx(n.h1,{id:`stylestocontainer-class`,children:`StylesToContainer Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`StylesToContainer`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesToContainer`}),` class is responsible for generating CSS `,c.jsx(n.code,{children:`@container`}),` queries from design properties. It implements the logic to wrap nested style rules within a container query block.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Container Query Wrapping`}),` — Automatically wraps the generated style content within a `,c.jsx(n.code,{children:`@container`}),` rule.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Query Resolution`}),` — Uses the design property value to define the container query condition.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Indentation Management`}),` — Correctly handles block indentation and optional leading empty lines.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`StylesToContainer`}),` converter with the required property and a content callable for the nested rules.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — the indentation string (e.g., `,c.jsx(n.code,{children:`"  "`}),` or `,c.jsx(n.code,{children:`"\\t"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — a callable function that returns an array of strings representing the internal style rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — indicates if this is the first element in the current level (optional, default: `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Usage in conversion logic
const converter = new StylesToContainer(property, '  ', contentCallable)
const result = converter.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the transformation and adds the required indentation to each line.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};