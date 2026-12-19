import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-code/Classes/FigmaFramesSelected - Quản lý các frame được chọn`}),`
`,c.jsxs(n.h1,{id:`lớp-figmaframesselected`,children:[`Lớp `,c.jsx(n.code,{children:`FigmaFramesSelected`})]}),`
`,c.jsx(n.p,{children:`Một lớp tiện ích tĩnh để quản lý danh sách các định danh frame được người dùng chọn trong ngữ cảnh của plugin. Nó xử lý việc lưu trữ dữ liệu bền vững bằng cách sử dụng bộ nhớ của Figma và đảm bảo đồng bộ hóa giữa logic của plugin và giao diện người dùng.`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ dữ liệu bền vững`}),` — Danh sách các ID được chọn được lưu qua `,c.jsx(n.code,{children:`FigmaStorage`}),`, cho phép lựa chọn tồn tại qua các phiên làm việc của plugin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa hai chiều`}),` — Phương thức `,c.jsx(n.code,{children:`send()`}),` khởi tạo các trình lắng nghe tin nhắn từ UI, cho phép cập nhật danh sách lựa chọn một cách liền mạch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Caching hiệu quả`}),` — Sử dụng bộ nhớ đệm nội bộ để cung cấp quyền truy cập tức thì vào danh sách lựa chọn mà không cần đọc bộ nhớ thường xuyên.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Vì đây là một lớp tĩnh, không cần khởi tạo thực thể. Thông thường, bạn chỉ cần gọi thiết lập giao tiếp trong tệp plugin chính của mình.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaFramesSelected } from '@dxtmisha/figma-code'

// Thiết lập các trình lắng nghe tin nhắn từ UI
FigmaFramesSelected.send()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý-lựa-chọn-selection-management`,children:`Quản lý lựa chọn (Selection Management)`}),`
`,c.jsx(n.p,{children:`Các phương thức để tương tác với danh sách ID frame được chọn hiện tại.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: string): boolean`}),` — Kiểm tra xem một ID frame cụ thể có nằm trong danh sách lựa chọn hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string[]`}),` — Truy xuất danh sách ID frame được chọn hiện tại (sử dụng cache).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(id: string): void`}),` — Thêm một ID frame vào danh sách và lưu thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: string): void`}),` — Xóa một ID frame khỏi danh sách và lưu thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Đặt lại danh sách ID frame đã lưu trong cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggle(id: string, selected: boolean): void`}),` — Thêm hoặc xóa một ID dựa trên cờ `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`giao-tiếp-communication`,children:`Giao tiếp (Communication)`}),`
`,c.jsx(n.p,{children:`Các phương thức để đồng bộ hóa trạng thái với UI.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(): void`}),` — Thiết lập các trình lắng nghe `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` để xử lý các bản cập nhật lựa chọn từ UI.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};