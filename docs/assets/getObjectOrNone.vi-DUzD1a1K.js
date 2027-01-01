import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectOrNone - Đảm bảo trả về một đối tượng`}),`
`,c.jsx(r.h1,{id:`getobjectornone`,children:c.jsx(r.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(r.p,{children:[`Tiện ích trả về nguyên đối tượng không phải mảng và giữ nguyên tham chiếu. Hàm chấp nhận đối tượng rỗng, đối tượng có prototype null và thể hiện của lớp như `,c.jsx(r.code,{children:`Date`}),`. Với mảng, hàm, kiểu nguyên thủy, null, undefined hoặc đối số bị bỏ qua, mỗi lần gọi tạo một đối tượng rỗng `,c.jsx(r.code,{children:`{}`}),` mới.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T`}),` — Bất kỳ giá trị nào, thường mong đợi đây là một đối tượng.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`ObjectOrNoneReturn<T>`}),` — Giữ `,c.jsx(r.code,{children:`T & Record<string, unknown>`}),` cho đối tượng đầu vào không phải mảng. Mảng, hàm, kiểu nguyên thủy, giá trị nullish và đối số bị bỏ qua dùng `,c.jsx(r.code,{children:`Record<string, unknown>`}),`, nên phương thức của giá trị bị loại không được xem là phương thức có thể gọi trên kết quả. Đầu vào union giữ cả khả năng trả về đối tượng gốc và đối tượng rỗng. Khi chạy, hàm trả về nguyên đối tượng không phải mảng hoặc một đối tượng rỗng `,c.jsx(r.code,{children:`{}`}),` mới.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Trả về đối tượng thành công
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Mảng không được coi là plain object, trả về {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Các kiểu thông thường và null sẽ trả về {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('a string')) // {}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};