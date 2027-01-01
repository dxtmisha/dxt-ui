import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/backgroundColor - Màu nền`}),`
`,c.jsx(t.h1,{id:`backgroundcolor`,children:c.jsx(t.code,{children:`backgroundColor`})}),`
`,c.jsxs(t.p,{children:[`Mixin thiết lập thuộc tính `,c.jsx(t.code,{children:`background-color`}),` bằng cách sử dụng các biến của hệ thống thiết kế, cho phép cập nhật động và kiểm soát độ mờ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — giá trị màu, `,c.jsx(t.code,{children:`'as-color'`}),`, hoặc `,c.jsx(t.code,{children:`'init'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$opacity: Number | null`}),` [null] — mức độ mờ tùy chọn [0..1].`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean`}),` [false] — nếu `,c.jsx(t.code,{children:`true`}),`, thêm `,c.jsx(t.code,{children:`!important`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$propertyName: String`}),` ['background-color'] — thuộc tính CSS cần đặt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.bg-primary {
  @include styles.backgroundColor(styles.getColor('primary'), 0.5);
}

.bg-reset {
  @include styles.backgroundColor('init');
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};