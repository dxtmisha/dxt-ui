import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/GeoUnitRef`}),`
`,c.jsx(t.h1,{id:`lớp-geounitref`,children:`Lớp GeoUnitRef`}),`
`,c.jsxs(t.p,{children:[`Lớp bọc phản ứng cho `,c.jsx(t.code,{children:`GeoUnit`}),`, định dạng giá trị nguồn hệ mét theo đơn vị khu vực. Ref locale và số cập nhật computed đã lưu mà không cần tạo lại lớp bọc.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi khu vực`}),` — đơn vị nguồn chuyển theo cấu hình quốc gia.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầu vào phản ứng`}),` — giá trị, locale và đơn vị của `,c.jsx(t.code,{children:`format()`}),` có thể là ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tùy chọn định dạng`}),` — nhận `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Không có locale cụ thể thì theo `,c.jsx(t.code,{children:`GeoRef.getLocation()`}),`. Ref locale cụ thể thay nguồn dự phòng này. Hỗ trợ chuỗi số. `,c.jsx(t.code,{children:`format()`}),` dùng mã như `,c.jsx(t.code,{children:`square-meter`}),` và `,c.jsx(t.code,{children:`kilometer-per-hour`}),`; mã không biết trả đầu vào dạng văn bản. Tùy chọn là đối tượng thường, không phải ref.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoUnitRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('vi-VN')
const value = /*#__PURE__*/ ref(0)
const units = /*#__PURE__*/ new GeoUnitRef(locale)
const temperature = /*#__PURE__*/ units.celsius(value)
locale.value = 'en-US'
const generic = /*#__PURE__*/ units.format(value, ref('celsius'))
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vị-trí`,children:`Vị trí`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): ComputedRef<string>`}),` — Trả locale chuẩn đã phân giải dưới dạng computed ref.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`chuyển-đổi-tổng-quát`,children:`Chuyển đổi tổng quát`}),`
`,c.jsx(t.h4,{id:`format`,children:c.jsx(t.code,{children:`format`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`format( value: RefOrNormal<NumberOrString>, unit: RefOrNormal<string>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(t.p,{children:[`Chọn đơn vị nguồn hệ mét theo phản ứng và giao chuyển đổi, định dạng cho `,c.jsx(t.code,{children:`GeoUnit`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit: RefOrNormal<string>`}),` — Mã đơn vị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ units.format(value, ref('meter'), { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-đơn-vị`,children:`Phương thức đơn vị`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`millimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng milimét; đổi sang `,c.jsx(t.code,{children:`inch`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`centimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng xentimét; đổi sang `,c.jsx(t.code,{children:`inch`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`meter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng mét; đổi sang `,c.jsx(t.code,{children:`foot`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilometer( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng kilômét; đổi sang `,c.jsx(t.code,{children:`mile`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`squareMeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng mét vuông; đổi sang `,c.jsx(t.code,{children:`square-foot`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`hectare( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng hecta; đổi sang `,c.jsx(t.code,{children:`acre`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`gram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng gam; đổi sang `,c.jsx(t.code,{children:`ounce`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilogram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng kilôgam; đổi sang `,c.jsx(t.code,{children:`pound`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`tonne( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng tấn; đổi sang `,c.jsx(t.code,{children:`ton`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`milliliter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng mililít; đổi sang `,c.jsx(t.code,{children:`fluid-ounce`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`liter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng lít; đổi sang `,c.jsx(t.code,{children:`gallon`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`celsius( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng độ C; đổi sang `,c.jsx(t.code,{children:`fahrenheit`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilometerPerHour( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng kilômét/giờ; đổi sang `,c.jsx(t.code,{children:`mile-per-hour`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};