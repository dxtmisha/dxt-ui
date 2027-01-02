import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/selector - Selector Utilities`}),`
`,c.jsx(t.h1,{id:`selectors`,children:`Selectors`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library provides helper mixins for managing state-based selectors (hover, active, focus, disabled, readonly) while automatically targeting active/enabled elements and preventing styles from applying to disabled, readonly, or loading states.`]}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(t.h3,{id:`interactive-states`,children:`Interactive States`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hover($parent: &)`}),` — Applies `,c.jsx(t.code,{children:`:hover`}),` styles specifically to active/enabled elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active($parent: &)`}),` — Applies `,c.jsx(t.code,{children:`:active`}),` styles specifically to active/enabled elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus($parent: &)`}),` — Applies `,c.jsx(t.code,{children:`:focus`}),` / `,c.jsx(t.code,{children:`:focus-within`}),` styles specifically to active/enabled elements.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`base-state-selectors`,children:`Base State Selectors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector($name, $parent: &)`}),` — Applies pseudo-class selectors (like `,c.jsx(t.code,{children:`:focus`}),`, `,c.jsx(t.code,{children:`:focus-within`}),`, or custom modifier classes depending on the state).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabled($parent: &)`}),` — Restricts styles to enabled states by adding a `,c.jsx(t.code,{children:`:not()`}),` filter exclusion list (excluding `,c.jsx(t.code,{children:`:disabled`}),`, `,c.jsx(t.code,{children:`--disabled`}),`, `,c.jsx(t.code,{children:`--readonly`}),`, and `,c.jsx(t.code,{children:`--loading`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabledSelector($name, $parent: &)`}),` — Combines the `,c.jsx(t.code,{children:`enabled`}),` utility with `,c.jsx(t.code,{children:`selector`}),` for target states.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled($parent: &)`}),` — Applies styles to disabled states (targets native `,c.jsx(t.code,{children:`:disabled`}),` attribute, and BEM modifier classes like `,c.jsx(t.code,{children:`--disabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly($parent: &)`}),` — Applies styles to readonly states (targets BEM modifier classes like `,c.jsx(t.code,{children:`--readonly`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};