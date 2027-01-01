import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoInstance - Đối Tượng Dữ Liệu Địa Lý`}),`
`,c.jsx(n.h1,{id:`lớp-geoinstance`,children:`Lớp GeoInstance`}),`
`,c.jsxs(n.p,{children:[`Một lớp dựa trên đối tượng (instance-based) để quản lý dữ liệu địa lý. Nó xử lý các mã ngôn ngữ (ISO 639-1), mã quốc gia (ISO 3166-1 alpha-2), múi giờ và địa phương hóa. Khác với lớp tĩnh `,c.jsx(n.code,{children:`Geo`}),`, `,c.jsx(n.code,{children:`GeoInstance`}),` cho phép tạo các đối tượng độc lập với trạng thái riêng, điều này đặc biệt hữu ích cho việc cô lập yêu cầu (request isolation) trong môi trường SSR hoặc các ứng dụng đa ngữ cảnh.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hướng đối tượng`}),` — cho phép tạo nhiều phiên bản (instances) with các cấu hình khác nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động phát hiện`}),` — xác định thông minh địa phương (locale) thông qua bộ nhớ lưu trữ hoặc các mặc định của môi trường khi khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp cơ sở dữ liệu truyền thông`}),` — cung cấp quyền truy cập vào cơ sở dữ liệu toàn diện về các quốc gia và ngôn ngữ từ thư viện `,c.jsx(n.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý thời gian linh hoạt`}),` — thiết lập và truy xuất độ lệch múi giờ ở cấp độ đối tượng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.p,{children:`Bạn có thể tạo một đối tượng mới của lớp để quản lý một ngữ cảnh địa lý cụ thể.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geo = new GeoInstance()

// Lấy mã ngôn ngữ hiện tại
console.log(geo.getLanguage()) // ví dụ: 'vi'

// Thiết lập địa phương mới cho đối tượng này
geo.set('en-US')

