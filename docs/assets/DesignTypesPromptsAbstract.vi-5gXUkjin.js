import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesPromptsAbstract - Lớp trừu tượng quản lý prompt và quy tắc cho AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypespromptsabstract`,children:`Lớp DesignTypesPromptsAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp trừu tượng `,c.jsx(t.code,{children:`DesignTypesPromptsAbstract`}),` cung cấp kiến trúc cơ sở để quét, phân tích, lưu cache và biên dịch các tệp prompt và quy tắc (`,c.jsx(t.code,{children:`ai-resources/`}),`) thành các chỉ thị bắt buộc cho trợ lý AI.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm prompt`}),`: Quét đệ quy các tệp prompt và hướng dẫn markdown.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache MD5 tăng dần`}),`: Tạo và duy trì các tệp JSON metadata riêng biệt trong `,c.jsx(t.code,{children:`ai-types-list/ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tóm tắt quy tắc bằng AI`}),`: Sử dụng LLM để trích xuất tên ngắn gọn và mô tả tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biên dịch chỉ thị bắt buộc`}),`: Tạo các chỉ thị được định dạng để đưa vào `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số-khởi-tạo`,children:`Tham số khởi tạo`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptsDir: string`}),` — đường dẫn tương đối đến thư mục prompt (mặc định `,c.jsx(t.code,{children:`'ai-resources'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — đối tượng `,c.jsx(t.code,{children:`DesignTypesAi`}),` để tương tác với AI và phân giải tên dự án.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`abstract-getcachelist-designtypespromptcachelist`,children:c.jsx(t.code,{children:`abstract getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(t.p,{children:`Truy xuất danh sách siêu dữ liệu prompt từ bộ nhớ đệm.`}),`
`,c.jsx(t.h3,{id:`abstract-make-promisethis`,children:c.jsx(t.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`xử lý các tệp prompt và cập nhật bộ nhớ đệm siêu dữ liệu.`}),`
`,c.jsx(t.h3,{id:`abstract-toaiprompts-promisestring`,children:c.jsx(t.code,{children:`abstract toAiPrompts(): Promise<string>`})}),`
`,c.jsx(t.p,{children:`Tổng hợp các chỉ thị quy tắc AI bắt buộc từ các prompt.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};