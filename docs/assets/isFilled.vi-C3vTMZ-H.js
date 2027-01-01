import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFilled - Kiểm tra dữ liệu được điền`}),`
`,c.jsx(t.h1,{id:`isfilled`,children:c.jsx(t.code,{children:`isFilled`})}),`
`,c.jsx(t.p,{children:`Là một tiện ích đa năng để xét duyệt xem giá trị truyền vào có đang được lấp "đầy" dữ liệu cụ thể hay không. Cơ chế hàm này vận dụng thông minh các cách xử lý qua nhiều kiểu dữ liệu từ chuỗi ký tự, chữ số, kiểu quyết định, danh sách mảng cho tới khái niệm đối tượng nhằm giám định độ "trống" hiệu quả hơn việc xác nhận giá trị đúng/sai mặc định rập khuôn của JavaScript.`}),`
`,c.jsxs(t.p,{children:[`Khác với hàm xét nhánh điều kiện truthy (`,c.jsx(t.code,{children:`if (value)`}),`), `,c.jsx(t.code,{children:`isFilled`}),` sở hữu những ngoại lệ:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Quét các mảng (array) trả kết quả trống rỗng (`,c.jsx(t.code,{children:`false`}),`) nếu tham số `,c.jsx(t.code,{children:`.length`}),` của nó hiển thị bằng 0.`]}),`
`,c.jsxs(t.li,{children:[`Xét các tập hợp (`,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) là rỗng (`,c.jsx(t.code,{children:`false`}),`) nếu thuộc tính `,c.jsx(t.code,{children:`.size`}),` bằng 0.`]}),`
`,c.jsxs(t.li,{children:[`Xét diện đối tượng (object) là trống (`,c.jsx(t.code,{children:`false`}),`) khi không có thuộc tính riêng hoặc tất cả các giá trị của thuộc tính đều là `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Coi các phiên bản `,c.jsx(t.code,{children:`Date`}),` là được điền (`,c.jsx(t.code,{children:`true`}),`) nếu ngày hợp lệ (không phải `,c.jsx(t.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Tách bóc các thẻ định nghĩa ảo cấu tạo bằng lớp màng kiểu string ví dụ như `,c.jsx(t.code,{children:`'undefined'`}),`, `,c.jsx(t.code,{children:`'null'`}),`, `,c.jsx(t.code,{children:`'false'`}),`, `,c.jsx(t.code,{children:`'[]'`}),` và coi nó đều là trống.`]}),`
`,c.jsxs(t.li,{children:[`Kể cả chuỗi `,c.jsx(t.code,{children:`'0'`}),` mặc định coi là rỗng hụt trừ khi có cấu hình thông báo ngoại lệ lọt qua nhờ tham số `,c.jsx(t.code,{children:`zeroTrue`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Mẫu giá trị bất kỳ được truyền đến để chèn thử nghiệm rà soát (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`zeroTrue?: boolean`}),` — (Tùy chọn) Nếu được áp bằng `,c.jsx(t.code,{children:`true`}),`, giá trị chuỗi `,c.jsx(t.code,{children:`'0'`}),` đó sẽ đột nhiên vượt cấp được hệ thống thâu nhận là có chữa dữ liệu (hoàn trả `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is Exclude<T, EmptyValue>`}),`) — Kết suất gởi trả về `,c.jsx(t.code,{children:`true`}),` chừng nào mẫu số đang có mang dữ liệu thông tin, hoặc `,c.jsx(t.code,{children:`false`}),` nếu trắng tinh. Cánh cổng hàm hoạt động song song chức năng khóa loại chặt kiểu TypeScript `,c.jsx(t.code,{children:`EmptyValue`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFilled } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};