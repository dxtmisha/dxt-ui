import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/setRefChanged - Cập nhật giá trị kèm trạng thái thay đổi`}),`
`,c.jsx(n.h1,{id:`setrefchanged`,children:c.jsx(n.code,{children:`setRefChanged`})}),`
`,c.jsxs(n.p,{children:[`Một hàm tiện ích cập nhật giá trị của một biến phản ứng `,c.jsx(n.code,{children:`Ref`}),` chỉ khi giá trị mới khác với giá trị hiện tại, đồng thời trả về một `,c.jsx(n.strong,{children:`giá trị boolean`}),` cho biết việc cập nhật có thực sự xảy ra hay không. Điều này giúp ngăn chặn các kích hoạt phản ứng không cần thiết và dễ dàng kiểm soát các tác vụ phụ (như phát sự kiện hoặc đồng bộ mô hình) chỉ khi trạng thái thay đổi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<T>`}),` — Phần tử `,c.jsx(n.code,{children:`Ref`}),` phản ứng cần được cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Giá trị mới để gán cho `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu giá trị của `,c.jsx(n.code,{children:`Ref`}),` đã được cập nhật, hoặc `,c.jsx(n.code,{children:`false`}),` nếu giá trị mới bằng nghiêm ngặt (`,c.jsx(n.code,{children:`===`}),`) với giá trị hiện tại.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRefChanged } from '@dxtmisha/functional'

const activeSlide = ref(1)

// Cập nhật giá trị thành 2 và trả về true
if (setRefChanged(activeSlide, 2)) {
  // Chỉ phát sự kiện khi giá trị thực sự thay đổi
}

// Trả về false mà không kích hoạt phản ứng vì giá trị đã là 2
setRefChanged(activeSlide, 2)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};