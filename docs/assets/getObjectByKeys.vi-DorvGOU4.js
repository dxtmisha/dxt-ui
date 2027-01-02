import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectByKeys - Lấy object theo danh sách khóa`}),`
`,c.jsx(t.h1,{id:`getobjectbykeys`,children:c.jsx(t.code,{children:`getObjectByKeys`})}),`
`,c.jsxs(t.p,{children:[`Tạo và trả về một đối tượng mới chỉ bao gồm các thuộc tính riêng (`,c.jsx(t.code,{children:`hasKey`}),`) có khóa tương ứng nằm trong danh sách truyền vào từ đối tượng nguồn. Các khóa prototype (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), các thuộc tính không tồn tại hoặc có giá trị bằng `,c.jsx(t.code,{children:`undefined`}),` sẽ bị bỏ qua khi sao chép.`]}),`
`,c.jsxs(t.p,{children:[`Dữ liệu nguồn nullish hoặc danh sách khóa bị bỏ qua, nullish hay rỗng sẽ trả về `,c.jsx(t.code,{children:`{}`}),`. Phép sao chép là nông: tham chiếu đến đối tượng và mảng lồng nhau được giữ nguyên. Có thể chọn tường minh các khóa symbol.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — Đối tượng nguồn chứa dữ liệu ban đầu (trong đó `,c.jsx(t.code,{children:`T extends Record<string, unknown>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keys?: readonly K[] | null`}),` — Mảng các khóa cần trích xuất từ đối tượng nguồn (trong đó `,c.jsx(t.code,{children:`K extends keyof T`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Pick<T, K>`}),` — Một đối tượng mới chỉ chứa các thuộc tính riêng đã chọn có giá trị khác `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectByKeys } from '@dxtmisha/functional-basic'

const user = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  age: undefined, // giá trị undefined sẽ bị bỏ qua
  active: true
}

const result = getObjectByKeys(user, ['id', 'name', 'age'])
console.log(result) // { id: 1, name: 'Ivan' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};