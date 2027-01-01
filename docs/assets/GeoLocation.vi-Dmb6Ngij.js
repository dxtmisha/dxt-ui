import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoLocation - Quản lý vị trí địa lý`}),`
`,c.jsx(t.h1,{id:`lớp-geolocation`,children:`Lớp GeoLocation`}),`
`,c.jsxs(t.p,{children:[`Lớp chuyên dụng để quản lý, xác thực và lưu trữ mã vị trí địa lý hiện tại (ví dụ: `,c.jsx(t.code,{children:`'en-GB'`}),`, `,c.jsx(t.code,{children:`'ru-RU'`}),`) trong `,c.jsx(t.code,{children:`Geo`}),` hoặc dưới dạng đối tượng độc lập. Lớp cung cấp thứ tự phân giải dự phòng tuần tự qua cookie, bộ nhớ trình duyệt cục bộ, thuộc tính tài liệu HTML và đối tượng `,c.jsx(t.code,{children:`navigator`}),` của trình duyệt, tương thích hoàn toàn với SSR và chuẩn hóa theo chuẩn BCP-47.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải thứ bậc tuần tự`}),` — tự động tìm kiếm mã vị trí theo thứ tự ưu tiên: Cookie -> DataStorage -> thuộc tính `,c.jsx(t.code,{children:`lang`}),` của thẻ HTML -> `,c.jsx(t.code,{children:`navigator.language`}),` / `,c.jsx(t.code,{children:`navigator.languages`}),` -> giá trị mặc định -> `,c.jsx(t.code,{children:`'en-GB'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ hai cấp độ`}),` — tùy chọn đồng bộ hóa vị trí vào cả `,c.jsx(t.code,{children:`localStorage`}),` (qua `,c.jsx(t.code,{children:`DataStorage`}),`) và cookie (qua `,c.jsx(t.code,{children:`Cookie`}),`), đảm bảo tính bền vững giữa các phiên làm việc và yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khử khuẩn theo BCP-47`}),` — xác thực và làm sạch chuỗi qua `,c.jsx(t.code,{children:`sanitizeLocation`}),`, giữ nguyên chữ hoa/thường và dấu phân cách (`,c.jsx(t.code,{children:`-`}),`, `,c.jsx(t.code,{children:`_`}),`) đồng thời loại bỏ các ký tự không an toàn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất thô quốc gia và ngôn ngữ`}),` — cung cấp `,c.jsx(t.code,{children:`getCountry()`}),` và `,c.jsx(t.code,{children:`getLanguage()`}),` để trích xuất trực tiếp mã quốc gia và ngôn ngữ thô từ chuỗi vị trí hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giá trị mặc định động`}),` — hỗ trợ giá trị chuỗi tĩnh hoặc hàm gọi lại động qua `,c.jsx(t.code,{children:`setValueDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn cho SSR`}),` — kiểm tra môi trường qua `,c.jsx(t.code,{children:`isDomRuntime()`}),` và tương thích với `,c.jsx(t.code,{children:`ServerStorage`}),` để đọc cookie độc lập trên máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoLocation } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Trả về chuỗi mã vị trí hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code?: string, save?: boolean): this`}),` — Cập nhật mã vị trí hiện tại và tùy chọn lưu vào bộ nhớ và cookie, trả về thực thể để gọi chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Trả về mã quốc gia thô được trích xuất từ vị trí hiện tại (`,c.jsx(t.code,{children:`toCountry(location, true)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Trả về mã ngôn ngữ thô được trích xuất từ vị trí hiện tại (`,c.jsx(t.code,{children:`toLanguage(location, true)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Thiết lập giá trị mặc định hoặc hàm xác định mặc định và tính toán lại vị trí.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};