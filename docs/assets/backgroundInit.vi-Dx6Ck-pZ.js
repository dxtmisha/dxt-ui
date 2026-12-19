import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/color/backgroundInit - Áp dụng nền`}),`
`,c.jsx(n.h1,{id:`backgroundinit`,children:c.jsx(n.code,{children:`backgroundInit`})}),`
`,c.jsxs(n.p,{children:[`Mixin áp dụng màu hệ thống hiện tại đã được tính toán cho thuộc tính `,c.jsx(n.code,{children:`background-color`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — nếu `,c.jsx(n.code,{children:`true`}),`, thêm `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-update {
  @include styles.backgroundInit;
}

.bg-force {
  @include styles.backgroundInit(true);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};