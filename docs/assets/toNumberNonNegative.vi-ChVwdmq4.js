import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumberNonNegative - Chuyển đổi sang số hữu hạn không âm`}),`
`,c.jsx(t.h1,{id:`tonumbernonnegative`,children:c.jsx(t.code,{children:`toNumberNonNegative`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi giá trị đầu vào thành một số hữu hạn không âm (`,c.jsx(t.code,{children:`>= 0`}),`), hoặc trả về `,c.jsx(t.code,{children:`defaultValue`}),` (mặc định `,c.jsx(t.code,{children:`0`}),`) nếu giá trị âm, rỗng, chỉ chứa khoảng trắng, không phải số, là `,c.jsx(t.code,{children:`NaN`}),` hoặc vô cực. Giữ nguyên `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),` như các giá trị hợp lệ, rất phù hợp cho thời gian chờ, độ trễ, khoảng bù và bộ đếm. An toàn cho môi trường SSR.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi (số, chuỗi số/định dạng số hoặc `,c.jsx(t.code,{children:`bigint`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue: number = 0`}),` — Giá trị mặc định trả về khi chuyển đổi thất bại hoặc số sau khi phân tích nhỏ hơn `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Một số hữu hạn không âm (`,c.jsx(t.code,{children:`>= 0`}),`) hoặc `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberNonNegative } from '@dxtmisha/functional-basic'

toNumberNonNegative(15) // 15
toNumberNonNegative(0, 640) // 0
toNumberNonNegative('450', 640) // 450
toNumberNonNegative('0', 640) // 0
toNumberNonNegative(-50, 640) // 640
toNumberNonNegative('', 640) // 640
toNumberNonNegative('invalid', 640) // 640
toNumberNonNegative(undefined, 640) // 640
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};