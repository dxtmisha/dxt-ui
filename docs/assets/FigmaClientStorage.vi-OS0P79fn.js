import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-code/Classes/FigmaClientStorage - Làm việc với bộ nhớ client`}),`
`,c.jsxs(n.h1,{id:`lớp-figmaclientstorage`,children:[`Lớp `,c.jsx(n.code,{children:`FigmaClientStorage`})]}),`
`,c.jsxs(n.p,{children:[`Một lớp bọc cấp cao cho API `,c.jsx(n.code,{children:`clientStorage`}),` của Figma. Nó cung cấp một giao diện thuận tiện để lưu trữ dữ liệu bền vững trên máy tính của người dùng, hỗ trợ lưu trữ tạm thời (caching), các giá trị mặc định và quản lý dữ liệu tự động.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập Singleton`}),` — Sử dụng `,c.jsx(n.code,{children:`getInstance()`}),` để đảm bảo quyền truy cập nhất quán vào cùng một khóa bộ nhớ từ các phần khác nhau của plugin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị mặc định`}),` — Phương thức `,c.jsx(n.code,{children:`get()`}),` có thể nhận một giá trị mặc định hoặc một hàm bất đồng bộ để khởi tạo bộ nhớ nếu nó đang trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Cache`}),` — Tích hợp với `,c.jsx(n.code,{children:`FigmaStorageData`}),` để quản lý độ tươi mới của dữ liệu và giảm thiểu các lệnh gọi API dư thừa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Truy cập một thực thể bằng cách sử dụng phương thức tĩnh `,c.jsx(n.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaClientStorage } from '@dxtmisha/figma-code'

// Lấy thực thể cho 'user-settings'
const storage = FigmaClientStorage.getInstance<object>('user-settings')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-dữ-liệu`,children:`Truy cập dữ liệu`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Truy xuất dữ liệu từ bộ nhớ. Nếu bộ nhớ trống và một giá trị mặc định được cung cấp, nó sẽ thiết lập và trả về giá trị đó.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T | Promise<T>)`}),` — (Tùy chọn) Một giá trị hoặc hàm để khởi tạo bộ nhớ nếu không tìm thấy dữ liệu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Giá trị được lưu trữ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const theme = await storage.get('light')
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:`Cập nhật dữ liệu trong bộ nhớ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | (() => T | Promise<T>)`}),` — Giá trị mới hoặc một hàm trả về giá trị đó.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Giá trị mới vừa được thiết lập.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.set('dark')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Xóa dữ liệu liên kết với khóa bộ nhớ.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.remove()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsx(n.p,{children:`Phương thức tĩnh để đặt lại sổ đăng ký tất cả các thực thể bộ nhớ được lưu trong bộ nhớ đệm.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`FigmaClientStorage.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};