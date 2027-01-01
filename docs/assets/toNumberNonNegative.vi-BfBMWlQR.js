import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumberNonNegative - Chuyển đổi sang số hữu hạn không âm`}),`
`,c.jsx(n.h1,{id:`tonumbernonnegative`,children:c.jsx(n.code,{children:`toNumberNonNegative`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi giá trị đầu vào thành một số hữu hạn không âm (`,c.jsx(n.code,{children:`>= 0`}),`), hoặc trả về `,c.jsx(n.code,{children:`defaultValue`}),` (mặc định `,c.jsx(n.code,{children:`0`}),`) nếu giá trị âm, rỗng, chỉ chứa khoảng trắng, không phải số, là `,c.jsx(n.code,{children:`NaN`}),` hoặc vô cực. Giữ nguyên `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),` như các giá trị hợp lệ, rất phù hợp cho thời gian chờ, độ trễ, khoảng bù và bộ đếm. An toàn cho môi trường SSR.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi (số, chuỗi số/định dạng số hoặc `,c.jsx(n.code,{children:`bigint`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue: number = 0`}),` — Giá trị mặc định trả về khi chuyển đổi thất bại hoặc số sau khi phân tích nhỏ hơn `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Một số hữu hạn không âm (`,c.jsx(n.code,{children:`>= 0`}),`) hoặc `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberNonNegative } from '@dxtmisha/functional-basic'

toNumberNonNegative(15) // 15
toNumberNonNegative(0, 640) // 0
toNumberNonNegative('450', 640) // 450
toNumberNonNegative('0', 640) // 0
toNumberNonNegative(-50, 640) // 640
toNumberNonNegative('', 640) // 640
toNumberNonNegative('invalid', 640) // 640
toNumberNonNegative(undefined, 640) // 640
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};