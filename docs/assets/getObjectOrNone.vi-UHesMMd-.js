import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectOrNone - Đảm bảo trả về một đối tượng`}),`
`,c.jsx(t.h1,{id:`getobjectornone`,children:c.jsx(t.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(t.p,{children:[`Tiện ích trả về nguyên đối tượng không phải mảng và giữ nguyên tham chiếu. Hàm chấp nhận đối tượng rỗng, đối tượng có prototype null và thể hiện của lớp như `,c.jsx(t.code,{children:`Date`}),`. Với mảng, hàm, kiểu nguyên thủy, null, undefined hoặc đối số bị bỏ qua, mỗi lần gọi tạo một đối tượng rỗng `,c.jsx(t.code,{children:`{}`}),` mới.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Bất kỳ giá trị nào, thường mong đợi đây là một đối tượng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ObjectOrNoneReturn<T>`}),` — Giữ `,c.jsx(t.code,{children:`T & Record<string, unknown>`}),` cho đối tượng đầu vào không phải mảng. Mảng, hàm, kiểu nguyên thủy, giá trị nullish và đối số bị bỏ qua dùng `,c.jsx(t.code,{children:`Record<string, unknown>`}),`, nên phương thức của giá trị bị loại không được xem là phương thức có thể gọi trên kết quả. Đầu vào union giữ cả khả năng trả về đối tượng gốc và đối tượng rỗng. Khi chạy, hàm trả về nguyên đối tượng không phải mảng hoặc một đối tượng rỗng `,c.jsx(t.code,{children:`{}`}),` mới.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Trả về đối tượng thành công
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Mảng không được coi là plain object, trả về {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Các kiểu thông thường và null sẽ trả về {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('a string')) // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};