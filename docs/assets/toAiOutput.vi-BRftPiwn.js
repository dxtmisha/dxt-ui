import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/toAiOutput - Tạo đặc tả đầu ra có cấu trúc`}),`
`,c.jsx(t.h1,{id:`toaioutput`,children:c.jsx(t.code,{children:`toAiOutput`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi `,c.jsx(t.code,{children:`AiObjectSchema<TOutput>`}),` (Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK, `,c.jsx(t.code,{children:`LazySchema`}),`, đối tượng `,c.jsx(t.code,{children:`JSONSchema7`}),` thuần hoặc `,c.jsx(t.code,{children:`AiSchemaOptions`}),`) thành đặc tả `,c.jsxs(t.strong,{children:[`Vercel AI SDK `,c.jsx(t.code,{children:`Output.object(...)`})]}),` để tạo dữ liệu JSON đảm bảo đúng schema.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nhận diện đối tượng bọc `,c.jsx(t.code,{children:`AiSchemaOptions`}),` (`,c.jsx(t.code,{children:`{ schema, name?, description? }`}),`) và chỉ chuyển tiếp `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),` tùy chọn vào `,c.jsx(t.code,{children:`Output.object()`}),` khi chúng được xác định, đồng thời tránh nhận nhầm các schema có trường `,c.jsx(t.code,{children:`.schema`}),`, `,c.jsx(t.code,{children:`~standard`}),`, `,c.jsx(t.code,{children:`$schema`}),`, `,c.jsx(t.code,{children:`properties`}),` hoặc `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Giữ nguyên các `,c.jsx(t.code,{children:`FlexibleSchema`}),` gốc (hàm `,c.jsx(t.code,{children:`LazySchema`}),`, `,c.jsx(t.code,{children:`~standard`}),` Standard Schema bao gồm Zod v4 và Zod v3.24+, thực thể `,c.jsx(t.code,{children:`jsonSchema()`}),`/`,c.jsx(t.code,{children:`zodSchema()`}),`) mà không bọc lại, và chuyển đổi các schema Zod v3 cũ (không có `,c.jsx(t.code,{children:`~standard`}),`) qua `,c.jsx(t.code,{children:`zodSchema()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Tự động bọc các đối tượng `,c.jsx(t.code,{children:`JSONSchema7`}),` thuần (và `,c.jsx(t.code,{children:`AiJsonSchema`}),` dạng `,c.jsx(t.code,{children:`as const`}),` chỉ đọc) bằng `,c.jsx(t.code,{children:`jsonSchema<TOutput>()`}),`, cho phép khai báo cấu trúc JSON mà không cần cài thêm thư viện xác thực bên ngoài.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: AiObjectSchema<TOutput>`}),` — Schema mục tiêu hoặc đối tượng tùy chọn schema (`,c.jsx(t.code,{children:`AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiSchemaInput<TOutput>`}),` — schema xác thực (`,c.jsx(t.code,{children:`FlexibleSchema<TOutput>`}),`) hoặc `,c.jsx(t.code,{children:`JSONSchema7`}),` thuần/chỉ đọc (`,c.jsx(t.code,{children:`AiJsonSchema`}),`) khi truyền `,c.jsx(t.code,{children:`AiSchemaOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — tên schema tùy chọn để hướng dẫn mô hình của nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string`}),` — mô tả schema tùy chọn để hướng dẫn mô hình của nhà cung cấp.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOutput = Record<string, unknown>`}),` — kiểu TypeScript mong đợi của đối tượng JSON sau khi phân tích.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`OutputInterface<TOutput>`}),` — đặc tả đầu ra đối tượng có cấu trúc của Vercel AI SDK tương thích với `,c.jsx(t.code,{children:`generateText({ output })`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiOutput } from '@dxtmisha/ai'

// Truyền trực tiếp JSON Schema thuần
const directOutput = toAiOutput({
  type: 'object',
  properties: {
    summary: { type: 'string' }
  },
  required: ['summary']
})

// Đối tượng tùy chọn schema kèm gợi ý name và description
const output = toAiOutput({
  schema: {
    type: 'object',
    properties: {
      intent: { type: 'string', enum: ['sales', 'support'] },
      priority: { type: 'number' }
    },
    required: ['intent', 'priority']
  },
  name: 'TicketClassification',
  description: 'Phân loại yêu cầu khách hàng'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};