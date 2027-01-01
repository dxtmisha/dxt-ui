import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/paletteVar - Переменная палитры`}),`
`,c.jsx(r.h1,{id:`palettevar`,children:c.jsx(r.code,{children:`paletteVar`})}),`
`,c.jsxs(r.p,{children:[`Миксин записывает цвет палитры в переменную `,c.jsx(r.code,{children:`--sys-palette-var`}),` для использования в собственных объявлениях.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — значение цвета или имя CSS-переменной палитры (например, `,c.jsx(r.code,{children:`--d1-sys-palette-primary`}),`).`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.custom-component {
  @include styles.paletteVar('--d1-sys-palette-primary');

  box-shadow: 0 0 4px var(--sys-palette-var);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};