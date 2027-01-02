import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/getNameDirByPaths - Lấy tên thư mục cuối cùng`}),`
`,c.jsx(t.h1,{id:`getnamedirbypaths`,children:c.jsx(t.code,{children:`getNameDirByPaths`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`getNameDirByPaths`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Hàm trả về tên của thư mục cuối cùng từ mảng các đoạn đường dẫn được cung cấp.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paths: PropertiesFilePath`}),` — một mảng các đoạn đường dẫn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — tên của thư mục cuối cùng.`]}),`
`,c.jsx(t.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm kết hợp các đoạn đường dẫn được cung cấp bằng cách sử dụng `,c.jsx(t.code,{children:`PropertiesFile.joinPath`}),`, sau đó chia chúng lại thành các đoạn thư mục bằng cách sử dụng `,c.jsx(t.code,{children:`PropertiesFile.splitForDir`}),` và trả về phần tử cuối cùng của mảng kết quả.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`getNameDirByPaths(['src', 'components', 'button']) // 'button'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};