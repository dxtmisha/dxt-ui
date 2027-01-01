import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DatetimeRef - Quản lý ngày giờ phản ứng`}),`
`,c.jsx(t.h1,{id:`lớp-datetimeref`,children:`Lớp DatetimeRef`}),`
`,c.jsxs(t.p,{children:[`Lớp bọc phản ứng cho `,c.jsx(t.code,{children:`Datetime`}),`. Đồng bộ ref ngày đầu vào với `,c.jsx(t.code,{children:`Date`}),` đang dùng, cung cấp trường lịch computed và cập nhật sau thay đổi qua `,c.jsx(t.code,{children:`getDatetime()`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngày bắt buộc`}),` — nhận chuỗi ngày, dấu thời gian hoặc `,c.jsx(t.code,{children:`Date`}),`, trực tiếp hoặc qua ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trường lịch`}),` — tháng được đánh số từ 1 đến 12.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng`}),` — kết quả địa phương hóa và chuẩn đều là computed ref.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( date: RefOrNormal<NumberOrStringOrDate>, type: RefOrNormal<GeoDate> = 'date', code: RefOrNormal<string> = GeoRef.getLocation() )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: RefOrNormal<NumberOrStringOrDate>`}),` — Ngày, dấu thời gian hoặc chuỗi ngày bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: RefOrNormal<GeoDate> = 'date'`}),` — Kiểu đầu ra ngày; hàm dựng mặc định date.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: RefOrNormal<string> = GeoRef.getLocation()`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Locale mặc định theo dõi phản ứng `,c.jsx(t.code,{children:`GeoRef.getLocation()`}),` trừ khi truyền locale hoặc ref locale riêng. Watcher ngày, kiểu và locale dùng lịch Vue; chờ `,c.jsx(t.code,{children:`nextTick()`}),` sau khi đổi ref. Thay đổi qua `,c.jsx(t.code,{children:`getDatetime()`}),` thông báo đồng bộ. Không được sửa trực tiếp `,c.jsx(t.code,{children:`type`}),` và `,c.jsx(t.code,{children:`code`}),` qua `,c.jsx(t.code,{children:`getDatetime()`}),` (`,c.jsx(t.code,{children:`setType`}),`, `,c.jsx(t.code,{children:`setCode`}),`) vì các giá trị này do lớp bọc quản lý và sẽ bị đặt lại. Các phương thức trả về `,c.jsx(t.code,{children:`ComputedRef`}),` tạo một thực thể `,c.jsx(t.code,{children:`computed`}),` mới ở mỗi lần gọi — hãy khai báo và lưu trữ một lần (ví dụ trong `,c.jsx(t.code,{children:`setup`}),`). `,c.jsx(t.code,{children:`getItem()`}),` giữ ref đầu vào gốc và không bị ghi lại bởi thay đổi lớp cơ sở. Dùng phạm vi hiệu ứng để dọn watcher. Gán `,c.jsx(t.code,{children:`Date`}),` mới cho `,c.jsx(t.code,{children:`getDate().value`}),` hoặc sửa qua `,c.jsx(t.code,{children:`getDatetime()`}),`; sửa trực tiếp bên trong `,c.jsx(t.code,{children:`Date`}),` không tự thông báo Vue.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DatetimeRef } from '@dxtmisha/functional'
import { effectScope, nextTick, ref } from 'vue'

const source = /*#__PURE__*/ ref('2024-02-29T12:00:00')
const code = /*#__PURE__*/ ref('en-US')
const scope = /*#__PURE__*/ effectScope()
const datetime = /*#__PURE__*/ scope.run(() => new DatetimeRef(source, 'date', code))
const formatted = /*#__PURE__*/ datetime?.locale()
source.value = '2025-01-01T00:00:00'
await nextTick()
code.value = 'vi-VN'
await nextTick()
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái-bên-dưới`,children:`Trạng thái bên dưới`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItem(): Ref<NumberOrStringOrDate>`}),` — Trả ref đầu vào ban đầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDate(): Ref<Date>`}),` — Trả ref Date đang dùng, đồng bộ với lớp cơ sở.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDatetime(): Datetime`}),` — Trả tiện ích cơ sở có thể thay đổi để thao tác lịch.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trường-lịch`,children:`Trường lịch`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getYear(): ComputedRef<number>`}),` — Trả năm đầy đủ theo giờ địa phương.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMonth(): ComputedRef<number>`}),` — Trả tháng địa phương từ 1 đến 12.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDay(): ComputedRef<number>`}),` — Trả ngày trong tháng theo giờ địa phương.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHour(): ComputedRef<number>`}),` — Trả giờ địa phương từ 0 đến 23.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMinute(): ComputedRef<number>`}),` — Trả phút địa phương từ 0 đến 59.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSecond(): ComputedRef<number>`}),` — Trả giây địa phương từ 0 đến 59.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMaxDay(): ComputedRef<number>`}),` — Trả số ngày trong tháng hiện tại, có tính năm nhuận.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHoursType(): ComputedRef<GeoHours>`}),` — Trả định dạng đồng hồ locale dưới dạng chuỗi `,c.jsx(t.code,{children:`12`}),` hoặc `,c.jsx(t.code,{children:`24`}),`.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstDayCode(): ComputedRef<GeoFirstDay>`}),` — Trả mã ngày đầu tuần theo locale: Chủ nhật là 0.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`định-dạng`,children:`Định dạng`}),`
`,c.jsx(t.h4,{id:`locale`,children:c.jsx(t.code,{children:`locale`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`locale( type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(t.p,{children:`Trả định dạng địa phương theo kiểu hiện tại trừ khi truyền kiểu cụ thể.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Kiểu đầu ra ngày; hàm dựng mặc định date.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Kiểu Intl hoặc tùy chọn định dạng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ datetime?.locale('date', 'long')
`})}),`
`,c.jsx(t.h4,{id:`standard`,children:c.jsx(t.code,{children:`standard`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`standard(timeZone = true): ComputedRef<string>`})}),`
`,c.jsxs(t.p,{children:[`Trả biểu diễn chuẩn của tiện ích cơ sở cho kiểu hiện tại. `,c.jsx(t.code,{children:`timeZone`}),` điều khiển phần múi giờ khi định dạng có thời gian.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone = true`}),` — Có thêm thông tin múi giờ; mặc định true.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const standard = /*#__PURE__*/ datetime?.standard(false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};