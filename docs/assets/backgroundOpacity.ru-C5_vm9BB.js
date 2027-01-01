import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/styles/color/backgroundOpacity - Прозрачность фона`}),`
`,c.jsx(t.h1,{id:`backgroundopacity`,children:c.jsx(t.code,{children:`backgroundOpacity`})}),`
`,c.jsxs(t.p,{children:[`Миксин устанавливает переменную `,c.jsx(t.code,{children:`--sys-background-opacity`}),`, обеспечивая независимый контроль прозрачности фона.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$opacity: Number | String`}),` — значение прозрачности [0..1] или переменная CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean`}),` [false] — если `,c.jsx(t.code,{children:`true`}),`, добавляет `,c.jsx(t.code,{children:`!important`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$init: Boolean`}),` [false] — если `,c.jsx(t.code,{children:`true`}),`, немедленно применяет свойство `,c.jsx(t.code,{children:`background-color`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$propertyName: String`}),` ['background-color'] — устанавливаемое CSS-свойство.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-faded {
  @include styles.backgroundOpacity(0.5);
}

.bg-faded-important {
  @include styles.backgroundOpacity(var(--my-opacity), true, true);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};