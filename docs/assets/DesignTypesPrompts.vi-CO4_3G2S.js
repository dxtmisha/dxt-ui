import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesPrompts - Trình quản lý prompt và quy tắc cho AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesprompts`,children:`Lớp DesignTypesPrompts`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesPrompts`}),` quản lý việc đọc các tệp prompt từ thư mục `,c.jsx(t.code,{children:`ai-resources/`}),`, lưu bộ nhớ đệm siêu dữ liệu prompt dưới dạng JSON và tạo các hướng dẫn cũng như điều kiện kích hoạt sử dụng cho trợ lý AI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi prompt theo MD5`}),` — Nhận diện thay đổi trong các tệp Markdown prompt nguồn và lưu siêu dữ liệu do AI tạo vào bộ nhớ đệm `,c.jsx(t.code,{children:`.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tóm tắt thông minh`}),` — Sử dụng AI để tạo mô tả ngắn gọn về mục đích và điều kiện kích hoạt cho từng tệp prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp quy tắc hệ thống`}),` — Trích xuất và định dạng các quy tắc dự án và điều kiện gọi prompt để đưa vào `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ đường dẫn động`}),` — Quét thư mục `,c.jsx(t.code,{children:`ai-resources/`}),` bên trong gói và node_modules.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptsDir: string`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`'ai-resources'`}),`)`]}),` Đường dẫn đến thư mục chứa tệp prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — Đối tượng client AI để tạo siêu dữ liệu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`getcachelist-designtypespromptcachelist`,children:c.jsx(t.code,{children:`getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(t.p,{children:`Truy xuất danh sách siêu dữ liệu prompt trong bộ nhớ đệm.`}),`
`,c.jsx(t.h3,{id:`getlistprompts-designtypeslist`,children:c.jsx(t.code,{children:`getListPrompts(): DesignTypesList`})}),`
`,c.jsx(t.p,{children:`Truy xuất danh sách tất cả các tệp prompt kèm nội dung và mã băm MD5.`}),`
`,c.jsx(t.h3,{id:`init-promisestring`,children:c.jsx(t.code,{children:`init(): Promise<string[]>`})}),`
`,c.jsx(t.p,{children:`Khởi tạo các quy tắc prompt và trả về mảng các chuỗi chỉ thị được định dạng.
Trả về danh sách siêu dữ liệu prompt đã được lưu trong bộ nhớ đệm.`}),`
`,c.jsx(t.h3,{id:`toaiprompts-promisestring`,children:c.jsx(t.code,{children:`toAiPrompts(): Promise<string>`})}),`
`,c.jsx(t.p,{children:`Tạo khối định dạng chứa quy tắc dự án và các điều kiện kích hoạt prompt cho trợ lý AI.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Thực hiện quét prompt, cập nhật bộ nhớ đệm siêu dữ liệu và chuẩn bị để xuất bản.`}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)

await prompts.make()
const rules = await prompts.toAiPrompts()
console.log(rules)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};