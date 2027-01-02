import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectWithoutKeys - Lấy object loại trừ các khóa`}),`
`,c.jsx(t.h1,{id:`getobjectwithoutkeys`,children:c.jsx(t.code,{children:`getObjectWithoutKeys`})}),`
`,c.jsxs(t.p,{children:[`Tạo và trả về một đối tượng sao chép nông mới loại trừ các thuộc tính có khóa khớp với bất kỳ phần tử nào trong `,c.jsx(t.code,{children:`keys`}),` ở định dạng `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`camelCase`})}),` hoặc `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`kebab-case`})}),`. Mỗi khóa trong `,c.jsx(t.code,{children:`keys`}),` được chuyển đổi một lần qua `,c.jsx(t.code,{children:`toCamelCase`}),` và `,c.jsx(t.code,{children:`toKebabCase`}),` rồi đưa vào `,c.jsx(t.code,{children:`Set`}),` để tra cứu `,c.jsx(t.code,{children:`O(1)`}),` khi sao chép các thuộc tính riêng có thể duyệt từ `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`data`}),` không phải là đối tượng thuần (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, mảng hoặc kiểu nguyên thủy), hàm trả về `,c.jsx(t.code,{children:`{}`}),`. Khi `,c.jsx(t.code,{children:`keys`}),` bị bỏ qua, là `,c.jsx(t.code,{children:`null`}),` hoặc rỗng, hàm trả về ngay bản sao nông `,c.jsx(t.code,{children:`{ ...data }`}),`. Trong quá trình lọc, các khóa gây ô nhiễm prototype (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) bị loại bỏ qua `,c.jsx(t.code,{children:`isPrototypeKey`}),`, trong khi các giá trị falsy hợp lệ (`,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) trên các thuộc tính còn lại và tham chiếu lồng nhau vẫn được giữ nguyên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: (T extends readonly unknown[] ? never : T) | null`}),` — Đối tượng nguồn chứa các thuộc tính ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keys?: readonly (string | number)[] | null`}),` — Danh sách khóa cần loại trừ; mỗi phần tử được chuyển sang chuỗi và khớp theo cả `,c.jsx(t.code,{children:`camelCase`}),` và `,c.jsx(t.code,{children:`kebab-case`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T extends object = Record<string, unknown>`}),` — Kiểu của đối tượng nguồn (hỗ trợ cả `,c.jsx(t.code,{children:`Record`}),` lẫn `,c.jsx(t.code,{children:`interface`}),` trong TypeScript không có index signature; mảng bị loại trừ ở mức kiểu).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Partial<T>`}),` — Một đối tượng nông mới chứa các thuộc tính riêng có thể duyệt từ `,c.jsx(t.code,{children:`data`}),` ngoại trừ các khóa bị loại trừ và khóa prototype.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectWithoutKeys } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};