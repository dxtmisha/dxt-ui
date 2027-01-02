import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/backgroundInit - Apply background color`}),`
`,c.jsx(t.h1,{id:`backgroundinit`,children:c.jsx(t.code,{children:`backgroundInit`})}),`
`,c.jsxs(t.p,{children:[`The mixin applies the current computed system color to the `,c.jsx(t.code,{children:`background-color`}),` property.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean | String`}),` [false] — if `,c.jsx(t.code,{children:`true`}),`, adds `,c.jsx(t.code,{children:`!important`}),`; a string is used as the property name instead of `,c.jsx(t.code,{children:`$propertyName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$propertyName: String`}),` ['background-color'] — the CSS property to set.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-update {
  @include styles.backgroundInit;
}

.bg-force {
  @include styles.backgroundInit(true);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};