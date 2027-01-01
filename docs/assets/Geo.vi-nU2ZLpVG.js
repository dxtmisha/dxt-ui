import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Geo - Dữ liệu Vùng Miền Toàn Cầu`}),`
`,c.jsx(t.h1,{id:`lớp-geo`,children:`Lớp Geo`}),`
`,c.jsx(t.p,{children:`Một lớp tiện ích tĩnh (static class) để quản lý tập trung dữ liệu địa lý của ứng dụng. Nó xử lý các mã ngôn ngữ (ISO 639-1), mã quốc gia (ISO 3166-1 alpha-2), múi giờ và địa phương hóa. Lớp này tự động phát hiện các cài đặt môi trường và đảm bảo việc sử dụng nhất quán trong toàn bộ hệ thống.`}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động phát hiện`}),` — xác định thông minh địa phương (locale) thông qua bộ nhớ hoặc mặc định của môi trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ lâu dài`}),` — sử dụng `,c.jsx(t.code,{children:`DataStorage`}),` để lưu và khôi phục các tùy chọn của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp cơ sở dữ liệu truyền thông`}),` — cung cấp quyền truy cập vào cơ sở dữ liệu quốc gia và ngôn ngữ từ thư viện `,c.jsx(t.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý thời gian toàn cầu`}),` — thiết lập và truy xuất tập trung các độ lệch múi giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập tĩnh`}),` — cung cấp giao diện toàn cầu thuận tiện mà không cần khởi tạo thủ công.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(t.p,{children:`Vì lớp này là tĩnh, các phương thức của nó có thể được gọi trực tiếp.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Lấy mã ngôn ngữ hiện tại
console.log(Geo.getLanguage()) // ví dụ: 'vi'

// Thiết lập một địa phương mới và lưu lại
Geo.set('en-US', true)

// Lấy múi giờ đã định dạng
console.log(Geo.getTimezoneFormat()) // ví dụ: '+07:00'
`})}),`
`,c.jsx(t.h2,{id:`phương-pháp`,children:`Phương pháp`}),`
`,c.jsx(t.h3,{id:`thông-tin-chung`,children:`Thông tin chung`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItemFull`}),` — Trả về đối tượng dữ liệu đầy đủ cho quốc gia và ngôn ngữ hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Trả về mã 2 chữ cái của quốc gia hiện tại (viết hoa).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Trả về mã 2 chữ cái của ngôn ngữ hiện tại (viết thường).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStandard(): string`}),` — Trả về chuỗi địa phương kết hợp (ví dụ: `,c.jsx(t.code,{children:`'vi-VN'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Trả về mã cho ngày đầu tiên của tuần của địa phương hiện tại (ví dụ: `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Trả về địa phương hiện đang được thiết lập dưới dạng chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationCountry(): string`}),` — Trả về mã quốc gia được trích xuất từ chuỗi vị trí hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationLanguage(): string`}),` — Trả về mã ngôn ngữ được trích xuất từ chuỗi vị trí hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getObject(): GeoInstance`}),` — Trả về phiên bản `,c.jsx(t.code,{children:`GeoInstance`}),` được cô lập theo yêu cầu từ `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): GeoItemFull`}),` — Trả về một bản sao của đối tượng cài đặt hiện tại, có tính đến ngôn ngữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezone(): number`}),` — Trả về độ lệch múi giờ tính bằng phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Trả về độ lệch múi giờ ở định dạng chuỗi (ví dụ: `,c.jsx(t.code,{children:`'+07:00'`}),`). Khi `,c.jsx(t.code,{children:`configuredOnly`}),` là `,c.jsx(t.code,{children:`true`}),`, trả về `,c.jsx(t.code,{children:`''`}),` nếu chưa thiết lập độ lệch múi giờ rõ ràng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`danh-sách-và-tìm-kiếm`,children:`Danh sách và Tìm kiếm`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoItem[]`}),` — Trả về danh sách đầy đủ các quốc gia và ngôn ngữ có sẵn từ cơ sở dữ liệu truyền thông.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Tìm kiếm dữ liệu theo mã ngôn ngữ hoặc quốc gia (có hỗ trợ dự phòng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code: string): GeoItem | undefined`}),` — Tìm kiếm kết quả khớp chính xác theo mã địa phương đầy đủ (ngôn ngữ-quốc gia).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country: string): GeoItem | undefined`}),` — Tìm kiếm dữ liệu theo mã quốc gia hoặc tên thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language: string): GeoItem | undefined`}),` — Tìm kiếm dữ liệu theo mã ngôn ngữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(code: string): GeoItemFull`}),` — Một bí danh cho phương thức `,c.jsx(t.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thao-tác-dữ-liệu-setters`,children:`Thao tác dữ liệu (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code: string, save?: boolean): void`}),` — Thiết lập địa phương hiện tại trên toàn cầu. Nếu `,c.jsx(t.code,{children:`save`}),` là `,c.jsx(t.code,{children:`true`}),`, sẽ lưu lựa chọn vào `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimezone(timezone: number): void`}),` — Thiết lập độ lệch múi giờ tùy chỉnh tính bằng phút.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`}),` — Đặt giá trị dự phòng mặc định hoặc hàm cung cấp cho mã quốc gia/địa phương.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý-quốc-gia`,children:`Quản lý quốc gia`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoInstance`}),` — Thêm hoặc hợp nhất dữ liệu địa lý cho quốc gia được chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): GeoInstance`}),` — Thêm hoặc hợp nhất dữ liệu địa lý cho nhiều quốc gia.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tiện-ích`,children:`Tiện ích`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toStandard(item: GeoItem): string`}),` — Một phương thức tĩnh để tạo chuỗi `,c.jsx(t.code,{children:`'ngôn ngữ-quốc gia'`}),` tiêu chuẩn từ đối tượng `,c.jsx(t.code,{children:`GeoItem`}),`.`]}),`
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
`,c.jsx(t.h3,{id:`thiết-lập-địa-phương-thủ-công-khi-khởi-chạy-ứng-dụng`,children:`Thiết lập địa phương thủ công khi khởi chạy ứng dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Giả sử chúng ta đã lấy được cài đặt của người dùng từ một API
const userLocale = 'ja-JP'

Geo.set(userLocale)
console.log(Geo.getCountry()) // 'JP'
`})}),`
`,c.jsx(t.h3,{id:`làm-việc-với-múi-giờ`,children:`Làm việc với múi giờ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Thiết lập độ lệch cho Tokyo (UTC+9)
Geo.setTimezone(-540) // độ lệch tính bằng phút (9 * 60)

console.log(Geo.getTimezoneFormat()) // '+09:00'
`})}),`
`,c.jsx(t.h3,{id:`truy-xuất-danh-sách-quốc-gia-cho-một-bộ-chọn-selector`,children:`Truy xuất danh sách quốc gia cho một bộ chọn (Selector)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const countries = Geo.getList().map(item => ({
  value: item.country,
  label: \`\${item.language.toUpperCase()} - \${item.country}\`
}))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};