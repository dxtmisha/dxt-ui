import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoList - Danh sách quốc gia địa lý toàn cầu`}),`
`,c.jsx(t.h1,{id:`lớp-geolist`,children:`Lớp GeoList`}),`
`,c.jsxs(t.p,{children:[`Lớp tiện ích tĩnh để quản lý và truy vấn kho lưu trữ toàn cầu về các quốc gia và cấu hình ngôn ngữ. Lớp duy trì một bản sao sâu tuyệt đối của cơ sở dữ liệu địa lý `,c.jsx(t.code,{children:`@dxtmisha/media`}),` được chia sẻ giữa các yêu cầu trong SSR, ngăn chặn việc làm biến đổi dữ liệu gốc và cung cấp các phương thức truy vấn hiệu suất cao.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bản sao sâu tuyệt đối`}),` — tạo một bản sao sâu hoàn toàn độc lập thông qua `,c.jsx(t.code,{children:`copyObject(geo)`}),` ở lần truy cập đầu tiên, bảo vệ bộ dữ liệu gốc khỏi bị biến đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kho lưu trữ tĩnh dùng chung`}),` — được chia sẻ giữa các yêu cầu trong SSR và giữa tất cả các thực thể `,c.jsx(t.code,{children:`GeoInstance`}),`, tối ưu hóa hiệu quả sử dụng bộ nhớ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tra cứu nhanh`}),` — các hàm tìm kiếm tối ưu theo mã quốc gia (`,c.jsx(t.code,{children:`getByCountry`}),`), mã ngôn ngữ (`,c.jsx(t.code,{children:`getByLanguage`}),`) và mã định danh đầy đủ (`,c.jsx(t.code,{children:`getByCodeFull`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khả năng mở rộng động`}),` — cho phép đăng ký quốc gia mới hoặc ghi đè thuộc tính hiện có với tính năng hợp nhất sâu đơn vị đo lường (`,c.jsx(t.code,{children:`unit`}),`) tự động qua `,c.jsx(t.code,{children:`add()`}),` và `,c.jsx(t.code,{children:`addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt lại trạng thái`}),` — cung cấp phương thức `,c.jsx(t.code,{children:`reset()`}),` để xóa bộ nhớ đệm trong các lần chạy kiểm thử hoặc làm mới môi trường.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoList } from '@dxtmisha/functional-basic'

// Lấy danh sách quốc gia toàn cầu
const countries = GeoList.get()

// Tìm quốc gia theo mã chính hoặc mã thay thế
const us = GeoList.getByCountry('US')
const uk = GeoList.getByCountry('UK') // trả về GB

// Tìm quốc gia theo ngôn ngữ
const french = GeoList.getByLanguage('fr')

// Thêm hoặc ghi đè cấu hình quốc gia trên toàn cầu
GeoList.add('VN', {
  phoneCode: '84',
  firstDay: 'Mo'
})
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItem[]`}),` — Trả về danh sách quốc gia toàn cầu, tạo một bản sao sâu tuyệt đối ở lần truy cập đầu tiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Tìm dữ liệu quốc gia theo thẻ mã định danh kết hợp (ví dụ: `,c.jsx(t.code,{children:`'en-US'`}),` hoặc `,c.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Tìm dữ liệu quốc gia theo mã quốc gia ISO 3166-1 hoặc bí danh thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Tìm dữ liệu quốc gia theo mã ngôn ngữ ISO 639-1 hoặc bí danh thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoItem`}),` — Thêm hoặc hợp nhất dữ liệu quốc gia trong danh sách toàn cầu, trả về đối tượng kết quả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): void`}),` — Thêm hoặc hợp nhất nhiều cấu hình quốc gia vào danh sách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Xóa danh sách đã lưu trong bộ nhớ đệm, đặt lại về trạng thái ban đầu ở lần truy cập tiếp theo.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};