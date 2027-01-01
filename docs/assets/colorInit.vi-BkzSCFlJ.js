import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/colorInit - Áp dụng màu`}),`
`,c.jsx(r.h1,{id:`colorinit`,children:c.jsx(r.code,{children:`colorInit`})}),`
`,c.jsxs(r.p,{children:[`Mixin này áp dụng màu hệ thống đang được tính toán vào thuộc tính `,c.jsx(r.code,{children:`color`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$important: Boolean | String`}),` [false] — nếu là `,c.jsx(r.code,{children:`true`}),`, thêm `,c.jsx(r.code,{children:`!important`}),`; chuỗi được dùng làm tên thuộc tính thay cho `,c.jsx(r.code,{children:`$propertyName`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$propertyName: String`}),` ['color'] — thuộc tính CSS cần đặt.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.text-update {
  @include styles.colorInit;
}

.text-force {
  @include styles.colorInit(true);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};