import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/goScrollSmooth - Cuộn mượt đến phần tử`}),`
`,c.jsx(n.h1,{id:`goscrollsmooth`,children:c.jsx(n.code,{children:`goScrollSmooth`})}),`
`,c.jsx(n.p,{children:`Cung cấp trải nghiệm cuộn mượt mà (smooth scrolling) đưa vùng nhìn của cửa sổ trình duyệt hoặc vùng chứa (container) đến vị trí của một phần tử được chỉ định.`}),`
`,c.jsxs(n.p,{children:[`Hàm trước tiên sẽ xác minh khả năng hỗ trợ phương thức `,c.jsx(n.code,{children:`scrollIntoView`}),` mặc định của phần tử muốn nhắm tới. Nếu được hỗ trợ và không có tham số khoảng bù định vị `,c.jsx(n.code,{children:`shift`}),`, hàm sử dụng phương thức native đó. Mặt khác, khi yêu cầu `,c.jsx(n.code,{children:`shift`}),` (ví dụ, để trừ đi chiều cao của một thanh menu cố định (fixed header) bị đè lên element), hàm sẽ tự động đo lường độ dời bằng `,c.jsx(n.code,{children:`getBoundingClientRect`}),` và điều khiển thanh cuộn bằng `,c.jsx(n.code,{children:`window.scrollTo`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Nhánh native dùng `,c.jsx(n.code,{children:`behavior`}),`, `,c.jsx(n.code,{children:`block`}),` và `,c.jsx(n.code,{children:`inline`}),`, mặc định lần lượt là `,c.jsx(n.code,{children:`'smooth'`}),`, `,c.jsx(n.code,{children:`'start'`}),` và `,c.jsx(n.code,{children:`'start'`}),`. `,c.jsx(n.code,{children:`shift`}),` khác 0 hoặc việc thiếu `,c.jsx(n.code,{children:`scrollIntoView`}),` chọn nhánh dự phòng chỉ cuộn cửa sổ theo chiều dọc: nhánh này dùng `,c.jsx(n.code,{children:`behavior`}),` và `,c.jsx(n.code,{children:`block`}),`, nhưng không xử lý `,c.jsx(n.code,{children:`inline`}),` hay vùng cuộn lồng nhau. Khi không có môi trường DOM hoặc phần tử đích, hàm không thực hiện thao tác nào.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: HTMLElement | Element | null`}),` — Phần tử (`,c.jsx(n.code,{children:`HTMLElement`}),` hoặc `,c.jsx(n.code,{children:`Element`}),`) cần cuộn tới. Xử lý an toàn khi nhận `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ScrollIntoViewOptions`}),` — (Tùy chọn) Các tham số định cấu hình chuyển tiếp cho `,c.jsx(n.code,{children:`scrollIntoView`}),` (ví dụ: `,c.jsx(n.code,{children:`behavior`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`inline`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`shift?: number`}),` — (Tùy chọn) Giá trị điểm bù lề trên (theo pixel) giúp phần tử tránh bị che khuất bởi các thanh điều hướng được cố định. Mặc định là `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`}),` — Hàm này không có giá trị trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScrollSmooth } from '@dxtmisha/functional-basic'

const section = document.getElementById('contact-us')

// Tiến hành cuộn mượt mặc định tới phần tử
goScrollSmooth(section)

// Cuộn có bổ sung khoảng dãn vùng bù đắp 60px (trừ đi thanh header fixed ở trên)
goScrollSmooth(section, { behavior: 'smooth' }, 60)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};