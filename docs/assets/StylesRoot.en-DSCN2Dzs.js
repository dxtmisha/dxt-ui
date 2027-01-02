import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesRoot - Root Variable Generator`}),`
`,c.jsx(t.h1,{id:`stylesroot-class`,children:`StylesRoot Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesRoot`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesRoot`}),` class is responsible for generating the global `,c.jsx(t.code,{children:`:root`}),` CSS block from design tokens. It converts tokens into CSS variables and intelligently resolves complex `,c.jsx(t.code,{children:`calc()`}),` expressions to ensure browser compatibility.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Root Block Generation`}),` — Creates a standard `,c.jsx(t.code,{children:`:root { ... }`}),` structure containing all design tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Variable Conversion`}),` — Uses `,c.jsx(t.code,{children:`StylesToVar`}),` to transform property items into valid CSS variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Calculation Resolution`}),` — Recursively resolves `,c.jsx(t.code,{children:`calc()`}),` expressions that reference other variables, ensuring that final values are pre-calculated where possible.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SCSS Integration`}),` — Automatically includes the necessary SCSS `,c.jsx(t.code,{children:`@use`}),` directives for property definitions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`StylesRoot(items)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — an object for working with the list of design properties.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize PropertiesItems
const items = new PropertiesItems(designData)

// 2. Initialize StylesRoot
const generator = new StylesRoot(items)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): string[]`}),` — The main entry point. Processes the property list, resolves calculations, and returns an array of strings representing the complete `,c.jsx(t.code,{children:`:root`}),` block with its imports.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};