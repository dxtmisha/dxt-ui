import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesDescription - Trình tạo mô tả gói cho AI`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesdescription`,children:`Lớp DesignTypesDescription`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypesDescription`}),` chịu trách nhiệm tự động tạo, định dạng và lưu tệp mô tả gói (`,c.jsx(n.code,{children:`ai-description.md`}),`), bao gồm các khả năng cốt lõi, điều kiện kích hoạt việc nghiên cứu kiểu và các quy tắc dành cho trợ lý AI.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích API tự động`}),` — Phân tích các tệp khai báo kiểu TypeScript và mã JavaScript để tạo bản tóm tắt gói có độ chính xác cao.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp prompt và quy tắc`}),` — Kết hợp mô tả kỹ thuật với danh sách các prompt chuyên biệt được quản lý bởi `,c.jsx(n.code,{children:`DesignTypesPrompts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng đầu ra súc tích`}),` — Tạo cấu trúc nghiêm ngặt: mục đích cốt lõi, điều kiện kích hoạt đọc `,c.jsx(n.code,{children:`ai-types.md`}),` và danh sách các khả năng chính (1–3 từ mỗi mục).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ tệp cấu hình`}),` — Ghi kết quả vào tệp `,c.jsx(n.code,{children:`ai-description.md`}),` ở thư mục gốc của gói và lưu bản sao vào bộ nhớ đệm `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — Đối tượng client AI để thực hiện các yêu cầu sinh mã.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeTypes: DesignTypesMake`}),` — Trình tạo kiểu để truy cập định nghĩa kiểu và mã nguồn JS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompts: DesignTypesPrompts`}),` — Trình quản lý prompt để tích hợp quy tắc dự án.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesMake,
  DesignTypesPrompts,
  DesignTypesDescription
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
const prompts = new DesignTypesPrompts('ai-resources', ai)
const desc = new DesignTypesDescription(ai, makeTypes, prompts)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`is-boolean`,children:c.jsx(n.code,{children:`is(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem tệp `,c.jsx(n.code,{children:`ai-description.md`}),` có tồn tại trong dự án hay không.`]}),`
`,c.jsx(n.h3,{id:`iscache-boolean`,children:c.jsx(n.code,{children:`isCache(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem tệp `,c.jsx(n.code,{children:`ai-description.md`}),` đã được lưu trong bộ nhớ đệm `,c.jsx(n.code,{children:`ai-types-list`}),` hay chưa.`]}),`
`,c.jsx(n.h3,{id:`getfulldescription-string`,children:c.jsx(n.code,{children:`getFullDescription(): string`})}),`
`,c.jsx(n.p,{children:`Trả về chuỗi nội dung mô tả đầy đủ đã được tạo.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Thực thi quy trình tạo mô tả qua AI, lưu tệp `,c.jsx(n.code,{children:`ai-description.md`}),` và cập nhật bộ nhớ đệm trong `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`,c.jsx(n.h3,{id:`makesave-this`,children:c.jsx(n.code,{children:`makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Khôi phục `,c.jsx(n.code,{children:`ai-description.md`}),` từ bộ nhớ đệm `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` mà không cần gọi AI.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const desc = new DesignTypesDescription(ai, makeTypes, prompts)
await desc.make()

console.log(desc.getFullDescription())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};