import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/getColor - Lấy màu`}),`
`,c.jsx(n.h1,{id:`getcolor`,children:c.jsx(n.code,{children:`getColor`})}),`
`,c.jsx(n.p,{children:`Hàm định dạng một giá trị màu sắc với tính trong suốt tùy chọn và trả về nó dưới dạng giá trị RGBA hoặc bọc trong một linear-gradient.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — màu cơ bản để định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number`}),` [1] — mức độ mờ tùy chọn [0..1].`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$gradient: Boolean`}),` [false] — nếu `,c.jsx(n.code,{children:`true`}),`, trả về giá trị dưới dạng linear-gradient.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`String | Color`}),` — giá trị màu đã được định dạng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$solid: styles.getColor(#ff0000, 0.5); 
// rgba(255, 0, 0, 0.5)

$gradient: styles.getColor(#ff0000, 1, true); 
// linear-gradient(0deg, #ff0000, #ff0000)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};