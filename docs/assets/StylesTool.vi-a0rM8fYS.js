import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/StylesTool - Tiện ích xử lý Style`}),`
`,c.jsx(t.h1,{id:`lớp-stylestool`,children:`Lớp StylesTool`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`StylesTool`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`StylesTool`}),` là một container tiện ích tĩnh cấp cao cung cấp các chức năng thiết yếu cho quy trình tạo style của hệ thống thiết kế. Nó đóng gói logic quản lý thư mục, kiểm soát thụt lề, xây dựng các chỉ thị SCSS và các chuyển đổi tương thích với Sass.`]}),`
`,c.jsxs(t.p,{children:[`Bằng cách tập trung các thao tác chuỗi cấp thấp và tra cứu đường dẫn này, nó đảm bảo tính nhất quán trên tất cả các trình chuyển đổi `,c.jsx(t.code,{children:`StylesTo*`}),` và các lớp tạo mã.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm soát thụt lề`}),` — cung cấp một đơn vị thụt lề chuẩn 2 khoảng trắng và các phương thức để mở rộng nó dựa trên mức độ lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình dựng chỉ thị`}),` — tiêu chuẩn hóa cú pháp cho các câu lệnh SCSS `,c.jsx(t.code,{children:`@use`}),`, `,c.jsx(t.code,{children:`@import`}),`, và `,c.jsx(t.code,{children:`@forward`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định đường dẫn`}),` — tích hợp với cấu hình toàn cục để xác định đích đầu ra cho các tệp được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính tương thích với Sass`}),` — xử lý các chuyển đổi tự động của cú pháp hàm CSS tùy chỉnh thành nội suy an toàn trong Sass.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng dọc`}),` — quản lý việc kết hợp các dòng với ký tự CRLF nhất quán để tương thích giữa Windows/UNIX.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-về-tệp-và-thư-mục`,children:`Các phương thức về Tệp và Thư mục`}),`
`,c.jsx(t.h3,{id:`getdir`,children:c.jsx(t.code,{children:`getDir`})}),`
`,c.jsx(t.p,{children:`Xác định cấu trúc thư mục đích để lưu trữ các tệp style được tạo. Nó kết hợp thư mục style cốt lõi với tên dự án cụ thể được định nghĩa trong cấu hình thuộc tính.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string[]`}),` — Một mảng đại diện cho các phân đoạn đường dẫn của thư mục đích.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-về-thụt-lề-và-khoảng-cách`,children:`Các phương thức về Thụt lề và Khoảng cách`}),`
`,c.jsx(t.h3,{id:`getspace`,children:c.jsx(t.code,{children:`getSpace`})}),`
`,c.jsx(t.p,{children:`Lấy đơn vị thụt lề cơ sở được sử dụng trong toàn bộ các tệp style được tạo của dự án.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Trả về một chuỗi bao gồm 2 khoảng trắng (`,c.jsx(t.code,{children:`  `}),`).`]}),`
`,c.jsx(t.h3,{id:`addspace`,children:c.jsx(t.code,{children:`addSpace`})}),`
`,c.jsx(t.p,{children:`Tạo một chuỗi thụt lề dựa trên mức độ lồng nhau được chỉ định. Điều này được sử dụng để căn chỉnh các khối mã bên trong các cấu trúc lồng nhau như media queries hoặc các khối selector.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`level: number`}),` — Mức độ lồng nhau mong muốn (0 cho không thụt lề, 1 cho 2 khoảng trắng, 2 cho 4 khoảng trắng, v.v.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chuỗi thụt lề kết quả.`]}),`
`,c.jsx(t.h3,{id:`increasespace`,children:c.jsx(t.code,{children:`increaseSpace`})}),`
`,c.jsx(t.p,{children:`Thêm một cấp thụt lề bổ sung (2 khoảng trắng) vào một chuỗi khoảng trắng hiện có. Điều này hữu ích trong quá trình duyệt cây đệ quy nơi độ sâu tăng dần.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — Chuỗi thụt lề hiện tại cần được mở rộng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chuỗi thụt lề đã được cập nhật với một cấp bổ sung.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-chỉ-thị-scss`,children:`Các phương thức chỉ thị SCSS`}),`
`,c.jsx(t.h3,{id:`addimport`,children:c.jsx(t.code,{children:`addImport`})}),`
`,c.jsxs(t.p,{children:[`Xây dựng một chỉ thị SCSS `,c.jsx(t.code,{children:`@import`}),` tiêu chuẩn cho một đường dẫn tệp nhất định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn tệp cần được import.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chỉ thị đã định dạng (ví dụ: `,c.jsx(t.code,{children:`@import "path/to/file";`}),`).`]}),`
`,c.jsx(t.h3,{id:`adduse`,children:c.jsx(t.code,{children:`addUse`})}),`
`,c.jsxs(t.p,{children:[`Xây dựng một chỉ thị SCSS `,c.jsx(t.code,{children:`@use`}),` hiện đại, đây là cách được khuyến nghị để tải các member function, mixin và biến trong Sass hiện đại.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn module cần được sử dụng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chỉ thị đã định dạng (ví dụ: `,c.jsx(t.code,{children:`@use "path/to/module";`}),`).`]}),`
`,c.jsx(t.h3,{id:`addforward`,children:c.jsx(t.code,{children:`addForward`})}),`
`,c.jsxs(t.p,{children:[`Xây dựng một chỉ thị SCSS `,c.jsx(t.code,{children:`@forward`}),`. Điều này thường được sử dụng trong các tệp index để công khai các thành viên của một sub-module cho người dùng của package.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn module cần được chuyển tiếp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chỉ thị đã định dạng (ví dụ: `,c.jsx(t.code,{children:`@forward "path/to/module";`}),`).`]}),`
`,c.jsx(t.h3,{id:`addimportproperties`,children:c.jsx(t.code,{children:`addImportProperties`})}),`
`,c.jsxs(t.p,{children:[`Tạo một chỉ thị `,c.jsx(t.code,{children:`@use`}),` chuyên biệt cho thư viện cốt lõi `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`, đặt bí danh cho nó là `,c.jsx(t.code,{children:`ui`}),` để sử dụng trong các khối thuộc tính được tạo.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Luôn trả về `,c.jsx(t.code,{children:`'@use "@dxtmisha/styles" as ui;'`}),`.`]}),`
`,c.jsx(t.h2,{id:`định-dạng-và-tiện-ích`,children:`Định dạng và Tiện ích`}),`
`,c.jsx(t.h3,{id:`join`,children:c.jsx(t.code,{children:`join`})}),`
`,c.jsxs(t.p,{children:[`Kết hợp một mảng các dòng mã được tạo thành một chuỗi văn bản duy nhất đã được định dạng. Nó sử dụng CRLF (`,c.jsx(t.code,{children:`\\r\\n`}),`) làm bộ phân tách dòng để đảm bảo định dạng nhất quán trên các môi trường.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — Một mảng các chuỗi đại diện cho từng dòng mã riêng lẻ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chuỗi văn bản nhiều dòng kết quả.`]}),`
`,c.jsx(t.h3,{id:`tofunctioncss`,children:c.jsx(t.code,{children:`toFunctionCss`})}),`
`,c.jsxs(t.p,{children:[`Một tiện ích an toàn chuyển đổi các lời gọi `,c.jsx(t.code,{children:`@function`}),` tùy chỉnh bên trong các giá trị thuộc tính CSS thành cú pháp nội suy của Sass (`,c.jsx(t.code,{children:`#{...}`}),`). Điều này ngăn chặn các lỗi biên dịch Sass khi các hàm tùy chỉnh được sử dụng trong các ngữ cảnh yêu cầu đầu ra CSS thô.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Chuỗi giá trị thuộc tính CSS chứa các lời gọi hàm tùy chỉnh tiềm năng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chuỗi đã được chuyển đổi với các lời gọi hàm được nội suy.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Lấy một mức thụt lề
const indent = StylesTool.addSpace(2) // "    "

// 2. Tạo một SCSS import
const importLine = StylesTool.addImport('../tokens/colors')

// 3. Chuyển đổi một lời gọi hàm tùy chỉnh
const safeValue = StylesTool.toFunctionCss('@getOpacity(0.5)') // "#{getOpacity(0.5)}"

// 4. Kết hợp các dòng
const fileContent = StylesTool.join([
  StylesTool.addImportProperties(),
  importLine,
  \`.element {\`,
  \`\${indent}color: red;\`,
  \`}\`
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};