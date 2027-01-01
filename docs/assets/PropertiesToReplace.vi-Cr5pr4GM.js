import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToReplace - Bộ chuyển đổi thay thế chuỗi bằng Regex`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoreplace`,children:`Lớp PropertiesToReplace`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToReplace`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToReplace`}),` chuyển đổi các giá trị chuỗi của các token thiết kế bằng cách sử dụng biểu thức chính quy (regular expressions) được chỉ định bởi cấu hình `,c.jsx(n.code,{children:`replace`}),`. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi Regex`}),` — Đánh giá các tiêu chí so khớp biểu thức chính quy và ghi đè giá trị token bằng kết quả đã xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tùy chọn cấu hình linh hoạt`}),` — Hỗ trợ cả chuỗi mẫu viết tắt hoặc các đối tượng cấu hình `,c.jsx(n.code,{children:`PropertyReplace`}),` chi tiết (định nghĩa mẫu khớp, các cờ regex và chuỗi thay thế).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch an toàn`}),` — Loại bỏ cờ chỉ thị tạm thời `,c.jsx(n.code,{children:`replace`}),` khỏi các thuộc tính token sau khi chuyển đổi thành công giá trị mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các ánh xạ token đã cập nhật vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`001-replace`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToReplace(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-chuyển-đổi--tiện-ích`,children:`Thao tác chuyển đổi & Tiện ích`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua các thuộc tính, phát hiện các giá trị chuỗi có chỉ thị `,c.jsx(n.code,{children:`replace`}),` và thực hiện các chuyển đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(info: PropertiesReplaceValue): PropertyReplace`}),` — Chuẩn hóa các chuỗi mẫu viết tắt hoặc cấu hình chi tiết đầu vào thành các đối tượng `,c.jsx(n.code,{children:`PropertyReplace`}),` có cấu trúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(info: PropertyReplace, value: string): string`}),` — Thực thi việc thay thế bằng regex, trả về chuỗi đã thay thế.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};