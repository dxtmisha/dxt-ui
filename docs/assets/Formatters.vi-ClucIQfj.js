import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Formatters - Tiện ích Định dạng Dữ liệu`}),`
`,c.jsx(t.h1,{id:`lớp-formatters`,children:`Lớp Formatters`}),`
`,c.jsxs(t.p,{children:[`Một lớp chuyên dụng để định dạng danh sách dữ liệu dựa trên cấu hình được cung cấp. Nó đóng vai trò là cầu nối giữa dữ liệu thô và các chuỗi đã được bản địa hóa, dễ đọc, sử dụng singleton `,c.jsx(t.code,{children:`GeoIntl`}),` để định dạng nhất quán trên các ngôn ngữ khác nhau.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình khai báo`}),` — Xác định các quy tắc định dạng một lần và áp dụng chúng cho toàn bộ tập dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ nhiều loại`}),` — Hỗ trợ tích hợp cho tiền tệ, ngày tháng, tên, số, số nhiều và đơn vị đo lường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi tùy chỉnh`}),` — Khả năng cung cấp các hàm riêng của bạn cho các nhu cầu định dạng duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Typing`}),` — Hỗ trợ TypeScript đầy đủ cho các mục, tham số và danh sách đã định dạng kết quả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động tạo khóa`}),` — Tự động thêm các giá trị đã định dạng vào các mục với hậu tố `,c.jsx(t.code,{children:`Format`}),` (ví dụ: `,c.jsx(t.code,{children:`price`}),` trở thành `,c.jsx(t.code,{children:`priceFormat`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi constructor `,c.jsx(t.code,{children:`Formatters(options, list)`}),`.`]}),`
`,c.jsx(t.h3,{id:`các-ràng-buộc-generic-generic-constraints`,children:`Các ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Options extends FormattersOptionsList`}),` — kiểu tham số định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`List extends FormattersListProp`}),` — kiểu dữ liệu đầu vào (mảng hoặc một mục).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Item extends FormattersItemProp<List>`}),` — kiểu của một mục duy nhất trong danh sách.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Options`}),` — tham số định dạng cho mỗi cột/thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: List`}),` — danh sách dữ liệu ban đầu để định dạng.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Formatters } from '@dxtmisha/functional-basic'

// 1. Xác định các tham số định dạng
const options = {
  price: { 
    type: 'currency', 
    options: { currencyPropName: 'currency' } 
  },
  created: { 
    type: 'date', 
    options: { type: 'datetime' } 
  },
  user: {
    type: 'name',
    options: { lastPropName: 'surname', firstPropName: 'name' }
  }
}

// 2. Dữ liệu thô
const data = [
  {
    price: 100,
    currency: 'VND',
    created: '2024-03-07T12:00:00',
    name: 'An',
    surname: 'Nguyễn'
  }
]

