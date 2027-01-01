import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/| functions/getPaletteItem - Palette search chain`}),`
`,c.jsx(n.h1,{id:`getpaletteitem`,children:c.jsx(n.code,{children:`getPaletteItem`})}),`
`,c.jsxs(n.p,{children:[`The function generates a nested CSS variable chain (using the `,c.jsx(n.code,{children:`var()`}),` fallback parameter) to search for a color across multiple palette nodes.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$palette: List | String`}),` — list of palette variable names or a single name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — the fallback color if no palette variables are defined.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`String`}),` — a nested `,c.jsx(n.code,{children:`var(--name1, var(--name2, ...))`}),` string.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$chain: styles.getPaletteItem(('theme-color', 'sys-color'), #ff0000); 
// var(--theme-color, var(--sys-color, 255, 0, 0))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};