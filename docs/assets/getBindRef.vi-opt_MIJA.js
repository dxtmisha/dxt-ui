import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/getBindRef - Tạo liên kết (phản ứng)`}),`
`,c.jsx(n.h1,{id:`getbindref`,children:c.jsx(n.code,{children:`getBindRef`})}),`
`,c.jsxs(n.p,{children:[`Phiên bản phản ứng của hàm `,c.jsx(n.a,{href:`../getBind/getBind.vi.mdx`,children:c.jsx(n.code,{children:`getBind`})}),` để tạo các thuộc tính cho một thành phần phụ dựa trên các giá trị phản ứng hoặc bình thường. Nó giúp tạo ra các liên kết nhất quán khi truyền prop từ thành phần cha sang thành phần con, đặc biệt là khi sử dụng `,c.jsx(n.code,{children:`Ref`}),` của Vue.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: RefOrNormal<T | R | undefined | null> | null`}),` — Giá trị đầu vào. Có thể là một ref phản ứng hoặc một đối tượng bình thường chứa nhiều thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameExtra: RefOrNormal<ItemList | undefined> | string = {}`}),` — Các tham số bổ sung hoặc tên thuộc tính sẽ được hợp nhất vào đối tượng liên kết cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string = 'value'`}),` — Tên thuộc tính sẽ sử dụng cho giá trị chính (mặc định là `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`except: boolean = false`}),` — Nếu true, bỏ qua kiểm tra bắt buộc có khóa chính trong đối tượng `,c.jsx(n.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ComputedRef<ConstrBind<R>>`}),` — Một computed ref phản ứng chứa đối tượng các thuộc tính đã được hợp nhất, sẵn sàng để liên kết (ví dụ: thông qua `,c.jsx(n.code,{children:`v-bind`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getBindRef } from '@dxtmisha/functional'

const modelValue = ref('Xin chào')
const extraProps = { placeholder: 'Nhập tại đây...' }

// Tạo một liên kết computed: { value: 'Xin chào', placeholder: 'Nhập tại đây...' }
const bindings = getBindRef(modelValue, extraProps)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};