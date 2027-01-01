import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/gradientInit - Áp dụng gradient`}),`
`,c.jsx(r.h1,{id:`gradientinit`,children:c.jsx(r.code,{children:`gradientInit`})}),`
`,c.jsxs(r.p,{children:[`Mixin áp dụng dải màu hệ thống (gradient) hiện tại đã được tính toán cho thuộc tính `,c.jsx(r.code,{children:`background-image`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$important: Boolean`}),` [false] — nếu `,c.jsx(r.code,{children:`true`}),`, thêm `,c.jsx(r.code,{children:`!important`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-gradient-update {
  @include styles.gradientInit;
}

.bg-gradient-force {
  @include styles.gradientInit(true);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};