import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoIntl - Quốc tế hóa (Intl)`}),`
`,c.jsx(t.h1,{id:`lớp-geointl`,children:`Lớp GeoIntl`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`GeoIntl`}),` là một lớp bao đóng (wrapper) cao cấp, được tối ưu hóa dựa trên API `,c.jsx(t.code,{children:`Intl`}),` gốc của trình duyệt, được thiết kế đặc biệt để tích hợp mượt mà với các tính năng định vị địa lý của `,c.jsx(t.code,{children:`Geo`}),`. Nó cung cấp một giao diện thống nhất, nhận biết vùng locale để định dạng số, tiền tệ, đơn vị, ngày tháng, thời gian và tên địa lý, đồng thời tự động xử lý việc nhận diện locale và quản lý instance.`]}),`
`,c.jsxs(t.p,{children:[`Lớp này triển khai mẫu `,c.jsx(t.strong,{children:`Per-locale Singleton (Singleton theo vùng locale)`}),`, đảm bảo rằng chỉ có một instance được tạo và lưu vào bộ nhớ đệm cho mỗi mã locale duy nhất, giúp giảm đáng kể chi phí khởi tạo lặp lại các đối tượng `,c.jsx(t.code,{children:`Intl`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm Instance`}),` — Tự động quản lý và tái sử dụng các instance dựa trên chuỗi locale chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API định dạng thống nhất`}),` — Đơn giản hóa các cấu hình `,c.jsx(t.code,{children:`Intl`}),` phức tạp thành các phương thức cấp cao, dễ sử dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định vị thích ứng`}),` — Tự động lấy các giá trị mặc định từ trạng thái `,c.jsx(t.code,{children:`Geo`}),` toàn cầu nếu không có locale rõ ràng nào được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhận thức văn hóa`}),` — Xử lý chính xác các quy ước đặt tên đa dạng, ngày bắt đầu của tuần trong lịch và các quy tắc số nhiều trên các nền văn hóa khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý lỗi trong SSR`}),` — Theo mặc định, lỗi định dạng không được báo cáo. Nếu cấu hình rõ ràng, hãy dùng trung tâm lỗi dùng chung ở cấp ứng dụng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo (Một đối tượng duy nhất theo vị trí/locale):`}),` `,c.jsx(t.code,{children:`GeoIntl`}),` luôn chỉ tạo và lưu vào bộ nhớ đệm `,c.jsx(t.strong,{children:`một đối tượng duy nhất tương ứng với mỗi vị trí chuẩn`}),` (`,c.jsx(t.code,{children:`location`}),`). Việc gọi `,c.jsx(t.code,{children:`new GeoIntl(code)`}),` hoặc `,c.jsx(t.code,{children:`GeoIntl.getInstance(code)`}),` cho một vị trí đã được khởi tạo sẽ luôn trả về instance đã có sẵn trong bộ nhớ đệm. Do đó, tham số `,c.jsx(t.code,{children:`errorCenter`}),` trong constructor chỉ được áp dụng ở lần khởi tạo đầu tiên của vị trí đó, và việc gọi `,c.jsx(t.code,{children:`setErrorCenter()`}),` sẽ thay đổi instance dùng chung của vị trí đó trên phạm vi toàn cục (bao gồm cả giữa các yêu cầu SSR có cùng vị trí).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsx(t.p,{children:`Truy xuất một instance từ bộ nhớ đệm hoặc tạo một instance mới cho mã locale được chỉ định.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Chuỗi locale chuẩn (ví dụ: `,c.jsx(t.code,{children:`'vi-VN'`}),`, `,c.jsx(t.code,{children:`'en-US'`}),`). Mặc định là `,c.jsx(t.code,{children:`Geo.getLocation()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`GeoIntl`}),` — Instance singleton cho vùng locale được yêu cầu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance('vi-VN')
const currentIntl = new GeoIntl() // Cũng sử dụng bộ nhớ đệm singleton nội bộ
`})}),`
`,c.jsx(t.h3,{id:`seterrorcenter`,children:c.jsx(t.code,{children:`setErrorCenter`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` dùng để báo cáo lỗi định dạng.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo cho SSR.`}),` Không truyền trung tâm lỗi của yêu cầu hiện tại, chẳng hạn như `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`. Các yêu cầu dùng chung locale trong bộ nhớ đệm sẽ gửi lỗi đến trung tâm đó.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Instance trung tâm lỗi (hoặc `,c.jsx(t.code,{children:`undefined`}),` để tắt báo cáo lỗi).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Instance `,c.jsx(t.code,{children:`GeoIntl`}),` hiện tại.`]}),`
`,c.jsxs(t.h3,{id:`setmaxitems-static`,children:[c.jsx(t.code,{children:`setMaxItems`}),` (Static)`]}),`
`,c.jsxs(t.p,{children:[`Thiết lập số lượng bản ghi tối đa được lưu trong bộ nhớ đệm cho các vị trí và instance `,c.jsx(t.code,{children:`GeoIntl`}),` (mặc định là `,c.jsx(t.code,{children:`32`}),`). Khi số lượng bản ghi vượt quá giới hạn này, bộ nhớ đệm tương ứng sẽ được xóa hoàn toàn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number`}),` — Số lượng bản ghi tối đa trong bộ nhớ đệm (mặc định là `,c.jsx(t.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

GeoIntl.setMaxItems(64)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức-địa-lý--địa-phương-hóa`,children:`Các phương thức Địa lý & Địa phương hóa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Trả về chuỗi locale chuẩn đã chuẩn hóa (ví dụ: `,c.jsx(t.code,{children:`'vi-VN'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Trả về chỉ định ngày đầu tiên trong tuần của vùng locale (ví dụ: `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`, `,c.jsx(t.code,{children:`'Sa'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bổ-sung`,children:`Phương thức bổ sung`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberToParts(value, options?): Intl.NumberFormatPart[]`}),` — Các phần định dạng số đã bản địa hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencySymbol(currency: string, currencyDisplay = 'symbol'): string`}),` — Ký hiệu tiền tệ, hoặc mã tiền tệ nếu không có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyFractionDigits(currency: string): number`}),` — Số chữ số thập phân tối đa của tiền tệ (ISO 4217).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`percent(value, options?): string`}),` — Định dạng số thành phần trăm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`percentBy100(value, options?): string`}),` — Định dạng phần trăm theo đơn vị percent.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dateToParts(value, type?, styleOptions?, hour24?): Intl.DateTimeFormatPart[]`}),` — Các phần định dạng ngày giờ đã bản địa hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relativeByValue(value, unit, styleOptions?): string`}),` — Thời gian tương đối theo giá trị và đơn vị cho sẵn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`weekday(value?, style?): string`}),` — Tên thứ trong tuần đã bản địa hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isItem(code?: string): boolean`}),` — Kiểm tra đã có thể hiện cho mã locale hay chưa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tên--vùng`,children:`Tên & Vùng`}),`
`,c.jsx(t.h3,{id:`display`,children:c.jsx(t.code,{children:`display`})}),`
`,c.jsxs(t.p,{children:[`Cung cấp các bản dịch đã được địa phương hóa cho ngôn ngữ, vùng và chữ viết bằng công cụ `,c.jsx(t.code,{children:`Intl.DisplayNames`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — Mã định danh (ví dụ: `,c.jsx(t.code,{children:`'en'`}),`, `,c.jsx(t.code,{children:`'VN'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeOptions?`}),` — Một chuỗi đại diện cho kiểu hiển thị (`,c.jsx(t.code,{children:`'language'`}),`, `,c.jsx(t.code,{children:`'region'`}),`, `,c.jsx(t.code,{children:`'script'`}),`) hoặc một đối tượng `,c.jsx(t.code,{children:`Intl.DisplayNamesOptions`}),` đầy đủ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Tên hiển thị đã được địa phương hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.display('en', 'language') // 'Tiếng Anh'
intl.display('US', 'region')   // 'Hoa Kỳ'
`})}),`
`,c.jsxs(t.h3,{id:`languagename--countryname`,children:[c.jsx(t.code,{children:`languageName`}),` / `,c.jsx(t.code,{children:`countryName`})]}),`
`,c.jsx(t.p,{children:`Các phương thức rút gọn để lấy tên ngôn ngữ và quốc gia đã được địa phương hóa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — Mã ngôn ngữ hoặc quốc gia.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style?`}),` — Kiểu định dạng: `,c.jsx(t.code,{children:`'long'`}),`, `,c.jsx(t.code,{children:`'short'`}),`, hoặc `,c.jsx(t.code,{children:`'narrow'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`fullname`,children:c.jsx(t.code,{children:`fullName`})}),`
`,c.jsxs(t.p,{children:[`Định dạng họ tên đầy đủ của một người theo quy ước văn hóa của vùng locale hiện tại. Thứ tự các thành phần (Họ-Tên-Đệm hoặc Tên-Đệm-Họ) được xác định bởi `,c.jsx(t.code,{children:`nameFormat`}),` trong dữ liệu địa lý.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`last: string`}),` — Họ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first: string`}),` — Tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`surname?: string`}),` — Tên đệm hoặc tên phụ (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`short?: boolean`}),` — Nếu là `,c.jsx(t.code,{children:`true`}),`, viết tắt các phần sau phần đầu tiên thành chữ cái đầu (ví dụ: `,c.jsx(t.code,{children:`Nguyễn V. A.`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`định-dạng-số`,children:`Định dạng Số`}),`
`,c.jsx(t.h3,{id:`number`,children:c.jsx(t.code,{children:`number`})}),`
`,c.jsxs(t.p,{children:[`Định dạng một số bằng cách sử dụng các khả năng của `,c.jsx(t.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Giá trị số cần định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Cấu hình cho phần thập phân, nhóm số, v.v.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`currency`,children:c.jsx(t.code,{children:`currency`})}),`
`,c.jsx(t.p,{children:`Trình định dạng tiền tệ chuyên dụng với vị trí ký hiệu tự động.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Số tiền. Cũng chấp nhận các chuỗi có hậu tố tiền tệ (ví dụ: `,c.jsx(t.code,{children:`'100 USD'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyOptions?: string | Intl.NumberFormatOptions`}),` — Mã tiền tệ (`,c.jsx(t.code,{children:`'VND'`}),`) hoặc các tùy chọn định dạng chi tiết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberOnly?: boolean`}),` — Nếu là `,c.jsx(t.code,{children:`true`}),`, chỉ trả về các chữ số đã định dạng mà không có ký hiệu tiền tệ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.currency(1500, 'VND') // '1.500 ₫'
intl.currency('1500 USD')  // '$1,500.00'
`})}),`
`,c.jsxs(t.h3,{id:`unit--sizefile`,children:[c.jsx(t.code,{children:`unit`}),` / `,c.jsx(t.code,{children:`sizeFile`})]}),`
`,c.jsxs(t.p,{children:[`Định dạng các số với đơn vị đo lường. `,c.jsx(t.code,{children:`sizeFile`}),` cung cấp khả năng tự động điều chỉnh tỷ lệ cho các giá trị byte (tự động chuyển sang KB, MB, GB).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Tham số (`,c.jsx(t.code,{children:`sizeFile`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Kích thước tính bằng byte.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unitOptions?`}),` — Đơn vị bắt đầu (mặc định là `,c.jsx(t.code,{children:`'byte'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`plural`,children:c.jsx(t.code,{children:`plural`})}),`
`,c.jsx(t.p,{children:`Áp dụng các quy tắc số nhiều nhận biết locale.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Số lượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`words: string`}),` — Các dạng từ cách nhau bằng dấu `,c.jsx(t.code,{children:`|`}),`: `,c.jsx(t.code,{children:`one|two|few|many|other|zero`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?`}),` — `,c.jsx(t.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Số đã định dạng kèm theo dạng từ chính xác.`]}),`
`,c.jsx(t.h3,{id:`list`,children:c.jsx(t.code,{children:`list`})}),`
`,c.jsxs(t.p,{children:[`Ghép các phần tử thành danh sách theo quy tắc của locale bằng `,c.jsx(t.code,{children:`Intl.ListFormat`}),`. Khi `,c.jsx(t.code,{children:`Intl`}),` không khả dụng hoặc gặp lỗi, các phần tử được nối bằng dấu phẩy.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`list( values: readonly string[], options?: Intl.ListFormatOptions ): string`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`intl.list(['A', 'B', 'C']) // 'A, B, and C' với en-US
intl.list(['A', 'B'], { type: 'disjunction' }) // 'A or B'
`})}),`
`,c.jsx(t.h2,{id:`ngày--giờ`,children:`Ngày & Giờ`}),`
`,c.jsxs(t.h3,{id:`date--time`,children:[c.jsx(t.code,{children:`date`}),` / `,c.jsx(t.code,{children:`time`})]}),`
`,c.jsxs(t.p,{children:[`Công cụ định dạng ngày chính cung cấp các biểu diễn địa phương hóa dựa trên các tùy chỉnh `,c.jsx(t.code,{children:`GeoDate`}),` định sẵn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrStringOrDate`}),` — Đầu vào ngày.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Mã định danh định sẵn: `,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'full'`}),`, v.v.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?`}),` — Tùy chọn `,c.jsx(t.code,{children:`Intl.DateTimeFormatOptions`}),` tùy chỉnh hoặc chuỗi kiểu tháng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hour24?: boolean`}),` — Ép buộc biểu diễn thời gian 24 giờ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsxs(t.h3,{id:`months--weekdays`,children:[c.jsx(t.code,{children:`months`}),` / `,c.jsx(t.code,{children:`weekdays`})]}),`
`,c.jsx(t.p,{children:`Trả về các mảng nhãn đã được địa phương hóa cho tháng hoặc các ngày trong tuần, lý tưởng để đưa vào các thành phần lựa chọn trên UI.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ItemValue<number | undefined>[]`}),` — Mảng các đối tượng có trường `,c.jsx(t.code,{children:`label`}),` và `,c.jsx(t.code,{children:`value`}),`.`]}),`
`,c.jsx(t.h3,{id:`hourstype`,children:c.jsx(t.code,{children:`hoursType`})}),`
`,c.jsx(t.p,{children:`Xác định định dạng đồng hồ mặc định (12 giờ hoặc 24 giờ) cho vùng locale hiện tại.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`GeoHours`}),` (`,c.jsx(t.code,{children:`'12'`}),` hoặc `,c.jsx(t.code,{children:`'24'`}),`)`]}),`
`,c.jsx(t.h2,{id:`thời-gian-tương-đối`,children:`Thời gian Tương đối`}),`
`,c.jsx(t.h3,{id:`relative`,children:c.jsx(t.code,{children:`relative`})}),`
`,c.jsx(t.p,{children:`Tính toán và định dạng sự khác biệt thời gian tương đối so với một điểm tham chiếu (hiện tại), tự động chọn đơn vị thời gian phù hợp nhất.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrStringOrDate`}),` — Ngày trong quá khứ hoặc tương lai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?`}),` — Kiểu định dạng (ví dụ: `,c.jsx(t.code,{children:`'long'`}),`, `,c.jsx(t.code,{children:`'short'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`todayValue?: Date`}),` — Điểm tham chiếu rõ ràng (mặc định là `,c.jsx(t.code,{children:`new Date()`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` (ví dụ: `,c.jsx(t.code,{children:`'2 giờ trước'`}),`, `,c.jsx(t.code,{children:`'sau 3 ngày'`}),`)`]}),`
`,c.jsx(t.h3,{id:`relativelimit`,children:c.jsx(t.code,{children:`relativeLimit`})}),`
`,c.jsxs(t.p,{children:[`Trình định dạng có điều kiện kết nối giữa thời gian tương đối và tuyệt đối. Nếu ngày nằm trong một `,c.jsx(t.code,{children:`limit`}),` ngày nhất định, nó sẽ trả về thời gian tương đối; nếu không, nó sẽ chuyển sang định dạng ngày tuyệt đối tiêu chuẩn.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`sắp-xếp`,children:`Sắp xếp`}),`
`,c.jsx(t.h3,{id:`sort`,children:c.jsx(t.code,{children:`sort`})}),`
`,c.jsxs(t.p,{children:[`Sắp xếp một mảng các phần tử bằng cách sử dụng so sánh nhận biết locale thông qua `,c.jsx(t.code,{children:`Intl.Collator`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: T[]`}),` — Mảng mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compareFn?`}),` — Một hàm chuyển đổi tùy chọn để trích xuất các khóa sắp xếp từ các đối tượng phức tạp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T[]`}),` — Mảng đã sắp xếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.sort(['chuối', 'táo', 'cam'])
// ['cam', 'chuối', 'táo']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};