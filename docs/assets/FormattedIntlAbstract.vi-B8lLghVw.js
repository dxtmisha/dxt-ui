import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FormattedIntlAbstract - Logic cơ sở định dạng theo locale`}),`
`,c.jsx(t.h1,{id:`lớp-formattedintlabstract`,children:`Lớp FormattedIntlAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FormattedIntlAbstract`}),` kế thừa `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` và cung cấp `,c.jsx(t.strong,{children:`formatter theo locale dùng chung`}),` cho component có prop tùy chọn `,c.jsx(t.code,{children:`language`}),`. Đây là nền tảng của `,c.jsx(t.code,{children:`FormattedGeo`}),`, `,c.jsx(t.code,{children:`FormattedPlural`}),` và các lớp tương tự.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getIntl(): GeoIntl`}),` — formatter theo `,c.jsx(t.code,{children:`props.language`}),`, hoặc theo locale toàn cục phản ứng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(t.p,{children:[`Kế thừa lớp và gọi `,c.jsx(t.code,{children:`getIntl()`}),` bên trong `,c.jsx(t.code,{children:`computed`}),` để giá trị cập nhật khi đổi locale.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};