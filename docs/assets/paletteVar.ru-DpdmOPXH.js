import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/paletteVar - Переменная палитры`}),`
`,c.jsx(t.h1,{id:`palettevar`,children:c.jsx(t.code,{children:`paletteVar`})}),`
`,c.jsxs(t.p,{children:[`Миксин записывает цвет палитры в переменную `,c.jsx(t.code,{children:`--sys-palette-var`}),` для использования в собственных объявлениях.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — значение цвета или имя CSS-переменной палитры (например, `,c.jsx(t.code,{children:`--d1-sys-palette-primary`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.custom-component {
  @include styles.paletteVar('--d1-sys-palette-primary');

  box-shadow: 0 0 4px var(--sys-palette-var);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};