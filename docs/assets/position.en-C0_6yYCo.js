import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/position - Position`}),`
`,c.jsx(t.h1,{id:`element-positioning`,children:`Element Positioning`}),`
`,c.jsx(t.p,{children:`The library provides mixins for element coordinate positioning, absolute layers, pseudo-elements, and direction-aware layout boundaries.`}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(t.h3,{id:`standard-position-coordinates`,children:`Standard Position Coordinates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inset($value)`}),` — Sets the `,c.jsx(t.code,{children:`inset`}),` property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`horizon($value)`}),` — Sets horizontal alignment (sets both `,c.jsx(t.code,{children:`left`}),` and `,c.jsx(t.code,{children:`right`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`vertically($value)`}),` — Sets vertical alignment (sets both `,c.jsx(t.code,{children:`top`}),` and `,c.jsx(t.code,{children:`bottom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`top($value)`}),` — Sets `,c.jsx(t.code,{children:`top`}),` property and includes `,c.jsx(t.code,{children:`horizon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bottom($value)`}),` — Sets `,c.jsx(t.code,{children:`bottom`}),` property and includes `,c.jsx(t.code,{children:`horizon`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`direction-aware-positioning`,children:`Direction-Aware Positioning`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`left($value)`}),` — Sets `,c.jsx(t.code,{children:`inset-inline-start`}),` for LTR and RTL compatible positioning.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`right($value)`}),` — Sets `,c.jsx(t.code,{children:`inset-inline-end`}),` for LTR and RTL compatible positioning.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`__positionDir()`}),` — Binds physical positions to system direction properties (`,c.jsx(t.code,{children:`left: var(--d-dir-position-left)`}),` and `,c.jsx(t.code,{children:`right: var(--d-dir-position-right)`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`absolute-layout-structures`,children:`Absolute Layout Structures`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absolute($value)`}),` — Sets absolute positioning with inset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absoluteTop($value)`}),` — Sets absolute positioning aligned to the top.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absoluteBottom($value)`}),` — Sets absolute positioning aligned to the bottom.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`absoluteAfter($value)`}),` — Configures parent relative container and absolute position styles on its `,c.jsx(t.code,{children:`&::after`}),` pseudo-element.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};