import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesPrompts - Trình quản lý prompt và quy tắc cho AI`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesprompts`,children:`Lớp DesignTypesPrompts`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypesPrompts`}),` quản lý việc đọc các tệp prompt từ thư mục `,c.jsx(n.code,{children:`ai-resources/`}),`, lưu bộ nhớ đệm siêu dữ liệu prompt dưới dạng JSON và tạo các hướng dẫn cũng như điều kiện kích hoạt sử dụng cho trợ lý AI.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Theo dõi prompt theo MD5`}),` — Nhận diện thay đổi trong các tệp Markdown prompt nguồn và lưu siêu dữ liệu do AI tạo vào bộ nhớ đệm `,c.jsx(n.code,{children:`.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tóm tắt thông minh`}),` — Sử dụng AI để tạo mô tả ngắn gọn về mục đích và điều kiện kích hoạt cho từng tệp prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp quy tắc hệ thống`}),` — Trích xuất và định dạng các quy tắc dự án và điều kiện gọi prompt để đưa vào `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đường dẫn động`}),` — Quét thư mục `,c.jsx(n.code,{children:`ai-resources/`}),` bên trong gói và node_modules.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptsDir: string`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`'ai-resources'`}),`)`]}),` Đường dẫn đến thư mục chứa tệp prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — Đối tượng client AI để tạo siêu dữ liệu.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`getcachelist-designtypespromptcachelist`,children:c.jsx(n.code,{children:`getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(n.p,{children:`Truy xuất danh sách siêu dữ liệu prompt trong bộ nhớ đệm.`}),`
`,c.jsx(n.h3,{id:`getlistprompts-designtypeslist`,children:c.jsx(n.code,{children:`getListPrompts(): DesignTypesList`})}),`
`,c.jsx(n.p,{children:`Truy xuất danh sách tất cả các tệp prompt kèm nội dung và mã băm MD5.`}),`
`,c.jsx(n.h3,{id:`init-promisestring`,children:c.jsx(n.code,{children:`init(): Promise<string[]>`})}),`
`,c.jsx(n.p,{children:`Khởi tạo các quy tắc prompt và trả về mảng các chuỗi chỉ thị được định dạng.
Trả về danh sách siêu dữ liệu prompt đã được lưu trong bộ nhớ đệm.`}),`
`,c.jsx(n.h3,{id:`toaiprompts-promisestring`,children:c.jsx(n.code,{children:`toAiPrompts(): Promise<string>`})}),`
`,c.jsx(n.p,{children:`Tạo khối định dạng chứa quy tắc dự án và các điều kiện kích hoạt prompt cho trợ lý AI.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Thực hiện quét prompt, cập nhật bộ nhớ đệm siêu dữ liệu và chuẩn bị để xuất bản.`}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)

await prompts.make()
const rules = await prompts.toAiPrompts()
console.log(rules)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};