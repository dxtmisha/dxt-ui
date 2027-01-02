import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesAi - Client AI cấp thấp để tạo kiểu`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesai`,children:`Lớp DesignTypesAi`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesAi`}),` được thiết kế để tương tác cấp thấp với các mô hình AI trong quá trình tạo và tối ưu hóa kiểu TypeScript, quản lý đường dẫn thư mục và thực thi các prompt độc lập.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngữ cảnh prompt độc lập`}),` — Thiết lập các chỉ thị nghiêm ngặt ngăn chặn lịch sử hội thoại trước đó làm ảnh hưởng đến kết quả sinh kiểu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ ngữ cảnh mã bổ sung`}),` — Cung cấp mã JavaScript nguồn làm tài liệu tham khảo mà không để lộ các thực thể không được export vào đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích cú pháp JSON`}),` — Phương thức `,c.jsx(t.code,{children:`toAiJson`}),` tự động làm sạch khối mã markdown và phân tích cú pháp phản hồi JSON có cấu trúc từ LLM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định ngữ cảnh dự án`}),` — Trích xuất và lưu trữ tên dự án từ `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`'ai-types-temp'`}),`)`]}),` Đường dẫn thư mục chứa các tệp khai báo kiểu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('ai-types-temp')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`isfilefile-string-boolean`,children:c.jsx(t.code,{children:`isFile(file: string): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem tệp có phải là tệp khai báo (.d.ts) hợp lệ hay không.`}),`
`,c.jsx(t.h3,{id:`isfilejsfile-string-boolean`,children:c.jsx(t.code,{children:`isFileJs(file: string): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem tệp có phải là tệp JavaScript (.js) hợp lệ hay không.`}),`
`,c.jsx(t.h3,{id:`getmd5content-string-string`,children:c.jsx(t.code,{children:`getMd5(content: string): string`})}),`
`,c.jsx(t.p,{children:`Tạo mã băm MD5 cho nội dung văn bản được cung cấp.`}),`
`,c.jsx(t.h3,{id:`getdirarray-string`,children:c.jsx(t.code,{children:`getDirArray(): string[]`})}),`
`,c.jsx(t.p,{children:`Trả về mảng các phân đoạn đường dẫn đến thư mục mục tiêu.`}),`
`,c.jsx(t.h3,{id:`getprojectname-string`,children:c.jsx(t.code,{children:`getProjectName(): string`})}),`
`,c.jsxs(t.p,{children:[`Trả về tên dự án hiện tại từ `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`toaicontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(t.code,{children:`toAi(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsx(t.p,{children:`Gửi nội dung và prompt đến nhà cung cấp AI và trả về phản hồi chuỗi được tạo.`}),`
`,c.jsx(t.h3,{id:`toaicodecontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(t.code,{children:`toAiCode(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsxs(t.p,{children:[`Gửi nội dung đến AI thông qua `,c.jsx(t.code,{children:`toAi`}),` và làm sạch các khối mã markdown (`,c.jsx(t.code,{children:`typescript, `}),`ts, v.v.) khỏi kết quả trả về.`]}),`
`,c.jsx(t.h3,{id:`toaijsontcontent-string-prompt-string-code-string-promiset--undefined`,children:c.jsx(t.code,{children:`toAiJson<T>(content: string, prompt: string, code?: string): Promise<T | undefined>`})}),`
`,c.jsxs(t.p,{children:[`Gửi yêu cầu đến AI và phân tích phản hồi nhận được thành một đối tượng định kiểu `,c.jsx(t.code,{children:`T`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompt = 'Tối ưu hóa các kiểu bằng cách loại bỏ các interface nội bộ'
const result = await ai.toAi(dtsContent, prompt, jsCode)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};