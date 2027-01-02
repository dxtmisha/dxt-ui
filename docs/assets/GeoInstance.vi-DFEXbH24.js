import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoInstance - Đối Tượng Dữ Liệu Địa Lý`}),`
`,c.jsx(t.h1,{id:`lớp-geoinstance`,children:`Lớp GeoInstance`}),`
`,c.jsxs(t.p,{children:[`Một lớp dựa trên đối tượng (instance-based) để quản lý dữ liệu địa lý. Nó xử lý các mã ngôn ngữ (ISO 639-1), mã quốc gia (ISO 3166-1 alpha-2), múi giờ và địa phương hóa. Khác với lớp tĩnh `,c.jsx(t.code,{children:`Geo`}),`, `,c.jsx(t.code,{children:`GeoInstance`}),` cho phép tạo các đối tượng độc lập với trạng thái riêng, điều này đặc biệt hữu ích cho việc cô lập yêu cầu (request isolation) trong môi trường SSR hoặc các ứng dụng đa ngữ cảnh.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hướng đối tượng`}),` — cho phép tạo nhiều phiên bản (instances) with các cấu hình khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động phát hiện`}),` — xác định thông minh địa phương (locale) thông qua bộ nhớ lưu trữ hoặc các mặc định của môi trường khi khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp cơ sở dữ liệu truyền thông`}),` — cung cấp quyền truy cập vào cơ sở dữ liệu toàn diện về các quốc gia và ngôn ngữ từ thư viện `,c.jsx(t.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý thời gian linh hoạt`}),` — thiết lập và truy xuất độ lệch múi giờ ở cấp độ đối tượng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(t.p,{children:`Bạn có thể tạo một đối tượng mới của lớp để quản lý một ngữ cảnh địa lý cụ thể.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geo = new GeoInstance()

// Lấy mã ngôn ngữ hiện tại
console.log(geo.getLanguage()) // ví dụ: 'vi'

// Thiết lập địa phương mới cho đối tượng này
geo.set('en-US')

