import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isObject - Khảo sát bản chất đối tượng`}),`
`,c.jsx(n.h1,{id:`isobject`,children:c.jsx(n.code,{children:`isObject`})}),`
`,c.jsx(n.p,{children:`Công cụ tiện nghi cấp cơ sở rèn đúc chuyên cho nhu cầu tra soát nhanh gọn và an toàn để chốt chắc chắn một biến truyền vào có thực thể thuộc dòng tộc đối tượng object thuần hay không.`}),`
`,c.jsxs(n.p,{children:[`Vì đặc thù lạ lùng của mã JavaScript, câu lệnh `,c.jsx(n.code,{children:`typeof null`}),` luôn giở mặt báo ra chữ `,c.jsx(n.code,{children:`'object'`}),`, đây vốn dĩ luôn là nguyên nhân chôn giấu bao rủi ro trục trặc mờ ám. Vượt qua yếu huyệt này, hàm kiểm tra bật lên màng bảo mật rà quét truthy gắt gao (`,c.jsx(n.code,{children:`Boolean(value)`}),`) nhằm triệt tiêu thẳng cánh cái nhãn `,c.jsx(n.code,{children:`null`}),` dối trá và sau đó bắt đầu điều tra tính xác định object nguyên nghĩa. Xin chú ý cặn kẽ vì các mảng (`,c.jsx(n.code,{children:`[]`}),`) rễ gốc trong Javascript mặc định coi là một dạng đối tượng phái sinh nên thử nghiệm lên tính năng này thì vẫn vạch ra `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Giá trị đầu vào cần kiểm tra thuộc bất kỳ kiểu nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — Generic tùy chọn để định kiểu cho các giá trị bên trong `,c.jsx(n.code,{children:`ObjectItem<T>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`value is ObjectItem<T>`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Trả về `,c.jsx(n.code,{children:`true`}),` khi giá trị là đối tượng (`,c.jsx(n.code,{children:`typeof value === 'object'`}),` và không phải `,c.jsx(n.code,{children:`null`}),`, bao gồm cả mảng). Đóng vai trò là Type Guard trong TypeScript giúp thu hẹp kiểu của giá trị về `,c.jsx(n.code,{children:`ObjectItem<T>`}),` (`,c.jsx(n.code,{children:`Record<string, T>`}),`). Trả về `,c.jsx(n.code,{children:`false`}),` cho các kiểu nguyên thủy, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` và hàm.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isObject } from '@dxtmisha/functional-basic'

console.log(isObject({ id: 1 })) // true
console.log(isObject([1, 2, 3])) // true (Các mảng danh sách đều có chung bản chất là đối tượng ẩn sau Javascript!)

// Thanh trừng triệt để ma trận cạm bẫy JS
console.log(isObject(null)) // false
console.log(isObject(100)) // false
console.log(isObject('string')) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};