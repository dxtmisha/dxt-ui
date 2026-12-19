import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/ScrollbarWidthRef - Chiều rộng thanh cuộn`}),`
`,c.jsx(n.h1,{id:`lớp-scrollbarwidthref`,children:`Lớp ScrollbarWidthRef`}),`
`,c.jsxs(n.p,{children:[`Lớp bọc phản ứng cho phép đo thanh cuộn bất đồng bộ. Trong môi trường DOM, lớp yêu cầu cờ và chiều rộng pixel độc lập qua `,c.jsx(n.code,{children:`ScrollbarWidth`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái ban đầu`}),` — `,c.jsx(n.code,{children:`item`}),` là undefined, `,c.jsx(n.code,{children:`width`}),` là 0.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả độc lập`}),` — cờ và chiều rộng có thể hoàn tất theo thứ tự bất kỳ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR`}),` — không yêu cầu đo trình duyệt ngoài môi trường DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor()`})}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is`}),` cho biết cờ đã có giá trị: cả `,c.jsx(n.code,{children:`true`}),` và `,c.jsx(n.code,{children:`false`}),` đều làm trạng thái sẵn sàng thành true. Điều này không đảm bảo promise chiều rộng độc lập đã hoàn tất. Lớp đo một lần khi tạo, không đăng ký resize. Không có phương thức công khai ngoài hàm dựng.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ScrollbarWidthRef } from '@dxtmisha/functional'

const scrollbar = /*#__PURE__*/ new ScrollbarWidthRef()
const ready = scrollbar.is
const width = scrollbar.width
`})}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<boolean | undefined>`}),` — Kết quả ScrollbarWidth.is(): true khi chiều rộng đo được khác -1 và không quá 8 pixel; ban đầu undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: Ref<number>`}),` — Chiều rộng pixel; ban đầu 0, cập nhật độc lập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is: ComputedRef<boolean>`}),` — Đúng khi item có giá trị, không phụ thuộc giá trị cờ hoặc chiều rộng đã sẵn sàng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.p,{children:`Không có phương thức công khai; sử dụng các thuộc tính được mô tả ở trên.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};