import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/backgroundOpacity - Set background opacity`}),`
`,c.jsx(n.h1,{id:`backgroundopacity`,children:c.jsx(n.code,{children:`backgroundOpacity`})}),`
`,c.jsxs(n.p,{children:[`The mixin sets the `,c.jsx(n.code,{children:`--sys-background-opacity`}),` variable, allowing for independent control of background transparency.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | String`}),` — transparency value [0..1] or CSS variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — if `,c.jsx(n.code,{children:`true`}),`, adds `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$init: Boolean`}),` [false] — if `,c.jsx(n.code,{children:`true`}),`, immediately applies the `,c.jsx(n.code,{children:`background-color`}),` property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$propertyName: String`}),` ['background-color'] — the CSS property to set.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-faded {
  @include styles.backgroundOpacity(0.5);
}

.bg-faded-important {
  @include styles.backgroundOpacity(var(--my-opacity), true, true);
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};