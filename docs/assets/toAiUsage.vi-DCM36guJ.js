import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/toAiUsage - Chuẩn hóa thống kê token`}),`
`,c.jsx(n.h1,{id:`toaiusage`,children:c.jsx(n.code,{children:`toAiUsage`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng `,c.jsx(n.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(n.code,{children:`AiCliUsage`}),`) chuẩn hóa của Vercel AI SDK v4 từ các bộ đếm token tùy chọn. Được dùng trong các trình phân tích CLI và endpoint HTTP/SSE để đảm bảo cấu trúc thống kê đồng nhất và hợp lệ.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nhận đối tượng `,c.jsx(n.code,{children:`Readonly<AiUsageInput>`}),` tùy chọn hoặc `,c.jsx(n.code,{children:`null`}),` (khi bỏ qua, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`null`}),`, tất cả các trường token mặc định là `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Kiểm tra mọi chỉ số thông qua `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`toFiniteNumber()`})}),`, giữ nguyên giá trị `,c.jsx(n.code,{children:`0`}),` hợp lệ đồng thời chuyển đổi `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, `,c.jsx(n.code,{children:`-Infinity`}),` và các giá trị không phải số thành `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Không làm biến đổi dữ liệu đầu vào và luôn khởi tạo mới các đối tượng `,c.jsx(n.code,{children:`inputTokens`}),` và `,c.jsx(n.code,{children:`outputTokens`}),` ở mỗi lần gọi để đảm bảo cô lập trạng thái.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metrics?: Readonly<AiUsageInput> | null`}),` — Các bộ đếm token tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTotal?: number`}),` — Tổng số token đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputNoCache?: number`}),` — Số token đầu vào không dùng bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputCacheRead?: number`}),` — Số token đầu vào đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputCacheWrite?: number`}),` — Số token đầu vào ghi vào bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTotal?: number`}),` — Tổng số token đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputText?: number`}),` — Số token đầu ra dạng văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputReasoning?: number`}),` — Số token đầu ra cho suy luận.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliUsage`}),` — Đối tượng thống kê token chuẩn hóa của Vercel AI SDK v4:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens`}),`: `,c.jsx(n.code,{children:`{ total, noCache, cacheRead, cacheWrite }`}),` (`,c.jsx(n.code,{children:`number | undefined`}),` cho từng trường).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens`}),`: `,c.jsx(n.code,{children:`{ total, text, reasoning }`}),` (`,c.jsx(n.code,{children:`number | undefined`}),` cho từng trường).`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`hàm-hỗ-trợ-tofinitenumber`,children:[`Hàm hỗ trợ: `,c.jsx(n.code,{children:`toFiniteNumber`})]}),`
`,c.jsxs(n.p,{children:[`Trả về nguyên giá trị số khi `,c.jsx(n.code,{children:`typeof value === 'number'`}),` và `,c.jsx(n.code,{children:`Number.isFinite(value)`}),` đúng, ngược lại trả về `,c.jsx(n.code,{children:`undefined`}),`. `,c.jsx(n.strong,{children:`Không`}),` ép kiểu chuỗi, giá trị boolean hoặc `,c.jsx(n.code,{children:`bigint`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị bất kỳ cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Số hữu hạn (bao gồm `,c.jsx(n.code,{children:`0`}),` và số âm) hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiUsage, toFiniteNumber } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};