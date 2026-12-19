import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/transform - Transform and transitions`}),`
`,c.jsx(n.h1,{id:`element-transformations`,children:`Element Transformations`}),`
`,c.jsx(n.p,{children:`The library provides mixins for element coordinate translation, scaling, rotations, and direction-aware CSS transformations.`}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(n.h3,{id:`transform-initialization`,children:`Transform Initialization`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initTransform()`}),` — Initializes default system transform CSS variables (`,c.jsx(n.code,{children:`--sys-transform-translateX`}),`, `,c.jsx(n.code,{children:`--sys-transform-translateY`}),`, `,c.jsx(n.code,{children:`--sys-transform-scale`}),`, and `,c.jsx(n.code,{children:`--sys-transform-rotate`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`transformations-and-translations`,children:`Transformations and Translations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateX($value)`}),` — Sets the horizontal translation CSS variable `,c.jsx(n.code,{children:`--sys-transform-translateX`}),` and applies translate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateY($value)`}),` — Sets the vertical translation CSS variable `,c.jsx(n.code,{children:`--sys-transform-translateY`}),` and applies translate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scale($value)`}),` — Sets the `,c.jsx(n.code,{children:`scale`}),` CSS property directly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rotate($value)`}),` — Sets the `,c.jsx(n.code,{children:`rotate`}),` CSS property directly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformInit()`}),` — Combines system variables to set the `,c.jsx(n.code,{children:`transform`}),` property, incorporating direction multiplier for horizontal translations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateInit()`}),` — Combines system variables to set the `,c.jsx(n.code,{children:`translate`}),` CSS property.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};