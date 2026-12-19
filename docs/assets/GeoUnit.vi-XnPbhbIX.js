import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/GeoUnit - Đơn vị đo lường`}),`
`,c.jsx(n.h1,{id:`lớp-geounit`,children:`Lớp GeoUnit`}),`
`,c.jsxs(n.p,{children:[`Lớp định dạng đơn vị đo lường được bản địa hóa và tự động chuyển đổi giữa hệ mét và hệ phi mét. Tự động chuyển đổi các đơn vị hệ mét (như gam, mét, độ C) sang các đơn vị tương đương tại địa phương (ounce, foot, độ F) cho các khu vực không dùng hệ mét (Hoa Kỳ, Myanmar, Liberia) và định dạng chúng thông qua `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi tự động`}),` — Chuyển đổi minh bạch chiều dài, diện tích, trọng lượng, thể tích, nhiệt độ và tốc độ theo cài đặt quốc gia trong `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng bản địa hóa`}),` — Tích hợp với `,c.jsx(n.code,{children:`GeoIntl.unit()`}),` và hỗ trợ `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),` tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm thực thể`}),` — Mẫu multiton (`,c.jsx(n.code,{children:`GeoUnit.getInstance()`}),`) tái sử dụng các thực thể theo mã ngôn ngữ tiêu chuẩn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoUnit } from '@dxtmisha/functional-basic'

// Lấy thực thể đã lưu trong bộ nhớ đệm cho ngôn ngữ hiện tại
const unit = GeoUnit.getInstance()

// Cho một ngôn ngữ cụ thể
const usUnit = new GeoUnit('en-US')
const viUnit = new GeoUnit('vi-VN')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-tĩnh`,children:`Phương thức tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoUnit.getInstance(code?: string): GeoUnit`}),` — Trả về thực thể `,c.jsx(n.code,{children:`GeoUnit`}),` đã lưu trong bộ nhớ đệm cho ngôn ngữ được chỉ định.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Trả về mã ngôn ngữ tiêu chuẩn (ví dụ: `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`định-dạng-chung`,children:`Định dạng chung`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Chuyển đổi và định dạng giá trị cho đơn vị được chỉ định (`,c.jsx(n.code,{children:`'millimeter'`}),`, `,c.jsx(n.code,{children:`'centimeter'`}),`, `,c.jsx(n.code,{children:`'meter'`}),`, `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'square-meter'`}),`, `,c.jsx(n.code,{children:`'hectare'`}),`, `,c.jsx(n.code,{children:`'gram'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'tonne'`}),`, `,c.jsx(n.code,{children:`'milliliter'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`, `,c.jsx(n.code,{children:`'celsius'`}),`, `,c.jsx(n.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GeoUnit`}),` tự chọn đơn vị và kiểu hiển thị. Các tùy chọn như `,c.jsx(n.code,{children:`maximumFractionDigits`}),` điều chỉnh cách hiển thị. Nếu cấu hình khu vực yêu cầu phép chuyển đổi chưa được hỗ trợ, kết quả giữ nguyên giá trị và đơn vị đầu vào. Với `,c.jsx(n.code,{children:`square-meter`}),`, `,c.jsx(n.code,{children:`square-foot`}),`, `,c.jsx(n.code,{children:`tonne`}),` và `,c.jsx(n.code,{children:`ton`}),`, số được định dạng theo ngôn ngữ đã chọn và đơn vị dùng nhãn ngắn. Các nhãn tương ứng là `,c.jsx(n.code,{children:`m²`}),`, `,c.jsx(n.code,{children:`sq ft`}),`, `,c.jsx(n.code,{children:`t`}),` và `,c.jsx(n.code,{children:`tn`}),`.`]}),`
`,c.jsx(n.h3,{id:`phương-thức-theo-đơn-vị`,children:`Phương thức theo đơn vị`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`celsius(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Độ C (chuyển sang độ F cho Hoa Kỳ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`centimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Xăng-ti-mét (sang inch).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gram(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Gam (sang ounce).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hectare(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Héc-ta (sang mẫu Anh).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilogram(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Ki-lô-gam (sang pound).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometer(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Ki-lô-mét (sang dặm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometerPerHour(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Ki-lô-mét trên giờ (sang dặm trên giờ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Lít (sang gallon).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Mét (sang foot).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`milliliter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Mi-li-lít (sang ounce chất lỏng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`millimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Mi-li-mét (sang inch).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squareMeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Mét vuông (sang foot vuông).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tonne(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Tấn (sang tấn ngắn).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const viUnit = GeoUnit.getInstance('vi-VN')
const usUnit = GeoUnit.getInstance('en-US')

console.log(viUnit.meter(100))   // "100 m"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(viUnit.celsius(0))   // "0°C"
console.log(usUnit.celsius(0))   // "32°F"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};