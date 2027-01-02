import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/computedByLanguage - Thuộc tính computed theo ngôn ngữ`}),`
`,c.jsx(t.h1,{id:`computedbylanguage`,children:c.jsx(t.code,{children:`computedByLanguage`})}),`
`,c.jsx(t.p,{children:`Tạo một thuộc tính computed phản ứng tự động tính toán lại khi ngôn ngữ hiện tại hoặc các phụ thuộc bên trong getter thay đổi.`}),`
`,c.jsx(t.h3,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsx(t.p,{children:`Hàm thực hiện các kiểm tra theo thứ tự sau:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra ngôn ngữ`}),`: Xác minh rằng ngôn ngữ đã được thiết lập thông qua `,c.jsx(t.code,{children:`GeoRef.get().value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra điều kiện`}),`: Nếu tham số `,c.jsx(t.code,{children:`conditions`}),` được cung cấp, nó sẽ được gọi để kiểm tra bổ sung (ví dụ: kiểm tra quyền truy cập hoặc trạng thái tải dữ liệu).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi Getter chính`}),`: Nếu cả hai kiểm tra trên đều vượt qua, `,c.jsx(t.code,{children:`getter`}),` sẽ được gọi. Nếu nó trả về một giá trị (không phải `,c.jsx(t.code,{children:`undefined`}),`), giá trị đó sẽ trở thành kết quả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tùy chọn dự phòng`}),`: Nếu bất kỳ kiểm tra nào thất bại hoặc `,c.jsx(t.code,{children:`getter`}),` trả về `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`getterNone`}),` sẽ được thực thi/trả về.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: ComputedGetter<T>`}),` — Logic chính để lấy giá trị. Chỉ được gọi nếu ngôn ngữ đã thiết lập và các điều kiện được thỏa mãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getterNone?: D | (() => D)`}),` — Giá trị dự phòng hoặc hàm trả về giá trị đó. Đóng vai trò là "Phương án B". Mặc định: `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: () => boolean`}),` — Một hàm điều kiện. Đóng vai trò là "người gác cổng" (gatekeeper): nếu nó trả về `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`getter`}),` chính thậm chí sẽ không được kích hoạt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`debugOptions?: DebuggerOptions`}),` — Tùy chọn dùng để gỡ lỗi các phép tính phản ứng, được hỗ trợ bởi Vue.js.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ComputedRef<T | (D extends () => infer DR ? DR : D)>`}),` — Thuộc tính computed phản ứng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};