import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/dimension - Kích thước và tỷ lệ`}),`
`,c.jsx(t.h1,{id:`hệ-thống-kích-thước`,children:`Hệ thống kích thước`}),`
`,c.jsx(t.p,{children:`Thư viện cung cấp các mixin và function để quản lý kích thước, tỷ lệ và tỷ lệ khung hình sử dụng các biến CSS.`}),`
`,c.jsx(t.h2,{id:`các-function`,children:`Các Function`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWidthByRatio($value: String): String`}),` — Trả về chiều rộng từ chuỗi tỷ lệ khung hình (ví dụ: '16/9' -> 16).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHeightByRatio($value: String): String`}),` — Trả về chiều cao từ chuỗi tỷ lệ khung hình.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-mixin`,children:`Các Mixin`}),`
`,c.jsx(t.h3,{id:`kích-thước-cơ-bản`,children:`Kích thước cơ bản`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width($value: String | Number)`}),` — Thiết lập thuộc tính `,c.jsx(t.code,{children:`width`}),` và biến `,c.jsx(t.code,{children:`--sys-width`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height($value: String | Number)`}),` — Thiết lập thuộc tính `,c.jsx(t.code,{children:`height`}),` và biến `,c.jsx(t.code,{children:`--sys-height`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`widthBasis($value: String | Number)`}),` — Thiết lập `,c.jsx(t.code,{children:`width`}),`, `,c.jsx(t.code,{children:`flex-basis`}),`, và giới hạn `,c.jsx(t.code,{children:`max-width`}),` thành 100%.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`heightBasis($value: String | Number)`}),` — Thiết lập `,c.jsx(t.code,{children:`height`}),`, `,c.jsx(t.code,{children:`flex-basis`}),`, và giới hạn `,c.jsx(t.code,{children:`max-height`}),` thành 100%.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kích-thước-đáp-ứng-viewport`,children:`Kích thước đáp ứng (Viewport)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`widthDevice($value: String | Number)`}),` — Thiết lập chiều rộng theo đơn vị viewport động (`,c.jsx(t.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`heightDevice($value: String | Number)`}),` — Thiết lập chiều cao theo đơn vị viewport động (`,c.jsx(t.code,{children:`dvh`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxWidthDevice($value: String | Number)`}),` — Thiết lập `,c.jsx(t.code,{children:`max-width`}),` theo đơn vị viewport động (`,c.jsx(t.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxHeightDevice($value: String | Number)`}),` — Thiết lập `,c.jsx(t.code,{children:`max-height`}),` theo đơn vị viewport động (`,c.jsx(t.code,{children:`dvh`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tỷ-lệ-khung-hình-và-hình-dạng`,children:`Tỷ lệ khung hình và Hình dạng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatio($value: String | Number)`}),` — Thiết lập thuộc tính `,c.jsx(t.code,{children:`aspect-ratio`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatioWidth($value: String | Number)`}),` — Bí danh của mixin `,c.jsx(t.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aspectRatioHeight($value: String | Number)`}),` — Bí danh của mixin `,c.jsx(t.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`squared($value: String | Number)`}),` — Áp dụng `,c.jsx(t.code,{children:`widthBasis`}),` và thiết lập `,c.jsx(t.code,{children:`aspect-ratio: 1/1`}),` để tạo hình vuông.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`circle($value: String | Number)`}),` — Áp dụng mixin `,c.jsx(t.code,{children:`squared`}),` và thiết lập `,c.jsx(t.code,{children:`border-radius: 100%`}),` để tạo hình tròn.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};