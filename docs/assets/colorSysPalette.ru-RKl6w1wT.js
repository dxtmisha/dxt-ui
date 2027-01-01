import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/colorSysPalette - Системная палитра`}),`
`,c.jsx(r.h1,{id:`colorsyspalette`,children:c.jsx(r.code,{children:`colorSysPalette`})}),`
`,c.jsxs(r.p,{children:[`Миксин задаёт `,c.jsx(r.code,{children:`--sys-palette-<name>`}),` из цвета палитры, а для CSS-переменных и цветов с альфа-каналом — ещё и `,c.jsx(r.code,{children:`--sys-palette-<name>-opacity`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$name: String`}),` — суффикс переменной (`,c.jsx(r.code,{children:`'color'`}),`, `,c.jsx(r.code,{children:`'background'`}),` и т. д.).`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — значение цвета или имя CSS-переменной палитры (например, `,c.jsx(r.code,{children:`--d1-sys-palette-primary`}),`).`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.sys-themed {
  @include styles.colorSysPalette('color', '--d1-sys-palette-primary');
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};