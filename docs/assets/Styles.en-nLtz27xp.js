import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/Styles - Style Orchestrator`}),`
`,c.jsx(n.h1,{id:`styles-class`,children:`Styles Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`Styles`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Styles`}),` class is the central orchestrator for generating all style-related systemic files within the design system. it manages the initialization of root variables, base classes, SCSS properties, and design-specific style setups.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Systemic Generation`}),` — Coordinates the creation of `,c.jsx(n.code,{children:`vars`}),`, `,c.jsx(n.code,{children:`classes`}),`, `,c.jsx(n.code,{children:`properties`}),`, and `,c.jsx(n.code,{children:`list`}),` files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Root Variable Initialization`}),` — Uses `,c.jsx(n.code,{children:`StylesRoot`}),` to generate global CSS variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Base Class Management`}),` — Uses `,c.jsx(n.code,{children:`StylesClasses`}),` to generate standard utility classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design-Aware Setup`}),` — Automatically creates `,c.jsx(n.code,{children:`main`}),`, `,c.jsx(n.code,{children:`basic`}),`, and `,c.jsx(n.code,{children:`style`}),` files tailored to specific designs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SCSS Integration`}),` — Transforms property data into SCSS-compatible structures using `,c.jsx(n.code,{children:`PropertiesScss`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Cleanup`}),` — Filters out redundant data to keep the generated list files clean.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`Styles`}),` orchestrator. It internally manages a `,c.jsx(n.code,{children:`Properties`}),` instance to retrieve design data.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const orchestrator = new Styles()
orchestrator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — The main entry point. Triggers the full generation cycle for all designs.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`internal-initialization`,children:`Internal Initialization`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initRoot(items: PropertiesItems): this`}),` — Generates global variables and writes them to the `,c.jsx(n.code,{children:`vars`}),` file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initClasses(items: PropertiesItems): this`}),` — Generates base classes and individual class files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initProperties(items: PropertiesItems): this`}),` — Generates SCSS property structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initList(items: PropertiesItems): this`}),` — Generates a cleaned-up property list for references.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initBasic(design: string): this`}),` — Generates the basic connection files and design-specific style anchors.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};