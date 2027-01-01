import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/ScrollbarWidthRef - Chiều rộng thanh cuộn`}),`
`,c.jsx(t.h1,{id:`lớp-scrollbarwidthref`,children:`Lớp ScrollbarWidthRef`}),`
`,c.jsxs(t.p,{children:[`Lớp bọc phản ứng cho phép đo thanh cuộn bất đồng bộ. Trong môi trường DOM, lớp yêu cầu cờ và chiều rộng pixel độc lập qua `,c.jsx(t.code,{children:`ScrollbarWidth`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái ban đầu`}),` — `,c.jsx(t.code,{children:`item`}),` là undefined, `,c.jsx(t.code,{children:`width`}),` là 0.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết quả độc lập`}),` — cờ và chiều rộng có thể hoàn tất theo thứ tự bất kỳ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn SSR`}),` — không yêu cầu đo trình duyệt ngoài môi trường DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor()`})}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is`}),` cho biết cờ đã có giá trị: cả `,c.jsx(t.code,{children:`true`}),` và `,c.jsx(t.code,{children:`false`}),` đều làm trạng thái sẵn sàng thành true. Điều này không đảm bảo promise chiều rộng độc lập đã hoàn tất. Lớp đo một lần khi tạo, không đăng ký resize. Không có phương thức công khai ngoài hàm dựng.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ScrollbarWidthRef } from '@dxtmisha/functional'

const scrollbar = /*#__PURE__*/ new ScrollbarWidthRef()
const ready = scrollbar.is
const width = scrollbar.width
`})}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<boolean | undefined>`}),` — Kết quả ScrollbarWidth.is(): true khi chiều rộng đo được khác -1 và không quá 8 pixel; ban đầu undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: Ref<number>`}),` — Chiều rộng pixel; ban đầu 0, cập nhật độc lập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is: ComputedRef<boolean>`}),` — Đúng khi item có giá trị, không phụ thuộc giá trị cờ hoặc chiều rộng đã sẵn sàng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.p,{children:`Không có phương thức công khai; sử dụng các thuộc tính được mô tả ở trên.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};