import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/colorSys - Màu hệ thống`}),`
`,c.jsx(t.h1,{id:`colorsys`,children:c.jsx(t.code,{children:`colorSys`})}),`
`,c.jsxs(t.p,{children:[`Mixin đặt biến màu hệ thống (ví dụ `,c.jsx(t.code,{children:`--sys-color`}),`) dưới dạng các kênh RGB, và các biến độ mờ khi cần.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$name: String`}),` — hậu tố của biến (`,c.jsx(t.code,{children:`'color'`}),`, `,c.jsx(t.code,{children:`'background'`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — giá trị màu cần đặt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$important: Boolean | Number`}),` [false] — nếu là `,c.jsx(t.code,{children:`true`}),`, thêm `,c.jsx(t.code,{children:`!important`}),`; giá trị khác được coi là độ mờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$opacity: Number | null`}),` [null] — mức độ mờ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.sys-update {
  @include styles.colorSys('color', #ff0000);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};