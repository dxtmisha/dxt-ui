import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoFlag - Cờ các quốc gia`}),`
`,c.jsx(t.h1,{id:`lớp-geoflag`,children:`Lớp GeoFlag`}),`
`,c.jsxs(t.p,{children:[`Một lớp để làm việc với cờ các quốc gia và thông tin địa lý. Nó cung cấp một giao diện thuận tiện để lấy các biểu tượng cờ, tên quốc gia và ngôn ngữ đã được bản địa hóa. Nó sử dụng các singleton `,c.jsx(t.code,{children:`Geo`}),` và `,c.jsx(t.code,{children:`GeoIntl`}),` để giải quyết dữ liệu một cách chính xác dựa trên ngôn ngữ hiện tại.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Từ điển cờ`}),` — danh sách `,c.jsx(t.code,{children:`flags`}),` tĩnh tích hợp ánh xạ mã ISO 3166-1 alpha-2 với tên biểu tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dữ liệu được bản địa hóa`}),` — tự động dịch tên quốc gia và ngôn ngữ sang ngôn ngữ giao diện hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ quốc gia`}),` — khả năng lấy tên quốc gia bằng ngôn ngữ "gốc" của họ (ví dụ: "Nhật Bản" và "日本" đồng thời).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khả năng mở rộng`}),` — hỗ trợ lọc và lấy danh sách đầy đủ cho các bộ chọn quốc gia.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để tạo một thực thể, hãy sử dụng constructor `,c.jsx(t.code,{children:`GeoFlag(code)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — mã quốc gia hoặc ngôn ngữ (ví dụ: `,c.jsx(t.code,{children:`'VN'`}),`, `,c.jsx(t.code,{children:`'vi-VN'`}),`). Nếu không được chỉ định, ngôn ngữ hiện tại từ hệ thống `,c.jsx(t.code,{children:`Geo`}),` sẽ được sử dụng.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

// Với ngôn ngữ hiện tại
const flag = new GeoFlag()

// Cho một quốc gia cụ thể
const vnFlag = new GeoFlag('vi-VN')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`lấy-dữ-liệu`,children:`Lấy dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code?: string): GeoFlagItem | undefined`}),` — Trả về một đối tượng dữ liệu đầy đủ về một quốc gia.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Trả về mã quốc gia hoặc ngôn ngữ hiện tại của thực thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFlag(code?: string): string | undefined`}),` — Trả về chỉ định danh biểu tượng cờ (ví dụ: `,c.jsx(t.code,{children:`'f-vn'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(code?: string): GeoFlagItem | undefined`}),` — Trả về thông tin ngôn ngữ và cờ (trong đó `,c.jsx(t.code,{children:`label`}),` và `,c.jsx(t.code,{children:`value`}),` tương ứng với ngôn ngữ).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`danh-sách`,children:`Danh sách`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Trả về một mảng dữ liệu quốc gia. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Trả về danh sách các ngôn ngữ duy nhất không trùng lặp. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNational(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Trả về danh sách các quốc gia với tên quốc gia gốc. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNationalLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Trả về danh sách các ngôn ngữ với tên ngôn ngữ gốc. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCode(code: string): this`}),` — Thay đổi ngôn ngữ cơ sở cho thực thể hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-danh-sách`,children:`Các phương thức danh sách`}),`
`,c.jsxs(t.p,{children:[`Nếu danh sách `,c.jsx(t.code,{children:`codes`}),` được truyền vào chứa mã không xác định, các phương thức tạo danh sách dùng quốc gia đầu tiên trong danh mục `,c.jsx(t.code,{children:`Geo`}),` cho mã đó. Với danh mục hiện tại, `,c.jsx(t.code,{children:`getNational(['FR', 'ZZ'])`}),` trả về Pháp và Hoa Kỳ. Danh sách ngôn ngữ dùng ngôn ngữ của quốc gia thay thế và vẫn loại bỏ mục trùng lặp.`]}),`
`,c.jsx(t.p,{children:`Sự khác biệt chính giữa các phương thức nằm ở ngôn ngữ mà tên quốc gia và ngôn ngữ được trả về:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getList`})}),` — trả về tên chỉ bằng ngôn ngữ được thiết lập trong thực thể lớp (ví dụ: tất cả bằng tiếng Việt).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getNational`})}),` — trả về tên bằng ngôn ngữ giao diện của bạn + thêm tên gốc bằng ngôn ngữ của chính quốc gia đó (ví dụ: "Nhật Bản" và "日本").`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-về-sự-khác-biệt-trong-kết-quả`,children:`Ví dụ về sự khác biệt trong kết quả:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const geo = new GeoFlag('vi-VN') // Ngôn ngữ tiếng Việt được thiết lập

