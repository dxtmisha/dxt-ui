import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/setRefChanged - Cập nhật giá trị kèm trạng thái thay đổi`}),`
`,c.jsx(t.h1,{id:`setrefchanged`,children:c.jsx(t.code,{children:`setRefChanged`})}),`
`,c.jsxs(t.p,{children:[`Một hàm tiện ích cập nhật giá trị của một biến phản ứng `,c.jsx(t.code,{children:`Ref`}),` chỉ khi giá trị mới khác với giá trị hiện tại, đồng thời trả về một `,c.jsx(t.strong,{children:`giá trị boolean`}),` cho biết việc cập nhật có thực sự xảy ra hay không. Điều này giúp ngăn chặn các kích hoạt phản ứng không cần thiết và dễ dàng kiểm soát các tác vụ phụ (như phát sự kiện hoặc đồng bộ mô hình) chỉ khi trạng thái thay đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<T>`}),` — Phần tử `,c.jsx(t.code,{children:`Ref`}),` phản ứng cần được cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Giá trị mới để gán cho `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu giá trị của `,c.jsx(t.code,{children:`Ref`}),` đã được cập nhật, hoặc `,c.jsx(t.code,{children:`false`}),` nếu giá trị mới bằng nghiêm ngặt (`,c.jsx(t.code,{children:`===`}),`) với giá trị hiện tại.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRefChanged } from '@dxtmisha/functional'

const activeSlide = ref(1)

// Cập nhật giá trị thành 2 và trả về true
if (setRefChanged(activeSlide, 2)) {
  // Chỉ phát sự kiện khi giá trị thực sự thay đổi
}

// Trả về false mà không kích hoạt phản ứng vì giá trị đã là 2
setRefChanged(activeSlide, 2)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};