import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectWithoutKeys - Lấy object loại trừ các khóa`}),`
`,c.jsx(n.h1,{id:`getobjectwithoutkeys`,children:c.jsx(n.code,{children:`getObjectWithoutKeys`})}),`
`,c.jsxs(n.p,{children:[`Tạo và trả về một đối tượng sao chép nông mới loại trừ các thuộc tính có khóa khớp với bất kỳ phần tử nào trong `,c.jsx(n.code,{children:`keys`}),` ở định dạng `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`camelCase`})}),` hoặc `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`kebab-case`})}),`. Mỗi khóa trong `,c.jsx(n.code,{children:`keys`}),` được chuyển đổi một lần qua `,c.jsx(n.code,{children:`toCamelCase`}),` và `,c.jsx(n.code,{children:`toKebabCase`}),` rồi đưa vào `,c.jsx(n.code,{children:`Set`}),` để tra cứu `,c.jsx(n.code,{children:`O(1)`}),` khi sao chép các thuộc tính riêng có thể duyệt từ `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`data`}),` không phải là đối tượng thuần (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, mảng hoặc kiểu nguyên thủy), hàm trả về `,c.jsx(n.code,{children:`{}`}),`. Khi `,c.jsx(n.code,{children:`keys`}),` bị bỏ qua, là `,c.jsx(n.code,{children:`null`}),` hoặc rỗng, hàm trả về ngay bản sao nông `,c.jsx(n.code,{children:`{ ...data }`}),`. Trong quá trình lọc, các khóa gây ô nhiễm prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) bị loại bỏ qua `,c.jsx(n.code,{children:`isPrototypeKey`}),`, trong khi các giá trị falsy hợp lệ (`,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) trên các thuộc tính còn lại và tham chiếu lồng nhau vẫn được giữ nguyên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: (T extends readonly unknown[] ? never : T) | null`}),` — Đối tượng nguồn chứa các thuộc tính ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keys?: readonly (string | number)[] | null`}),` — Danh sách khóa cần loại trừ; mỗi phần tử được chuyển sang chuỗi và khớp theo cả `,c.jsx(n.code,{children:`camelCase`}),` và `,c.jsx(n.code,{children:`kebab-case`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T extends object = Record<string, unknown>`}),` — Kiểu của đối tượng nguồn (hỗ trợ cả `,c.jsx(n.code,{children:`Record`}),` lẫn `,c.jsx(n.code,{children:`interface`}),` trong TypeScript không có index signature; mảng bị loại trừ ở mức kiểu).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Partial<T>`}),` — Một đối tượng nông mới chứa các thuộc tính riêng có thể duyệt từ `,c.jsx(n.code,{children:`data`}),` ngoại trừ các khóa bị loại trừ và khóa prototype.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectWithoutKeys } from '@dxtmisha/functional-basic'

const attrs = {
  'input-attrs': { maxlength: 10 },
  inputAttrs: { placeholder: 'Name' },
  'field-attrs': { class: 'field' },
  fieldAttrs: { id: 'field-id' },
  id: 'root-id',
  class: 'root-class'
}

const rootAttrs = getObjectWithoutKeys(attrs, ['inputAttrs', 'fieldAttrs'])
console.log(rootAttrs) // { id: 'root-id', class: 'root-class' }

// Hoạt động tương tự với khóa đầu vào ở định dạng kebab-case hoặc snake_case
const sameResult = getObjectWithoutKeys(attrs, ['input-attrs', 'field_attrs'])
console.log(sameResult) // { id: 'root-id', class: 'root-class' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};