import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/# About properties.json`}),`
`,c.jsx(n.h1,{id:`configuration-propertiesjson`,children:`Configuration (properties.json)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`properties.json`}),` file is a declarative manifest of your component. In it, you describe the structure, styles, states, and parameters, which are then automatically transformed into production-ready SCSS code and typed TypeScript interfaces (`,c.jsx(n.code,{children:`props.ts`}),`).`]}),`
`,c.jsx(n.h2,{id:`how-to-work-with-this-file`,children:`How to work with this file?`}),`
`,c.jsxs(n.p,{children:[`Instead of manually writing hundreds of lines of CSS for every pseudo-class or media query, you populate a `,c.jsx(n.strong,{children:`property tree`}),`. The system analyzes this file and performs all the routine work for you:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Style Generation (SCSS)`}),`: Creates BEM-style classes, variables, and themes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Interface Generation (Props)`}),`: Forms public component properties for Vue/React.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronization`}),`: Ensures that styles and the programmatic interface always correspond to each other.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`core-concept`,children:`Core Concept`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tokens`}),`: JSON tree nodes representing specific CSS properties or nested objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Types & Flags (_type, _var...)`}),`: Service parameters defining the node processing logic (generating variables, states, or exporting to Props).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Links`}),`: The `,c.jsx(n.code,{children:`{...}`}),` system for inheriting values from other tokens or global design variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Markers & Shortcuts`}),`: Special prefixes (`,c.jsx(n.code,{children:`~`}),`, `,c.jsx(n.code,{children:`group|`}),`) and link placeholders (`,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`??`}),`) that accelerate the creation of complex configurations.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};