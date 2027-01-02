import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/font - Typography`}),`
`,c.jsx(t.h1,{id:`typography-system`,children:`Typography System`}),`
`,c.jsx(t.p,{children:`The library provides mixins for managing text properties, sizing, alignments, line clamping, and spacing.`}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(t.h3,{id:`text-sizing-and-height`,children:`Text Sizing and Height`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fontSize($value)`}),` — Sets `,c.jsx(t.code,{children:`--sys-font-size`}),` CSS variable and the font size property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lineHeight($value)`}),` — Sets `,c.jsx(t.code,{children:`--sys-line-height`}),` CSS variable and the line height property.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`text-alignment-and-transformation`,children:`Text Alignment and Transformation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textAlign($value)`}),` — Sets direction-aware text alignment, mapping `,c.jsx(t.code,{children:`'left'`}),` and `,c.jsx(t.code,{children:`'right'`}),` values to LTR and RTL aligned properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textCase($value)`}),` — Sets text capitalization using `,c.jsx(t.code,{children:`text-transform`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textSelectNone()`}),` — Disables element text selection across browsers.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`text-overflow-and-line-clamping`,children:`Text Overflow and Line Clamping`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textOverflow($value)`}),` — Sets `,c.jsx(t.code,{children:`text-overflow`}),` or applies text truncation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`truncate()`}),` — Sets overflow to hidden, text overflow to ellipsis, and nowrap for single-line text truncation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clamp($clamp)`}),` — Restricts multi-line block text to a specified number of lines.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`paragraph-spacing`,children:`Paragraph Spacing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initParagraphSpacing()`}),` — Establishes space formatting rule on consecutive paragraph (`,c.jsx(t.code,{children:`p + p`}),`) tags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paragraphSpacing($value)`}),` — Configures `,c.jsx(t.code,{children:`--sys-paragraph-spacing`}),` spacing property.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};