import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Formatters - Tiện ích Định dạng Dữ liệu`}),`
`,c.jsx(n.h1,{id:`lớp-formatters`,children:`Lớp Formatters`}),`
`,c.jsxs(n.p,{children:[`Một lớp chuyên dụng để định dạng danh sách dữ liệu dựa trên cấu hình được cung cấp. Nó đóng vai trò là cầu nối giữa dữ liệu thô và các chuỗi đã được bản địa hóa, dễ đọc, sử dụng singleton `,c.jsx(n.code,{children:`GeoIntl`}),` để định dạng nhất quán trên các ngôn ngữ khác nhau.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình khai báo`}),` — Xác định các quy tắc định dạng một lần và áp dụng chúng cho toàn bộ tập dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ nhiều loại`}),` — Hỗ trợ tích hợp cho tiền tệ, ngày tháng, tên, số, số nhiều và đơn vị đo lường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi tùy chỉnh`}),` — Khả năng cung cấp các hàm riêng của bạn cho các nhu cầu định dạng duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Typing`}),` — Hỗ trợ TypeScript đầy đủ cho các mục, tham số và danh sách đã định dạng kết quả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động tạo khóa`}),` — Tự động thêm các giá trị đã định dạng vào các mục với hậu tố `,c.jsx(n.code,{children:`Format`}),` (ví dụ: `,c.jsx(n.code,{children:`price`}),` trở thành `,c.jsx(n.code,{children:`priceFormat`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi constructor `,c.jsx(n.code,{children:`Formatters(options, list)`}),`.`]}),`
`,c.jsx(n.h3,{id:`các-ràng-buộc-generic-generic-constraints`,children:`Các ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Options extends FormattersOptionsList`}),` — kiểu tham số định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`List extends FormattersListProp`}),` — kiểu dữ liệu đầu vào (mảng hoặc một mục).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Item extends FormattersItemProp<List>`}),` — kiểu của một mục duy nhất trong danh sách.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Options`}),` — tham số định dạng cho mỗi cột/thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: List`}),` — danh sách dữ liệu ban đầu để định dạng.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Formatters } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`xử-lý`,children:`Xử lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(): FormattersReturn<List, Options>`}),` — Trả về mảng mới nếu đầu vào là mảng, hoặc đối tượng mới nếu đầu vào là một mục. Khi chưa có dữ liệu đầu vào, kết quả là `,c.jsx(n.code,{children:`undefined`}),`. Mảng đầu vào rỗng trả về `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list?: List): this`}),` — Cập nhật dữ liệu để định dạng. Hỗ trợ nối chuỗi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Kiểm tra xem dữ liệu đã được thiết lập để xử lý hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isArray(): boolean`}),` — Liệu dữ liệu hiện tại có phải là một mảng hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length(): number`}),` — Trả về số lượng bản ghi trong danh sách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): FormattersList<Item>`}),` — Trả về danh sách hiện tại dưới dạng mảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): Options`}),` — Trả về cấu hình định dạng hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-loại-định-dạng-và-tham-số`,children:`Các loại định dạng và Tham số`}),`
`,c.jsxs(n.p,{children:[`Cấu hình `,c.jsx(n.code,{children:`FormattersOptionsList`}),` là một từ điển trong đó các khóa tương ứng với tên thuộc tính trong dữ liệu (hỗ trợ ký hiệu chấm `,c.jsx(n.code,{children:`path.to.prop`}),`) và các giá trị là đối tượng `,c.jsx(n.code,{children:`FormattersOptionsItem`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Tên trường được chuyển đổi bằng `,c.jsx(n.code,{children:`toCamelCase`}),` trước khi thêm hậu tố `,c.jsx(n.code,{children:`Format`}),`. Ví dụ, `,c.jsx(n.code,{children:`created_at`}),` tạo ra `,c.jsx(n.code,{children:`createdAtFormat`}),` khi chạy. Kiểu `,c.jsx(n.code,{children:`FormattersKey`}),` chỉ xử lý dấu chấm làm dấu phân cách, nên TypeScript suy ra `,c.jsx(n.code,{children:`created_atFormat`}),` cho trường này.`]}),`
`,c.jsxs(n.h3,{id:`cấu-trúc-chung-của-formattersoptionsitem`,children:[`Cấu trúc chung của `,c.jsx(n.code,{children:`FormattersOptionsItem`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: FormattersType`}),` — Loại định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (value, item, options) => string`}),` — Hàm chuyển đổi tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Options`}),` — Đối tượng tham số, cấu trúc phụ thuộc vào `,c.jsx(n.code,{children:`type`}),` đã chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mô-tả-chi-tiết-các-loại`,children:`Mô tả chi tiết các loại`}),`
`,c.jsxs(n.h4,{id:`1-tiền-tệ-currency`,children:[`1. Tiền tệ (`,c.jsx(n.code,{children:`currency`}),`)`]}),`
`,c.jsx(n.p,{children:`Được sử dụng để hiển thị các giá trị tiền tệ đã được bản địa hóa.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyPropName?: string`}),` — Tên thuộc tính trong mục chứa mã tiền tệ (mặc định là `,c.jsx(n.code,{children:`currency`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: string | Intl.NumberFormatOptions`}),` — Bạn có thể truyền một mã cố định (ví dụ: `,c.jsx(n.code,{children:`'VND'`}),`) hoặc một đối tượng cài đặt `,c.jsx(n.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly?: boolean`}),` — Nếu `,c.jsx(n.code,{children:`true`}),`, chỉ trả về số đã định dạng mà không có biểu tượng tiền tệ.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`2-ngày-tháng-date`,children:[`2. Ngày tháng (`,c.jsx(n.code,{children:`date`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Định dạng ngày và giờ thông qua `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Định dạng đặt trước:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`full`}),` — Ngày và giờ đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`datetime`}),` — Ngày và giờ (không có giây).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date`}),` — Chỉ ngày.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`time`}),` — Chỉ giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`year-month`}),`, `,c.jsx(n.code,{children:`year`}),`, `,c.jsx(n.code,{children:`month`}),`, `,c.jsx(n.code,{children:`day`}),`, `,c.jsx(n.code,{children:`day-month`}),`, `,c.jsx(n.code,{children:`hour-minute`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.DateTimeFormatOptions`}),` — Các tham số `,c.jsx(n.code,{children:`Intl`}),` tiêu chuẩn (ví dụ: `,c.jsx(n.code,{children:`month: 'long'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Nếu `,c.jsx(n.code,{children:`true`}),`, buộc sử dụng chế độ 24 giờ.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`3-tên-name`,children:[`3. Tên (`,c.jsx(n.code,{children:`name`}),`)`]}),`
`,c.jsx(n.p,{children:`Kết hợp các phần của tên đầy đủ theo đúng thứ tự.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastPropName?: string`}),` — Trường cho họ (mặc định là `,c.jsx(n.code,{children:`lastName`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`firstPropName?: string`}),` — Trường cho tên (mặc định là `,c.jsx(n.code,{children:`firstName`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`surname?: string`}),` — Trường cho tên đệm (mặc định là `,c.jsx(n.code,{children:`surname`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`short?: boolean`}),` — Nếu `,c.jsx(n.code,{children:`true`}),`, xuất họ và chữ cái đầu (ví dụ: "Nguyễn A.").`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`4-số-number`,children:[`4. Số (`,c.jsx(n.code,{children:`number`}),`)`]}),`
`,c.jsx(n.p,{children:`Định dạng số tiêu chuẩn với phân tách chữ số.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Các tham số `,c.jsx(n.code,{children:`Intl`}),` (số chữ số thập phân, kiểu dáng, v.v.).`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`5-số-nhiều-plural`,children:[`5. Số nhiều (`,c.jsx(n.code,{children:`plural`}),`)`]}),`
`,c.jsx(n.p,{children:`Chọn dạng từ đúng tùy thuộc vào số lượng.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Các dạng từ thông qua dấu phân cách `,c.jsx(n.code,{children:`|`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Cho tiếng Việt: `,c.jsx(n.code,{children:`"quả táo|những quả táo"`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Cho tiếng Anh: `,c.jsx(n.code,{children:`"apple|apples"`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.PluralRulesOptions`}),` — Cài đặt quy tắc số nhiều.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Cài đặt định dạng cho chính con số được xuất trước từ.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`6-đơn-vị-đo-lường-unit`,children:[`6. Đơn vị đo lường (`,c.jsx(n.code,{children:`unit`}),`)`]}),`
`,c.jsx(n.p,{children:`Thêm các đơn vị đo lường (km, kg, l).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: string | Intl.NumberFormatOptions`}),` — Mã đơn vị đo lường (ví dụ: `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`) hoặc đối tượng `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`sử-dụng-dot-notation`,children:`Sử dụng Dot Notation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = {
  'user.profile.age': { type: 'number' }
}
const data = { user: { profile: { age: 25 } } }
const formatter = new Formatters(options, data)

const result = formatter.to()
// result.userProfileAgeFormat === "25"
`})}),`
`,c.jsx(n.h3,{id:`chuyển-đổi-tùy-chỉnh`,children:`Chuyển đổi tùy chỉnh`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = {
  status: {
    // Hàm tùy chỉnh có ưu tiên cao hơn type
    transformation: (value, item) => {
       return value === 'active' ? \`✅ \${item.name} đang trực tuyến\` : '❌ Ngoại tuyến'
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};