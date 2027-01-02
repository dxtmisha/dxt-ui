import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMcp - Trình tạo tài nguyên máy chủ MCP cho AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesmcp`,children:`Lớp DesignTypesMcp`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesMcp`}),` chịu trách nhiệm tạo, định dạng và lưu tệp kê khai tài nguyên máy chủ MCP (`,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`), giúp tích hợp dự án với giao thức Model Context Protocol (MCP) cho các trợ lý AI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký tài nguyên tự động`}),` — Đăng ký các tệp `,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-description.md`}),`, ảnh chụp màn hình và prompt thành các tài nguyên MCP tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ URI động`}),` — Tạo URI định danh duy nhất cho từng tài nguyên theo định dạng `,c.jsx(t.code,{children:`<projectName>/<filePath>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp ảnh chụp màn hình`}),` — Quét thư mục `,c.jsx(t.code,{children:`ai-screenshot`}),` và đăng ký các tài nguyên hình ảnh với loại MIME `,c.jsx(t.code,{children:`image/png`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu cấu hình`}),` — Ghi mảng định nghĩa tài nguyên vào `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — Đối tượng client AI để lấy tên dự án và ngữ cảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompts: DesignTypesPrompts`}),` — Trình quản lý prompt để nhận danh sách các tệp hướng dẫn chuyên biệt.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesPrompts,
  DesignTypesMcp
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
const mcp = new DesignTypesMcp(ai, prompts)
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Tổng hợp danh sách tài nguyên MCP (kiểu, mô tả, ảnh màn hình, prompt) và lưu vào `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Kiểm tra tệp tài nguyên của máy chủ MCP có tồn tại không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mcp = new DesignTypesMcp(ai, prompts)
await mcp.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};