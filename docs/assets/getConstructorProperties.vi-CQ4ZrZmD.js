import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/getConstructorProperties - Lấy thuộc tính hàm dựng`}),`
`,c.jsx(t.h1,{id:`getconstructorproperties`,children:c.jsx(t.code,{children:`getConstructorProperties`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`getConstructorProperties`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hàm trả về các thuộc tính của các hàm dựng được chỉ định bằng cách đọc các tệp `,c.jsx(t.code,{children:`properties.json`}),` của chúng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: string[]`}),` — danh sách tên các hàm dựng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`PropertyList`}),` — một đối tượng trong đó các khóa là tên hàm dựng và các giá trị là các thuộc tính của chúng.`]}),`
`,c.jsx(t.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm lặp qua các tên được cung cấp và xây dựng đường dẫn đến tệp `,c.jsx(t.code,{children:`properties.json`}),` cho mỗi hàm dựng. Nó sử dụng phương thức `,c.jsx(t.code,{children:`PropertiesFile.readFile`}),` để tải dữ liệu.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const properties = getConstructorProperties(['Button', 'Input'])
// { Button: { ... }, Input: { ... } }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};