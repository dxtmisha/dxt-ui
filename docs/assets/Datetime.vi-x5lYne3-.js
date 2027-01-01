import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Datetime - Tiện ích Ngày & Giờ`}),`
`,c.jsx(t.h1,{id:`lớp-datetime`,children:`Lớp Datetime`}),`
`,c.jsxs(t.p,{children:[`Một bộ khung lớp bao quanh đối tượng `,c.jsx(t.code,{children:`Date`}),` nguyên bản của JavaScript, được thiết kế để đơn giản hóa việc làm việc với ngày tháng và thời gian. Nó kết hợp các khả năng định dạng, tính toán (điều hướng ngày tháng) và sao chép, dựa trên các thiết lập địa phương hóa của `,c.jsx(t.code,{children:`Geo`}),` và `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý đơn giản`}),` — các phương thức trực quan để điều hướng ngày tháng (chuyển đến đầu tháng, tăng thêm ngày, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Địa phương hóa tích hợp`}),` — tự động xử lý các múi giờ và định dạng theo thiết lập `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi lệnh (Chaining)`}),` — hầu hết các phương thức đều trả về `,c.jsx(t.code,{children:`this`}),`, cho phép thực hiện các thao tác phức tạp trong một dòng duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ nhiều kiểu dữ liệu`}),` — hàm khởi tạo và các phương thức chấp nhận chuỗi (ISO), số (timestamp) hoặc đối tượng `,c.jsx(t.code,{children:`Date`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sao chép thông minh`}),` — dễ dàng tạo các thực thể mới dựa trên các thực thể hiện có với các thay đổi về thời gian.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`Datetime(date, type, code)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date?: NumberOrStringOrDate`}),` — ngày để khởi tạo (chuỗi ISO, timestamp hoặc đối tượng `,c.jsx(t.code,{children:`Date`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: GeoDate = 'date'`}),` — định dạng đầu ra mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = Geo.getLocation()`}),` — mã địa phương (ví dụ: 'vi-VN').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Thời gian hiện tại
const now = new Datetime()

// 2. Ngày cụ thể
const dt = new Datetime('2024-03-15', 'datetime', 'vi-VN')

// 3. Từ timestamp
const fromTs = new Datetime(1710460800000)
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin-chung`,children:`Thông tin chung`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getIntl(): GeoIntl`}),` — Trả về đối tượng `,c.jsx(t.code,{children:`GeoIntl`}),` để làm việc với định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDate(): Date`}),` — Trả về đối tượng `,c.jsx(t.code,{children:`Date`}),` nguyên bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): GeoDate`}),` — Trả về kiểu đầu ra đã thiết lập (`,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`datetime`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Trả về mã quốc gia và ngôn ngữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHoursType(): GeoHours`}),` — Xác định định dạng giờ (12 hoặc 24) cho địa phương hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHour24(): boolean`}),` — Trả về thiết lập hiện tại cho việc hiển thị định dạng 24 giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeZoneOffset(): number`}),` — Trả về độ lệch múi giờ tính bằng phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeZone(style?: GeoTimeZoneStyle): string`}),` — Trả về múi giờ (hỗ trợ các kiểu `,c.jsx(t.code,{children:`minute`}),`, `,c.jsx(t.code,{children:`hour`}),`, `,c.jsx(t.code,{children:`ISO8601`}),`, `,c.jsx(t.code,{children:`RFC`}),`; định dạng mặc định với dấu hai chấm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDayCode(): GeoFirstDay`}),` — Trả về mã cho ngày đầu tiên của tuần (0 cho Chủ Nhật, 1 cho Thứ Hai, 6 cho Thứ Bảy).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lấy-giá-trị`,children:`Lấy giá trị`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getYear(): number`}),` — Trả về năm đầy đủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMonth(): number`}),` — Trả về tháng (dễ đọc, từ 1 đến 12).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDay(): number`}),` — Trả về ngày trong tháng (1-31).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWeekday(): number`}),` — Trả về ngày trong tuần (0-6).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHour(): number`}),` — Trả về giờ (0-23).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinute(): number`}),` — Trả về phút (0-59).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSecond(): number`}),` — Trả về giây (0-59).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxDay(): number`}),` — Trả về số của ngày cuối cùng trong tháng hiện tại (28-31).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thiết-lập-giá-trị`,children:`Thiết lập giá trị`}),`
`,c.jsxs(t.p,{children:[`Cho phép thay đổi chính xác các thành phần của ngày tháng. Các phương thức (ngoại trừ `,c.jsx(t.code,{children:`setWatch`}),`) sẽ kích hoạt hàm gọi lại `,c.jsx(t.code,{children:`watch`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDate(value?: NumberOrStringOrDate): this`}),` — Ghi đè hoàn toàn ngày tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(value: GeoDate): this`}),` — Thiết lập kiểu đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHour24(value: boolean): this`}),` — Bật/tắt định dạng 24 giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCode(code?: string): this`}),` — Thay đổi mã địa phương (mặc định là `,c.jsx(t.code,{children:`Geo.getLocation()`}),`) và thông báo cho trình theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWatch(watch?: (date: Date, type: GeoDate, hour24: boolean) => void): this`}),` — Thiết lập hàm gọi lại cho các thay đổi dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setYear(value: number): this`}),` — Thiết lập năm (giới hạn ngày theo số ngày tối đa trong tháng hiện tại của năm đích).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMonth(value: number): this`}),` — Thiết lập tháng (1-12, giới hạn ngày theo số ngày tối đa trong tháng đích).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDay(value: number): this`}),` — Thiết lập ngày trong tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHour(value: number): this`}),` — Thiết lập giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMinute(value: number): this`}),` — Thiết lập phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSecond(value: number): this`}),` — Thiết lập giây.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điều-hướng-di-chuyển`,children:`Điều hướng (Di chuyển)`}),`
`,c.jsxs(t.p,{children:[`Thay đổi đối tượng `,c.jsx(t.code,{children:`Datetime`}),` hiện tại.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByYear(value: number): this`}),` — Dịch chuyển theo số năm đã chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByMonth(value: number): this`}),` — Dịch chuyển theo số tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByDay(value: number): this`}),` — Dịch chuyển theo số ngày.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByHour(value: number): this`}),` — Dịch chuyển theo số giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByMinute(value: number): this`}),` — Dịch chuyển theo số phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveBySecond(value: number): this`}),` — Dịch chuyển theo số giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthFirst(): this`}),` — Chuyển đến tháng 1 của năm hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthLast(): this`}),` — Chuyển đến tháng 12 của năm hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthNext(): this`}),` — Chuyển đến ngày đầu tiên của tháng tiếp theo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthPrevious(): this`}),` — Chuyển đến ngày đầu tiên của tháng trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayFirst(): this`}),` — Chuyển đến ngày đầu tiên của tuần hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayLast(): this`}),` — Chuyển đến ngày cuối cùng của tuần hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayFirstByMonth(): this`}),` — Chuyển đến ngày đầu tiên của tuần đầu tiên trong tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayLastByMonth(): this`}),` — Chuyển đến ngày cuối cùng của tuần cuối cùng trong tháng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayNext(): this`}),` — Dịch chuyển một tuần về phía trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayPrevious(): this`}),` — Dịch chuyển một tuần về phía sau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayFirst(): this`}),` — Chuyển đến ngày đầu tiên của tháng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayLast(): this`}),` — Chuyển đến ngày cuối cùng của tháng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayNext(): this`}),` — Dịch chuyển một ngày về phía trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayPrevious(): this`}),` — Dịch chuyển một ngày về phía sau.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sao-chép`,children:`Sao chép`}),`
`,c.jsx(t.p,{children:`Tạo bản sao của dữ liệu.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clone(): Date`}),` — Tạo một bản sao độc lập của đối tượng `,c.jsx(t.code,{children:`Date`}),` nguyên bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneClass(): Datetime`}),` — Tạo một bản sao của thực thể `,c.jsx(t.code,{children:`Datetime`}),` hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthFirst(): Datetime`}),` — Sao chép với việc chuyển đến tháng 1.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthLast(): Datetime`}),` — Sao chép với việc chuyển đến tháng 12.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthNext(): Datetime`}),` — Sao chép với việc chuyển sang tháng tiếp theo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthPrevious(): Datetime`}),` — Sao chép với việc chuyển sang tháng trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayFirst(): Datetime`}),` — Sao chép được thiết lập vào đầu tuần hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayLast(): Datetime`}),` — Sao chép được thiết lập vào cuối tuần hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayFirstByMonth(): Datetime`}),` — Sao chép đến đầu tuần đầu tiên của tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayLastByMonth(): Datetime`}),` — Sao chép đến cuối tuần cuối cùng của tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayNext(): Datetime`}),` — Sao chép với việc dịch chuyển một tuần về phía trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayPrevious(): Datetime`}),` — Sao chép với việc dịch chuyển một tuần về phía sau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayFirst(): Datetime`}),` — Sao chép đến ngày đầu tiên của tháng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayLast(): Datetime`}),` — Sao chép đến ngày cuối cùng của tháng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayNext(): Datetime`}),` — Sao chép với việc dịch chuyển một ngày về phía trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayPrevious(): Datetime`}),` — Sao chép với việc dịch chuyển một ngày về phía sau.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`các-phần-định-dạng`,children:`Các phần định dạng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`localeToParts(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[]`}),` — Trả về các phần định dạng ngày giờ đã bản địa hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`định-dạng-và-đầu-ra`,children:`Định dạng và Đầu ra`}),`
`,c.jsx(t.h3,{id:`locale`,children:c.jsx(t.code,{children:`locale`})}),`
`,c.jsx(t.p,{children:`Phương thức chính để lấy chuỗi đã được địa phương hóa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — định dạng đầu ra (mặc định được lấy từ thiết lập thực thể).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?: Intl.DateTimeFormatOptions`}),` — ghi đè các thiết lập hiển thị (ví dụ: kiểu tháng).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — biểu diễn văn bản của ngày tháng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15')
dt.locale('full') // ví dụ: "15 tháng 3, 2024"
dt.locale('date', { month: 'short' }) // ví dụ: "15 thg 3, 2024"
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Các phương thức định dạng bổ sung:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeYear(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeMonth(style?: 'long' | 'short' | 'narrow' | 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeDay(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeHour(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeMinute(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeSecond(style?: 'numeric' | '2-digit'): string`})}),`
`]}),`
`,c.jsx(t.h3,{id:`standard`,children:c.jsx(t.code,{children:`standard`})}),`
`,c.jsxs(t.p,{children:[`Trả về ngày/giờ ở định dạng chuẩn tương tự ISO theo `,c.jsx(t.code,{children:`type`}),` đã cấu hình (`,c.jsx(t.code,{children:`YYYY-MM-DDTHH:mm:ss±HH:mm`}),` cho `,c.jsx(t.code,{children:`full`}),`/`,c.jsx(t.code,{children:`datetime`}),`, `,c.jsx(t.code,{children:`YYYY-MM-DD`}),` cho `,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`HH:mm:ss±HH:mm`}),` cho `,c.jsx(t.code,{children:`time`}),`, v.v.), hoặc chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` nếu ngày không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone: boolean = true`}),` — có thêm thông tin múi giờ hay không (áp dụng cho các kiểu `,c.jsx(t.code,{children:`full`}),`, `,c.jsx(t.code,{children:`datetime`}),` và `,c.jsx(t.code,{children:`time`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15T00:00:00', 'datetime')
dt.standard() // "2024-03-15T00:00:00+03:00"
dt.standard(false) // "2024-03-15T00:00:00"
`})}),`
`,c.jsx(t.h2,{id:`ssr-và-hydration`,children:`SSR và Hydration`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo (SSR):`}),` Việc tạo một thực thể `,c.jsx(t.code,{children:`Datetime`}),` mà không có ngày cụ thể (sử dụng thời gian hiện tại) để render trong SSR có thể dẫn đến lỗi hydration mismatch vì thời gian hoặc múi giờ trên máy chủ có thể khác với thời gian trên máy khách.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thực-tiễn-khuyến-nghị`,children:`Thực tiễn khuyến nghị`}),`
`,c.jsxs(t.p,{children:[`Khi sử dụng `,c.jsx(t.code,{children:`Datetime`}),` trong môi trường SSR:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Luôn cung cấp ngày cụ thể`}),`: Truyền ngày cụ thể vào hàm khởi tạo thay vì sử dụng thời gian hiện tại.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Sử dụng khởi tạo ngày ở phía máy chủ`}),`: Khởi tạo ngày ở máy chủ với các giá trị cụ thể để đảm bảo tính nhất quán.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Chỉ khởi tạo ở phía máy khách cho ngày động`}),`: Đối với ngày cần hiển thị thời gian hiện tại, chỉ khởi tạo ở phía máy khách (ví dụ: trong `,c.jsx(t.code,{children:`useEffect`}),`).`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cân nhắc sự khác biệt múi giờ`}),`: Lưu ý rằng múi giờ máy chủ và máy khách có thể khác nhau, ảnh hưởng đến tính toán và định dạng ngày.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-về-sử-dụng-an-toàn-trong-ssr`,children:`Ví dụ về sử dụng an toàn trong SSR`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// ✅ Tốt: Ngày cụ thể cho SSR
const serverDate = new Datetime('2024-03-15')

// ✅ Tốt: Khởi tạo ở máy khách cho thời gian hiện tại
useEffect(() => {
  const now = new Datetime()
  setCurrentTime(now.locale('datetime'))
}, [])

// ❌ Tránh: Thời gian hiện tại trong SSR
const now = new Datetime() // Có thể gây lỗi hydration
`})}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.h3,{id:`làm-việc-với-khoảng-thời-gian-và-điều-hướng`,children:`Làm việc với Khoảng thời gian và Điều hướng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// Lấy ngày cuối cùng của tháng hiện tại
const lastDay = new Datetime().moveDayLast().getDay()

// Tạo lưới lịch (tìm Thứ Hai của tuần đầu tiên trong tháng)
const startOfCalendar = new Datetime().moveWeekdayFirstByMonth()

// Tính toán một ngày trong một tuần vào cùng thời điểm
const nextWeek = new Datetime().moveByDay(7).locale('datetime')
`})}),`
`,c.jsx(t.h3,{id:`định-dạng-và-địa-phương`,children:`Định dạng và Địa phương`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const event = new Datetime('2024-12-31T23:59:59')

// Địa phương tiếng Anh
event.setCode('en-US')
console.log(event.locale('full')) // "Tuesday, December 31, 2024"

// Địa phương tiếng Việt
event.setCode('vi-VN')
console.log(event.locale('full')) // "Thứ Ba, 31 tháng 12, 2024"

// Chỉ xuất thời gian
console.log(event.locale('time')) // "23:59:59"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};