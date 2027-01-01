import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeCliLite - Lớp Claude CLI Rút gọn`}),`
`,c.jsx(n.h1,{id:`lớp-aiclaudeclilite`,children:`Lớp AiClaudeCliLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` là một triển khai gọn nhẹ của `,c.jsx(n.code,{children:`AiAbstract`}),` tương tác với công cụ Claude CLI chính thức bằng cách thực thi trực tiếp mà không qua shell hệ thống. Nó quản lý các tệp lời nhắc tạm thời bằng cách sử dụng `,c.jsx(n.code,{children:`ApiTmp`}),` nhằm vượt qua giới hạn độ dài đối số của terminal.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi CLI Trực tiếp`}),` — tận dụng `,c.jsx(n.code,{children:`execFile`}),` (`,c.jsx(n.code,{children:`node:child_process`}),`) để gọi trực tiếp CLI `,c.jsx(n.code,{children:`claude`}),` mà không qua shell hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến Tệp Tạm thời`}),` — sử dụng `,c.jsx(n.code,{children:`ApiTmp`}),` để ghi các lời nhắc/nội dung dài vào các tệp `,c.jsx(n.code,{children:`.txt`}),` cục bộ, định dạng tham chiếu tới chúng bằng ký tự `,c.jsx(n.code,{children:`@`}),` để đảm bảo thực thi đáng tin cậy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn Lời nhắc`}),` — truyền lời nhắc dưới dạng mảng đối số không qua shell interpolation, loại bỏ rủi ro tiêm lệnh, và thực thi định dạng phản hồi nghiêm ngặt (ví dụ: `,c.jsx(n.code,{children:`Output strictly the code/answer. No preamble, no chatter, no reasoning`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp Tài nguyên`}),` — tự động xóa tất cả các thư mục và tệp tạm thời khi hoàn thành phản hồi hoặc xảy ra lỗi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeCliLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API key cho dịch vụ Anthropic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Định danh mô hình ban đầu.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeCliLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(n.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Thiết lập `,c.jsx(n.code,{children:`this.ai`}),` thành một đối tượng trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Trả về một mảng trống `,c.jsx(n.code,{children:`[]`}),` (xử lý hình ảnh bị bỏ qua đối với thực thi CLI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Chuyển đổi nội dung `,c.jsx(n.code,{children:`contents`}),` đã tích lũy thành các tệp tạm thời bằng cách sử dụng `,c.jsx(n.code,{children:`ApiTmp.createFile`}),` và trả về các đường dẫn định dạng của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Liên kết tất cả các tệp tạm thời, xây dựng danh sách đối số, chạy CLI trực tiếp không qua shell và dọn dẹp tài nguyên.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};