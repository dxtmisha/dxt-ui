import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeCliLite - Lớp Claude CLI Rút gọn`}),`
`,c.jsx(t.h1,{id:`lớp-aiclaudeclilite`,children:`Lớp AiClaudeCliLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` là một triển khai gọn nhẹ của `,c.jsx(t.code,{children:`AiAbstract`}),` tương tác với công cụ Claude CLI chính thức bằng cách thực thi trực tiếp mà không qua shell hệ thống. Nó quản lý các tệp lời nhắc tạm thời bằng cách sử dụng `,c.jsx(t.code,{children:`ApiTmp`}),` nhằm vượt qua giới hạn độ dài đối số của terminal.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi CLI Trực tiếp`}),` — tận dụng `,c.jsx(t.code,{children:`execFile`}),` (`,c.jsx(t.code,{children:`node:child_process`}),`) để gọi trực tiếp CLI `,c.jsx(t.code,{children:`claude`}),` mà không qua shell hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến Tệp Tạm thời`}),` — sử dụng `,c.jsx(t.code,{children:`ApiTmp`}),` để ghi các lời nhắc/nội dung dài vào các tệp `,c.jsx(t.code,{children:`.txt`}),` cục bộ, định dạng tham chiếu tới chúng bằng ký tự `,c.jsx(t.code,{children:`@`}),` để đảm bảo thực thi đáng tin cậy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn Lời nhắc`}),` — truyền lời nhắc dưới dạng mảng đối số không qua shell interpolation, loại bỏ rủi ro tiêm lệnh, và thực thi định dạng phản hồi nghiêm ngặt (ví dụ: `,c.jsx(t.code,{children:`Output strictly the code/answer. No preamble, no chatter, no reasoning`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp Tài nguyên`}),` — tự động xóa tất cả các thư mục và tệp tạm thời khi hoàn thành phản hồi hoặc xảy ra lỗi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeCliLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API key cho dịch vụ Anthropic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Định danh mô hình ban đầu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeCliLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(t.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Thiết lập `,c.jsx(t.code,{children:`this.ai`}),` thành một đối tượng trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Trả về một mảng trống `,c.jsx(t.code,{children:`[]`}),` (xử lý hình ảnh bị bỏ qua đối với thực thi CLI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Chuyển đổi nội dung `,c.jsx(t.code,{children:`contents`}),` đã tích lũy thành các tệp tạm thời bằng cách sử dụng `,c.jsx(t.code,{children:`ApiTmp.createFile`}),` và trả về các đường dẫn định dạng của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Liên kết tất cả các tệp tạm thời, xây dựng danh sách đối số, chạy CLI trực tiếp không qua shell và dọn dẹp tài nguyên.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};