import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/colorOpacity - Độ mờ văn bản`}),`
`,c.jsx(t.h1,{id:`coloropacity`,children:c.jsx(t.code,{children:`colorOpacity`})}),`
`,c.jsxs(t.p,{children:[`Mixin này thiết lập biến `,c.jsx(t.code,{children:`--sys-color-opacity`}),`, cho phép kiểm soát tính trong suốt của văn bản một cách độc lập.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$opacity: Number | String`}),` — giá trị trong suốt [0..1] hoặc biến CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean`}),` [false] — nếu `,c.jsx(t.code,{children:`true`}),`, thêm `,c.jsx(t.code,{children:`!important`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$init: Boolean`}),` [false] — nếu `,c.jsx(t.code,{children:`true`}),`, sẽ áp dụng ngay thuộc tính `,c.jsx(t.code,{children:`color`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$propertyName: String`}),` ['color'] — thuộc tính CSS cần đặt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.text-faded {
  @include styles.colorOpacity(0.5);
}

.text-faded-important {
  @include styles.colorOpacity(var(--my-opacity), true, true);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};