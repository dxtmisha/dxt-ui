import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Classes/FigmaTopLevelFrames - Quản lý các frame cấp cao nhất`}),`
`,c.jsxs(t.h1,{id:`lớp-figmatoplevelframes`,children:[`Lớp `,c.jsx(t.code,{children:`FigmaTopLevelFrames`})]}),`
`,c.jsx(t.p,{children:`Một lớp tiện ích tĩnh để quản lý và đồng bộ hóa danh sách các frame và section cấp cao nhất trên trang Figma hiện tại. Nó định dạng các node thành một danh sách đơn giản hóa để hiển thị trong giao diện người dùng (UI) của plugin.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo danh sách tự động`}),` — Tự động xác định các frame và section tại gốc của trang hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dữ liệu hình ảnh`}),` — Xuất ảnh chụp màn hình JPG cho mỗi frame để cung cấp bản xem trước trực quan trong UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp tin nhắn`}),` — Phương thức `,c.jsx(t.code,{children:`send()`}),` thiết lập các trình lắng nghe để tự động phản hồi các yêu cầu từ UI về danh sách frame.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Vì đây là một lớp tĩnh, không cần khởi tạo thực thể. Thông thường, bạn chỉ cần gọi thiết lập giao tiếp trong tệp plugin chính của mình.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames } from '@dxtmisha/figma-code'

// Thiết lập trình lắng nghe cho các yêu cầu từ UI
FigmaTopLevelFrames.send()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-xuất-dữ-liệu`,children:`Truy xuất dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(): Promise<UiFigmaFramesList>`}),` — Truy xuất, định dạng và lưu tạm danh sách các frame cấp cao nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Đặt lại danh sách frame đã lưu trong cache.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`giao-tiếp-communication`,children:`Giao tiếp (Communication)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static send(): void`}),` — Khởi tạo các trình lắng nghe `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` để xử lý các yêu cầu danh sách frame từ UI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`uifigmaframeslist`,children:c.jsx(t.code,{children:`UiFigmaFramesList`})}),`
`,c.jsx(t.p,{children:`Một mảng các đối tượng đại diện cho các frame cấp cao nhất.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — ID duy nhất của frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Uint8Array | string`}),` — Ảnh chụp màn hình JPG đã xuất của frame.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};