// 1. getList chỉ trả về bản dịch
const list = geo.getList(['JP']) 
/* 
[{ country: 'Nhật Bản', ... }] 
*/

// 2. getNational trả về bản dịch + tên gốc
const national = geo.getNational(['JP']) 
/* 
[{ 
  country: 'Nhật Bản', 
  nationalCountry: '日本', 
  ... 
}] 
*/
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`geoflagitem`,children:c.jsx(t.code,{children:`GeoFlagItem`})}),`
`,c.jsx(t.p,{children:`Đối tượng thông tin cờ cơ bản.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`country`}),`: string — Tên quốc gia đã được bản địa hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`countryCode`}),`: string — Mã quốc gia (ISO alpha-2).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language`}),`: string — Tên ngôn ngữ đã được bản địa hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`languageCode`}),`: string — Mã ngôn ngữ (ISO 639-1).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`standard`}),`: string — Tiêu chuẩn ngôn ngữ đầy đủ (ví dụ: `,c.jsx(t.code,{children:`vi-VN`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon`}),`: string | undefined — Tên biểu tượng cờ (tiền tố `,c.jsx(t.code,{children:`f-`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label`}),`: string — Nhãn hiển thị (mặc định khớp với `,c.jsx(t.code,{children:`country`}),` hoặc `,c.jsx(t.code,{children:`language`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),`: string — Giá trị lựa chọn (mã quốc gia hoặc mã ngôn ngữ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phoneCode`}),`: string | undefined — Mã điện thoại quốc gia (ví dụ: `,c.jsx(t.code,{children:`+1`}),`, `,c.jsx(t.code,{children:`+7`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geoflagnational`,children:c.jsx(t.code,{children:`GeoFlagNational`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`GeoFlagItem`}),` với các trường bổ sung:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nationalCountry`}),`: string — Tên quốc gia bằng ngôn ngữ gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nationalLanguage`}),`: string — Tên ngôn ngữ bằng ngôn ngữ gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description`}),`: string — Mô tả ngắn gọn (sao chép `,c.jsx(t.code,{children:`nationalCountry`}),` trong `,c.jsx(t.code,{children:`getNational`}),` hoặc `,c.jsx(t.code,{children:`nationalLanguage`}),` trong `,c.jsx(t.code,{children:`getNationalLanguage`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`danh-sách-các-quốc-gia-phổ-biến-với-tên-quốc-gia-gốc`,children:`Danh sách các quốc gia phổ biến với tên quốc gia gốc`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const geo = new GeoFlag('vi-VN')
const list = geo.getNational(['VN', 'CN', 'JP'])

/* 
Kết quả:
[
  { 
    country: 'Việt Nam', 
    nationalCountry: 'Việt Nam', 
    icon: 'f-vn', 
    ... 
  },
  { 
    country: 'Trung Quốc', 
    nationalCountry: '中国', 
    icon: 'f-cn', 
    ... 
  },
  { 
    country: 'Nhật Bản', 
    nationalCountry: '日本', 
    icon: 'f-jp', 
    ... 
  }
]
*/
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};