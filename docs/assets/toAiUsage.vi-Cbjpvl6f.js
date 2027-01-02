import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/toAiUsage - Chuẩn hóa thống kê token`}),`
`,c.jsx(t.h1,{id:`toaiusage`,children:c.jsx(t.code,{children:`toAiUsage`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng `,c.jsx(t.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(t.code,{children:`AiCliUsage`}),`) chuẩn hóa của Vercel AI SDK v4 từ các bộ đếm token tùy chọn. Được dùng trong các trình phân tích CLI và endpoint HTTP/SSE để đảm bảo cấu trúc thống kê đồng nhất và hợp lệ.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nhận đối tượng `,c.jsx(t.code,{children:`Readonly<AiUsageInput>`}),` tùy chọn hoặc `,c.jsx(t.code,{children:`null`}),` (khi bỏ qua, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`null`}),`, tất cả các trường token mặc định là `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Kiểm tra mọi chỉ số thông qua `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`toFiniteNumber()`})}),`, giữ nguyên giá trị `,c.jsx(t.code,{children:`0`}),` hợp lệ đồng thời chuyển đổi `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, `,c.jsx(t.code,{children:`-Infinity`}),` và các giá trị không phải số thành `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Không làm biến đổi dữ liệu đầu vào và luôn khởi tạo mới các đối tượng `,c.jsx(t.code,{children:`inputTokens`}),` và `,c.jsx(t.code,{children:`outputTokens`}),` ở mỗi lần gọi để đảm bảo cô lập trạng thái.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metrics?: Readonly<AiUsageInput> | null`}),` — Các bộ đếm token tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTotal?: number`}),` — Tổng số token đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputNoCache?: number`}),` — Số token đầu vào không dùng bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputCacheRead?: number`}),` — Số token đầu vào đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputCacheWrite?: number`}),` — Số token đầu vào ghi vào bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTotal?: number`}),` — Tổng số token đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputText?: number`}),` — Số token đầu ra dạng văn bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputReasoning?: number`}),` — Số token đầu ra cho suy luận.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliUsage`}),` — Đối tượng thống kê token chuẩn hóa của Vercel AI SDK v4:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens`}),`: `,c.jsx(t.code,{children:`{ total, noCache, cacheRead, cacheWrite }`}),` (`,c.jsx(t.code,{children:`number | undefined`}),` cho từng trường).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens`}),`: `,c.jsx(t.code,{children:`{ total, text, reasoning }`}),` (`,c.jsx(t.code,{children:`number | undefined`}),` cho từng trường).`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`hàm-hỗ-trợ-tofinitenumber`,children:[`Hàm hỗ trợ: `,c.jsx(t.code,{children:`toFiniteNumber`})]}),`
`,c.jsxs(t.p,{children:[`Trả về nguyên giá trị số khi `,c.jsx(t.code,{children:`typeof value === 'number'`}),` và `,c.jsx(t.code,{children:`Number.isFinite(value)`}),` đúng, ngược lại trả về `,c.jsx(t.code,{children:`undefined`}),`. `,c.jsx(t.strong,{children:`Không`}),` ép kiểu chuỗi, giá trị boolean hoặc `,c.jsx(t.code,{children:`bigint`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị bất kỳ cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — Số hữu hạn (bao gồm `,c.jsx(t.code,{children:`0`}),` và số âm) hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiUsage, toFiniteNumber } from '@dxtmisha/ai'

const usage = toAiUsage({
  inputTotal: 1500,
  inputNoCache: 1200,
  inputCacheRead: 300,
  outputTotal: 420,
  outputText: 320,
  outputReasoning: 100
})

// {
//   inputTokens: { total: 1500, noCache: 1200, cacheRead: 300, cacheWrite: undefined },
//   outputTokens: { total: 420, text: 320, reasoning: 100 }
// }

const empty = toAiUsage()
// Mọi trường trong inputTokens và outputTokens đều là undefined

toFiniteNumber(0)          // 0
toFiniteNumber(Number.NaN) // undefined
toFiniteNumber('42')       // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};