import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Classes/FigmaClientStorage - Làm việc với bộ nhớ client`}),`
`,c.jsxs(t.h1,{id:`lớp-figmaclientstorage`,children:[`Lớp `,c.jsx(t.code,{children:`FigmaClientStorage`})]}),`
`,c.jsxs(t.p,{children:[`Một lớp bọc cấp cao cho API `,c.jsx(t.code,{children:`clientStorage`}),` của Figma. Nó cung cấp một giao diện thuận tiện để lưu trữ dữ liệu bền vững trên máy tính của người dùng, hỗ trợ lưu trữ tạm thời (caching), các giá trị mặc định và quản lý dữ liệu tự động.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập Singleton`}),` — Sử dụng `,c.jsx(t.code,{children:`getInstance()`}),` để đảm bảo quyền truy cập nhất quán vào cùng một khóa bộ nhớ từ các phần khác nhau của plugin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giá trị mặc định`}),` — Phương thức `,c.jsx(t.code,{children:`get()`}),` có thể nhận một giá trị mặc định hoặc một hàm bất đồng bộ để khởi tạo bộ nhớ nếu nó đang trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Cache`}),` — Tích hợp với `,c.jsx(t.code,{children:`FigmaStorageData`}),` để quản lý độ tươi mới của dữ liệu và giảm thiểu các lệnh gọi API dư thừa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Truy cập một thực thể bằng cách sử dụng phương thức tĩnh `,c.jsx(t.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaClientStorage } from '@dxtmisha/figma-code'

// Lấy thực thể cho 'user-settings'
const storage = FigmaClientStorage.getInstance<object>('user-settings')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-dữ-liệu`,children:`Truy cập dữ liệu`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Truy xuất dữ liệu từ bộ nhớ. Nếu bộ nhớ trống và một giá trị mặc định được cung cấp, nó sẽ thiết lập và trả về giá trị đó.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T | Promise<T>)`}),` — (Tùy chọn) Một giá trị hoặc hàm để khởi tạo bộ nhớ nếu không tìm thấy dữ liệu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Giá trị được lưu trữ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const theme = await storage.get('light')
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:`Cập nhật dữ liệu trong bộ nhớ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | (() => T | Promise<T>)`}),` — Giá trị mới hoặc một hàm trả về giá trị đó.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Giá trị mới vừa được thiết lập.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.set('dark')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Xóa dữ liệu liên kết với khóa bộ nhớ.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.remove()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsx(t.p,{children:`Phương thức tĩnh để đặt lại sổ đăng ký tất cả các thực thể bộ nhớ được lưu trong bộ nhớ đệm.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`FigmaClientStorage.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};