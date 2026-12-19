import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectByKeys - Lấy object theo danh sách khóa`}),`
`,c.jsx(n.h1,{id:`getobjectbykeys`,children:c.jsx(n.code,{children:`getObjectByKeys`})}),`
`,c.jsxs(n.p,{children:[`Tạo và trả về một đối tượng mới chỉ bao gồm các thuộc tính riêng (`,c.jsx(n.code,{children:`hasKey`}),`) có khóa tương ứng nằm trong danh sách truyền vào từ đối tượng nguồn. Các khóa prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), các thuộc tính không tồn tại hoặc có giá trị bằng `,c.jsx(n.code,{children:`undefined`}),` sẽ bị bỏ qua khi sao chép.`]}),`
`,c.jsxs(n.p,{children:[`Dữ liệu nguồn nullish hoặc danh sách khóa bị bỏ qua, nullish hay rỗng sẽ trả về `,c.jsx(n.code,{children:`{}`}),`. Phép sao chép là nông: tham chiếu đến đối tượng và mảng lồng nhau được giữ nguyên. Có thể chọn tường minh các khóa symbol.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Đối tượng nguồn chứa dữ liệu ban đầu (trong đó `,c.jsx(n.code,{children:`T extends Record<string, unknown>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keys?: readonly K[] | null`}),` — Mảng các khóa cần trích xuất từ đối tượng nguồn (trong đó `,c.jsx(n.code,{children:`K extends keyof T`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Pick<T, K>`}),` — Một đối tượng mới chỉ chứa các thuộc tính riêng đã chọn có giá trị khác `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectByKeys } from '@dxtmisha/functional-basic'

const user = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  age: undefined, // giá trị undefined sẽ bị bỏ qua
  active: true
}

const result = getObjectByKeys(user, ['id', 'name', 'age'])
console.log(result) // { id: 1, name: 'Ivan' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};