import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma-code/Functions/setupClientStorage - Thiết lập các trình xử lý bộ nhớ client`}),`
`,l.jsx(r.h1,{id:`setupclientstorage`,children:l.jsx(r.code,{children:`setupClientStorage`})}),`
`,l.jsxs(r.p,{children:[`Một tiện ích để thiết lập các trình xử lý yêu cầu cho bộ nhớ client (`,l.jsx(r.code,{children:`clientStorage`}),`) của Figma. Nó kết nối các yêu cầu từ giao diện người dùng (GET/SET) với các hoạt động đọc và ghi thực tế ở phía plugin.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Tham số:`}),`
Không có.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Trả về:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { setupClientStorage } from '@dxtmisha/figma-code'

// Khởi tạo trong phần chính của plugin (thường là code.ts)
setupClientStorage()

// Bây giờ UI có thể sử dụng fetchClientStorage và sendClientStorage 
// để tương tác với clientStorage của Figma.
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};