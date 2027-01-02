import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/Styles - Style Orchestrator`}),`
`,c.jsx(t.h1,{id:`styles-class`,children:`Styles Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`Styles`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Styles`}),` class is the central orchestrator for generating all style-related systemic files within the design system. it manages the initialization of root variables, base classes, SCSS properties, and design-specific style setups.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Systemic Generation`}),` — Coordinates the creation of `,c.jsx(t.code,{children:`vars`}),`, `,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`properties`}),`, and `,c.jsx(t.code,{children:`list`}),` files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Root Variable Initialization`}),` — Uses `,c.jsx(t.code,{children:`StylesRoot`}),` to generate global CSS variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Base Class Management`}),` — Uses `,c.jsx(t.code,{children:`StylesClasses`}),` to generate standard utility classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design-Aware Setup`}),` — Automatically creates `,c.jsx(t.code,{children:`main`}),`, `,c.jsx(t.code,{children:`basic`}),`, and `,c.jsx(t.code,{children:`style`}),` files tailored to specific designs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SCSS Integration`}),` — Transforms property data into SCSS-compatible structures using `,c.jsx(t.code,{children:`PropertiesScss`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Cleanup`}),` — Filters out redundant data to keep the generated list files clean.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the `,c.jsx(t.code,{children:`Styles`}),` orchestrator. It internally manages a `,c.jsx(t.code,{children:`Properties`}),` instance to retrieve design data.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const orchestrator = new Styles()
orchestrator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — The main entry point. Triggers the full generation cycle for all designs.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`internal-initialization`,children:`Internal Initialization`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initRoot(items: PropertiesItems): this`}),` — Generates global variables and writes them to the `,c.jsx(t.code,{children:`vars`}),` file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initClasses(items: PropertiesItems): this`}),` — Generates base classes and individual class files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initProperties(items: PropertiesItems): this`}),` — Generates SCSS property structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initList(items: PropertiesItems): this`}),` — Generates a cleaned-up property list for references.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initBasic(design: string): this`}),` — Generates the basic connection files and design-specific style anchors.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};