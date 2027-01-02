import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/toCustomVarRgb - Định dạng RGB`}),`
`,c.jsx(t.h1,{id:`tocustomvarrgb`,children:c.jsx(t.code,{children:`toCustomVarRgb`})}),`
`,c.jsxs(t.p,{children:[`Hàm chuyển đổi một biến CSS tùy chỉnh (ví dụ: `,c.jsx(t.code,{children:`var(--my-color)`}),`) thành một lệnh gọi hàm `,c.jsx(t.code,{children:`rgba()`}),` bao gồm biến độ mờ tương ứng của nó.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$color: String`}),` — chuỗi biến CSS cần chuyển đổi.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`String`}),` — một lệnh gọi hàm `,c.jsx(t.code,{children:`rgba(var(--name), var(--name-opacity))`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$rgba: styles.toCustomVarRgb(var(--sys-color)); 
// rgba(var(--sys-color), var(--sys-color-opacity))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};