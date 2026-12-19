import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/color/colorOpacity - Прозрачность текста`}),`
`,c.jsx(n.h1,{id:`coloropacity`,children:c.jsx(n.code,{children:`colorOpacity`})}),`
`,c.jsxs(n.p,{children:[`Миксин устанавливает переменную `,c.jsx(n.code,{children:`--sys-color-opacity`}),`, обеспечивая независимый контроль прозрачности текста.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | String`}),` — значение прозрачности [0..1] или переменная CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — если `,c.jsx(n.code,{children:`true`}),`, добавляет `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$init: Boolean`}),` [false] — если `,c.jsx(n.code,{children:`true`}),`, немедленно применяет свойство `,c.jsx(n.code,{children:`color`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.text-faded {
  @include styles.colorOpacity(0.5);
}

.text-faded-important {
  @include styles.colorOpacity(var(--my-opacity), true, true);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};