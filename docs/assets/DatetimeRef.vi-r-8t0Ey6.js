import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/DatetimeRef - Quản lý ngày giờ phản ứng`}),`
`,c.jsx(n.h1,{id:`lớp-datetimeref`,children:`Lớp DatetimeRef`}),`
`,c.jsxs(n.p,{children:[`Lớp bọc phản ứng cho `,c.jsx(n.code,{children:`Datetime`}),`. Đồng bộ ref ngày đầu vào với `,c.jsx(n.code,{children:`Date`}),` đang dùng, cung cấp trường lịch computed và cập nhật sau thay đổi qua `,c.jsx(n.code,{children:`getDatetime()`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngày bắt buộc`}),` — nhận chuỗi ngày, dấu thời gian hoặc `,c.jsx(n.code,{children:`Date`}),`, trực tiếp hoặc qua ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trường lịch`}),` — tháng được đánh số từ 1 đến 12.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng`}),` — kết quả địa phương hóa và chuẩn đều là computed ref.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( date: RefOrNormal<NumberOrStringOrDate>, type: RefOrNormal<GeoDate> = 'date', code: RefOrNormal<string> = GeoRef.getLocation() )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: RefOrNormal<NumberOrStringOrDate>`}),` — Ngày, dấu thời gian hoặc chuỗi ngày bắt buộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: RefOrNormal<GeoDate> = 'date'`}),` — Kiểu đầu ra ngày; hàm dựng mặc định date.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: RefOrNormal<string> = GeoRef.getLocation()`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Locale mặc định theo dõi phản ứng `,c.jsx(n.code,{children:`GeoRef.getLocation()`}),` trừ khi truyền locale hoặc ref locale riêng. Watcher ngày, kiểu và locale dùng lịch Vue; chờ `,c.jsx(n.code,{children:`nextTick()`}),` sau khi đổi ref. Thay đổi qua `,c.jsx(n.code,{children:`getDatetime()`}),` thông báo đồng bộ. Không được sửa trực tiếp `,c.jsx(n.code,{children:`type`}),` và `,c.jsx(n.code,{children:`code`}),` qua `,c.jsx(n.code,{children:`getDatetime()`}),` (`,c.jsx(n.code,{children:`setType`}),`, `,c.jsx(n.code,{children:`setCode`}),`) vì các giá trị này do lớp bọc quản lý và sẽ bị đặt lại. Các phương thức trả về `,c.jsx(n.code,{children:`ComputedRef`}),` tạo một thực thể `,c.jsx(n.code,{children:`computed`}),` mới ở mỗi lần gọi — hãy khai báo và lưu trữ một lần (ví dụ trong `,c.jsx(n.code,{children:`setup`}),`). `,c.jsx(n.code,{children:`getItem()`}),` giữ ref đầu vào gốc và không bị ghi lại bởi thay đổi lớp cơ sở. Dùng phạm vi hiệu ứng để dọn watcher. Gán `,c.jsx(n.code,{children:`Date`}),` mới cho `,c.jsx(n.code,{children:`getDate().value`}),` hoặc sửa qua `,c.jsx(n.code,{children:`getDatetime()`}),`; sửa trực tiếp bên trong `,c.jsx(n.code,{children:`Date`}),` không tự thông báo Vue.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DatetimeRef } from '@dxtmisha/functional'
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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái-bên-dưới`,children:`Trạng thái bên dưới`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItem(): Ref<NumberOrStringOrDate>`}),` — Trả ref đầu vào ban đầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDate(): Ref<Date>`}),` — Trả ref Date đang dùng, đồng bộ với lớp cơ sở.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDatetime(): Datetime`}),` — Trả tiện ích cơ sở có thể thay đổi để thao tác lịch.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trường-lịch`,children:`Trường lịch`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getYear(): ComputedRef<number>`}),` — Trả năm đầy đủ theo giờ địa phương.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMonth(): ComputedRef<number>`}),` — Trả tháng địa phương từ 1 đến 12.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDay(): ComputedRef<number>`}),` — Trả ngày trong tháng theo giờ địa phương.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHour(): ComputedRef<number>`}),` — Trả giờ địa phương từ 0 đến 23.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMinute(): ComputedRef<number>`}),` — Trả phút địa phương từ 0 đến 59.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSecond(): ComputedRef<number>`}),` — Trả giây địa phương từ 0 đến 59.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMaxDay(): ComputedRef<number>`}),` — Trả số ngày trong tháng hiện tại, có tính năm nhuận.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHoursType(): ComputedRef<GeoHours>`}),` — Trả định dạng đồng hồ locale dưới dạng chuỗi `,c.jsx(n.code,{children:`12`}),` hoặc `,c.jsx(n.code,{children:`24`}),`.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstDayCode(): ComputedRef<GeoFirstDay>`}),` — Trả mã ngày đầu tuần theo locale: Chủ nhật là 0.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`định-dạng`,children:`Định dạng`}),`
`,c.jsx(n.h4,{id:`locale`,children:c.jsx(n.code,{children:`locale`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`locale( type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Trả định dạng địa phương theo kiểu hiện tại trừ khi truyền kiểu cụ thể.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Kiểu đầu ra ngày; hàm dựng mặc định date.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Kiểu Intl hoặc tùy chọn định dạng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ datetime?.locale('date', 'long')
`})}),`
`,c.jsx(n.h4,{id:`standard`,children:c.jsx(n.code,{children:`standard`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`standard(timeZone = true): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Trả biểu diễn chuẩn của tiện ích cơ sở cho kiểu hiện tại. `,c.jsx(n.code,{children:`timeZone`}),` điều khiển phần múi giờ khi định dạng có thời gian.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone = true`}),` — Có thêm thông tin múi giờ; mặc định true.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const standard = /*#__PURE__*/ datetime?.standard(false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};