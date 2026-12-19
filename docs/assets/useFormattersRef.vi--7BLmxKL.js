import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useFormattersRef - Định dạng danh sách`}),`
`,c.jsx(n.h1,{id:`useformattersref`,children:c.jsx(n.code,{children:`useFormattersRef`})}),`
`,c.jsx(n.p,{children:`Một bộ composable để định dạng phản hồi danh sách dữ liệu dựa trên các quy tắc được chỉ định cho từng thuộc tính.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefType<List | undefined>`}),` — danh sách dữ liệu nguồn (Ref hoặc ComputedRef).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Options`}),` — cài đặt định dạng cho từng thuộc tính:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: FormattersType`}),` — loại định dạng (`,c.jsx(n.code,{children:`currency`}),`, `,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`number`}),`, `,c.jsx(n.code,{children:`plural`}),`, `,c.jsx(n.code,{children:`unit`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: object`}),` — cài đặt bổ sung cho loại định dạng cụ thể (ví dụ: mã tiền tệ, định dạng ngày tháng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: function`}),` — hàm tùy chỉnh để chuyển đổi giá trị.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`UseFormattersRef<List, Options>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listFormat: ComputedRef<FormattersReturn<List, Options>>`}),` — danh sách dữ liệu đã được định dạng. Đối với mỗi thuộc tính được chỉ định trong `,c.jsx(n.code,{children:`options`}),`, một trường `,c.jsx(n.code,{children:`{property}Format`}),` tương ứng sẽ được thêm vào các mục. Tự động cập nhật khi locale của `,c.jsx(n.code,{children:`GeoRef`}),` thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — số lượng bản ghi trong danh sách.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Options extends FormattersOptionsList`}),` — kiểu tùy chọn định dạng cho từng thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`List extends FormattersListProp`}),` — kiểu danh sách nguồn (có thể là một mảng hoặc một mục duy nhất).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};