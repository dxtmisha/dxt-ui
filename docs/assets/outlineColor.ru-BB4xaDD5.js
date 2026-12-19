import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/styles/color/outlineColor - Цвет контура`}),`
`,c.jsx(n.h1,{id:`outlinecolor`,children:c.jsx(n.code,{children:`outlineColor`})}),`
`,c.jsxs(n.p,{children:[`Миксин устанавливает свойство `,c.jsx(n.code,{children:`outline-color`}),`, используя переменные дизайн-системы, что позволяет обеспечить динамическое обновление и контроль прозрачности.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — значение цвета, `,c.jsx(n.code,{children:`'as-color'`}),` или `,c.jsx(n.code,{children:`'init'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | null`}),` [null] — необязательный уровень прозрачности [0..1].`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — если `,c.jsx(n.code,{children:`true`}),`, добавляет `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.outline-primary {
  @include styles.outlineColor(styles.getColor('primary'), 0.8);
}

.outline-reset {
  @include styles.outlineColor('init');
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};