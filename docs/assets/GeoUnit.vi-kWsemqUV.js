import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GeoUnit - Đơn vị đo lường`}),`
`,c.jsx(t.h1,{id:`lớp-geounit`,children:`Lớp GeoUnit`}),`
`,c.jsxs(t.p,{children:[`Lớp định dạng đơn vị đo lường được bản địa hóa và tự động chuyển đổi giữa hệ mét và hệ phi mét. Tự động chuyển đổi các đơn vị hệ mét (như gam, mét, độ C) sang các đơn vị tương đương tại địa phương (ounce, foot, độ F) cho các khu vực không dùng hệ mét (Hoa Kỳ, Myanmar, Liberia) và định dạng chúng thông qua `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi tự động`}),` — Chuyển đổi minh bạch chiều dài, diện tích, trọng lượng, thể tích, nhiệt độ và tốc độ theo cài đặt quốc gia trong `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng bản địa hóa`}),` — Tích hợp với `,c.jsx(t.code,{children:`GeoIntl.unit()`}),` và hỗ trợ `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),` tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm thực thể`}),` — Mẫu multiton (`,c.jsx(t.code,{children:`GeoUnit.getInstance()`}),`) tái sử dụng các thực thể theo mã ngôn ngữ tiêu chuẩn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoUnit } from '@dxtmisha/functional-basic'

// Lấy thực thể đã lưu trong bộ nhớ đệm cho ngôn ngữ hiện tại
const unit = GeoUnit.getInstance()

