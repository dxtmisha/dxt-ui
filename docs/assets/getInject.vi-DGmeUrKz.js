import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getInject - Truy cập an toàn giá trị Inject`}),`
`,c.jsx(n.h1,{id:`getinject`,children:c.jsx(n.code,{children:`getInject`})}),`
`,c.jsxs(n.p,{children:[`Hàm tiện ích đọc giá trị provide/inject một cách an toàn theo khóa hoặc `,c.jsx(n.code,{children:`InjectionKey`}),` khi có ngữ cảnh inject Vue hoạt động (`,c.jsx(n.code,{children:`hasInjectionContext()`}),`). Giữ nguyên các giá trị falsy (`,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) và chỉ coi `,c.jsx(n.code,{children:`null`}),` cùng `,c.jsx(n.code,{children:`undefined`}),` là vắng mặt, trả về giá trị dự phòng `,c.jsx(n.code,{children:`defaultValue`}),`. Khi được gọi bên ngoài ngữ cảnh inject, hàm trả về `,c.jsx(n.code,{children:`defaultValue`}),` mà không phát cảnh báo trong console.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: InjectionKey<T> | string`}),` — Khóa chuỗi hoặc `,c.jsx(n.code,{children:`InjectionKey<T>`}),` có kiểu dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D | (() => D)`}),` — Giá trị dự phòng tùy chọn hoặc hàm factory khi khóa vắng mặt hoặc khi gọi ngoài ngữ cảnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`InjectedValue<T, D>`}),` — Giá trị được cung cấp, `,c.jsx(n.code,{children:`defaultValue`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type InjectionKey } from 'vue'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};