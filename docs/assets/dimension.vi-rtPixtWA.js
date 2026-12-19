import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/dimension - Kích thước và tỷ lệ`}),`
`,c.jsx(n.h1,{id:`hệ-thống-kích-thước`,children:`Hệ thống kích thước`}),`
`,c.jsx(n.p,{children:`Thư viện cung cấp các mixin và function để quản lý kích thước, tỷ lệ và tỷ lệ khung hình sử dụng các biến CSS.`}),`
`,c.jsx(n.h2,{id:`các-function`,children:`Các Function`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWidthByRatio($value: String): String`}),` — Trả về chiều rộng từ chuỗi tỷ lệ khung hình (ví dụ: '16/9' -> 16).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHeightByRatio($value: String): String`}),` — Trả về chiều cao từ chuỗi tỷ lệ khung hình.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-mixin`,children:`Các Mixin`}),`
`,c.jsx(n.h3,{id:`kích-thước-cơ-bản`,children:`Kích thước cơ bản`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width($value: String | Number)`}),` — Thiết lập thuộc tính `,c.jsx(n.code,{children:`width`}),` và biến `,c.jsx(n.code,{children:`--sys-width`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height($value: String | Number)`}),` — Thiết lập thuộc tính `,c.jsx(n.code,{children:`height`}),` và biến `,c.jsx(n.code,{children:`--sys-height`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`widthBasis($value: String | Number)`}),` — Thiết lập `,c.jsx(n.code,{children:`width`}),`, `,c.jsx(n.code,{children:`flex-basis`}),`, và giới hạn `,c.jsx(n.code,{children:`max-width`}),` thành 100%.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`heightBasis($value: String | Number)`}),` — Thiết lập `,c.jsx(n.code,{children:`height`}),`, `,c.jsx(n.code,{children:`flex-basis`}),`, và giới hạn `,c.jsx(n.code,{children:`max-height`}),` thành 100%.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kích-thước-đáp-ứng-viewport`,children:`Kích thước đáp ứng (Viewport)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`widthDevice($value: String | Number)`}),` — Thiết lập chiều rộng theo đơn vị viewport động (`,c.jsx(n.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`heightDevice($value: String | Number)`}),` — Thiết lập chiều cao theo đơn vị viewport động (`,c.jsx(n.code,{children:`dvh`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxWidthDevice($value: String | Number)`}),` — Thiết lập `,c.jsx(n.code,{children:`max-width`}),` theo đơn vị viewport động (`,c.jsx(n.code,{children:`dvw`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxHeightDevice($value: String | Number)`}),` — Thiết lập `,c.jsx(n.code,{children:`max-height`}),` theo đơn vị viewport động (`,c.jsx(n.code,{children:`dvh`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tỷ-lệ-khung-hình-và-hình-dạng`,children:`Tỷ lệ khung hình và Hình dạng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatio($value: String | Number)`}),` — Thiết lập thuộc tính `,c.jsx(n.code,{children:`aspect-ratio`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatioWidth($value: String | Number)`}),` — Bí danh của mixin `,c.jsx(n.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aspectRatioHeight($value: String | Number)`}),` — Bí danh của mixin `,c.jsx(n.code,{children:`aspectRatio`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squared($value: String | Number)`}),` — Áp dụng `,c.jsx(n.code,{children:`widthBasis`}),` và thiết lập `,c.jsx(n.code,{children:`aspect-ratio: 1/1`}),` để tạo hình vuông.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`circle($value: String | Number)`}),` — Áp dụng mixin `,c.jsx(n.code,{children:`squared`}),` và thiết lập `,c.jsx(n.code,{children:`border-radius: 100%`}),` để tạo hình tròn.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};