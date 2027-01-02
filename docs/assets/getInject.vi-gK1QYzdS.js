import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getInject - Truy cập an toàn giá trị Inject`}),`
`,c.jsx(t.h1,{id:`getinject`,children:c.jsx(t.code,{children:`getInject`})}),`
`,c.jsxs(t.p,{children:[`Hàm tiện ích đọc giá trị provide/inject một cách an toàn theo khóa hoặc `,c.jsx(t.code,{children:`InjectionKey`}),` khi có ngữ cảnh inject Vue hoạt động (`,c.jsx(t.code,{children:`hasInjectionContext()`}),`). Giữ nguyên các giá trị falsy (`,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) và chỉ coi `,c.jsx(t.code,{children:`null`}),` cùng `,c.jsx(t.code,{children:`undefined`}),` là vắng mặt, trả về giá trị dự phòng `,c.jsx(t.code,{children:`defaultValue`}),`. Khi được gọi bên ngoài ngữ cảnh inject, hàm trả về `,c.jsx(t.code,{children:`defaultValue`}),` mà không phát cảnh báo trong console.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: InjectionKey<T> | string`}),` — Khóa chuỗi hoặc `,c.jsx(t.code,{children:`InjectionKey<T>`}),` có kiểu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D | (() => D)`}),` — Giá trị dự phòng tùy chọn hoặc hàm factory khi khóa vắng mặt hoặc khi gọi ngoài ngữ cảnh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`InjectedValue<T, D>`}),` — Giá trị được cung cấp, `,c.jsx(t.code,{children:`defaultValue`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type InjectionKey } from 'vue'
import { getInject } from '@dxtmisha/functional'

// 1. Với khóa chuỗi và giá trị mặc định
const theme = getInject('theme', 'dark') // string

// 2. Với hàm factory giá trị mặc định
const config = getInject('config', () => ({ debug: false }))

// 3. Với InjectionKey có kiểu dữ liệu
interface UserService {
  name: string
}
const userKey: InjectionKey<UserService> = Symbol('user')
const user = getInject(userKey) // UserService | undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};