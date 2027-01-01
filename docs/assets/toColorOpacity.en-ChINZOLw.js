import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/| functions/toColorOpacity - Extract opacity`}),`
`,c.jsx(r.h1,{id:`tocoloropacity`,children:c.jsx(r.code,{children:`toColorOpacity`})}),`
`,c.jsx(r.p,{children:`The function extracts the alpha channel (opacity) from a Sass Color object or a custom CSS variable string.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — the color value to extract opacity from.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Returns:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`Number | String`}),` — alpha value [0..1] or the modified CSS variable string.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$opacity: styles.toColorOpacity(rgba(255, 0, 0, 0.5)); // 0.5
$var-opacity: styles.toColorOpacity(var(--sys-color)); // var(--sys-color-opacity)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};