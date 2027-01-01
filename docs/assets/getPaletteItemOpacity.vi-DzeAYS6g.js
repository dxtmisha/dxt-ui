import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/getPaletteItemOpacity - Chuỗi độ mờ`}),`
`,c.jsx(t.h1,{id:`getpaletteitemopacity`,children:c.jsx(t.code,{children:`getPaletteItemOpacity`})}),`
`,c.jsxs(t.p,{children:[`Hàm tạo một chuỗi biến CSS lồng nhau (sử dụng tham số fallback của hàm `,c.jsx(t.code,{children:`var()`}),`) để tìm kiếm giá trị độ mờ trên nhiều nút bảng màu khác nhau.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$palette: List | String`}),` — danh sách tên biến bảng màu hoặc một tên duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — màu dự phòng nếu không có biến bảng màu nào được định nghĩa.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`String`}),` — một chuỗi `,c.jsx(t.code,{children:`var(--name1-opacity, var(--name2-opacity, ...))`}),` lồng nhau.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$chain: styles.getPaletteItemOpacity(('theme-color', 'sys-color'), #ff0000); 
// var(--theme-color-opacity, var(--sys-color-opacity, 1))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};