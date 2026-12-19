import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/color/paletteVar - Set palette variable`}),`
`,c.jsx(n.h1,{id:`palettevar`,children:c.jsx(n.code,{children:`paletteVar`})}),`
`,c.jsx(n.p,{children:`The mixin sets a specified CSS variable by generating a search chain across the provided palette variables.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$name: String`}),` — the name of the CSS variable to set (e.g., '--local-color').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$palette: List | String`}),` — list of palette variable names to search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — fallback color if no palette variables are defined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | null`}),` [null] — optional opacity level [0..1].`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — if `,c.jsx(n.code,{children:`true`}),`, adds `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.custom-component {
  @include styles.paletteVar('--my-color', ('theme-primary', 'sys-primary'), #0000ff);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};