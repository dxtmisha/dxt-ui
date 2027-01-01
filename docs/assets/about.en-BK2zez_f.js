import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/# About properties.json`}),`
`,c.jsx(t.h1,{id:`configuration-propertiesjson`,children:`Configuration (properties.json)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`properties.json`}),` file is a declarative manifest of your component. In it, you describe the structure, styles, states, and parameters, which are then automatically transformed into production-ready SCSS code and typed TypeScript interfaces (`,c.jsx(t.code,{children:`props.ts`}),`).`]}),`
`,c.jsx(t.h2,{id:`how-to-work-with-this-file`,children:`How to work with this file?`}),`
`,c.jsxs(t.p,{children:[`Instead of manually writing hundreds of lines of CSS for every pseudo-class or media query, you populate a `,c.jsx(t.strong,{children:`property tree`}),`. The system analyzes this file and performs all the routine work for you:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Style Generation (SCSS)`}),`: Creates BEM-style classes, variables, and themes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Interface Generation (Props)`}),`: Forms public component properties for Vue/React.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronization`}),`: Ensures that styles and the programmatic interface always correspond to each other.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`core-concept`,children:`Core Concept`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tokens`}),`: JSON tree nodes representing specific CSS properties or nested objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Types & Flags (_type, _var...)`}),`: Service parameters defining the node processing logic (generating variables, states, or exporting to Props).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Links`}),`: The `,c.jsx(t.code,{children:`{...}`}),` system for inheriting values from other tokens or global design variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Markers & Shortcuts`}),`: Special prefixes (`,c.jsx(t.code,{children:`~`}),`, `,c.jsx(t.code,{children:`group|`}),`) and link placeholders (`,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`??`}),`) that accelerate the creation of complex configurations.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};