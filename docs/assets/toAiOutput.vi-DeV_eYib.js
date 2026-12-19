import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/toAiOutput - Tạo đặc tả đầu ra có cấu trúc`}),`
`,c.jsx(n.h1,{id:`toaioutput`,children:c.jsx(n.code,{children:`toAiOutput`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi `,c.jsx(n.code,{children:`AiObjectSchema<TOutput>`}),` (Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK, `,c.jsx(n.code,{children:`LazySchema`}),`, đối tượng `,c.jsx(n.code,{children:`JSONSchema7`}),` thuần hoặc `,c.jsx(n.code,{children:`AiSchemaOptions`}),`) thành đặc tả `,c.jsxs(n.strong,{children:[`Vercel AI SDK `,c.jsx(n.code,{children:`Output.object(...)`})]}),` để tạo dữ liệu JSON đảm bảo đúng schema.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nhận diện đối tượng bọc `,c.jsx(n.code,{children:`AiSchemaOptions`}),` (`,c.jsx(n.code,{children:`{ schema, name?, description? }`}),`) và chỉ chuyển tiếp `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),` tùy chọn vào `,c.jsx(n.code,{children:`Output.object()`}),` khi chúng được xác định, đồng thời tránh nhận nhầm các schema có trường `,c.jsx(n.code,{children:`.schema`}),`, `,c.jsx(n.code,{children:`~standard`}),`, `,c.jsx(n.code,{children:`$schema`}),`, `,c.jsx(n.code,{children:`properties`}),` hoặc `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Giữ nguyên các `,c.jsx(n.code,{children:`FlexibleSchema`}),` gốc (hàm `,c.jsx(n.code,{children:`LazySchema`}),`, `,c.jsx(n.code,{children:`~standard`}),` Standard Schema bao gồm Zod v4 và Zod v3.24+, thực thể `,c.jsx(n.code,{children:`jsonSchema()`}),`/`,c.jsx(n.code,{children:`zodSchema()`}),`) mà không bọc lại, và chuyển đổi các schema Zod v3 cũ (không có `,c.jsx(n.code,{children:`~standard`}),`) qua `,c.jsx(n.code,{children:`zodSchema()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Tự động bọc các đối tượng `,c.jsx(n.code,{children:`JSONSchema7`}),` thuần (và `,c.jsx(n.code,{children:`AiJsonSchema`}),` dạng `,c.jsx(n.code,{children:`as const`}),` chỉ đọc) bằng `,c.jsx(n.code,{children:`jsonSchema<TOutput>()`}),`, cho phép khai báo cấu trúc JSON mà không cần cài thêm thư viện xác thực bên ngoài.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: AiObjectSchema<TOutput>`}),` — Schema mục tiêu hoặc đối tượng tùy chọn schema (`,c.jsx(n.code,{children:`AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiSchemaInput<TOutput>`}),` — schema xác thực (`,c.jsx(n.code,{children:`FlexibleSchema<TOutput>`}),`) hoặc `,c.jsx(n.code,{children:`JSONSchema7`}),` thuần/chỉ đọc (`,c.jsx(n.code,{children:`AiJsonSchema`}),`) khi truyền `,c.jsx(n.code,{children:`AiSchemaOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — tên schema tùy chọn để hướng dẫn mô hình của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string`}),` — mô tả schema tùy chọn để hướng dẫn mô hình của nhà cung cấp.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOutput = Record<string, unknown>`}),` — kiểu TypeScript mong đợi của đối tượng JSON sau khi phân tích.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`OutputInterface<TOutput>`}),` — đặc tả đầu ra đối tượng có cấu trúc của Vercel AI SDK tương thích với `,c.jsx(n.code,{children:`generateText({ output })`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiOutput } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};