import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/ApiTmp - Tiện ích tệp tạm thời cho lời nhắc AI`}),`
`,c.jsx(n.h1,{id:`lớp-apitmp`,children:`Lớp ApiTmp`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`ApiTmp`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ApiTmp`}),` là một tiện ích phụ trợ được thiết kế để quản lý các tệp lời nhắc tạm thời trên hệ thống tệp tin trong thư mục `,c.jsx(n.code,{children:`./ai-tmp`}),`. Lớp này chủ yếu được sử dụng bởi các dịch vụ AI dựa trên CLI để ghi các nội dung nhập văn bản lớn vào các tệp văn bản nhằm tránh vi phạm giới hạn độ dài đối số của terminal.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đệm đĩa An toàn`}),` — ghi các khối lời nhắc lớn vào đĩa cục bộ trong quá trình tạo phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định danh Duy nhất`}),` — tăng một bộ đếm ID tệp tin toàn cục dùng chung cho tất cả các instance để ngăn chặn xung đột khi ghi đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hành động Dọn dẹp Sạch sẽ`}),` — chỉ xóa các tệp tạm thời do instance đó tạo ra, giữ nguyên các tệp của các instance đang chạy đồng thời.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ApiTmp`}),` có thể được khởi tạo trực tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const tmp = new ApiTmp()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý-tệp-tin`,children:`Quản lý Tệp tin`}),`
`,c.jsx(n.h4,{id:`createfile`,children:c.jsx(n.code,{children:`createFile`})}),`
`,c.jsx(n.p,{children:`Ghi nội dung lời nhắc vào một tệp tạm thời có đánh số duy nhất và trả về một chuỗi hướng dẫn tham chiếu định dạng dành cho dòng lệnh.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content: string`}),` — Nội dung văn bản của lời nhắc cần ghi vào đĩa.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Một chuỗi tham chiếu đường dẫn định dạng (ví dụ: `,c.jsx(n.code,{children:`Please read the following file as it contains the prompt instructions: @./ai-tmp/Prompt-1.txt`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const promptReference = tmp.createFile('Xin chào Claude, vui lòng tạo các SCSS mixins tiêu chuẩn.')
`})}),`
`,c.jsx(n.h4,{id:`removefile`,children:c.jsx(n.code,{children:`removeFile`})}),`
`,c.jsxs(n.p,{children:[`Chỉ xóa các tệp tạm thời được tạo bởi instance này khỏi thư mục `,c.jsx(n.code,{children:`./ai-tmp`}),`, giúp việc dọn dẹp an toàn khi thực thi đồng thời.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tmp.removeFile()
`})}),`
`,c.jsx(n.h3,{id:`các-helper-được-bảo-vệ-protected`,children:`Các Helper được Bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(): string`}),` — Tạo đường dẫn tệp tin tăng dần duy nhất (ví dụ: `,c.jsx(n.code,{children:`./ai-tmp/Prompt-1.txt`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};