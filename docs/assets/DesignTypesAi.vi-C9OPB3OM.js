import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesAi - Client AI cấp thấp để tạo kiểu`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesai`,children:`Lớp DesignTypesAi`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypesAi`}),` được thiết kế để tương tác cấp thấp với các mô hình AI trong quá trình tạo và tối ưu hóa kiểu TypeScript, quản lý đường dẫn thư mục và thực thi các prompt độc lập.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngữ cảnh prompt độc lập`}),` — Thiết lập các chỉ thị nghiêm ngặt ngăn chặn lịch sử hội thoại trước đó làm ảnh hưởng đến kết quả sinh kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ ngữ cảnh mã bổ sung`}),` — Cung cấp mã JavaScript nguồn làm tài liệu tham khảo mà không để lộ các thực thể không được export vào đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích cú pháp JSON`}),` — Phương thức `,c.jsx(n.code,{children:`toAiJson`}),` tự động làm sạch khối mã markdown và phân tích cú pháp phản hồi JSON có cấu trúc từ LLM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định ngữ cảnh dự án`}),` — Trích xuất và lưu trữ tên dự án từ `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`'ai-types-temp'`}),`)`]}),` Đường dẫn thư mục chứa các tệp khai báo kiểu.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('ai-types-temp')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`isfilefile-string-boolean`,children:c.jsx(n.code,{children:`isFile(file: string): boolean`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem tệp có phải là tệp khai báo (.d.ts) hợp lệ hay không.`}),`
`,c.jsx(n.h3,{id:`isfilejsfile-string-boolean`,children:c.jsx(n.code,{children:`isFileJs(file: string): boolean`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem tệp có phải là tệp JavaScript (.js) hợp lệ hay không.`}),`
`,c.jsx(n.h3,{id:`getmd5content-string-string`,children:c.jsx(n.code,{children:`getMd5(content: string): string`})}),`
`,c.jsx(n.p,{children:`Tạo mã băm MD5 cho nội dung văn bản được cung cấp.`}),`
`,c.jsx(n.h3,{id:`getdirarray-string`,children:c.jsx(n.code,{children:`getDirArray(): string[]`})}),`
`,c.jsx(n.p,{children:`Trả về mảng các phân đoạn đường dẫn đến thư mục mục tiêu.`}),`
`,c.jsx(n.h3,{id:`getprojectname-string`,children:c.jsx(n.code,{children:`getProjectName(): string`})}),`
`,c.jsxs(n.p,{children:[`Trả về tên dự án hiện tại từ `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.h3,{id:`toaicontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(n.code,{children:`toAi(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsx(n.p,{children:`Gửi nội dung và prompt đến nhà cung cấp AI và trả về phản hồi chuỗi được tạo.`}),`
`,c.jsx(n.h3,{id:`toaicodecontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(n.code,{children:`toAiCode(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsxs(n.p,{children:[`Gửi nội dung đến AI thông qua `,c.jsx(n.code,{children:`toAi`}),` và làm sạch các khối mã markdown (`,c.jsx(n.code,{children:`typescript, `}),`ts, v.v.) khỏi kết quả trả về.`]}),`
`,c.jsx(n.h3,{id:`toaijsontcontent-string-prompt-string-code-string-promiset--undefined`,children:c.jsx(n.code,{children:`toAiJson<T>(content: string, prompt: string, code?: string): Promise<T | undefined>`})}),`
`,c.jsxs(n.p,{children:[`Gửi yêu cầu đến AI và phân tích phản hồi nhận được thành một đối tượng định kiểu `,c.jsx(n.code,{children:`T`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompt = 'Tối ưu hóa các kiểu bằng cách loại bỏ các interface nội bộ'
const result = await ai.toAi(dtsContent, prompt, jsCode)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};