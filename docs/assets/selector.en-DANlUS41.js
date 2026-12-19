import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/selector - Selector Utilities`}),`
`,c.jsx(n.h1,{id:`selectors`,children:`Selectors`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` library provides helper mixins for managing state-based selectors (hover, active, focus, disabled, readonly) while automatically targeting active/enabled elements and preventing styles from applying to disabled, readonly, or loading states.`]}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(n.h3,{id:`interactive-states`,children:`Interactive States`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hover($parent: &)`}),` — Applies `,c.jsx(n.code,{children:`:hover`}),` styles specifically to active/enabled elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active($parent: &)`}),` — Applies `,c.jsx(n.code,{children:`:active`}),` styles specifically to active/enabled elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus($parent: &)`}),` — Applies `,c.jsx(n.code,{children:`:focus`}),` / `,c.jsx(n.code,{children:`:focus-within`}),` styles specifically to active/enabled elements.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`base-state-selectors`,children:`Base State Selectors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector($name, $parent: &)`}),` — Applies pseudo-class selectors (like `,c.jsx(n.code,{children:`:focus`}),`, `,c.jsx(n.code,{children:`:focus-within`}),`, or custom modifier classes depending on the state).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabled($parent: &)`}),` — Restricts styles to enabled states by adding a `,c.jsx(n.code,{children:`:not()`}),` filter exclusion list (excluding `,c.jsx(n.code,{children:`:disabled`}),`, `,c.jsx(n.code,{children:`--disabled`}),`, `,c.jsx(n.code,{children:`--readonly`}),`, and `,c.jsx(n.code,{children:`--loading`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabledSelector($name, $parent: &)`}),` — Combines the `,c.jsx(n.code,{children:`enabled`}),` utility with `,c.jsx(n.code,{children:`selector`}),` for target states.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled($parent: &)`}),` — Applies styles to disabled states (targets native `,c.jsx(n.code,{children:`:disabled`}),` attribute, and BEM modifier classes like `,c.jsx(n.code,{children:`--disabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly($parent: &)`}),` — Applies styles to readonly states (targets BEM modifier classes like `,c.jsx(n.code,{children:`--readonly`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};