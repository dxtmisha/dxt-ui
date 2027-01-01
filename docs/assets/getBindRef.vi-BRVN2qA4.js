import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getBindRef - Tạo liên kết (phản ứng)`}),`
`,c.jsx(t.h1,{id:`getbindref`,children:c.jsx(t.code,{children:`getBindRef`})}),`
`,c.jsxs(t.p,{children:[`Phiên bản phản ứng của hàm `,c.jsx(t.a,{href:`../getBind/getBind.vi.mdx`,children:c.jsx(t.code,{children:`getBind`})}),` để tạo các thuộc tính cho một thành phần phụ dựa trên các giá trị phản ứng hoặc bình thường. Nó giúp tạo ra các liên kết nhất quán khi truyền prop từ thành phần cha sang thành phần con, đặc biệt là khi sử dụng `,c.jsx(t.code,{children:`Ref`}),` của Vue.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: RefOrNormal<T | R | undefined | null> | null`}),` — Giá trị đầu vào. Có thể là một ref phản ứng hoặc một đối tượng bình thường chứa nhiều thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameExtra: RefOrNormal<ItemList | undefined> | string = {}`}),` — Các tham số bổ sung hoặc tên thuộc tính sẽ được hợp nhất vào đối tượng liên kết cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string = 'value'`}),` — Tên thuộc tính sẽ sử dụng cho giá trị chính (mặc định là `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`except: boolean = false`}),` — Nếu true, bỏ qua kiểm tra bắt buộc có khóa chính trong đối tượng `,c.jsx(t.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ComputedRef<ConstrBind<R>>`}),` — Một computed ref phản ứng chứa đối tượng các thuộc tính đã được hợp nhất, sẵn sàng để liên kết (ví dụ: thông qua `,c.jsx(t.code,{children:`v-bind`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getBindRef } from '@dxtmisha/functional'

const modelValue = ref('Xin chào')
const extraProps = { placeholder: 'Nhập tại đây...' }

// Tạo một liên kết computed: { value: 'Xin chào', placeholder: 'Nhập tại đây...' }
const bindings = getBindRef(modelValue, extraProps)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};