import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FormattedDesignAbstract - Thiết kế cơ sở cho giá trị đã định dạng`}),`
`,c.jsx(n.h1,{id:`lớp-formatteddesignabstract`,children:`Lớp FormattedDesignAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FormattedDesignAbstract`}),` kế thừa `,c.jsx(n.code,{children:`DesignConstructorAbstract`}),` và `,c.jsxs(n.strong,{children:[`kết xuất chuỗi đã định dạng trong thẻ `,c.jsx(n.code,{children:`span`})]}),`, giữ formatter được truyền vào cùng thuộc tính của phần tử gốc. Đây là nền tảng của các thiết kế `,c.jsx(n.code,{children:`Formatted*`}),` như `,c.jsx(n.code,{children:`FormattedUnit`}),`, `,c.jsx(n.code,{children:`FormattedPlural`}),`.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`protected constructor(name, props, options, ItemConstructor)`}),` — `,c.jsx(n.code,{children:`ItemConstructor`}),` là lớp formatter, phải có thuộc tính chuỗi `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly item: Formatter`}),` — instance formatter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initRender(): VNode`}),` — kết xuất giá trị và chuyển tiếp thuộc tính.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(n.p,{children:[`Component định dạng mới truyền lớp formatter của mình vào hàm dựng cơ sở từ lớp `,c.jsx(n.code,{children:`Design`}),` riêng.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};