// Lấy múi giờ đã định dạng
console.log(geo.getTimezoneFormat()) // ví dụ: '+07:00'
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItemFull`}),` — Trả về đối tượng dữ liệu đầy đủ cho quốc gia và ngôn ngữ hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): GeoItemFull`}),` — `,c.jsxs(n.em,{children:[`(Đã lỗi thời: sử dụng `,c.jsx(n.code,{children:`get()`}),`)`]}),` Trả về đối tượng dữ liệu `,c.jsx(n.code,{children:`GeoItemFull`}),` hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Trả về mã ISO 2 chữ cái đã chuẩn hóa của quốc gia hiện tại (viết hoa).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Trả về mã ISO đã chuẩn hóa của ngôn ngữ hiện tại (viết thường).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStandard(): string`}),` — Trả về chuỗi địa phương chuẩn kết hợp dựa trên cài đặt hiện tại (ví dụ: `,c.jsx(n.code,{children:`'en-VN'`}),`, `,c.jsx(n.code,{children:`'ru-BY'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Trả về chuỗi vị trí thô hiện đang được thiết lập (ví dụ: `,c.jsx(n.code,{children:`'ru-BY_BY'`}),`, `,c.jsx(n.code,{children:`'us-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationCountry(): string`}),` — Trả về mã quốc gia thô được trích xuất trực tiếp từ chuỗi vị trí (ví dụ: `,c.jsx(n.code,{children:`'BY_BY'`}),`, `,c.jsx(n.code,{children:`'QQ'`}),` hoặc `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationLanguage(): string`}),` — Trả về mã ngôn ngữ thô được trích xuất trực tiếp từ chuỗi vị trí (ví dụ: `,c.jsx(n.code,{children:`'us'`}),`, `,c.jsx(n.code,{children:`'qq'`}),` hoặc `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Trả về mã cho ngày đầu tiên của tuần của địa phương hiện tại (ví dụ: `,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezone(): number`}),` — Trả về độ lệch múi giờ tính bằng phút.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Trả về độ lệch múi giờ ở định dạng chuỗi (ví dụ: `,c.jsx(n.code,{children:`'+07:00'`}),`). Khi `,c.jsx(n.code,{children:`configuredOnly`}),` là `,c.jsx(n.code,{children:`true`}),`, trả về `,c.jsx(n.code,{children:`''`}),` nếu chưa thiết lập độ lệch múi giờ rõ ràng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lựa-chọn`,children:`Lựa chọn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoItem[]`}),` — Trả về danh sách đầy đủ các quốc gia và ngôn ngữ có sẵn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Phân giải dữ liệu địa lý đầy đủ theo mã (ưu tiên: khớp đầy đủ `,c.jsx(n.code,{children:`ngôn ngữ-quốc gia`}),` -> quốc gia -> ngôn ngữ -> phần tử đầu tiên trong `,c.jsx(n.code,{children:`GeoList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Tìm kiếm kết quả khớp chính xác theo mã địa phương đầy đủ (ví dụ: `,c.jsx(n.code,{children:`'vi-VN'`}),`, `,c.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Tìm kiếm dữ liệu theo mã quốc gia chính hoặc thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Tìm kiếm dữ liệu theo mã ngôn ngữ chính hoặc thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(code?: string): GeoItemFull`}),` — `,c.jsxs(n.em,{children:[`(Đã lỗi thời: sử dụng `,c.jsx(n.code,{children:`getByCode()`}),`)`]}),` Bí danh cho phương thức `,c.jsx(n.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code?: string, save?: boolean): this`}),` — Thiết lập vị trí cho thực thể hiện tại, tùy chọn lưu vào bộ nhớ cùng cookie và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimezone(timezone: number): this`}),` — Thiết lập độ lệch múi giờ tùy chỉnh tính bằng phút và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Thiết lập mã vị trí mặc định hoặc hàm phân giải dự phòng và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): this`}),` — Thêm quốc gia mới hoặc hợp nhất dữ liệu vào quốc gia hiện có trong `,c.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): this`}),` — Thêm hoặc cập nhật nhiều quốc gia trong `,c.jsx(n.code,{children:`GeoList`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phụ-trợ`,children:`Phụ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toStandard(item?: GeoItem, language?: string, raw?: boolean): string`}),` — Tạo chuỗi `,c.jsx(n.code,{children:`'ngôn ngữ-quốc gia'`}),` tiêu chuẩn từ đối tượng `,c.jsx(n.code,{children:`GeoItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khí-hậu-và-mùa`,children:`Khí hậu và mùa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSouthernHemisphere(): boolean`}),` — Kiểm tra quốc gia hiện tại có ở Nam bán cầu không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClimate(): GeoClimate`}),` — Trả về đới khí hậu của quốc gia hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHemisphere(): GeoHemisphere`}),` — Trả về bán cầu (`,c.jsx(n.code,{children:`'north'`}),` hoặc `,c.jsx(n.code,{children:`'south'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRegion(): GeoRegion`}),` — Trả về khu vực địa lý trên thế giới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeason(date?: Date): GeoSeason`}),` — Trả về mùa khí tượng, đảo ngược ở Nam bán cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeOfDay(date?: Date): GeoTimeOfDay`}),` — Trả về buổi trong ngày (`,c.jsx(n.code,{children:`'morning'`}),`, `,c.jsx(n.code,{children:`'day'`}),`, `,c.jsx(n.code,{children:`'evening'`}),`, `,c.jsx(n.code,{children:`'night'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`ngữ-cảnh-độc-lập`,children:`Ngữ cảnh độc lập`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geoVI = new GeoInstance()
geoVI.set('vi-VN')

const geoEN = new GeoInstance()
geoEN.set('en-US')

console.log(geoVI.getLanguage()) // 'vi'
console.log(geoEN.getLanguage()) // 'en'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};