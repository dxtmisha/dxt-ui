import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoTimezone - Trình quản lý múi giờ`}),`
`,c.jsx(t.h1,{id:`lớp-geotimezone`,children:`Lớp GeoTimezone`}),`
`,c.jsxs(t.p,{children:[`Lớp chuyên dụng để quản lý, chuẩn hóa và định dạng độ lệch múi giờ trong ngữ cảnh địa lý (`,c.jsx(t.code,{children:`GeoInstance`}),`) hoặc dưới dạng một đối tượng giá trị độc lập. Lớp lưu trữ độ lệch tính bằng phút theo ngữ nghĩa của `,c.jsx(t.code,{children:`Date.prototype.getTimezoneOffset()`}),` (âm đối với các khu vực phía đông UTC, dương đối với các khu vực phía tây UTC) và chuyển đổi thành chuỗi độ lệch tuân thủ ISO 8601.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngữ nghĩa tiêu chuẩn`}),` — tuân thủ hoàn toàn quy tắc của ECMAScript `,c.jsx(t.code,{children:`Date.prototype.getTimezoneOffset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa mạnh mẽ`}),` — tự động ép kiểu dữ liệu đầu vào thành số nguyên hữu hạn, xử lý an toàn các số thực dấu phẩy động, số âm không (`,c.jsx(t.code,{children:`-0`}),`) và các giá trị không hợp lệ (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng ISO 8601`}),` — chuyển đổi độ lệch phút thành chuỗi chuẩn định dạng (`,c.jsx(t.code,{children:`'+03:00'`}),`, `,c.jsx(t.code,{children:`'-05:00'`}),`, `,c.jsx(t.code,{children:`'+00:00'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện chuỗi (Fluent API)`}),` — hỗ trợ gọi chuỗi phương thức thông qua `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn cho SSR`}),` — hoàn toàn đẳng hình (isomorphic), không phụ thuộc vào các biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoTimezone } from '@dxtmisha/functional-basic'

// Khởi tạo với độ lệch múi giờ của hệ thống
const tz = new GeoTimezone()
console.log(tz.get()) // ví dụ: -180 (cho UTC+3)
console.log(tz.getFormat()) // '+03:00'

// Đặt độ lệch tùy chỉnh cho UTC-5 (300 phút về phía tây UTC)
tz.set(300)
console.log(tz.getFormat()) // '-05:00'

// Hỗ trợ các múi giờ lẻ như UTC+5:30 (Ấn Độ)
tz.set(-330)
console.log(tz.getFormat()) // '+05:30'
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): number`}),` — Trả về độ lệch múi giờ hiện tại tính bằng phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(timezone: number): this`}),` — Cập nhật và chuẩn hóa độ lệch múi giờ tính bằng phút, trả về thực thể hiện tại để gọi chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFormat(configuredOnly?: boolean): string`}),` — Trả về độ lệch múi giờ hiện tại ở định dạng chuỗi ISO 8601 (ví dụ: `,c.jsx(t.code,{children:`'+03:00'`}),`, `,c.jsx(t.code,{children:`'-05:00'`}),`). Khi `,c.jsx(t.code,{children:`configuredOnly`}),` là `,c.jsx(t.code,{children:`true`}),`, trả về `,c.jsx(t.code,{children:`''`}),` nếu chưa thiết lập độ lệch múi giờ rõ ràng.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};