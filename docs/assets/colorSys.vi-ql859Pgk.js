import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/colorSys - Màu hệ thống`}),`
`,c.jsx(n.h1,{id:`colorsys`,children:c.jsx(n.code,{children:`colorSys`})}),`
`,c.jsxs(n.p,{children:[`Mixin đặt biến màu hệ thống (ví dụ `,c.jsx(n.code,{children:`--sys-color`}),`) dưới dạng các kênh RGB, và các biến độ mờ khi cần.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$name: String`}),` — hậu tố của biến (`,c.jsx(n.code,{children:`'color'`}),`, `,c.jsx(n.code,{children:`'background'`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — giá trị màu cần đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean | Number`}),` [false] — nếu là `,c.jsx(n.code,{children:`true`}),`, thêm `,c.jsx(n.code,{children:`!important`}),`; giá trị khác được coi là độ mờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | null`}),` [null] — mức độ mờ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.sys-update {
  @include styles.colorSys('color', #ff0000);
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};