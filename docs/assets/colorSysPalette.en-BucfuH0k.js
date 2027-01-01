import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/colorSysPalette - System color palette`}),`
`,c.jsx(t.h1,{id:`colorsyspalette`,children:c.jsx(t.code,{children:`colorSysPalette`})}),`
`,c.jsxs(t.p,{children:[`The mixin sets `,c.jsx(t.code,{children:`--sys-palette-<name>`}),` from a palette color and, for custom variables and colors with alpha, `,c.jsx(t.code,{children:`--sys-palette-<name>-opacity`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$name: String`}),` — variable suffix (`,c.jsx(t.code,{children:`'color'`}),`, `,c.jsx(t.code,{children:`'background'`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — a color value or the name of a palette CSS variable (for example `,c.jsx(t.code,{children:`--d1-sys-palette-primary`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.sys-themed {
  @include styles.colorSysPalette('color', '--d1-sys-palette-primary');
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};