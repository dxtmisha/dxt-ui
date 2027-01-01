import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToRemove - Bộ dọn dẹp thuộc tính được chỉ định xóa`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoremove`,children:`Lớp PropertiesToRemove`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToRemove`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToRemove`}),` loại bỏ các nút và thuộc tính khỏi cây token thiết kế được đánh dấu rõ ràng bằng chỉ thị `,c.jsx(n.code,{children:`remove`}),`. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cắt tỉa thuộc tính mục tiêu`}),` — Xác định và xóa các thuộc tính được cắm cờ `,c.jsx(n.code,{children:`PropertyKey.remove`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cảnh báo nhà phát triển`}),` — Ghi nhật ký cảnh báo chứa các đường dẫn của phần tử bị xóa ra bảng điều khiển terminal để theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu bản đồ cấu hình đã cập nhật vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`007-02-remove`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToRemove(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để quét cây, xóa các nút thuộc tính phù hợp khỏi các đối tượng giá trị cha của chúng, và ghi nhật ký cảnh báo.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};