import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToRemove - Bộ dọn dẹp thuộc tính được chỉ định xóa`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoremove`,children:`Lớp PropertiesToRemove`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToRemove`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToRemove`}),` loại bỏ các nút và thuộc tính khỏi cây token thiết kế được đánh dấu rõ ràng bằng chỉ thị `,c.jsx(t.code,{children:`remove`}),`. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cắt tỉa thuộc tính mục tiêu`}),` — Xác định và xóa các thuộc tính được cắm cờ `,c.jsx(t.code,{children:`PropertyKey.remove`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cảnh báo nhà phát triển`}),` — Ghi nhật ký cảnh báo chứa các đường dẫn của phần tử bị xóa ra bảng điều khiển terminal để theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu bản đồ cấu hình đã cập nhật vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`007-02-remove`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToRemove(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để quét cây, xóa các nút thuộc tính phù hợp khỏi các đối tượng giá trị cha của chúng, và ghi nhật ký cảnh báo.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};