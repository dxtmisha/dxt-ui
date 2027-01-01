import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/toColorOpacity - Trích xuất độ mờ`}),`
`,c.jsx(r.h1,{id:`tocoloropacity`,children:c.jsx(r.code,{children:`toColorOpacity`})}),`
`,c.jsx(r.p,{children:`Hàm trích xuất kênh alpha (độ mờ) từ một đối tượng Màu Sass hoặc một chuỗi biến CSS tùy chỉnh.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — giá trị màu cần trích xuất độ mờ.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Trả về:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`Number | String`}),` — giá trị alpha [0..1] hoặc chuỗi biến CSS đã được sửa đổi.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$opacity: styles.toColorOpacity(rgba(255, 0, 0, 0.5)); // 0.5
$var-opacity: styles.toColorOpacity(var(--sys-color)); // var(--sys-color-opacity)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};