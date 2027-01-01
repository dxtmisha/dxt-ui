import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/3. Geo và Định dạng`}),`
`,c.jsx(t.h1,{id:`geo-và-định-dạng`,children:`Geo và Định dạng`}),`
`,c.jsx(t.p,{children:`Công cụ quản lý địa phương hóa (i18n), dữ liệu địa lý và định dạng thông minh. Hệ thống tự động phát hiện cài đặt người dùng, đảm bảo hiển thị con số, ngày tháng và tiền tệ chuẩn xác.`}),`
`,c.jsx(t.h2,{id:`địa-phương-hóa-geo`,children:`Địa phương hóa (Geo)`}),`
`,c.jsx(t.p,{children:`Quản lý trạng thái quốc gia, ngôn ngữ và múi giờ. Hỗ trợ tự động phát hiện và lưu trữ trình duyệt.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Cài đặt toàn cục
Geo.set('vi-VN', true)      // Thiết lập locale và lưu lại
Geo.setTimezone(420)       // Ghi đè múi giờ
Geo.getCountry()            // 'VN'

// Dữ liệu tham khảo
const list = Geo.getList()  // Danh sách đầy đủ quốc gia và ngôn ngữ
const current = Geo.getItem() // Đối tượng dữ liệu locale hiện tại
const hasJP = Geo.getList().some(item => item.country === 'JP') // Kiểm tra hỗ trợ quốc gia
`})}),`
`,c.jsx(t.h2,{id:`định-dạng-geointl`,children:`Định dạng (GeoIntl)`}),`
`,c.jsxs(t.p,{children:[`Công cụ vạn năng để định dạng dữ liệu dựa trên native `,c.jsx(t.code,{children:`Intl`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance()

// Số & Tiền tệ
intl.currency(1000, 'VND')          // '1.000 ₫'
intl.percent(0.15)                  // '15%'

// Ngày & Giờ
intl.date(new Date(), 'full')       // Ngày định dạng đầy đủ
intl.relative(new Date() - 3600000) // '1 giờ trước'
intl.relativeLimit(pastDate, 7)     // Tương đối (tới 7 ngày) hoặc tuyệt đối

// Tiện ích
intl.plural(5, 'quả táo|quả táo')   // Chia số nhiều
intl.sizeFile(1024 * 1024)          // '1 MB'
intl.sort(['táo', 'Voi', 'chuối'])  // Sắp xếp thông minh theo locale
intl.display('DE', 'region')       // 'Đức' (đã địa phương hóa)
`})}),`
`,c.jsx(t.h2,{id:`cờ-quốc-gia-geoflag`,children:`Cờ quốc gia (GeoFlag)`}),`
`,c.jsx(t.p,{children:`Lấy biểu tượng cờ và tên quốc gia bằng ngôn ngữ bản địa hoặc hệ thống.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

const geoFlag = new GeoFlag('vi-VN')

// Dữ liệu quốc gia cụ thể
const ru = geoFlag.get('RU') // { icon: 'f-ru', country: 'Nga', area: '7', ... }

// Danh sách tên bằng ngôn ngữ gốc
const native = geoFlag.getNational(['DE']) 
// [{ country: 'Đức', nationalCountry: 'Deutschland', ... }]
`})}),`
`,c.jsx(t.h2,{id:`điện-thoại-geophone`,children:`Điện thoại (GeoPhone)`}),`
`,c.jsx(t.p,{children:`Tự động xác định quốc gia qua số điện thoại và làm việc với mặt nạ quốc tế.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Nhận diện thông minh
const { item, phone } = GeoPhone.getByPhone('84900123456') 
// item — dữ liệu VN, phone — số đã làm sạch

// Định dạng
GeoPhone.getByPhoneFull('84900123456').format // '+84 (900) 123-456'
GeoPhone.cleanPhone(' +84 (900) 123-456 ') // '84900123456' (làm sạch)
`})}),`
`,c.jsx(t.h2,{id:`danh-sách-formatters`,children:`Danh sách (Formatters)`}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi hàng loạt mảng đối tượng. Tự động tạo các thuộc tính mới với hậu tố `,c.jsx(t.code,{children:`Format`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Formatters, FormattersType } from '@dxtmisha/functional-basic'

const options = {
  price: { type: FormattersType.currency, options: { options: 'VND' } },
  birthday: { type: FormattersType.date },
  name: { type: FormattersType.name, options: { firstPropName: 'firstName', lastPropName: 'lastName' } }, // Kết hợp firstName/lastName
  count: { type: FormattersType.plural, options: { words: 'quả|quả' } },
  status: { 
    transformation: (v) => v === 1 ? 'Ok' : 'Lỗi' 
  }
}

// transformed — bản sao của data với các trường priceFormat, birthdayFormat...
const transformed = new Formatters(options, data).to()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};