import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/computedByLanguage - Thuộc tính computed theo ngôn ngữ`}),`
`,c.jsx(n.h1,{id:`computedbylanguage`,children:c.jsx(n.code,{children:`computedByLanguage`})}),`
`,c.jsx(n.p,{children:`Tạo một thuộc tính computed phản ứng tự động tính toán lại khi ngôn ngữ hiện tại hoặc các phụ thuộc bên trong getter thay đổi.`}),`
`,c.jsx(n.h3,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsx(n.p,{children:`Hàm thực hiện các kiểm tra theo thứ tự sau:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra ngôn ngữ`}),`: Xác minh rằng ngôn ngữ đã được thiết lập thông qua `,c.jsx(n.code,{children:`GeoRef.get().value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra điều kiện`}),`: Nếu tham số `,c.jsx(n.code,{children:`conditions`}),` được cung cấp, nó sẽ được gọi để kiểm tra bổ sung (ví dụ: kiểm tra quyền truy cập hoặc trạng thái tải dữ liệu).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi Getter chính`}),`: Nếu cả hai kiểm tra trên đều vượt qua, `,c.jsx(n.code,{children:`getter`}),` sẽ được gọi. Nếu nó trả về một giá trị (không phải `,c.jsx(n.code,{children:`undefined`}),`), giá trị đó sẽ trở thành kết quả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tùy chọn dự phòng`}),`: Nếu bất kỳ kiểm tra nào thất bại hoặc `,c.jsx(n.code,{children:`getter`}),` trả về `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`getterNone`}),` sẽ được thực thi/trả về.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: ComputedGetter<T>`}),` — Logic chính để lấy giá trị. Chỉ được gọi nếu ngôn ngữ đã thiết lập và các điều kiện được thỏa mãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getterNone?: D | (() => D)`}),` — Giá trị dự phòng hoặc hàm trả về giá trị đó. Đóng vai trò là "Phương án B". Mặc định: `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: () => boolean`}),` — Một hàm điều kiện. Đóng vai trò là "người gác cổng" (gatekeeper): nếu nó trả về `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`getter`}),` chính thậm chí sẽ không được kích hoạt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`debugOptions?: DebuggerOptions`}),` — Tùy chọn dùng để gỡ lỗi các phép tính phản ứng, được hỗ trợ bởi Vue.js.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ComputedRef<T | (D extends () => infer DR ? DR : D)>`}),` — Thuộc tính computed phản ứng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'
import { ref } from 'vue'

// Sử dụng cơ bản
const label = computedByLanguage(() => translateKey('hello'))

// Với giá trị dự phòng
const title = computedByLanguage(
  () => translateKey('page.title'),
  () => 'Untitled'
)

// Với điều kiện bổ sung
const isReady = ref(true)
const content = computedByLanguage(
  () => translateKey('content'),
  () => 'Loading...',
  () => isReady.value
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};