// Lấy múi giờ đã định dạng
console.log(geo.getTimezoneFormat()) // ví dụ: '+07:00'
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItemFull`}),` — Trả về đối tượng dữ liệu đầy đủ cho quốc gia và ngôn ngữ hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): GeoItemFull`}),` — `,c.jsxs(t.em,{children:[`(Đã lỗi thời: sử dụng `,c.jsx(t.code,{children:`get()`}),`)`]}),` Trả về đối tượng dữ liệu `,c.jsx(t.code,{children:`GeoItemFull`}),` hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Trả về mã ISO 2 chữ cái đã chuẩn hóa của quốc gia hiện tại (viết hoa).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Trả về mã ISO đã chuẩn hóa của ngôn ngữ hiện tại (viết thường).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStandard(): string`}),` — Trả về chuỗi địa phương chuẩn kết hợp dựa trên cài đặt hiện tại (ví dụ: `,c.jsx(t.code,{children:`'en-VN'`}),`, `,c.jsx(t.code,{children:`'ru-BY'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Trả về chuỗi vị trí thô hiện đang được thiết lập (ví dụ: `,c.jsx(t.code,{children:`'ru-BY_BY'`}),`, `,c.jsx(t.code,{children:`'us-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationCountry(): string`}),` — Trả về mã quốc gia thô được trích xuất trực tiếp từ chuỗi vị trí (ví dụ: `,c.jsx(t.code,{children:`'BY_BY'`}),`, `,c.jsx(t.code,{children:`'QQ'`}),` hoặc `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationLanguage(): string`}),` — Trả về mã ngôn ngữ thô được trích xuất trực tiếp từ chuỗi vị trí (ví dụ: `,c.jsx(t.code,{children:`'us'`}),`, `,c.jsx(t.code,{children:`'qq'`}),` hoặc `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Trả về mã cho ngày đầu tiên của tuần của địa phương hiện tại (ví dụ: `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezone(): number`}),` — Trả về độ lệch múi giờ tính bằng phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Trả về độ lệch múi giờ ở định dạng chuỗi (ví dụ: `,c.jsx(t.code,{children:`'+07:00'`}),`). Khi `,c.jsx(t.code,{children:`configuredOnly`}),` là `,c.jsx(t.code,{children:`true`}),`, trả về `,c.jsx(t.code,{children:`''`}),` nếu chưa thiết lập độ lệch múi giờ rõ ràng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lựa-chọn`,children:`Lựa chọn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoItem[]`}),` — Trả về danh sách đầy đủ các quốc gia và ngôn ngữ có sẵn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Phân giải dữ liệu địa lý đầy đủ theo mã (ưu tiên: khớp đầy đủ `,c.jsx(t.code,{children:`ngôn ngữ-quốc gia`}),` -> quốc gia -> ngôn ngữ -> phần tử đầu tiên trong `,c.jsx(t.code,{children:`GeoList`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Tìm kiếm kết quả khớp chính xác theo mã địa phương đầy đủ (ví dụ: `,c.jsx(t.code,{children:`'vi-VN'`}),`, `,c.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Tìm kiếm dữ liệu theo mã quốc gia chính hoặc thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Tìm kiếm dữ liệu theo mã ngôn ngữ chính hoặc thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(code?: string): GeoItemFull`}),` — `,c.jsxs(t.em,{children:[`(Đã lỗi thời: sử dụng `,c.jsx(t.code,{children:`getByCode()`}),`)`]}),` Bí danh cho phương thức `,c.jsx(t.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code?: string, save?: boolean): this`}),` — Thiết lập vị trí cho thực thể hiện tại, tùy chọn lưu vào bộ nhớ cùng cookie và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimezone(timezone: number): this`}),` — Thiết lập độ lệch múi giờ tùy chỉnh tính bằng phút và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Thiết lập mã vị trí mặc định hoặc hàm phân giải dự phòng và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): this`}),` — Thêm quốc gia mới hoặc hợp nhất dữ liệu vào quốc gia hiện có trong `,c.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): this`}),` — Thêm hoặc cập nhật nhiều quốc gia trong `,c.jsx(t.code,{children:`GeoList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phụ-trợ`,children:`Phụ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toStandard(item?: GeoItem, language?: string, raw?: boolean): string`}),` — Tạo chuỗi `,c.jsx(t.code,{children:`'ngôn ngữ-quốc gia'`}),` tiêu chuẩn từ đối tượng `,c.jsx(t.code,{children:`GeoItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khí-hậu-và-mùa`,children:`Khí hậu và mùa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSouthernHemisphere(): boolean`}),` — Kiểm tra quốc gia hiện tại có ở Nam bán cầu không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClimate(): GeoClimate`}),` — Trả về đới khí hậu của quốc gia hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHemisphere(): GeoHemisphere`}),` — Trả về bán cầu (`,c.jsx(t.code,{children:`'north'`}),` hoặc `,c.jsx(t.code,{children:`'south'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRegion(): GeoRegion`}),` — Trả về khu vực địa lý trên thế giới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeason(date?: Date): GeoSeason`}),` — Trả về mùa khí tượng, đảo ngược ở Nam bán cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeOfDay(date?: Date): GeoTimeOfDay`}),` — Trả về buổi trong ngày (`,c.jsx(t.code,{children:`'morning'`}),`, `,c.jsx(t.code,{children:`'day'`}),`, `,c.jsx(t.code,{children:`'evening'`}),`, `,c.jsx(t.code,{children:`'night'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`ngữ-cảnh-độc-lập`,children:`Ngữ cảnh độc lập`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geoVI = new GeoInstance()
geoVI.set('vi-VN')

const geoEN = new GeoInstance()
geoEN.set('en-US')

console.log(geoVI.getLanguage()) // 'vi'
console.log(geoEN.getLanguage()) // 'en'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};