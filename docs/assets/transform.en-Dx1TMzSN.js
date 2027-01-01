import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/transform - Transform and transitions`}),`
`,c.jsx(t.h1,{id:`element-transformations`,children:`Element Transformations`}),`
`,c.jsx(t.p,{children:`The library provides mixins for element coordinate translation, scaling, rotations, and direction-aware CSS transformations.`}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(t.h3,{id:`transform-initialization`,children:`Transform Initialization`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initTransform()`}),` — Initializes default system transform CSS variables (`,c.jsx(t.code,{children:`--sys-transform-translateX`}),`, `,c.jsx(t.code,{children:`--sys-transform-translateY`}),`, `,c.jsx(t.code,{children:`--sys-transform-scale`}),`, and `,c.jsx(t.code,{children:`--sys-transform-rotate`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`transformations-and-translations`,children:`Transformations and Translations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateX($value)`}),` — Sets the horizontal translation CSS variable `,c.jsx(t.code,{children:`--sys-transform-translateX`}),` and applies translate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateY($value)`}),` — Sets the vertical translation CSS variable `,c.jsx(t.code,{children:`--sys-transform-translateY`}),` and applies translate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scale($value)`}),` — Sets the `,c.jsx(t.code,{children:`scale`}),` CSS property directly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rotate($value)`}),` — Sets the `,c.jsx(t.code,{children:`rotate`}),` CSS property directly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformInit()`}),` — Combines system variables to set the `,c.jsx(t.code,{children:`transform`}),` property, incorporating direction multiplier for horizontal translations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateInit()`}),` — Combines system variables to set the `,c.jsx(t.code,{children:`translate`}),` CSS property.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};