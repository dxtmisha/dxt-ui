import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Classes/FigmaStorage - Làm việc với bộ nhớ tài liệu`}),`
`,c.jsxs(t.h1,{id:`lớp-figmastorage`,children:[`Lớp `,c.jsx(t.code,{children:`FigmaStorage`})]}),`
`,c.jsxs(t.p,{children:[`Một lớp bọc cấp cao cho các API `,c.jsx(t.code,{children:`setPluginData`}),` và `,c.jsx(t.code,{children:`getPluginData`}),` của Figma. Nó cho phép lưu trữ dữ liệu có cấu trúc trực tiếp trong tài liệu Figma, theo cách toàn cục (`,c.jsx(t.code,{children:`figma.root`}),`) hoặc đính kèm với các node cụ thể. Dữ liệu này được chia sẻ giữa tất cả người dùng cộng tác trên tệp.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ theo node cụ thể`}),` — Dữ liệu có thể được liên kết với bất kỳ node Figma nào (Frame, Group, v.v.) hoặc gốc của tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập chung`}),` — Không giống như bộ nhớ client, dữ liệu plugin được lưu bên trong tệp `,c.jsx(t.code,{children:`.fig`}),` và được đồng bộ hóa giữa tất cả người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý thực thể`}),` — Lớp sử dụng cơ chế lưu tạm nội bộ để đảm bảo rằng các lệnh gọi lặp lại cho cùng một khóa trên cùng một node sẽ trả về cùng một thực thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động tuần tự hóa`}),` — Xử lý việc chuyển đổi JSON cho các cấu trúc dữ liệu phức tạp một cách minh bạch.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Truy cập một thực thể bằng cách sử dụng các phương thức tĩnh. Bạn có thể cung cấp một node gốc hoặc một ID node.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorage } from '@dxtmisha/figma-code'

// Lấy thực thể cho toàn bộ tài liệu
const globalStorage = FigmaStorage.getInstance<object>('app-settings')

// Lấy thực thể cho một node cụ thể bằng ID
const nodeStorage = await FigmaStorage.getInstanceById<string>('element-name', '1:123')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-dữ-liệu`,children:`Truy cập dữ liệu`}),`
`,c.jsx(t.p,{children:`Các phương thức để quản lý dữ liệu được lưu trữ trong tài liệu.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(defaultValue?: T | (() => T)): T | undefined`}),` — Truy xuất dữ liệu. Thiết lập giá trị mặc định nếu bộ nhớ đang trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Cập nhật dữ liệu và trả về giá trị mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(): this`}),` — Xóa dữ liệu plugin cho khóa đã chỉ định trên node.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý-thực-thể-tĩnh`,children:`Quản lý thực thể (Tĩnh)`}),`
`,c.jsx(t.p,{children:`Các phương thức để truy xuất các thực thể của lớp.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance<T>(name: string, item: UiFigmaNode): FigmaStorage<T>`}),` — Trả về một thực thể cho một node cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstanceById<T>(name: string, id?: string): Promise<FigmaStorage<T>>`}),` — Lấy một thực thể một cách bất đồng bộ bằng ID node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Đặt lại sổ đăng ký các thực thể bộ nhớ được lưu trong cache.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};