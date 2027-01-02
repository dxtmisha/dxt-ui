import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useFormattersRef - Định dạng danh sách`}),`
`,c.jsx(t.h1,{id:`useformattersref`,children:c.jsx(t.code,{children:`useFormattersRef`})}),`
`,c.jsx(t.p,{children:`Một bộ composable để định dạng phản hồi danh sách dữ liệu dựa trên các quy tắc được chỉ định cho từng thuộc tính.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefType<List | undefined>`}),` — danh sách dữ liệu nguồn (Ref hoặc ComputedRef).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Options`}),` — cài đặt định dạng cho từng thuộc tính:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: FormattersType`}),` — loại định dạng (`,c.jsx(t.code,{children:`currency`}),`, `,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`number`}),`, `,c.jsx(t.code,{children:`plural`}),`, `,c.jsx(t.code,{children:`unit`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: object`}),` — cài đặt bổ sung cho loại định dạng cụ thể (ví dụ: mã tiền tệ, định dạng ngày tháng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: function`}),` — hàm tùy chỉnh để chuyển đổi giá trị.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`UseFormattersRef<List, Options>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listFormat: ComputedRef<FormattersReturn<List, Options>>`}),` — danh sách dữ liệu đã được định dạng. Đối với mỗi thuộc tính được chỉ định trong `,c.jsx(t.code,{children:`options`}),`, một trường `,c.jsx(t.code,{children:`{property}Format`}),` tương ứng sẽ được thêm vào các mục. Tự động cập nhật khi locale của `,c.jsx(t.code,{children:`GeoRef`}),` thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — số lượng bản ghi trong danh sách.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Options extends FormattersOptionsList`}),` — kiểu tùy chọn định dạng cho từng thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`List extends FormattersListProp`}),` — kiểu danh sách nguồn (có thể là một mảng hoặc một mục duy nhất).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useFormattersRef } from '@dxtmisha/functional'
import { FormattersType } from '@dxtmisha/functional-basic'

const items = ref([
  { id: 1, price: 100, firstName: 'Hùng', lastName: 'Nguyễn' },
  { id: 2, price: 250, firstName: 'Lan', lastName: 'Trần' }
])

const { listFormat } = useFormattersRef(items, {
  price: { type: FormattersType.currency },
  name: { type: FormattersType.name }
})

// listFormat.value sẽ chứa:
// [
//   { ..., priceFormat: '100,00 ₫', nameFormat: 'Nguyễn Hùng' },
//   { ..., priceFormat: '250,00 ₫', nameFormat: 'Trần Lan' }
// ]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};