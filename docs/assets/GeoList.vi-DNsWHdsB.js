import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/GeoList - Danh sách quốc gia địa lý toàn cầu`}),`
`,c.jsx(n.h1,{id:`lớp-geolist`,children:`Lớp GeoList`}),`
`,c.jsxs(n.p,{children:[`Lớp tiện ích tĩnh để quản lý và truy vấn kho lưu trữ toàn cầu về các quốc gia và cấu hình ngôn ngữ. Lớp duy trì một bản sao sâu tuyệt đối của cơ sở dữ liệu địa lý `,c.jsx(n.code,{children:`@dxtmisha/media`}),` được chia sẻ giữa các yêu cầu trong SSR, ngăn chặn việc làm biến đổi dữ liệu gốc và cung cấp các phương thức truy vấn hiệu suất cao.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bản sao sâu tuyệt đối`}),` — tạo một bản sao sâu hoàn toàn độc lập thông qua `,c.jsx(n.code,{children:`copyObject(geo)`}),` ở lần truy cập đầu tiên, bảo vệ bộ dữ liệu gốc khỏi bị biến đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kho lưu trữ tĩnh dùng chung`}),` — được chia sẻ giữa các yêu cầu trong SSR và giữa tất cả các thực thể `,c.jsx(n.code,{children:`GeoInstance`}),`, tối ưu hóa hiệu quả sử dụng bộ nhớ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tra cứu nhanh`}),` — các hàm tìm kiếm tối ưu theo mã quốc gia (`,c.jsx(n.code,{children:`getByCountry`}),`), mã ngôn ngữ (`,c.jsx(n.code,{children:`getByLanguage`}),`) và mã định danh đầy đủ (`,c.jsx(n.code,{children:`getByCodeFull`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khả năng mở rộng động`}),` — cho phép đăng ký quốc gia mới hoặc ghi đè thuộc tính hiện có với tính năng hợp nhất sâu đơn vị đo lường (`,c.jsx(n.code,{children:`unit`}),`) tự động qua `,c.jsx(n.code,{children:`add()`}),` và `,c.jsx(n.code,{children:`addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đặt lại trạng thái`}),` — cung cấp phương thức `,c.jsx(n.code,{children:`reset()`}),` để xóa bộ nhớ đệm trong các lần chạy kiểm thử hoặc làm mới môi trường.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoList } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItem[]`}),` — Trả về danh sách quốc gia toàn cầu, tạo một bản sao sâu tuyệt đối ở lần truy cập đầu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Tìm dữ liệu quốc gia theo thẻ mã định danh kết hợp (ví dụ: `,c.jsx(n.code,{children:`'en-US'`}),` hoặc `,c.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Tìm dữ liệu quốc gia theo mã quốc gia ISO 3166-1 hoặc bí danh thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Tìm dữ liệu quốc gia theo mã ngôn ngữ ISO 639-1 hoặc bí danh thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoItem`}),` — Thêm hoặc hợp nhất dữ liệu quốc gia trong danh sách toàn cầu, trả về đối tượng kết quả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): void`}),` — Thêm hoặc hợp nhất nhiều cấu hình quốc gia vào danh sách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Xóa danh sách đã lưu trong bộ nhớ đệm, đặt lại về trạng thái ban đầu ở lần truy cập tiếp theo.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};