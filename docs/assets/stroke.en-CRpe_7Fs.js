import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/stroke - Set SVG stroke`}),`
`,c.jsx(t.h1,{id:`stroke`,children:c.jsx(t.code,{children:`stroke`})}),`
`,c.jsxs(t.p,{children:[`The mixin sets the `,c.jsx(t.code,{children:`stroke`}),` property (for SVG elements) using the design system's variables, allowing for dynamic updates and opacity control.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — color value, `,c.jsx(t.code,{children:`'as-color'`}),`, or `,c.jsx(t.code,{children:`'init'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$opacity: Number | null`}),` [null] — optional opacity level [0..1].`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean`}),` [false] — if `,c.jsx(t.code,{children:`true`}),`, adds `,c.jsx(t.code,{children:`!important`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.icon-outline {
  @include styles.stroke(styles.getColor('secondary'), 0.8);
}

.icon-reset {
  @include styles.stroke('init');
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};