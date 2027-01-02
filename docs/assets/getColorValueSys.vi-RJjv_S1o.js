import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/| functions/getColorValueSys - Màu hệ thống`}),`
`,c.jsx(t.h1,{id:`getcolorvaluesys`,children:c.jsx(t.code,{children:`getColorValueSys`})}),`
`,c.jsxs(t.p,{children:[`Hàm truy xuất giá trị CSS `,c.jsx(t.code,{children:`rgba()`}),` được định dạng cụ thể cho các thuộc tính màu sắc, nền, nét vẽ (stroke) hoặc tô màu (fill) hiện tại của hệ thống thiết kế.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$name: String`}),` — tên thuộc tính hệ thống (ví dụ: 'color', 'background', 'border').`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`String`}),` — một chuỗi CSS `,c.jsx(t.code,{children:`rgba()`}),` được định dạng tham chiếu đến `,c.jsx(t.code,{children:`--sys-[name]`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

$color: styles.getColorValueSys('color'); 
// rgba(var(--sys-color), var(--sys-color-opacity, var(--sys-color-opacity-custom, 1)))

$border: styles.getColorValueSys('border');
// rgba(var(--sys-border), var(--sys-border-opacity, var(--sys-border-opacity-custom, 1)))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};