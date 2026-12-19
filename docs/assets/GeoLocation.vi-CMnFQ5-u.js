import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/GeoLocation - Quản lý vị trí địa lý`}),`
`,c.jsx(n.h1,{id:`lớp-geolocation`,children:`Lớp GeoLocation`}),`
`,c.jsxs(n.p,{children:[`Lớp chuyên dụng để quản lý, xác thực và lưu trữ mã vị trí địa lý hiện tại (ví dụ: `,c.jsx(n.code,{children:`'en-GB'`}),`, `,c.jsx(n.code,{children:`'ru-RU'`}),`) trong `,c.jsx(n.code,{children:`Geo`}),` hoặc dưới dạng đối tượng độc lập. Lớp cung cấp thứ tự phân giải dự phòng tuần tự qua cookie, bộ nhớ trình duyệt cục bộ, thuộc tính tài liệu HTML và đối tượng `,c.jsx(n.code,{children:`navigator`}),` của trình duyệt, tương thích hoàn toàn với SSR và chuẩn hóa theo chuẩn BCP-47.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải thứ bậc tuần tự`}),` — tự động tìm kiếm mã vị trí theo thứ tự ưu tiên: Cookie -> DataStorage -> thuộc tính `,c.jsx(n.code,{children:`lang`}),` của thẻ HTML -> `,c.jsx(n.code,{children:`navigator.language`}),` / `,c.jsx(n.code,{children:`navigator.languages`}),` -> giá trị mặc định -> `,c.jsx(n.code,{children:`'en-GB'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ hai cấp độ`}),` — tùy chọn đồng bộ hóa vị trí vào cả `,c.jsx(n.code,{children:`localStorage`}),` (qua `,c.jsx(n.code,{children:`DataStorage`}),`) và cookie (qua `,c.jsx(n.code,{children:`Cookie`}),`), đảm bảo tính bền vững giữa các phiên làm việc và yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khử khuẩn theo BCP-47`}),` — xác thực và làm sạch chuỗi qua `,c.jsx(n.code,{children:`sanitizeLocation`}),`, giữ nguyên chữ hoa/thường và dấu phân cách (`,c.jsx(n.code,{children:`-`}),`, `,c.jsx(n.code,{children:`_`}),`) đồng thời loại bỏ các ký tự không an toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất thô quốc gia và ngôn ngữ`}),` — cung cấp `,c.jsx(n.code,{children:`getCountry()`}),` và `,c.jsx(n.code,{children:`getLanguage()`}),` để trích xuất trực tiếp mã quốc gia và ngôn ngữ thô từ chuỗi vị trí hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị mặc định động`}),` — hỗ trợ giá trị chuỗi tĩnh hoặc hàm gọi lại động qua `,c.jsx(n.code,{children:`setValueDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn cho SSR`}),` — kiểm tra môi trường qua `,c.jsx(n.code,{children:`isDomRuntime()`}),` và tương thích với `,c.jsx(n.code,{children:`ServerStorage`}),` để đọc cookie độc lập trên máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoLocation } from '@dxtmisha/functional-basic'

// Khởi tạo thực thể với cơ chế phân giải tự động
const location = new GeoLocation()
console.log(location.get()) // ví dụ: 'en-GB' hoặc giá trị từ Cookie/DOM

// Cập nhật vị trí và lưu trữ lâu dài
location.set('ru-BY_BY', true)
console.log(location.get())         // 'ru-BY_BY'
console.log(location.getLanguage()) // 'ru'
console.log(location.getCountry())  // 'BY_BY'

// Thiết lập hàm xác định mặc định động
location.setValueDefault(() => 'vi-VN')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Trả về chuỗi mã vị trí hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code?: string, save?: boolean): this`}),` — Cập nhật mã vị trí hiện tại và tùy chọn lưu vào bộ nhớ và cookie, trả về thực thể để gọi chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Trả về mã quốc gia thô được trích xuất từ vị trí hiện tại (`,c.jsx(n.code,{children:`toCountry(location, true)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Trả về mã ngôn ngữ thô được trích xuất từ vị trí hiện tại (`,c.jsx(n.code,{children:`toLanguage(location, true)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Thiết lập giá trị mặc định hoặc hàm xác định mặc định và tính toán lại vị trí.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};