// 3. Khởi tạo
const formatter = new Formatters(options, data)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`xử-lý`,children:`Xử lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(): FormattersReturn<List, Options>`}),` — Trả về mảng mới nếu đầu vào là mảng, hoặc đối tượng mới nếu đầu vào là một mục. Khi chưa có dữ liệu đầu vào, kết quả là `,c.jsx(t.code,{children:`undefined`}),`. Mảng đầu vào rỗng trả về `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list?: List): this`}),` — Cập nhật dữ liệu để định dạng. Hỗ trợ nối chuỗi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Kiểm tra xem dữ liệu đã được thiết lập để xử lý hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isArray(): boolean`}),` — Liệu dữ liệu hiện tại có phải là một mảng hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length(): number`}),` — Trả về số lượng bản ghi trong danh sách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): FormattersList<Item>`}),` — Trả về danh sách hiện tại dưới dạng mảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): Options`}),` — Trả về cấu hình định dạng hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-loại-định-dạng-và-tham-số`,children:`Các loại định dạng và Tham số`}),`
`,c.jsxs(t.p,{children:[`Cấu hình `,c.jsx(t.code,{children:`FormattersOptionsList`}),` là một từ điển trong đó các khóa tương ứng với tên thuộc tính trong dữ liệu (hỗ trợ ký hiệu chấm `,c.jsx(t.code,{children:`path.to.prop`}),`) và các giá trị là đối tượng `,c.jsx(t.code,{children:`FormattersOptionsItem`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Tên trường được chuyển đổi bằng `,c.jsx(t.code,{children:`toCamelCase`}),` trước khi thêm hậu tố `,c.jsx(t.code,{children:`Format`}),`. Ví dụ, `,c.jsx(t.code,{children:`created_at`}),` tạo ra `,c.jsx(t.code,{children:`createdAtFormat`}),` khi chạy. Kiểu `,c.jsx(t.code,{children:`FormattersKey`}),` chỉ xử lý dấu chấm làm dấu phân cách, nên TypeScript suy ra `,c.jsx(t.code,{children:`created_atFormat`}),` cho trường này.`]}),`
`,c.jsxs(t.h3,{id:`cấu-trúc-chung-của-formattersoptionsitem`,children:[`Cấu trúc chung của `,c.jsx(t.code,{children:`FormattersOptionsItem`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: FormattersType`}),` — Loại định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (value, item, options) => string`}),` — Hàm chuyển đổi tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Options`}),` — Đối tượng tham số, cấu trúc phụ thuộc vào `,c.jsx(t.code,{children:`type`}),` đã chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mô-tả-chi-tiết-các-loại`,children:`Mô tả chi tiết các loại`}),`
`,c.jsxs(t.h4,{id:`1-tiền-tệ-currency`,children:[`1. Tiền tệ (`,c.jsx(t.code,{children:`currency`}),`)`]}),`
`,c.jsx(t.p,{children:`Được sử dụng để hiển thị các giá trị tiền tệ đã được bản địa hóa.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyPropName?: string`}),` — Tên thuộc tính trong mục chứa mã tiền tệ (mặc định là `,c.jsx(t.code,{children:`currency`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: string | Intl.NumberFormatOptions`}),` — Bạn có thể truyền một mã cố định (ví dụ: `,c.jsx(t.code,{children:`'VND'`}),`) hoặc một đối tượng cài đặt `,c.jsx(t.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberOnly?: boolean`}),` — Nếu `,c.jsx(t.code,{children:`true`}),`, chỉ trả về số đã định dạng mà không có biểu tượng tiền tệ.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`2-ngày-tháng-date`,children:[`2. Ngày tháng (`,c.jsx(t.code,{children:`date`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Định dạng ngày và giờ thông qua `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Định dạng đặt trước:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`full`}),` — Ngày và giờ đầy đủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`datetime`}),` — Ngày và giờ (không có giây).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date`}),` — Chỉ ngày.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`time`}),` — Chỉ giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`year-month`}),`, `,c.jsx(t.code,{children:`year`}),`, `,c.jsx(t.code,{children:`month`}),`, `,c.jsx(t.code,{children:`day`}),`, `,c.jsx(t.code,{children:`day-month`}),`, `,c.jsx(t.code,{children:`hour-minute`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.DateTimeFormatOptions`}),` — Các tham số `,c.jsx(t.code,{children:`Intl`}),` tiêu chuẩn (ví dụ: `,c.jsx(t.code,{children:`month: 'long'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hour24?: boolean`}),` — Nếu `,c.jsx(t.code,{children:`true`}),`, buộc sử dụng chế độ 24 giờ.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`3-tên-name`,children:[`3. Tên (`,c.jsx(t.code,{children:`name`}),`)`]}),`
`,c.jsx(t.p,{children:`Kết hợp các phần của tên đầy đủ theo đúng thứ tự.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastPropName?: string`}),` — Trường cho họ (mặc định là `,c.jsx(t.code,{children:`lastName`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`firstPropName?: string`}),` — Trường cho tên (mặc định là `,c.jsx(t.code,{children:`firstName`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`surname?: string`}),` — Trường cho tên đệm (mặc định là `,c.jsx(t.code,{children:`surname`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`short?: boolean`}),` — Nếu `,c.jsx(t.code,{children:`true`}),`, xuất họ và chữ cái đầu (ví dụ: "Nguyễn A.").`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`4-số-number`,children:[`4. Số (`,c.jsx(t.code,{children:`number`}),`)`]}),`
`,c.jsx(t.p,{children:`Định dạng số tiêu chuẩn với phân tách chữ số.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Các tham số `,c.jsx(t.code,{children:`Intl`}),` (số chữ số thập phân, kiểu dáng, v.v.).`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`5-số-nhiều-plural`,children:[`5. Số nhiều (`,c.jsx(t.code,{children:`plural`}),`)`]}),`
`,c.jsx(t.p,{children:`Chọn dạng từ đúng tùy thuộc vào số lượng.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`words: string`}),` — Các dạng từ thông qua dấu phân cách `,c.jsx(t.code,{children:`|`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Cho tiếng Việt: `,c.jsx(t.code,{children:`"quả táo|những quả táo"`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Cho tiếng Anh: `,c.jsx(t.code,{children:`"apple|apples"`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.PluralRulesOptions`}),` — Cài đặt quy tắc số nhiều.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Cài đặt định dạng cho chính con số được xuất trước từ.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`6-đơn-vị-đo-lường-unit`,children:[`6. Đơn vị đo lường (`,c.jsx(t.code,{children:`unit`}),`)`]}),`
`,c.jsx(t.p,{children:`Thêm các đơn vị đo lường (km, kg, l).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit: string | Intl.NumberFormatOptions`}),` — Mã đơn vị đo lường (ví dụ: `,c.jsx(t.code,{children:`'kilometer'`}),`, `,c.jsx(t.code,{children:`'kilogram'`}),`, `,c.jsx(t.code,{children:`'liter'`}),`) hoặc đối tượng `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`sử-dụng-dot-notation`,children:`Sử dụng Dot Notation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = {
  'user.profile.age': { type: 'number' }
}
const data = { user: { profile: { age: 25 } } }
const formatter = new Formatters(options, data)

const result = formatter.to()
// result.userProfileAgeFormat === "25"
`})}),`
`,c.jsx(t.h3,{id:`chuyển-đổi-tùy-chỉnh`,children:`Chuyển đổi tùy chỉnh`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = {
  status: {
    // Hàm tùy chỉnh có ưu tiên cao hơn type
    transformation: (value, item) => {
       return value === 'active' ? \`✅ \${item.name} đang trực tuyến\` : '❌ Ngoại tuyến'
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};