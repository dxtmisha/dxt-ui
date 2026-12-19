import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/font - Typography`}),`
`,c.jsx(n.h1,{id:`typography-system`,children:`Typography System`}),`
`,c.jsx(n.p,{children:`The library provides mixins for managing text properties, sizing, alignments, line clamping, and spacing.`}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(n.h3,{id:`text-sizing-and-height`,children:`Text Sizing and Height`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fontSize($value)`}),` — Sets `,c.jsx(n.code,{children:`--sys-font-size`}),` CSS variable and the font size property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lineHeight($value)`}),` — Sets `,c.jsx(n.code,{children:`--sys-line-height`}),` CSS variable and the line height property.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`text-alignment-and-transformation`,children:`Text Alignment and Transformation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textAlign($value)`}),` — Sets direction-aware text alignment, mapping `,c.jsx(n.code,{children:`'left'`}),` and `,c.jsx(n.code,{children:`'right'`}),` values to LTR and RTL aligned properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textCase($value)`}),` — Sets text capitalization using `,c.jsx(n.code,{children:`text-transform`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textSelectNone()`}),` — Disables element text selection across browsers.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`text-overflow-and-line-clamping`,children:`Text Overflow and Line Clamping`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textOverflow($value)`}),` — Sets `,c.jsx(n.code,{children:`text-overflow`}),` or applies text truncation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`truncate()`}),` — Sets overflow to hidden, text overflow to ellipsis, and nowrap for single-line text truncation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clamp($clamp)`}),` — Restricts multi-line block text to a specified number of lines.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`paragraph-spacing`,children:`Paragraph Spacing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initParagraphSpacing()`}),` — Establishes space formatting rule on consecutive paragraph (`,c.jsx(n.code,{children:`p + p`}),`) tags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paragraphSpacing($value)`}),` — Configures `,c.jsx(n.code,{children:`--sys-paragraph-spacing`}),` spacing property.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};