import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/position - Position`}),`
`,c.jsx(n.h1,{id:`element-positioning`,children:`Element Positioning`}),`
`,c.jsx(n.p,{children:`The library provides mixins for element coordinate positioning, absolute layers, pseudo-elements, and direction-aware layout boundaries.`}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(n.h3,{id:`standard-position-coordinates`,children:`Standard Position Coordinates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inset($value)`}),` — Sets the `,c.jsx(n.code,{children:`inset`}),` property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`horizon($value)`}),` — Sets horizontal alignment (sets both `,c.jsx(n.code,{children:`left`}),` and `,c.jsx(n.code,{children:`right`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`vertically($value)`}),` — Sets vertical alignment (sets both `,c.jsx(n.code,{children:`top`}),` and `,c.jsx(n.code,{children:`bottom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`top($value)`}),` — Sets `,c.jsx(n.code,{children:`top`}),` property and includes `,c.jsx(n.code,{children:`horizon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bottom($value)`}),` — Sets `,c.jsx(n.code,{children:`bottom`}),` property and includes `,c.jsx(n.code,{children:`horizon`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`direction-aware-positioning`,children:`Direction-Aware Positioning`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`left($value)`}),` — Sets `,c.jsx(n.code,{children:`inset-inline-start`}),` for LTR and RTL compatible positioning.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`right($value)`}),` — Sets `,c.jsx(n.code,{children:`inset-inline-end`}),` for LTR and RTL compatible positioning.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`__positionDir()`}),` — Binds physical positions to system direction properties (`,c.jsx(n.code,{children:`left: var(--d-dir-position-left)`}),` and `,c.jsx(n.code,{children:`right: var(--d-dir-position-right)`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`absolute-layout-structures`,children:`Absolute Layout Structures`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absolute($value)`}),` — Sets absolute positioning with inset.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absoluteTop($value)`}),` — Sets absolute positioning aligned to the top.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absoluteBottom($value)`}),` — Sets absolute positioning aligned to the bottom.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`absoluteAfter($value)`}),` — Configures parent relative container and absolute position styles on its `,c.jsx(n.code,{children:`&::after`}),` pseudo-element.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};