import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/color/| functions/getPaletteItemOpacity - Opacity search chain`}),`
`,c.jsx(n.h1,{id:`getpaletteitemopacity`,children:c.jsx(n.code,{children:`getPaletteItemOpacity`})}),`
`,c.jsxs(n.p,{children:[`The function generates a nested CSS variable chain (using the `,c.jsx(n.code,{children:`var()`}),` fallback parameter) to search for an opacity value across multiple palette nodes.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$palette: List | String`}),` — list of palette variable names or a single name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — the fallback color if no palette variables are defined.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`String`}),` — a nested `,c.jsx(n.code,{children:`var(--name1-opacity, var(--name2-opacity, ...))`}),` string.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$chain: styles.getPaletteItemOpacity(('theme-color', 'sys-color'), #ff0000); 
// var(--theme-color-opacity, var(--sys-color-opacity, 1))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};