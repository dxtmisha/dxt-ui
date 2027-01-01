import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesPromptsAbstract - Lớp trừu tượng quản lý prompt và quy tắc cho AI`}),`
`,c.jsx(n.h1,{id:`lớp-designtypespromptsabstract`,children:`Lớp DesignTypesPromptsAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp trừu tượng `,c.jsx(n.code,{children:`DesignTypesPromptsAbstract`}),` cung cấp kiến trúc cơ sở để quét, phân tích, lưu cache và biên dịch các tệp prompt và quy tắc (`,c.jsx(n.code,{children:`ai-resources/`}),`) thành các chỉ thị bắt buộc cho trợ lý AI.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm prompt`}),`: Quét đệ quy các tệp prompt và hướng dẫn markdown.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache MD5 tăng dần`}),`: Tạo và duy trì các tệp JSON metadata riêng biệt trong `,c.jsx(n.code,{children:`ai-types-list/ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tóm tắt quy tắc bằng AI`}),`: Sử dụng LLM để trích xuất tên ngắn gọn và mô tả tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biên dịch chỉ thị bắt buộc`}),`: Tạo các chỉ thị được định dạng để đưa vào `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số-khởi-tạo`,children:`Tham số khởi tạo`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptsDir: string`}),` — đường dẫn tương đối đến thư mục prompt (mặc định `,c.jsx(n.code,{children:`'ai-resources'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — đối tượng `,c.jsx(n.code,{children:`DesignTypesAi`}),` để tương tác với AI và phân giải tên dự án.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`abstract-getcachelist-designtypespromptcachelist`,children:c.jsx(n.code,{children:`abstract getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(n.p,{children:`Truy xuất danh sách siêu dữ liệu prompt từ bộ nhớ đệm.`}),`
`,c.jsx(n.h3,{id:`abstract-make-promisethis`,children:c.jsx(n.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`xử lý các tệp prompt và cập nhật bộ nhớ đệm siêu dữ liệu.`}),`
`,c.jsx(n.h3,{id:`abstract-toaiprompts-promisestring`,children:c.jsx(n.code,{children:`abstract toAiPrompts(): Promise<string>`})}),`
`,c.jsx(n.p,{children:`Tổng hợp các chỉ thị quy tắc AI bắt buộc từ các prompt.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};