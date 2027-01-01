import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/getPalette - Biến bảng màu`}),`
`,c.jsx(r.h1,{id:`getpalette`,children:c.jsx(r.code,{children:`getPalette`})}),`
`,c.jsx(r.p,{children:`Hàm xác định đúng biến bảng màu cho một đầu vào màu cụ thể, xử lý cả tên bảng màu và giá trị màu trực tiếp.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`$color: Color | String`}),` — màu đầu vào hoặc tham chiếu biến CSS.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Trả về:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`String`}),` — kết quả tham chiếu biến CSS hoặc giá trị màu gốc.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$p: styles.getPalette('--sys-primary'); 
// var(--sys-palette-primary, 255, 255, 255) (conceptual)

$direct: styles.getPalette(#ff0000);
// var(--sys-palette, 255, 0, 0)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};