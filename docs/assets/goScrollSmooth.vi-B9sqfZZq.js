import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/goScrollSmooth - Cuộn mượt đến phần tử`}),`
`,c.jsx(t.h1,{id:`goscrollsmooth`,children:c.jsx(t.code,{children:`goScrollSmooth`})}),`
`,c.jsx(t.p,{children:`Cung cấp trải nghiệm cuộn mượt mà (smooth scrolling) đưa vùng nhìn của cửa sổ trình duyệt hoặc vùng chứa (container) đến vị trí của một phần tử được chỉ định.`}),`
`,c.jsxs(t.p,{children:[`Hàm trước tiên sẽ xác minh khả năng hỗ trợ phương thức `,c.jsx(t.code,{children:`scrollIntoView`}),` mặc định của phần tử muốn nhắm tới. Nếu được hỗ trợ và không có tham số khoảng bù định vị `,c.jsx(t.code,{children:`shift`}),`, hàm sử dụng phương thức native đó. Mặt khác, khi yêu cầu `,c.jsx(t.code,{children:`shift`}),` (ví dụ, để trừ đi chiều cao của một thanh menu cố định (fixed header) bị đè lên element), hàm sẽ tự động đo lường độ dời bằng `,c.jsx(t.code,{children:`getBoundingClientRect`}),` và điều khiển thanh cuộn bằng `,c.jsx(t.code,{children:`window.scrollTo`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Nhánh native dùng `,c.jsx(t.code,{children:`behavior`}),`, `,c.jsx(t.code,{children:`block`}),` và `,c.jsx(t.code,{children:`inline`}),`, mặc định lần lượt là `,c.jsx(t.code,{children:`'smooth'`}),`, `,c.jsx(t.code,{children:`'start'`}),` và `,c.jsx(t.code,{children:`'start'`}),`. `,c.jsx(t.code,{children:`shift`}),` khác 0 hoặc việc thiếu `,c.jsx(t.code,{children:`scrollIntoView`}),` chọn nhánh dự phòng chỉ cuộn cửa sổ theo chiều dọc: nhánh này dùng `,c.jsx(t.code,{children:`behavior`}),` và `,c.jsx(t.code,{children:`block`}),`, nhưng không xử lý `,c.jsx(t.code,{children:`inline`}),` hay vùng cuộn lồng nhau. Khi không có môi trường DOM hoặc phần tử đích, hàm không thực hiện thao tác nào.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: HTMLElement | Element | null`}),` — Phần tử (`,c.jsx(t.code,{children:`HTMLElement`}),` hoặc `,c.jsx(t.code,{children:`Element`}),`) cần cuộn tới. Xử lý an toàn khi nhận `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ScrollIntoViewOptions`}),` — (Tùy chọn) Các tham số định cấu hình chuyển tiếp cho `,c.jsx(t.code,{children:`scrollIntoView`}),` (ví dụ: `,c.jsx(t.code,{children:`behavior`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`inline`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`shift?: number`}),` — (Tùy chọn) Giá trị điểm bù lề trên (theo pixel) giúp phần tử tránh bị che khuất bởi các thanh điều hướng được cố định. Mặc định là `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`}),` — Hàm này không có giá trị trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScrollSmooth } from '@dxtmisha/functional-basic'

const section = document.getElementById('contact-us')

// Tiến hành cuộn mượt mặc định tới phần tử
goScrollSmooth(section)

// Cuộn có bổ sung khoảng dãn vùng bù đắp 60px (trừ đi thanh header fixed ở trên)
goScrollSmooth(section, { behavior: 'smooth' }, 60)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};