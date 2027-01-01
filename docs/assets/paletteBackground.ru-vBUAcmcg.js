import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/paletteBackground - Фон из палитры`}),`
`,c.jsx(r.h1,{id:`palettebackground`,children:c.jsx(r.code,{children:`paletteBackground`})}),`
`,c.jsxs(r.p,{children:[`Миксин записывает цвет палитры в `,c.jsx(r.code,{children:`--sys-palette-background`}),` и применяет его к `,c.jsx(r.code,{children:`background-color`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — значение цвета или имя CSS-переменной палитры (например, `,c.jsx(r.code,{children:`--d1-sys-palette-primary`}),`).`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.themed {
  @include styles.paletteBackground('--d1-sys-palette-primary');
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};