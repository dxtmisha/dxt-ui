import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isApiSuccess - Kiểm tra phản hồi API thành công`}),`
`,c.jsx(n.h1,{id:`isapisuccess`,children:c.jsx(n.code,{children:`isApiSuccess`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem phản hồi API có thành công hay không.`}),`
`,c.jsx(n.p,{children:`Việc kiểm tra được thực hiện theo các quy tắc ưu tiên nghiêm ngặt sau:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Nếu dữ liệu là một mảng, nó được coi là thành công (`,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Nếu dữ liệu là null, undefined, hoặc không phải là đối tượng, hàm trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên lỗi rõ ràng:`}),` Nếu có các cờ báo lỗi (`,c.jsx(n.code,{children:`success === false`}),`, `,c.jsx(n.code,{children:`status === 'error'`}),`, `,c.jsx(n.code,{children:`status === 'warning'`}),` hoặc đối tượng `,c.jsx(n.code,{children:`errorObject`}),`), hàm sẽ trả về `,c.jsx(n.code,{children:`false`}),` (ngay cả khi mã trạng thái HTTP là 200).`]}),`
`,c.jsxs(n.li,{children:[`Nếu có các cờ thành công rõ ràng (`,c.jsx(n.code,{children:`status === 'success'`}),` hoặc `,c.jsx(n.code,{children:`success === true`}),`), hàm trả về `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu trường `,c.jsx(n.code,{children:`statusObject`}),` có mặt, sự thành công được xác định bởi mã trạng thái HTTP (phạm vi 2xx: từ 200 đến 299).`]}),`
`,c.jsxs(n.li,{children:[`Nếu không có trường trạng thái nào có mặt, sự thành công được xác định bởi trạng thái API toàn cục (`,c.jsx(n.code,{children:`Api.getStatus().getStatus()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | ApiData<T> (T = unknown)`}),` — giá trị cần kiểm tra hoặc đối tượng bao phản hồi API.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu phản hồi thành công, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isApiSuccess } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.p,{children:[`Chuỗi trạng thái HTTP dạng số được chuyển qua `,c.jsx(n.code,{children:`Number()`}),`. Sự hiện diện của khóa `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`success`}),` hoặc `,c.jsx(n.code,{children:`statusObject`}),`, kể cả có giá trị `,c.jsx(n.code,{children:`undefined`}),`, sẽ tắt fallback sang trạng thái `,c.jsx(n.code,{children:`Api`}),` hiện tại. `,c.jsx(n.code,{children:`statusObject.status`}),` cục bộ được kiểm tra độc lập với trạng thái toàn cục đó. Mảng được coi là thành công theo quy ước riêng của hàm.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};