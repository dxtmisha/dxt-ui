import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/5. Làm việc với ngày tháng`}),`
`,c.jsx(t.h1,{id:`làm-việc-với-ngày-tháng`,children:`Làm việc với ngày tháng`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Datetime`}),` là một công cụ nâng cao để thao tác, điều hướng và định dạng ngày tháng theo địa phương. Nó mở rộng đối tượng `,c.jsx(t.code,{children:`Date`}),` tiêu chuẩn bằng cách thêm các phương thức di chuyển thông minh (theo ngày, tuần, tháng) và tích hợp liền mạch với hệ thống quốc tế hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Khởi tạo (từ chuỗi, số hoặc đối tượng Date)
const date = new Datetime('2024-03-21')

// 2. Định dạng theo địa phương
date.locale()           // '21/03/2024' (tùy thuộc vào Geo)
date.localeMonth('long') // 'Tháng 3'

// 3. Lấy thông tin múi giờ
date.getTimeZone() // '+07:00'
`})}),`
`,c.jsx(t.h2,{id:`thao-tác-và-dịch-chuyển`,children:`Thao tác và Dịch chuyển`}),`
`,c.jsxs(t.p,{children:[`Các phương thức `,c.jsx(t.code,{children:`moveBy...`}),` cho phép bạn thay đổi ngày tháng so với giá trị hiện tại. Tất cả các phương thức đều hỗ trợ gọi chuỗi (chaining).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const date = new Datetime()

// Di chuyển 2 năm tới và 1 tháng lui
date.moveByYear(2).moveByMonth(-1)

// Thiết lập các giá trị cụ thể
date.setDay(15).setHour(12)
`})}),`
`,c.jsx(t.h2,{id:`điều-hướng`,children:`Điều hướng`}),`
`,c.jsx(t.p,{children:`Các phương thức chuyên dụng để điều hướng nhanh đến các biên của khoảng thời gian (đầu tháng, tuần tiếp theo, v.v.).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const date = new Datetime()

// Chuyển đến ngày đầu tiên của tháng hiện tại
date.moveDayFirst()

// Chuyển đến ngày đầu tiên của tháng tiếp theo
date.moveMonthNext()

// Chuyển đến ngày đầu tiên của tuần (tính đến locale)
date.moveWeekdayFirst()
`})}),`
`,c.jsx(t.h2,{id:`sao-chép-tính-bất-biến`,children:`Sao chép (Tính bất biến)`}),`
`,c.jsxs(t.p,{children:[`Nếu bạn cần lấy một ngày đã thay đổi mà không làm thay đổi đối tượng gốc, hãy sử dụng các phương thức `,c.jsx(t.code,{children:`clone...`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const start = new Datetime()
const nextMonth = start.cloneMonthNext() // Đối tượng Datetime mới

console.log(start.locale())     // Hôm nay
console.log(nextMonth.locale()) // +1 tháng
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};