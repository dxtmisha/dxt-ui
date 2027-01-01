import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Datetime - Tiện ích Ngày & Giờ`}),`
`,c.jsx(n.h1,{id:`lớp-datetime`,children:`Lớp Datetime`}),`
`,c.jsxs(n.p,{children:[`Một bộ khung lớp bao quanh đối tượng `,c.jsx(n.code,{children:`Date`}),` nguyên bản của JavaScript, được thiết kế để đơn giản hóa việc làm việc với ngày tháng và thời gian. Nó kết hợp các khả năng định dạng, tính toán (điều hướng ngày tháng) và sao chép, dựa trên các thiết lập địa phương hóa của `,c.jsx(n.code,{children:`Geo`}),` và `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý đơn giản`}),` — các phương thức trực quan để điều hướng ngày tháng (chuyển đến đầu tháng, tăng thêm ngày, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Địa phương hóa tích hợp`}),` — tự động xử lý các múi giờ và định dạng theo thiết lập `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuỗi lệnh (Chaining)`}),` — hầu hết các phương thức đều trả về `,c.jsx(n.code,{children:`this`}),`, cho phép thực hiện các thao tác phức tạp trong một dòng duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ nhiều kiểu dữ liệu`}),` — hàm khởi tạo và các phương thức chấp nhận chuỗi (ISO), số (timestamp) hoặc đối tượng `,c.jsx(n.code,{children:`Date`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sao chép thông minh`}),` — dễ dàng tạo các thực thể mới dựa trên các thực thể hiện có với các thay đổi về thời gian.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`Datetime(date, type, code)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date?: NumberOrStringOrDate`}),` — ngày để khởi tạo (chuỗi ISO, timestamp hoặc đối tượng `,c.jsx(n.code,{children:`Date`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: GeoDate = 'date'`}),` — định dạng đầu ra mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = Geo.getLocation()`}),` — mã địa phương (ví dụ: 'vi-VN').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Thời gian hiện tại
const now = new Datetime()

// 2. Ngày cụ thể
const dt = new Datetime('2024-03-15', 'datetime', 'vi-VN')

// 3. Từ timestamp
const fromTs = new Datetime(1710460800000)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin-chung`,children:`Thông tin chung`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIntl(): GeoIntl`}),` — Trả về đối tượng `,c.jsx(n.code,{children:`GeoIntl`}),` để làm việc với định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDate(): Date`}),` — Trả về đối tượng `,c.jsx(n.code,{children:`Date`}),` nguyên bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): GeoDate`}),` — Trả về kiểu đầu ra đã thiết lập (`,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`datetime`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Trả về mã quốc gia và ngôn ngữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHoursType(): GeoHours`}),` — Xác định định dạng giờ (12 hoặc 24) cho địa phương hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHour24(): boolean`}),` — Trả về thiết lập hiện tại cho việc hiển thị định dạng 24 giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeZoneOffset(): number`}),` — Trả về độ lệch múi giờ tính bằng phút.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeZone(style?: GeoTimeZoneStyle): string`}),` — Trả về múi giờ (hỗ trợ các kiểu `,c.jsx(n.code,{children:`minute`}),`, `,c.jsx(n.code,{children:`hour`}),`, `,c.jsx(n.code,{children:`ISO8601`}),`, `,c.jsx(n.code,{children:`RFC`}),`; định dạng mặc định với dấu hai chấm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDayCode(): GeoFirstDay`}),` — Trả về mã cho ngày đầu tiên của tuần (0 cho Chủ Nhật, 1 cho Thứ Hai, 6 cho Thứ Bảy).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lấy-giá-trị`,children:`Lấy giá trị`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getYear(): number`}),` — Trả về năm đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMonth(): number`}),` — Trả về tháng (dễ đọc, từ 1 đến 12).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDay(): number`}),` — Trả về ngày trong tháng (1-31).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWeekday(): number`}),` — Trả về ngày trong tuần (0-6).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHour(): number`}),` — Trả về giờ (0-23).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinute(): number`}),` — Trả về phút (0-59).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSecond(): number`}),` — Trả về giây (0-59).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxDay(): number`}),` — Trả về số của ngày cuối cùng trong tháng hiện tại (28-31).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thiết-lập-giá-trị`,children:`Thiết lập giá trị`}),`
`,c.jsxs(n.p,{children:[`Cho phép thay đổi chính xác các thành phần của ngày tháng. Các phương thức (ngoại trừ `,c.jsx(n.code,{children:`setWatch`}),`) sẽ kích hoạt hàm gọi lại `,c.jsx(n.code,{children:`watch`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDate(value?: NumberOrStringOrDate): this`}),` — Ghi đè hoàn toàn ngày tháng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(value: GeoDate): this`}),` — Thiết lập kiểu đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHour24(value: boolean): this`}),` — Bật/tắt định dạng 24 giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCode(code?: string): this`}),` — Thay đổi mã địa phương (mặc định là `,c.jsx(n.code,{children:`Geo.getLocation()`}),`) và thông báo cho trình theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWatch(watch?: (date: Date, type: GeoDate, hour24: boolean) => void): this`}),` — Thiết lập hàm gọi lại cho các thay đổi dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setYear(value: number): this`}),` — Thiết lập năm (giới hạn ngày theo số ngày tối đa trong tháng hiện tại của năm đích).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMonth(value: number): this`}),` — Thiết lập tháng (1-12, giới hạn ngày theo số ngày tối đa trong tháng đích).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDay(value: number): this`}),` — Thiết lập ngày trong tháng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHour(value: number): this`}),` — Thiết lập giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMinute(value: number): this`}),` — Thiết lập phút.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSecond(value: number): this`}),` — Thiết lập giây.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-hướng-di-chuyển`,children:`Điều hướng (Di chuyển)`}),`
`,c.jsxs(n.p,{children:[`Thay đổi đối tượng `,c.jsx(n.code,{children:`Datetime`}),` hiện tại.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByYear(value: number): this`}),` — Dịch chuyển theo số năm đã chỉ định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByMonth(value: number): this`}),` — Dịch chuyển theo số tháng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByDay(value: number): this`}),` — Dịch chuyển theo số ngày.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByHour(value: number): this`}),` — Dịch chuyển theo số giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByMinute(value: number): this`}),` — Dịch chuyển theo số phút.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveBySecond(value: number): this`}),` — Dịch chuyển theo số giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthFirst(): this`}),` — Chuyển đến tháng 1 của năm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthLast(): this`}),` — Chuyển đến tháng 12 của năm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthNext(): this`}),` — Chuyển đến ngày đầu tiên của tháng tiếp theo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthPrevious(): this`}),` — Chuyển đến ngày đầu tiên của tháng trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayFirst(): this`}),` — Chuyển đến ngày đầu tiên của tuần hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayLast(): this`}),` — Chuyển đến ngày cuối cùng của tuần hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayFirstByMonth(): this`}),` — Chuyển đến ngày đầu tiên của tuần đầu tiên trong tháng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayLastByMonth(): this`}),` — Chuyển đến ngày cuối cùng của tuần cuối cùng trong tháng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayNext(): this`}),` — Dịch chuyển một tuần về phía trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayPrevious(): this`}),` — Dịch chuyển một tuần về phía sau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayFirst(): this`}),` — Chuyển đến ngày đầu tiên của tháng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayLast(): this`}),` — Chuyển đến ngày cuối cùng của tháng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayNext(): this`}),` — Dịch chuyển một ngày về phía trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayPrevious(): this`}),` — Dịch chuyển một ngày về phía sau.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sao-chép`,children:`Sao chép`}),`
`,c.jsx(n.p,{children:`Tạo bản sao của dữ liệu.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clone(): Date`}),` — Tạo một bản sao độc lập của đối tượng `,c.jsx(n.code,{children:`Date`}),` nguyên bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneClass(): Datetime`}),` — Tạo một bản sao của thực thể `,c.jsx(n.code,{children:`Datetime`}),` hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthFirst(): Datetime`}),` — Sao chép với việc chuyển đến tháng 1.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthLast(): Datetime`}),` — Sao chép với việc chuyển đến tháng 12.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthNext(): Datetime`}),` — Sao chép với việc chuyển sang tháng tiếp theo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthPrevious(): Datetime`}),` — Sao chép với việc chuyển sang tháng trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayFirst(): Datetime`}),` — Sao chép được thiết lập vào đầu tuần hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayLast(): Datetime`}),` — Sao chép được thiết lập vào cuối tuần hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayFirstByMonth(): Datetime`}),` — Sao chép đến đầu tuần đầu tiên của tháng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayLastByMonth(): Datetime`}),` — Sao chép đến cuối tuần cuối cùng của tháng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayNext(): Datetime`}),` — Sao chép với việc dịch chuyển một tuần về phía trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayPrevious(): Datetime`}),` — Sao chép với việc dịch chuyển một tuần về phía sau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayFirst(): Datetime`}),` — Sao chép đến ngày đầu tiên của tháng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayLast(): Datetime`}),` — Sao chép đến ngày cuối cùng của tháng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayNext(): Datetime`}),` — Sao chép với việc dịch chuyển một ngày về phía trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayPrevious(): Datetime`}),` — Sao chép với việc dịch chuyển một ngày về phía sau.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`các-phần-định-dạng`,children:`Các phần định dạng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`localeToParts(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[]`}),` — Trả về các phần định dạng ngày giờ đã bản địa hóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`định-dạng-và-đầu-ra`,children:`Định dạng và Đầu ra`}),`
`,c.jsx(n.h3,{id:`locale`,children:c.jsx(n.code,{children:`locale`})}),`
`,c.jsx(n.p,{children:`Phương thức chính để lấy chuỗi đã được địa phương hóa.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — định dạng đầu ra (mặc định được lấy từ thiết lập thực thể).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions`}),` — ghi đè các thiết lập hiển thị (ví dụ: kiểu tháng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — biểu diễn văn bản của ngày tháng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15')
dt.locale('full') // ví dụ: "15 tháng 3, 2024"
dt.locale('date', { month: 'short' }) // ví dụ: "15 thg 3, 2024"
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Các phương thức định dạng bổ sung:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeYear(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeMonth(style?: 'long' | 'short' | 'narrow' | 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeDay(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeHour(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeMinute(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeSecond(style?: 'numeric' | '2-digit'): string`})}),`
`]}),`
`,c.jsx(n.h3,{id:`standard`,children:c.jsx(n.code,{children:`standard`})}),`
`,c.jsxs(n.p,{children:[`Trả về ngày/giờ ở định dạng chuẩn tương tự ISO theo `,c.jsx(n.code,{children:`type`}),` đã cấu hình (`,c.jsx(n.code,{children:`YYYY-MM-DDTHH:mm:ss±HH:mm`}),` cho `,c.jsx(n.code,{children:`full`}),`/`,c.jsx(n.code,{children:`datetime`}),`, `,c.jsx(n.code,{children:`YYYY-MM-DD`}),` cho `,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`HH:mm:ss±HH:mm`}),` cho `,c.jsx(n.code,{children:`time`}),`, v.v.), hoặc chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` nếu ngày không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone: boolean = true`}),` — có thêm thông tin múi giờ hay không (áp dụng cho các kiểu `,c.jsx(n.code,{children:`full`}),`, `,c.jsx(n.code,{children:`datetime`}),` và `,c.jsx(n.code,{children:`time`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15T00:00:00', 'datetime')
dt.standard() // "2024-03-15T00:00:00+03:00"
dt.standard(false) // "2024-03-15T00:00:00"
`})}),`
`,c.jsx(n.h2,{id:`ssr-và-hydration`,children:`SSR và Hydration`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo (SSR):`}),` Việc tạo một thực thể `,c.jsx(n.code,{children:`Datetime`}),` mà không có ngày cụ thể (sử dụng thời gian hiện tại) để render trong SSR có thể dẫn đến lỗi hydration mismatch vì thời gian hoặc múi giờ trên máy chủ có thể khác với thời gian trên máy khách.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thực-tiễn-khuyến-nghị`,children:`Thực tiễn khuyến nghị`}),`
`,c.jsxs(n.p,{children:[`Khi sử dụng `,c.jsx(n.code,{children:`Datetime`}),` trong môi trường SSR:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Luôn cung cấp ngày cụ thể`}),`: Truyền ngày cụ thể vào hàm khởi tạo thay vì sử dụng thời gian hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Sử dụng khởi tạo ngày ở phía máy chủ`}),`: Khởi tạo ngày ở máy chủ với các giá trị cụ thể để đảm bảo tính nhất quán.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Chỉ khởi tạo ở phía máy khách cho ngày động`}),`: Đối với ngày cần hiển thị thời gian hiện tại, chỉ khởi tạo ở phía máy khách (ví dụ: trong `,c.jsx(n.code,{children:`useEffect`}),`).`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cân nhắc sự khác biệt múi giờ`}),`: Lưu ý rằng múi giờ máy chủ và máy khách có thể khác nhau, ảnh hưởng đến tính toán và định dạng ngày.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ví-dụ-về-sử-dụng-an-toàn-trong-ssr`,children:`Ví dụ về sử dụng an toàn trong SSR`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// ✅ Tốt: Ngày cụ thể cho SSR
const serverDate = new Datetime('2024-03-15')

// ✅ Tốt: Khởi tạo ở máy khách cho thời gian hiện tại
useEffect(() => {
  const now = new Datetime()
  setCurrentTime(now.locale('datetime'))
}, [])

// ❌ Tránh: Thời gian hiện tại trong SSR
const now = new Datetime() // Có thể gây lỗi hydration
`})}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.h3,{id:`làm-việc-với-khoảng-thời-gian-và-điều-hướng`,children:`Làm việc với Khoảng thời gian và Điều hướng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// Lấy ngày cuối cùng của tháng hiện tại
const lastDay = new Datetime().moveDayLast().getDay()

// Tạo lưới lịch (tìm Thứ Hai của tuần đầu tiên trong tháng)
const startOfCalendar = new Datetime().moveWeekdayFirstByMonth()

// Tính toán một ngày trong một tuần vào cùng thời điểm
const nextWeek = new Datetime().moveByDay(7).locale('datetime')
`})}),`
`,c.jsx(n.h3,{id:`định-dạng-và-địa-phương`,children:`Định dạng và Địa phương`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const event = new Datetime('2024-12-31T23:59:59')

// Địa phương tiếng Anh
event.setCode('en-US')
console.log(event.locale('full')) // "Tuesday, December 31, 2024"

// Địa phương tiếng Việt
event.setCode('vi-VN')
console.log(event.locale('full')) // "Thứ Ba, 31 tháng 12, 2024"

// Chỉ xuất thời gian
console.log(event.locale('time')) // "23:59:59"
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};