import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/colorSys - Системный цвет`}),`
`,c.jsx(t.h1,{id:`colorsys`,children:c.jsx(t.code,{children:`colorSys`})}),`
`,c.jsxs(t.p,{children:[`Миксин задаёт системную цветовую переменную (например, `,c.jsx(t.code,{children:`--sys-color`}),`) в виде RGB-каналов и при необходимости переменные прозрачности.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$name: String`}),` — суффикс переменной (`,c.jsx(t.code,{children:`'color'`}),`, `,c.jsx(t.code,{children:`'background'`}),` и т. д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — устанавливаемое значение цвета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean | Number`}),` [false] — если `,c.jsx(t.code,{children:`true`}),`, добавляет `,c.jsx(t.code,{children:`!important`}),`; другое значение считается прозрачностью.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$opacity: Number | null`}),` [null] — уровень прозрачности.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.sys-update {
  @include styles.colorSys('color', #ff0000);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};