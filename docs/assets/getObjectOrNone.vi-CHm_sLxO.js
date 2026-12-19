import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectOrNone - Đảm bảo trả về một đối tượng`}),`
`,c.jsx(n.h1,{id:`getobjectornone`,children:c.jsx(n.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích trả về nguyên đối tượng không phải mảng và giữ nguyên tham chiếu. Hàm chấp nhận đối tượng rỗng, đối tượng có prototype null và thể hiện của lớp như `,c.jsx(n.code,{children:`Date`}),`. Với mảng, hàm, kiểu nguyên thủy, null, undefined hoặc đối số bị bỏ qua, mỗi lần gọi tạo một đối tượng rỗng `,c.jsx(n.code,{children:`{}`}),` mới.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Bất kỳ giá trị nào, thường mong đợi đây là một đối tượng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ObjectOrNoneReturn<T>`}),` — Giữ `,c.jsx(n.code,{children:`T & Record<string, unknown>`}),` cho đối tượng đầu vào không phải mảng. Mảng, hàm, kiểu nguyên thủy, giá trị nullish và đối số bị bỏ qua dùng `,c.jsx(n.code,{children:`Record<string, unknown>`}),`, nên phương thức của giá trị bị loại không được xem là phương thức có thể gọi trên kết quả. Đầu vào union giữ cả khả năng trả về đối tượng gốc và đối tượng rỗng. Khi chạy, hàm trả về nguyên đối tượng không phải mảng hoặc một đối tượng rỗng `,c.jsx(n.code,{children:`{}`}),` mới.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Trả về đối tượng thành công
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Mảng không được coi là plain object, trả về {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Các kiểu thông thường và null sẽ trả về {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('a string')) // {}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};