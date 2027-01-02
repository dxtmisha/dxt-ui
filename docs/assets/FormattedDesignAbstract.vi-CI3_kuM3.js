import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FormattedDesignAbstract - Thiết kế cơ sở cho giá trị đã định dạng`}),`
`,c.jsx(t.h1,{id:`lớp-formatteddesignabstract`,children:`Lớp FormattedDesignAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FormattedDesignAbstract`}),` kế thừa `,c.jsx(t.code,{children:`DesignConstructorAbstract`}),` và `,c.jsxs(t.strong,{children:[`kết xuất chuỗi đã định dạng trong thẻ `,c.jsx(t.code,{children:`span`})]}),`, giữ formatter được truyền vào cùng thuộc tính của phần tử gốc. Đây là nền tảng của các thiết kế `,c.jsx(t.code,{children:`Formatted*`}),` như `,c.jsx(t.code,{children:`FormattedUnit`}),`, `,c.jsx(t.code,{children:`FormattedPlural`}),`.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`protected constructor(name, props, options, ItemConstructor)`}),` — `,c.jsx(t.code,{children:`ItemConstructor`}),` là lớp formatter, phải có thuộc tính chuỗi `,c.jsx(t.code,{children:`item`}),`.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly item: Formatter`}),` — instance formatter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initRender(): VNode`}),` — kết xuất giá trị và chuyển tiếp thuộc tính.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(t.p,{children:[`Component định dạng mới truyền lớp formatter của mình vào hàm dựng cơ sở từ lớp `,c.jsx(t.code,{children:`Design`}),` riêng.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};