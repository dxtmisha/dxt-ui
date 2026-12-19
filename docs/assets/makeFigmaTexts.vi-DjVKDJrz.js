import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma-code/Functions/makeFigmaTexts - Theo dõi các phần tử văn bản`}),`
`,l.jsx(n.h1,{id:`makefigmatexts`,children:l.jsx(n.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(n.p,{children:[`Một tiện ích để tự động hóa quá trình theo dõi các thay đổi lựa chọn trong Figma. Nó thiết lập một trình lắng nghe sự kiện `,l.jsx(n.code,{children:`selectionchange`}),` toàn cục, mỗi khi được kích hoạt sẽ thu thập dữ liệu về các phần tử văn bản và ảnh chụp màn hình của trang hiện tại, sau đó gửi thông tin này đến giao diện người dùng (UI) của plugin.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Tham số:`}),`
Không có.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Khởi tạo trong phần chính của plugin (thường là code.ts)
makeFigmaTexts()

// Giờ đây, mỗi khi người dùng thay đổi lựa chọn, 
// UI sẽ nhận được dữ liệu văn bản và ảnh chụp màn hình cập nhật.
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};