import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/dimension - Sizes and proportions`}),`
`,c.jsx(t.h1,{id:`dimension-system`,children:`Dimension System`}),`
`,c.jsx(t.p,{children:`The library provides mixins and functions for managing sizes, proportions, and aspect ratios using CSS variables.`}),`
`,c.jsx(t.h2,{id:`functions`,children:`Functions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWidthByRatio($value: String): String`}),` — Returns the width from an aspect ratio string (e.g., '16/9' -> 16).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHeightByRatio($value: String): String`}),` — Returns the height from an aspect ratio string.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(t.h3,{id:`basic-dimensions`,children:`Basic Dimensions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width($value: String | Number)`}),` — Sets the `,c.jsx(t.code,{children:`width`}),` property and `,c.jsx(t.code,{children:`--sys-width`}),` variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height($value: String | Number)`}),` — Sets the `,c.jsx(t.code,{children:`height`}),` property and `,c.jsx(t.code,{children:`--sys-height`}),` variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`widthBasis($value: String | Number)`}),` — Sets `,c.jsx(t.code,{children:`width`}),`, `,c.jsx(t.code,{children:`flex-basis`}),`, and restricts `,c.jsx(t.code,{children:`max-width`}),` to 100%.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`heightBasis($value: String | Number)`}),` — Sets `,c.jsx(t.code,{children:`height`}),`, `,c.jsx(t.code,{children:`flex-basis`}),`, and restricts `,c.jsx(t.code,{children:`max-height`}),` to 100%.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`responsive-dimensions-viewport`,children:`Responsive Dimensions (Viewport)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`widthDevice($value: String | Number)`}),` — Sets width in dynamic viewport units (`,c.jsx(t.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`heightDevice($value: String | Number)`}),` — Sets height in dynamic viewport units (`,c.jsx(t.code,{children:`dvh`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxWidthDevice($value: String | Number)`}),` — Sets `,c.jsx(t.code,{children:`max-width`}),` in dynamic viewport units (`,c.jsx(t.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxHeightDevice($value: String | Number)`}),` — Sets `,c.jsx(t.code,{children:`max-height`}),` in dynamic viewport units (`,c.jsx(t.code,{children:`dvh`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aspect-ratio-and-shapes`,children:`Aspect Ratio and Shapes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatio($value: String | Number)`}),` — Sets the `,c.jsx(t.code,{children:`aspect-ratio`}),` property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatioWidth($value: String | Number)`}),` — Alias for the `,c.jsx(t.code,{children:`aspectRatio`}),` mixin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatioHeight($value: String | Number)`}),` — Alias for the `,c.jsx(t.code,{children:`aspectRatio`}),` mixin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`squared($value: String | Number)`}),` — Applies `,c.jsx(t.code,{children:`widthBasis`}),` and sets `,c.jsx(t.code,{children:`aspect-ratio: 1/1`}),` to create a perfect square.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`circle($value: String | Number)`}),` — Applies the `,c.jsx(t.code,{children:`squared`}),` mixin and sets `,c.jsx(t.code,{children:`border-radius: 100%`}),` to create a circle.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};