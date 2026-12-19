import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFilled - Kiểm tra dữ liệu được điền`}),`
`,c.jsx(n.h1,{id:`isfilled`,children:c.jsx(n.code,{children:`isFilled`})}),`
`,c.jsx(n.p,{children:`Là một tiện ích đa năng để xét duyệt xem giá trị truyền vào có đang được lấp "đầy" dữ liệu cụ thể hay không. Cơ chế hàm này vận dụng thông minh các cách xử lý qua nhiều kiểu dữ liệu từ chuỗi ký tự, chữ số, kiểu quyết định, danh sách mảng cho tới khái niệm đối tượng nhằm giám định độ "trống" hiệu quả hơn việc xác nhận giá trị đúng/sai mặc định rập khuôn của JavaScript.`}),`
`,c.jsxs(n.p,{children:[`Khác với hàm xét nhánh điều kiện truthy (`,c.jsx(n.code,{children:`if (value)`}),`), `,c.jsx(n.code,{children:`isFilled`}),` sở hữu những ngoại lệ:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Quét các mảng (array) trả kết quả trống rỗng (`,c.jsx(n.code,{children:`false`}),`) nếu tham số `,c.jsx(n.code,{children:`.length`}),` của nó hiển thị bằng 0.`]}),`
`,c.jsxs(n.li,{children:[`Xét các tập hợp (`,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) là rỗng (`,c.jsx(n.code,{children:`false`}),`) nếu thuộc tính `,c.jsx(n.code,{children:`.size`}),` bằng 0.`]}),`
`,c.jsxs(n.li,{children:[`Xét diện đối tượng (object) là trống (`,c.jsx(n.code,{children:`false`}),`) khi không có thuộc tính riêng hoặc tất cả các giá trị của thuộc tính đều là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Coi các phiên bản `,c.jsx(n.code,{children:`Date`}),` là được điền (`,c.jsx(n.code,{children:`true`}),`) nếu ngày hợp lệ (không phải `,c.jsx(n.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Tách bóc các thẻ định nghĩa ảo cấu tạo bằng lớp màng kiểu string ví dụ như `,c.jsx(n.code,{children:`'undefined'`}),`, `,c.jsx(n.code,{children:`'null'`}),`, `,c.jsx(n.code,{children:`'false'`}),`, `,c.jsx(n.code,{children:`'[]'`}),` và coi nó đều là trống.`]}),`
`,c.jsxs(n.li,{children:[`Kể cả chuỗi `,c.jsx(n.code,{children:`'0'`}),` mặc định coi là rỗng hụt trừ khi có cấu hình thông báo ngoại lệ lọt qua nhờ tham số `,c.jsx(n.code,{children:`zeroTrue`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Mẫu giá trị bất kỳ được truyền đến để chèn thử nghiệm rà soát (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`zeroTrue?: boolean`}),` — (Tùy chọn) Nếu được áp bằng `,c.jsx(n.code,{children:`true`}),`, giá trị chuỗi `,c.jsx(n.code,{children:`'0'`}),` đó sẽ đột nhiên vượt cấp được hệ thống thâu nhận là có chữa dữ liệu (hoàn trả `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is Exclude<T, EmptyValue>`}),`) — Kết suất gởi trả về `,c.jsx(n.code,{children:`true`}),` chừng nào mẫu số đang có mang dữ liệu thông tin, hoặc `,c.jsx(n.code,{children:`false`}),` nếu trắng tinh. Cánh cổng hàm hoạt động song song chức năng khóa loại chặt kiểu TypeScript `,c.jsx(n.code,{children:`EmptyValue`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFilled } from '@dxtmisha/functional-basic'

console.log(isFilled('Một văn bản')) // true
console.log(isFilled(100)) // true
console.log(isFilled([1, 2, 3])) // true
console.log(isFilled({ data: 'ok' })) // true
console.log(isFilled(new Date())) // true

// Tình huống giá trị cạn hụt
console.log(isFilled('')) // false
console.log(isFilled([])) // false
console.log(isFilled({ a: null })) // false
console.log(isFilled('null')) // false
console.log(isFilled('0')) // false
console.log(isFilled(new Date('invalid'))) // false

// Ứng dụng ngoại lệ zeroTrue
console.log(isFilled('0', true)) // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};