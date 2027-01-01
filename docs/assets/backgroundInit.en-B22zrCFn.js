import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/backgroundInit - Apply background color`}),`
`,c.jsx(r.h1,{id:`backgroundinit`,children:c.jsx(r.code,{children:`backgroundInit`})}),`
`,c.jsxs(r.p,{children:[`The mixin applies the current computed system color to the `,c.jsx(r.code,{children:`background-color`}),` property.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$important: Boolean | String`}),` [false] — if `,c.jsx(r.code,{children:`true`}),`, adds `,c.jsx(r.code,{children:`!important`}),`; a string is used as the property name instead of `,c.jsx(r.code,{children:`$propertyName`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$propertyName: String`}),` ['background-color'] — the CSS property to set.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-update {
  @include styles.backgroundInit;
}

.bg-force {
  @include styles.backgroundInit(true);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};