import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/| functions/toCustomVarRgb - Format variable RGB`}),`
`,c.jsx(n.h1,{id:`tocustomvarrgb`,children:c.jsx(n.code,{children:`toCustomVarRgb`})}),`
`,c.jsxs(n.p,{children:[`The function converts a custom CSS variable (e.g., `,c.jsx(n.code,{children:`var(--my-color)`}),`) into an `,c.jsx(n.code,{children:`rgba()`}),` function call that includes its corresponding opacity variable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: String`}),` — the CSS variable string to convert.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`String`}),` — an `,c.jsx(n.code,{children:`rgba(var(--name), var(--name-opacity))`}),` function call.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$rgba: styles.toCustomVarRgb(var(--sys-color)); 
// rgba(var(--sys-color), var(--sys-color-opacity))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};