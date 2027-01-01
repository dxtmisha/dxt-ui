import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesRoot - Root Variable Generator`}),`
`,c.jsx(n.h1,{id:`stylesroot-class`,children:`StylesRoot Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`StylesRoot`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesRoot`}),` class is responsible for generating the global `,c.jsx(n.code,{children:`:root`}),` CSS block from design tokens. It converts tokens into CSS variables and intelligently resolves complex `,c.jsx(n.code,{children:`calc()`}),` expressions to ensure browser compatibility.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Root Block Generation`}),` — Creates a standard `,c.jsx(n.code,{children:`:root { ... }`}),` structure containing all design tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Variable Conversion`}),` — Uses `,c.jsx(n.code,{children:`StylesToVar`}),` to transform property items into valid CSS variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Calculation Resolution`}),` — Recursively resolves `,c.jsx(n.code,{children:`calc()`}),` expressions that reference other variables, ensuring that final values are pre-calculated where possible.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SCSS Integration`}),` — Automatically includes the necessary SCSS `,c.jsx(n.code,{children:`@use`}),` directives for property definitions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`StylesRoot(items)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — an object for working with the list of design properties.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize PropertiesItems
const items = new PropertiesItems(designData)

// 2. Initialize StylesRoot
const generator = new StylesRoot(items)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): string[]`}),` — The main entry point. Processes the property list, resolves calculations, and returns an array of strings representing the complete `,c.jsx(n.code,{children:`:root`}),` block with its imports.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};