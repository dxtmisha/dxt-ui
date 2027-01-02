import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isNull - Kiểm định null hoặc undefined`}),`
`,c.jsx(t.h1,{id:`isnull`,children:c.jsx(t.code,{children:`isNull`})}),`
`,c.jsxs(t.p,{children:[`Một chiêu thức thẩm định hết mực khắt khe, duy chỉ theo dấu nhắm thẳng vào duy nhất hai định mục đó là thông số `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Thoát ly hẳn hoàn toàn ra khỏi cách phủ định falsy phổ cập đi kèm như kiểu `,c.jsx(t.code,{children:`!value`}),` (có thể vô tình bắt nhầm cả con số `,c.jsx(t.code,{children:`0`}),`, dải xâu chuỗi rỗng thênh thang `,c.jsx(t.code,{children:`''`}),`, hay ngay cả boolean lật ngược `,c.jsx(t.code,{children:`false`}),`), hàm logic đơn độc này sẽ nhẹ nhàng lánh sang mọi thứ tạp nham đó và chiếu thẳng cốt lỗi vào một vùng không chứa bất kì cái gì cả.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Giá trị bất luận loại nào được bệ lên bàn mổ soi thử độ tồn tại (tùy chọn).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is T & Undefined`}),`) — Gõ thông điệp `,c.jsx(t.code,{children:`true`}),` bất cứ kì khoảnh khắc nào đối diện bằng nhãn trúng tâm phác hoạ `,c.jsx(t.code,{children:`null`}),` hay mã `,c.jsx(t.code,{children:`undefined`}),`. Trợ thủ siêu phàm này cùng đút túi chức năng bộ bảo vệ type guard TypeScript để cắt chặt giới hạn ép khuôn theo cấu kiện `,c.jsx(t.code,{children:`T & Undefined`}),` (`,c.jsx(t.code,{children:`null | undefined`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isNull } from '@dxtmisha/functional-basic'

console.log(isNull(null)) // true
console.log(isNull(undefined)) // true

// Cạm bẫy giá trị falsy khác vẫn ra kết quả false
console.log(isNull(0)) // false
console.log(isNull('')) // false
console.log(isNull(false)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};