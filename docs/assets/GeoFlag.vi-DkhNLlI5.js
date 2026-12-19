import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/GeoFlag - Cờ các quốc gia`}),`
`,c.jsx(n.h1,{id:`lớp-geoflag`,children:`Lớp GeoFlag`}),`
`,c.jsxs(n.p,{children:[`Một lớp để làm việc với cờ các quốc gia và thông tin địa lý. Nó cung cấp một giao diện thuận tiện để lấy các biểu tượng cờ, tên quốc gia và ngôn ngữ đã được bản địa hóa. Nó sử dụng các singleton `,c.jsx(n.code,{children:`Geo`}),` và `,c.jsx(n.code,{children:`GeoIntl`}),` để giải quyết dữ liệu một cách chính xác dựa trên ngôn ngữ hiện tại.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Từ điển cờ`}),` — danh sách `,c.jsx(n.code,{children:`flags`}),` tĩnh tích hợp ánh xạ mã ISO 3166-1 alpha-2 với tên biểu tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dữ liệu được bản địa hóa`}),` — tự động dịch tên quốc gia và ngôn ngữ sang ngôn ngữ giao diện hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ quốc gia`}),` — khả năng lấy tên quốc gia bằng ngôn ngữ "gốc" của họ (ví dụ: "Nhật Bản" và "日本" đồng thời).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khả năng mở rộng`}),` — hỗ trợ lọc và lấy danh sách đầy đủ cho các bộ chọn quốc gia.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để tạo một thực thể, hãy sử dụng constructor `,c.jsx(n.code,{children:`GeoFlag(code)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — mã quốc gia hoặc ngôn ngữ (ví dụ: `,c.jsx(n.code,{children:`'VN'`}),`, `,c.jsx(n.code,{children:`'vi-VN'`}),`). Nếu không được chỉ định, ngôn ngữ hiện tại từ hệ thống `,c.jsx(n.code,{children:`Geo`}),` sẽ được sử dụng.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

// Với ngôn ngữ hiện tại
const flag = new GeoFlag()

// Cho một quốc gia cụ thể
const vnFlag = new GeoFlag('vi-VN')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`lấy-dữ-liệu`,children:`Lấy dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code?: string): GeoFlagItem | undefined`}),` — Trả về một đối tượng dữ liệu đầy đủ về một quốc gia.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Trả về mã quốc gia hoặc ngôn ngữ hiện tại của thực thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFlag(code?: string): string | undefined`}),` — Trả về chỉ định danh biểu tượng cờ (ví dụ: `,c.jsx(n.code,{children:`'f-vn'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(code?: string): GeoFlagItem | undefined`}),` — Trả về thông tin ngôn ngữ và cờ (trong đó `,c.jsx(n.code,{children:`label`}),` và `,c.jsx(n.code,{children:`value`}),` tương ứng với ngôn ngữ).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`danh-sách`,children:`Danh sách`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Trả về một mảng dữ liệu quốc gia. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Trả về danh sách các ngôn ngữ duy nhất không trùng lặp. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNational(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Trả về danh sách các quốc gia với tên quốc gia gốc. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNationalLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Trả về danh sách các ngôn ngữ với tên ngôn ngữ gốc. Mặc định sắp xếp theo bảng chữ cái.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCode(code: string): this`}),` — Thay đổi ngôn ngữ cơ sở cho thực thể hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-danh-sách`,children:`Các phương thức danh sách`}),`
`,c.jsxs(n.p,{children:[`Nếu danh sách `,c.jsx(n.code,{children:`codes`}),` được truyền vào chứa mã không xác định, các phương thức tạo danh sách dùng quốc gia đầu tiên trong danh mục `,c.jsx(n.code,{children:`Geo`}),` cho mã đó. Với danh mục hiện tại, `,c.jsx(n.code,{children:`getNational(['FR', 'ZZ'])`}),` trả về Pháp và Hoa Kỳ. Danh sách ngôn ngữ dùng ngôn ngữ của quốc gia thay thế và vẫn loại bỏ mục trùng lặp.`]}),`
`,c.jsx(n.p,{children:`Sự khác biệt chính giữa các phương thức nằm ở ngôn ngữ mà tên quốc gia và ngôn ngữ được trả về:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getList`})}),` — trả về tên chỉ bằng ngôn ngữ được thiết lập trong thực thể lớp (ví dụ: tất cả bằng tiếng Việt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getNational`})}),` — trả về tên bằng ngôn ngữ giao diện của bạn + thêm tên gốc bằng ngôn ngữ của chính quốc gia đó (ví dụ: "Nhật Bản" và "日本").`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ví-dụ-về-sự-khác-biệt-trong-kết-quả`,children:`Ví dụ về sự khác biệt trong kết quả:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const geo = new GeoFlag('vi-VN') // Ngôn ngữ tiếng Việt được thiết lập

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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`geoflagitem`,children:c.jsx(n.code,{children:`GeoFlagItem`})}),`
`,c.jsx(n.p,{children:`Đối tượng thông tin cờ cơ bản.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`country`}),`: string — Tên quốc gia đã được bản địa hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`countryCode`}),`: string — Mã quốc gia (ISO alpha-2).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language`}),`: string — Tên ngôn ngữ đã được bản địa hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`languageCode`}),`: string — Mã ngôn ngữ (ISO 639-1).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`standard`}),`: string — Tiêu chuẩn ngôn ngữ đầy đủ (ví dụ: `,c.jsx(n.code,{children:`vi-VN`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon`}),`: string | undefined — Tên biểu tượng cờ (tiền tố `,c.jsx(n.code,{children:`f-`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label`}),`: string — Nhãn hiển thị (mặc định khớp với `,c.jsx(n.code,{children:`country`}),` hoặc `,c.jsx(n.code,{children:`language`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),`: string — Giá trị lựa chọn (mã quốc gia hoặc mã ngôn ngữ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phoneCode`}),`: string | undefined — Mã điện thoại quốc gia (ví dụ: `,c.jsx(n.code,{children:`+1`}),`, `,c.jsx(n.code,{children:`+7`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geoflagnational`,children:c.jsx(n.code,{children:`GeoFlagNational`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`GeoFlagItem`}),` với các trường bổ sung:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nationalCountry`}),`: string — Tên quốc gia bằng ngôn ngữ gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nationalLanguage`}),`: string — Tên ngôn ngữ bằng ngôn ngữ gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description`}),`: string — Mô tả ngắn gọn (sao chép `,c.jsx(n.code,{children:`nationalCountry`}),` trong `,c.jsx(n.code,{children:`getNational`}),` hoặc `,c.jsx(n.code,{children:`nationalLanguage`}),` trong `,c.jsx(n.code,{children:`getNationalLanguage`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`danh-sách-các-quốc-gia-phổ-biến-với-tên-quốc-gia-gốc`,children:`Danh sách các quốc gia phổ biến với tên quốc gia gốc`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const geo = new GeoFlag('vi-VN')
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};