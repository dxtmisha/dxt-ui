import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/StylesToAbstract - Lớp cơ sở để chuyển đổi Style`}),`
`,c.jsx(n.h1,{id:`lớp-stylestoabstract`,children:`Lớp StylesToAbstract`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`StylesToAbstract`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`StylesToAbstract`}),` đóng vai trò là nền tảng cho tất cả các cơ chế chuyển đổi style. Nó cung cấp một giao diện tiêu chuẩn hóa và một bộ các phương thức hỗ trợ để dịch các thuộc tính thiết kế sang các cấu trúc tương thích với CSS.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Luồng xử lý tiêu chuẩn hóa`}),` — Đảm bảo tất cả các lớp con đều tuân theo cùng một quy trình xử lý: `,c.jsx(n.code,{children:`make`}),` → `,c.jsx(n.code,{children:`treatment`}),` → `,c.jsx(n.code,{children:`addSpace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý ngữ cảnh thuộc tính`}),` — Tự động quản lý thuộc tính thiết kế hiện tại, mức độ thụt lề và vị trí trong cây thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ủy quyền nội dung linh hoạt`}),` — Hỗ trợ xử lý thuộc tính đệ quy thông qua các hàm có thể gọi (callables).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải đường dẫn và tên`}),` — Các trình hỗ trợ tích hợp để trích xuất và chuẩn hóa tên thuộc tính và giá trị CSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Là một lớp trừu tượng (abstract class), `,c.jsx(n.code,{children:`StylesToAbstract`}),` không thể được khởi tạo trực tiếp. Nó phục vụ như một lớp cơ sở cho các trình chuyển đổi style cụ thể.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — nhánh hiện tại của cây thuộc tính đang được xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — chuỗi thụt lề (ví dụ: `,c.jsx(n.code,{children:`"  "`}),` hoặc `,c.jsx(n.code,{children:`"\\t"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — một hàm có thể gọi được sử dụng để xử lý các thuộc tính con (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — cho biết đây có phải là phần tử đầu tiên trong danh sách/cấp độ cây hiện tại hay không (tùy chọn, mặc định: `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Ví dụ: Tạo một triển khai cụ thể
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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Điểm bắt đầu chính. Điều phối việc chuyển đổi và thêm thụt lề cần thiết vào mỗi dòng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-trừu-tượng`,children:`Phương thức trừu tượng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`treatment(): string[]`}),` — Xác định logic chuyển đổi cụ thể để dịch dữ liệu thuộc tính sang cấu trúc style. Các lớp con phải triển khai phương thức này.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};