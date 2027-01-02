import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isApiSuccess - Kiểm tra phản hồi API thành công`}),`
`,c.jsx(t.h1,{id:`isapisuccess`,children:c.jsx(t.code,{children:`isApiSuccess`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem phản hồi API có thành công hay không.`}),`
`,c.jsx(t.p,{children:`Việc kiểm tra được thực hiện theo các quy tắc ưu tiên nghiêm ngặt sau:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Nếu dữ liệu là một mảng, nó được coi là thành công (`,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Nếu dữ liệu là null, undefined, hoặc không phải là đối tượng, hàm trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên lỗi rõ ràng:`}),` Nếu có các cờ báo lỗi (`,c.jsx(t.code,{children:`success === false`}),`, `,c.jsx(t.code,{children:`status === 'error'`}),`, `,c.jsx(t.code,{children:`status === 'warning'`}),` hoặc đối tượng `,c.jsx(t.code,{children:`errorObject`}),`), hàm sẽ trả về `,c.jsx(t.code,{children:`false`}),` (ngay cả khi mã trạng thái HTTP là 200).`]}),`
`,c.jsxs(t.li,{children:[`Nếu có các cờ thành công rõ ràng (`,c.jsx(t.code,{children:`status === 'success'`}),` hoặc `,c.jsx(t.code,{children:`success === true`}),`), hàm trả về `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu trường `,c.jsx(t.code,{children:`statusObject`}),` có mặt, sự thành công được xác định bởi mã trạng thái HTTP (phạm vi 2xx: từ 200 đến 299).`]}),`
`,c.jsxs(t.li,{children:[`Nếu không có trường trạng thái nào có mặt, sự thành công được xác định bởi trạng thái API toàn cục (`,c.jsx(t.code,{children:`Api.getStatus().getStatus()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | ApiData<T> (T = unknown)`}),` — giá trị cần kiểm tra hoặc đối tượng bao phản hồi API.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu phản hồi thành công, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isApiSuccess } from '@dxtmisha/functional-basic'

// Mảng và thành công rõ ràng
console.log(isApiSuccess([])) // true
console.log(isApiSuccess({ status: 'success' })) // true
console.log(isApiSuccess({ success: true })) // true

// Mã trạng thái HTTP 2xx thành công trong statusObject
console.log(isApiSuccess({ statusObject: { status: 200 } })) // true

// Ưu tiên cờ lỗi hơn mã HTTP 200
console.log(isApiSuccess({ success: false, statusObject: { status: 200 } })) // false
console.log(isApiSuccess({ status: 'error', statusObject: { status: 200 } })) // false

// Giá trị không hợp lệ / rỗng
console.log(isApiSuccess(null)) // false
console.log(isApiSuccess(undefined)) // false
`})}),`
`,c.jsxs(t.p,{children:[`Chuỗi trạng thái HTTP dạng số được chuyển qua `,c.jsx(t.code,{children:`Number()`}),`. Sự hiện diện của khóa `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`success`}),` hoặc `,c.jsx(t.code,{children:`statusObject`}),`, kể cả có giá trị `,c.jsx(t.code,{children:`undefined`}),`, sẽ tắt fallback sang trạng thái `,c.jsx(t.code,{children:`Api`}),` hiện tại. `,c.jsx(t.code,{children:`statusObject.status`}),` cục bộ được kiểm tra độc lập với trạng thái toàn cục đó. Mảng được coi là thành công theo quy ước riêng của hàm.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};