// Cho một ngôn ngữ cụ thể
const usUnit = new GeoUnit('en-US')
const viUnit = new GeoUnit('vi-VN')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-tĩnh`,children:`Phương thức tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoUnit.getInstance(code?: string): GeoUnit`}),` — Trả về thực thể `,c.jsx(t.code,{children:`GeoUnit`}),` đã lưu trong bộ nhớ đệm cho ngôn ngữ được chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoUnit.setMaxItems(max?: number): void`}),` — Đặt số lượng thực thể tối đa được lưu trong bộ nhớ đệm (mặc định `,c.jsx(t.code,{children:`32`}),`) và xóa bộ nhớ đệm nếu vượt quá giới hạn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Trả về mã ngôn ngữ tiêu chuẩn (ví dụ: `,c.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTargetUnit(sourceUnit: string): string`}),` — Trả về mã định danh đơn vị đích cho ngôn ngữ hiện tại (ví dụ: `,c.jsx(t.code,{children:`'kilometer'`}),` → `,c.jsx(t.code,{children:`'mile'`}),` cho `,c.jsx(t.code,{children:`en-US`}),`, `,c.jsx(t.code,{children:`'kilometer'`}),` cho `,c.jsx(t.code,{children:`vi-VN`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`định-dạng-chung-và-chuyển-đổi`,children:`Định dạng chung và chuyển đổi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Chuyển đổi và định dạng giá trị cho đơn vị được chỉ định (`,c.jsx(t.code,{children:`'millimeter'`}),`, `,c.jsx(t.code,{children:`'centimeter'`}),`, `,c.jsx(t.code,{children:`'meter'`}),`, `,c.jsx(t.code,{children:`'kilometer'`}),`, `,c.jsx(t.code,{children:`'square-meter'`}),`, `,c.jsx(t.code,{children:`'hectare'`}),`, `,c.jsx(t.code,{children:`'gram'`}),`, `,c.jsx(t.code,{children:`'kilogram'`}),`, `,c.jsx(t.code,{children:`'tonne'`}),`, `,c.jsx(t.code,{children:`'milliliter'`}),`, `,c.jsx(t.code,{children:`'liter'`}),`, `,c.jsx(t.code,{children:`'celsius'`}),`, `,c.jsx(t.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toNumber(value: NumberOrString, unit: string): number`}),` — Chuyển đổi giá trị cho đơn vị được chỉ định theo ngôn ngữ và trả về số kiểu `,c.jsx(t.code,{children:`number`}),` chưa định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit(unit: string, options?: Intl.NumberFormatOptions, value?: NumberOrString): string`}),` — Chỉ trả về ký hiệu hoặc nhãn đơn vị đã bản địa hóa cho đơn vị hệ mét được chỉ định (tùy chọn `,c.jsx(t.code,{children:`value`}),` để chọn dạng số ít/nhiều).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`GeoUnit`}),` tự chọn đơn vị và kiểu hiển thị. Các tùy chọn như `,c.jsx(t.code,{children:`maximumFractionDigits`}),` điều chỉnh cách hiển thị. Nếu cấu hình khu vực yêu cầu phép chuyển đổi chưa được hỗ trợ, kết quả giữ nguyên giá trị và đơn vị đầu vào. Với `,c.jsx(t.code,{children:`square-meter`}),`, `,c.jsx(t.code,{children:`square-foot`}),`, `,c.jsx(t.code,{children:`tonne`}),` và `,c.jsx(t.code,{children:`ton`}),`, số được định dạng theo ngôn ngữ đã chọn và đơn vị dùng nhãn ngắn. Các nhãn tương ứng là `,c.jsx(t.code,{children:`m²`}),`, `,c.jsx(t.code,{children:`sq ft`}),`, `,c.jsx(t.code,{children:`t`}),` và `,c.jsx(t.code,{children:`tn`}),`.`]}),`
`,c.jsx(t.h3,{id:`phương-thức-theo-đơn-vị`,children:`Phương thức theo đơn vị`}),`
`,c.jsxs(t.p,{children:[`Mỗi đơn vị có một phương thức trả về chuỗi đã định dạng và phương thức tương ứng `,c.jsx(t.code,{children:`*Number(value: NumberOrString): number`}),` trả về số đã chuyển đổi:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`celsius`}),` / `,c.jsx(t.code,{children:`celsiusNumber`}),` — Độ C (chuyển sang độ F cho Hoa Kỳ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`centimeter`}),` / `,c.jsx(t.code,{children:`centimeterNumber`}),` — Xăng-ti-mét (sang inch).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gram`}),` / `,c.jsx(t.code,{children:`gramNumber`}),` — Gam (sang ounce).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hectare`}),` / `,c.jsx(t.code,{children:`hectareNumber`}),` — Héc-ta (sang mẫu Anh).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilogram`}),` / `,c.jsx(t.code,{children:`kilogramNumber`}),` — Ki-lô-gam (sang pound).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilometer`}),` / `,c.jsx(t.code,{children:`kilometerNumber`}),` — Ki-lô-mét (sang dặm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilometerPerHour`}),` / `,c.jsx(t.code,{children:`kilometerPerHourNumber`}),` — Ki-lô-mét trên giờ (sang dặm trên giờ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`liter`}),` / `,c.jsx(t.code,{children:`literNumber`}),` — Lít (sang gallon).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meter`}),` / `,c.jsx(t.code,{children:`meterNumber`}),` — Mét (sang foot).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`milliliter`}),` / `,c.jsx(t.code,{children:`milliliterNumber`}),` — Mi-li-lít (sang ounce chất lỏng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`millimeter`}),` / `,c.jsx(t.code,{children:`millimeterNumber`}),` — Mi-li-mét (sang inch).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`squareMeter`}),` / `,c.jsx(t.code,{children:`squareMeterNumber`}),` — Mét vuông (sang foot vuông).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tonne`}),` / `,c.jsx(t.code,{children:`tonneNumber`}),` — Tấn (sang tấn ngắn).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const viUnit = GeoUnit.getInstance('vi-VN')
const usUnit = GeoUnit.getInstance('en-US')

console.log(viUnit.meter(100))   // "100 m"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(viUnit.celsius(0))   // "0°C"
console.log(usUnit.celsius(0))   // "32°F"

console.log(usUnit.toNumber(10, 'kilometer')) // 6.21371192
console.log(usUnit.getTargetUnit('kilometer')) // "mile"
console.log(usUnit.unit('kilometer'))         // "mi"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};