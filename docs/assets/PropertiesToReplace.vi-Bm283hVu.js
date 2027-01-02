import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToReplace - Bộ chuyển đổi thay thế chuỗi bằng Regex`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoreplace`,children:`Lớp PropertiesToReplace`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToReplace`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToReplace`}),` chuyển đổi các giá trị chuỗi của các token thiết kế bằng cách sử dụng biểu thức chính quy (regular expressions) được chỉ định bởi cấu hình `,c.jsx(t.code,{children:`replace`}),`. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi Regex`}),` — Đánh giá các tiêu chí so khớp biểu thức chính quy và ghi đè giá trị token bằng kết quả đã xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tùy chọn cấu hình linh hoạt`}),` — Hỗ trợ cả chuỗi mẫu viết tắt hoặc các đối tượng cấu hình `,c.jsx(t.code,{children:`PropertyReplace`}),` chi tiết (định nghĩa mẫu khớp, các cờ regex và chuỗi thay thế).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm sạch an toàn`}),` — Loại bỏ cờ chỉ thị tạm thời `,c.jsx(t.code,{children:`replace`}),` khỏi các thuộc tính token sau khi chuyển đổi thành công giá trị mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu các ánh xạ token đã cập nhật vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`001-replace`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToReplace(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-chuyển-đổi--tiện-ích`,children:`Thao tác chuyển đổi & Tiện ích`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua các thuộc tính, phát hiện các giá trị chuỗi có chỉ thị `,c.jsx(t.code,{children:`replace`}),` và thực hiện các chuyển đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(info: PropertiesReplaceValue): PropertyReplace`}),` — Chuẩn hóa các chuỗi mẫu viết tắt hoặc cấu hình chi tiết đầu vào thành các đối tượng `,c.jsx(t.code,{children:`PropertyReplace`}),` có cấu trúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(info: PropertyReplace, value: string): string`}),` — Thực thi việc thay thế bằng regex, trả về chuỗi đã thay thế.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};