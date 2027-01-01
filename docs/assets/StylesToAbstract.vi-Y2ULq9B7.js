import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/StylesToAbstract - Lớp cơ sở để chuyển đổi Style`}),`
`,c.jsx(t.h1,{id:`lớp-stylestoabstract`,children:`Lớp StylesToAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`StylesToAbstract`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`StylesToAbstract`}),` đóng vai trò là nền tảng cho tất cả các cơ chế chuyển đổi style. Nó cung cấp một giao diện tiêu chuẩn hóa và một bộ các phương thức hỗ trợ để dịch các thuộc tính thiết kế sang các cấu trúc tương thích với CSS.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Luồng xử lý tiêu chuẩn hóa`}),` — Đảm bảo tất cả các lớp con đều tuân theo cùng một quy trình xử lý: `,c.jsx(t.code,{children:`make`}),` → `,c.jsx(t.code,{children:`treatment`}),` → `,c.jsx(t.code,{children:`addSpace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý ngữ cảnh thuộc tính`}),` — Tự động quản lý thuộc tính thiết kế hiện tại, mức độ thụt lề và vị trí trong cây thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền nội dung linh hoạt`}),` — Hỗ trợ xử lý thuộc tính đệ quy thông qua các hàm có thể gọi (callables).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải đường dẫn và tên`}),` — Các trình hỗ trợ tích hợp để trích xuất và chuẩn hóa tên thuộc tính và giá trị CSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Là một lớp trừu tượng (abstract class), `,c.jsx(t.code,{children:`StylesToAbstract`}),` không thể được khởi tạo trực tiếp. Nó phục vụ như một lớp cơ sở cho các trình chuyển đổi style cụ thể.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — nhánh hiện tại của cây thuộc tính đang được xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — chuỗi thụt lề (ví dụ: `,c.jsx(t.code,{children:`"  "`}),` hoặc `,c.jsx(t.code,{children:`"\\t"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — một hàm có thể gọi được sử dụng để xử lý các thuộc tính con (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — cho biết đây có phải là phần tử đầu tiên trong danh sách/cấp độ cây hiện tại hay không (tùy chọn, mặc định: `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Ví dụ: Tạo một triển khai cụ thể
class StylesToCustom extends StylesToAbstract {
  protected treatment(): string[] {
    // Xác định logic chuyển đổi tùy chỉnh tại đây
    return [
      \`\${this.getName()} {\`,
      \`  content: \${this.getValue()};\`,
      '}'
    ]
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Điểm bắt đầu chính. Điều phối việc chuyển đổi và thêm thụt lề cần thiết vào mỗi dòng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-trừu-tượng`,children:`Phương thức trừu tượng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`treatment(): string[]`}),` — Xác định logic chuyển đổi cụ thể để dịch dữ liệu thuộc tính sang cấu trúc style. Các lớp con phải triển khai phương thức này.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};