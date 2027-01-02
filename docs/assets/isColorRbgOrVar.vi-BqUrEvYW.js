import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/isColorRbgOrVar - Xác thực màu`}),`
`,c.jsx(t.h1,{id:`iscolorrbgorvar`,children:c.jsx(t.code,{children:`isColorRbgOrVar`})}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra xem một giá trị có phải là một màu hợp lệ hoặc một từ khóa CSS đặc biệt hay không (như `,c.jsx(t.code,{children:`transparent`}),`, `,c.jsx(t.code,{children:`initial`}),`, `,c.jsx(t.code,{children:`inherit`}),`, v.v.).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: Color | String`}),` — giá trị màu hoặc từ khóa CSS để kiểm tra.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu giá trị là một màu hoặc từ khóa hợp lệ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$is-color: styles.isColorRbgOrVar(#ff0000); // true
$is-keyword: styles.isColorRbgOrVar('transparent'); // true
$is-invalid: styles.isColorRbgOrVar('none'); // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};