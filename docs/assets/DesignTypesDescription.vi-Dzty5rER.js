import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesDescription - Trình tạo mô tả gói cho AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesdescription`,children:`Lớp DesignTypesDescription`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesDescription`}),` chịu trách nhiệm tự động tạo, định dạng và lưu tệp mô tả gói (`,c.jsx(t.code,{children:`ai-description.md`}),`), bao gồm các khả năng cốt lõi, điều kiện kích hoạt việc nghiên cứu kiểu và các quy tắc dành cho trợ lý AI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích API tự động`}),` — Phân tích các tệp khai báo kiểu TypeScript và mã JavaScript để tạo bản tóm tắt gói có độ chính xác cao.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp prompt và quy tắc`}),` — Kết hợp mô tả kỹ thuật với danh sách các prompt chuyên biệt được quản lý bởi `,c.jsx(t.code,{children:`DesignTypesPrompts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng đầu ra súc tích`}),` — Tạo cấu trúc nghiêm ngặt: mục đích cốt lõi, điều kiện kích hoạt đọc `,c.jsx(t.code,{children:`ai-types.md`}),` và danh sách các khả năng chính (1–3 từ mỗi mục).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ tệp cấu hình`}),` — Ghi kết quả vào tệp `,c.jsx(t.code,{children:`ai-description.md`}),` ở thư mục gốc của gói và lưu bản sao vào bộ nhớ đệm `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — Đối tượng client AI để thực hiện các yêu cầu sinh mã.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeTypes: DesignTypesMake`}),` — Trình tạo kiểu để truy cập định nghĩa kiểu và mã nguồn JS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompts: DesignTypesPrompts`}),` — Trình quản lý prompt để tích hợp quy tắc dự án.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`is-boolean`,children:c.jsx(t.code,{children:`is(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem tệp `,c.jsx(t.code,{children:`ai-description.md`}),` có tồn tại trong dự án hay không.`]}),`
`,c.jsx(t.h3,{id:`iscache-boolean`,children:c.jsx(t.code,{children:`isCache(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem tệp `,c.jsx(t.code,{children:`ai-description.md`}),` đã được lưu trong bộ nhớ đệm `,c.jsx(t.code,{children:`ai-types-list`}),` hay chưa.`]}),`
`,c.jsx(t.h3,{id:`getfulldescription-string`,children:c.jsx(t.code,{children:`getFullDescription(): string`})}),`
`,c.jsx(t.p,{children:`Trả về chuỗi nội dung mô tả đầy đủ đã được tạo.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Thực thi quy trình tạo mô tả qua AI, lưu tệp `,c.jsx(t.code,{children:`ai-description.md`}),` và cập nhật bộ nhớ đệm trong `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`,c.jsx(t.h3,{id:`makesave-this`,children:c.jsx(t.code,{children:`makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Khôi phục `,c.jsx(t.code,{children:`ai-description.md`}),` từ bộ nhớ đệm `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` mà không cần gọi AI.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const desc = new DesignTypesDescription(ai, makeTypes, prompts)
await desc.make()

console.log(desc.getFullDescription())
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};