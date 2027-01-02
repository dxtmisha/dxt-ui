import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/colorSysPalette - Системная палитра`}),`
`,c.jsx(t.h1,{id:`colorsyspalette`,children:c.jsx(t.code,{children:`colorSysPalette`})}),`
`,c.jsxs(t.p,{children:[`Миксин задаёт `,c.jsx(t.code,{children:`--sys-palette-<name>`}),` из цвета палитры, а для CSS-переменных и цветов с альфа-каналом — ещё и `,c.jsx(t.code,{children:`--sys-palette-<name>-opacity`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$name: String`}),` — суффикс переменной (`,c.jsx(t.code,{children:`'color'`}),`, `,c.jsx(t.code,{children:`'background'`}),` и т. д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — значение цвета или имя CSS-переменной палитры (например, `,c.jsx(t.code,{children:`--d1-sys-palette-primary`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.sys-themed {
  @include styles.colorSysPalette('color', '--d1-sys-palette-primary');
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};