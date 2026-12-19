import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/dimension - Sizes and proportions`}),`
`,c.jsx(n.h1,{id:`dimension-system`,children:`Dimension System`}),`
`,c.jsx(n.p,{children:`The library provides mixins and functions for managing sizes, proportions, and aspect ratios using CSS variables.`}),`
`,c.jsx(n.h2,{id:`functions`,children:`Functions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWidthByRatio($value: String): String`}),` — Returns the width from an aspect ratio string (e.g., '16/9' -> 16).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHeightByRatio($value: String): String`}),` — Returns the height from an aspect ratio string.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(n.h3,{id:`basic-dimensions`,children:`Basic Dimensions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width($value: String | Number)`}),` — Sets the `,c.jsx(n.code,{children:`width`}),` property and `,c.jsx(n.code,{children:`--sys-width`}),` variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height($value: String | Number)`}),` — Sets the `,c.jsx(n.code,{children:`height`}),` property and `,c.jsx(n.code,{children:`--sys-height`}),` variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`widthBasis($value: String | Number)`}),` — Sets `,c.jsx(n.code,{children:`width`}),`, `,c.jsx(n.code,{children:`flex-basis`}),`, and restricts `,c.jsx(n.code,{children:`max-width`}),` to 100%.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`heightBasis($value: String | Number)`}),` — Sets `,c.jsx(n.code,{children:`height`}),`, `,c.jsx(n.code,{children:`flex-basis`}),`, and restricts `,c.jsx(n.code,{children:`max-height`}),` to 100%.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`responsive-dimensions-viewport`,children:`Responsive Dimensions (Viewport)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`widthDevice($value: String | Number)`}),` — Sets width in dynamic viewport units (`,c.jsx(n.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`heightDevice($value: String | Number)`}),` — Sets height in dynamic viewport units (`,c.jsx(n.code,{children:`dvh`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxWidthDevice($value: String | Number)`}),` — Sets `,c.jsx(n.code,{children:`max-width`}),` in dynamic viewport units (`,c.jsx(n.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxHeightDevice($value: String | Number)`}),` — Sets `,c.jsx(n.code,{children:`max-height`}),` in dynamic viewport units (`,c.jsx(n.code,{children:`dvh`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aspect-ratio-and-shapes`,children:`Aspect Ratio and Shapes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatio($value: String | Number)`}),` — Sets the `,c.jsx(n.code,{children:`aspect-ratio`}),` property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatioWidth($value: String | Number)`}),` — Alias for the `,c.jsx(n.code,{children:`aspectRatio`}),` mixin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatioHeight($value: String | Number)`}),` — Alias for the `,c.jsx(n.code,{children:`aspectRatio`}),` mixin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squared($value: String | Number)`}),` — Applies `,c.jsx(n.code,{children:`widthBasis`}),` and sets `,c.jsx(n.code,{children:`aspect-ratio: 1/1`}),` to create a perfect square.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`circle($value: String | Number)`}),` — Applies the `,c.jsx(n.code,{children:`squared`}),` mixin and sets `,c.jsx(n.code,{children:`border-radius: 100%`}),` to create a circle.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};