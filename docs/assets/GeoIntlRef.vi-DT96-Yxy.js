import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/GeoIntlRef - Định dạng số và ngày phản ứng`}),`
`,c.jsx(n.h1,{id:`lớp-geointlref`,children:`Lớp GeoIntlRef`}),`
`,c.jsxs(n.p,{children:[`Facade phản ứng của `,c.jsx(n.code,{children:`GeoIntl`}),` cho số, tiền tệ, ngày, tên và sắp xếp theo locale. Phương thức trả computed ref theo dõi ref đầu vào được hỗ trợ và locale cụ thể hoặc dự phòng `,c.jsx(n.code,{children:`GeoRef`}),`. Dùng GeoIntl không phản ứng khi không cần cập nhật computed.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả computed`}),` — đọc qua `,c.jsx(n.code,{children:`.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Intl`}),` — tùy chọn số, ngày, tên và thời gian tương đối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sắp xếp không thay đổi nguồn`}),` — mảng đầu vào được sao chép.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Dùng `,c.jsx(n.code,{children:`GeoIntl`}),` thường nếu không cần phản ứng. `,c.jsx(n.code,{children:`RefOrNormal<T>`}),` nhận giá trị hoặc ref/computed Vue, không nhận hàm getter. Tùy chọn là đối tượng thường trừ khi chữ ký dùng `,c.jsx(n.code,{children:`RefOrNormal`}),`. Thời gian tương đối chỉ tính lại khi phụ thuộc đổi, không chạy bộ hẹn giờ. Truyền `,c.jsx(n.code,{children:`todayValue`}),` để cố định ngày tham chiếu. Danh sách tháng và ngày tuần bắt đầu bằng `,c.jsx(n.code,{children:`{ label: "", value: undefined }`}),`; tháng dùng 1–12, ngày tuần dùng mã chuẩn theo thứ tự locale. Đơn vị dung lượng tệp chỉ tăng khi lớn hơn 1024. `,c.jsx(n.code,{children:`GeoIntl`}),` quyết định ép kiểu số và giá trị dự phòng.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoIntlRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('en-US')
const amount = /*#__PURE__*/ ref(0)
const formatter = /*#__PURE__*/ new GeoIntlRef(locale)
const formatted = /*#__PURE__*/ formatter.currency(amount, ref('USD'))
amount.value = 1234.5
locale.value = 'vi-VN'
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tên-hiển-thị`,children:`Tên hiển thị`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`display( value?: RefOrNormal<string | undefined>, typeOptions?: Intl.DisplayNamesOptions['type'] | Intl.DisplayNamesOptions ): ComputedRef<string>`}),` — Trả tên địa phương hóa cho loại Intl được yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`languageName( value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle ): ComputedRef<string>`}),` — Trả tên ngôn ngữ được địa phương hóa.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`countryName( value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle ): ComputedRef<string>`}),` — Trả tên khu vực được địa phương hóa.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`số`,children:`Số`}),`
`,c.jsx(n.h4,{id:`number`,children:c.jsx(n.code,{children:`number`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`number( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng số hoặc chuỗi số theo locale và tùy chọn số.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const number = /*#__PURE__*/ formatter.number(amount, { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(n.h4,{id:`percent`,children:c.jsx(n.code,{children:`percent`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`percent( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng tỷ lệ thành phần trăm: 0.25 thành 25%.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const percent = /*#__PURE__*/ formatter.percent(0.25)
`})}),`
`,c.jsx(n.h4,{id:`percentby100`,children:c.jsx(n.code,{children:`percentBy100`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`percentBy100( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Chia cho 100 trước khi định dạng phần trăm: 25 thành 25%.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const percent = /*#__PURE__*/ formatter.percentBy100(25)
`})}),`
`,c.jsx(n.h4,{id:`plural`,children:c.jsx(n.code,{children:`plural`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`plural( value: RefOrNormal<NumberOrString>, words: string, options?: Intl.PluralRulesOptions, optionsNumber?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Chọn dạng số nhiều và định dạng số lượng. Truyền các biến thể từ phân cách bằng dấu gạch đứng theo `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Các dạng từ phân cách bằng dấu gạch đứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.PluralRulesOptions`}),` — Tùy chọn cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Tùy chọn định dạng số lượng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = /*#__PURE__*/ formatter.plural(amount, 'item|items')
`})}),`
`,c.jsx(n.h4,{id:`list`,children:c.jsx(n.code,{children:`list`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`list( values: RefOrNormal<readonly string[]>, options?: Intl.ListFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Ghép các phần tử thành danh sách theo quy tắc của locale.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const names = ref(['Hanoi', 'Hue'])
const label = /*#__PURE__*/ formatter.list(names, { type: 'conjunction' })
`})}),`
`,c.jsx(n.h3,{id:`dấu-thập-phân`,children:`Dấu thập phân`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`decimal(): ComputedRef<string>`}),` — Trả dấu thập phân của locale.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tiền-tệ-và-đơn-vị`,children:`Tiền tệ và đơn vị`}),`
`,c.jsx(n.h4,{id:`currency`,children:c.jsx(n.code,{children:`currency`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`currency( value: RefOrNormal<NumberOrString>, currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>, numberOnly = false ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Định dạng tiền bằng mã tiền hoặc đối tượng tùy chọn phản ứng. `,c.jsx(n.code,{children:`numberOnly`}),` bỏ biểu diễn tiền tệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>`}),` — Mã tiền tệ hoặc tùy chọn số Intl.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly = false`}),` — Bỏ biểu diễn tiền tệ; mặc định false.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const money = /*#__PURE__*/ formatter.currency(amount, ref('USD'), false)
`})}),`
`,c.jsx(n.h4,{id:`unit`,children:c.jsx(n.code,{children:`unit`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`unit( value: RefOrNormal<NumberOrString>, unitOptions?: string | Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng số với đơn vị Intl; không chuyển đổi đơn vị theo khu vực.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions?: string | Intl.NumberFormatOptions`}),` — Mã đơn vị hoặc tùy chọn số Intl.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const distance = /*#__PURE__*/ formatter.unit(amount, 'meter')
`})}),`
`,c.jsx(n.h4,{id:`sizefile`,children:c.jsx(n.code,{children:`sizeFile`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`sizeFile( value: RefOrNormal<NumberOrString>, unitOptions: 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte' | Intl.NumberFormatOptions = 'byte' ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng dung lượng tệp bắt đầu từ đơn vị được truyền. Đơn vị chuỗi tăng khi giá trị vượt 1024; đối tượng tùy chọn được chuyển cho định dạng đơn vị.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions: 'byte'     | 'kilobyte'     | 'megabyte'     | 'gigabyte'     | 'terabyte'     | 'petabyte'     | Intl.NumberFormatOptions = 'byte'`}),` — Mã đơn vị hoặc tùy chọn số Intl.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const size = /*#__PURE__*/ formatter.sizeFile(2048, 'byte')
`})}),`
`,c.jsx(n.h3,{id:`ký-hiệu-tiền-tệ`,children:`Ký hiệu tiền tệ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencySymbol( currency: RefOrNormal<string>, currencyDisplay: keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry = 'symbol' ): ComputedRef<string>`}),` — Trả biểu diễn tiền tệ được yêu cầu, dự phòng bằng mã tiền.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`định-dạng-ngày`,children:`Định dạng ngày`}),`
`,c.jsx(n.h4,{id:`date`,children:c.jsx(n.code,{children:`date`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`date( value: RefOrNormal<NumberOrStringOrDate>, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng ngày bằng kiểu Geo, tùy chọn ngày và tùy chọn đồng hồ 24 giờ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Kiểu đầu ra hoặc loại sự kiện theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Kiểu Intl hoặc tùy chọn định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Có dùng đồng hồ 24 giờ hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const date = /*#__PURE__*/ formatter.date(ref('2025-01-01'), 'date', 'long')
`})}),`
`,c.jsx(n.h3,{id:`tên-lịch-và-giờ`,children:`Tên lịch và giờ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`month( value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['month'] ): ComputedRef<string>`}),` — Trả tên tháng của ngày được truyền.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`months( style?: Intl.DateTimeFormatOptions['month'] ): ComputedRef<ItemValue<number | undefined>[]>`}),` — Trả mục giữ chỗ rồi 12 tháng đánh số 1–12.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`weekday( value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['weekday'] ): ComputedRef<string>`}),` — Trả tên ngày tuần của ngày được truyền.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`weekdays( style?: Intl.DateTimeFormatOptions['weekday'] ): ComputedRef<ItemValue<number | undefined>[]>`}),` — Trả mục giữ chỗ rồi bảy ngày tuần theo thứ tự locale.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`time(value: RefOrNormal<NumberOrStringOrDate>): ComputedRef<string>`}),` — Định dạng ngày được truyền thành giờ địa phương.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thời-gian-tương-đối`,children:`Thời gian tương đối`}),`
`,c.jsx(n.h4,{id:`relative`,children:c.jsx(n.code,{children:`relative`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relative( value: RefOrNormal<NumberOrStringOrDate>, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, todayValue?: Date ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng ngày tương đối so với ngày tham chiếu theo cách chọn đơn vị của GeoIntl.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Kiểu Intl hoặc tùy chọn định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Ngày tham chiếu; bỏ qua thì dùng ngày hiện tại khi tính.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relative = /*#__PURE__*/ formatter.relative('2025-01-03', 'long', new Date(2025, 0, 1))
`})}),`
`,c.jsx(n.h4,{id:`relativelimit`,children:c.jsx(n.code,{children:`relativeLimit`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relativeLimit( value: RefOrNormal<NumberOrStringOrDate>, limit: number, todayValue?: Date, relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, type?: GeoDate, hour24?: boolean ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Dùng định dạng tương đối trong khoảng ±limit ngày có tính biên. Ngoài khoảng đó dùng định dạng ngày với mọi tùy chọn ngày đã truyền.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — Giới hạn thời gian tương đối theo ngày, có tính biên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Ngày tham chiếu; bỏ qua thì dùng ngày hiện tại khi tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Kiểu hoặc tùy chọn Intl cho thời gian tương đối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Kiểu hoặc tùy chọn Intl cho ngày ngoài giới hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Kiểu đầu ra hoặc loại sự kiện theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Có dùng đồng hồ 24 giờ hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = /*#__PURE__*/ formatter.relativeLimit('2025-01-05', 2, new Date(2025, 0, 1), 'long', 'long', 'date', true)
`})}),`
`,c.jsx(n.h4,{id:`relativebyvalue`,children:c.jsx(n.code,{children:`relativeByValue`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relativeByValue( value: RefOrNormal<NumberOrString>, unit: Intl.RelativeTimeFormatUnit, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Định dạng khoảng có dấu theo đơn vị thời gian tương đối được truyền.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: Intl.RelativeTimeFormatUnit`}),` — Mã đơn vị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Kiểu Intl hoặc tùy chọn định dạng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relative = /*#__PURE__*/ formatter.relativeByValue(-5, 'minute')
`})}),`
`,c.jsx(n.h3,{id:`sắp-xếp-theo-locale`,children:`Sắp xếp theo locale`}),`
`,c.jsx(n.h4,{id:`sort`,children:c.jsx(n.code,{children:`sort`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`sort<T>( data: RefOrNormal<T[]>, compareFn: (a: T, b: T) => [string, string] = (a, b) => [a as string, b as string] ): ComputedRef<T[]>`})}),`
`,c.jsx(n.p,{children:`Trả bản sao được sắp theo locale. Với mảng đối tượng, truyền hàm trả hai chuỗi để so sánh.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: RefOrNormal<T[]>`}),` — Mảng đầu vào; không bị thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compareFn: (a: T, b: T) => [string, string] = (a, b) => [a as string, b as string]`}),` — Ánh xạ hai mục thành hai chuỗi so sánh bằng Intl.Collator.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<T[]>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const sorted = /*#__PURE__*/ formatter.sort(ref([{ label: 'café' }, { label: 'apple' }]), (first, second) => [first.label, second.label])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};