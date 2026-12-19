import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-code/Classes/FigmaStorage - Làm việc với bộ nhớ tài liệu`}),`
`,c.jsxs(n.h1,{id:`lớp-figmastorage`,children:[`Lớp `,c.jsx(n.code,{children:`FigmaStorage`})]}),`
`,c.jsxs(n.p,{children:[`Một lớp bọc cấp cao cho các API `,c.jsx(n.code,{children:`setPluginData`}),` và `,c.jsx(n.code,{children:`getPluginData`}),` của Figma. Nó cho phép lưu trữ dữ liệu có cấu trúc trực tiếp trong tài liệu Figma, theo cách toàn cục (`,c.jsx(n.code,{children:`figma.root`}),`) hoặc đính kèm với các node cụ thể. Dữ liệu này được chia sẻ giữa tất cả người dùng cộng tác trên tệp.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ theo node cụ thể`}),` — Dữ liệu có thể được liên kết với bất kỳ node Figma nào (Frame, Group, v.v.) hoặc gốc của tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập chung`}),` — Không giống như bộ nhớ client, dữ liệu plugin được lưu bên trong tệp `,c.jsx(n.code,{children:`.fig`}),` và được đồng bộ hóa giữa tất cả người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý thực thể`}),` — Lớp sử dụng cơ chế lưu tạm nội bộ để đảm bảo rằng các lệnh gọi lặp lại cho cùng một khóa trên cùng một node sẽ trả về cùng một thực thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động tuần tự hóa`}),` — Xử lý việc chuyển đổi JSON cho các cấu trúc dữ liệu phức tạp một cách minh bạch.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Truy cập một thực thể bằng cách sử dụng các phương thức tĩnh. Bạn có thể cung cấp một node gốc hoặc một ID node.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaStorage } from '@dxtmisha/figma-code'

// Lấy thực thể cho toàn bộ tài liệu
const globalStorage = FigmaStorage.getInstance<object>('app-settings')

// Lấy thực thể cho một node cụ thể bằng ID
const nodeStorage = await FigmaStorage.getInstanceById<string>('element-name', '1:123')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-dữ-liệu`,children:`Truy cập dữ liệu`}),`
`,c.jsx(n.p,{children:`Các phương thức để quản lý dữ liệu được lưu trữ trong tài liệu.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(defaultValue?: T | (() => T)): T | undefined`}),` — Truy xuất dữ liệu. Thiết lập giá trị mặc định nếu bộ nhớ đang trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Cập nhật dữ liệu và trả về giá trị mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Xóa dữ liệu plugin cho khóa đã chỉ định trên node.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý-thực-thể-tĩnh`,children:`Quản lý thực thể (Tĩnh)`}),`
`,c.jsx(n.p,{children:`Các phương thức để truy xuất các thực thể của lớp.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance<T>(name: string, item: UiFigmaNode): FigmaStorage<T>`}),` — Trả về một thực thể cho một node cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstanceById<T>(name: string, id?: string): Promise<FigmaStorage<T>>`}),` — Lấy một thực thể một cách bất đồng bộ bằng ID node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Đặt lại sổ đăng ký các thực thể bộ nhớ được lưu trong cache.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};