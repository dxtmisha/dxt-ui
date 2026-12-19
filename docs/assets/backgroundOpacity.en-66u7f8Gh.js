import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/color/backgroundOpacity - Set background opacity`}),`
`,c.jsx(n.h1,{id:`backgroundopacity`,children:c.jsx(n.code,{children:`backgroundOpacity`})}),`
`,c.jsxs(n.p,{children:[`The mixin sets the `,c.jsx(n.code,{children:`--sys-background-opacity`}),` variable, allowing for independent control of background transparency.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | String`}),` — transparency value [0..1] or CSS variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — if `,c.jsx(n.code,{children:`true`}),`, adds `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$init: Boolean`}),` [false] — if `,c.jsx(n.code,{children:`true`}),`, immediately applies the `,c.jsx(n.code,{children:`background-color`}),` property.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-faded {
  @include styles.backgroundOpacity(0.5);
}

.bg-faded-important {
  @include styles.backgroundOpacity(var(--my-opacity), true, true);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};