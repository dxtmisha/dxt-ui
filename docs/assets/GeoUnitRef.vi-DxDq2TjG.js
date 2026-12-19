import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/GeoUnitRef`}),`
`,c.jsx(n.h1,{id:`lớp-geounitref`,children:`Lớp GeoUnitRef`}),`
`,c.jsxs(n.p,{children:[`Lớp bọc phản ứng cho `,c.jsx(n.code,{children:`GeoUnit`}),`, định dạng giá trị nguồn hệ mét theo đơn vị khu vực. Ref locale và số cập nhật computed đã lưu mà không cần tạo lại lớp bọc.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi khu vực`}),` — đơn vị nguồn chuyển theo cấu hình quốc gia.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầu vào phản ứng`}),` — giá trị, locale và đơn vị của `,c.jsx(n.code,{children:`format()`}),` có thể là ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tùy chọn định dạng`}),` — nhận `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Không có locale cụ thể thì theo `,c.jsx(n.code,{children:`GeoRef.getLocation()`}),`. Ref locale cụ thể thay nguồn dự phòng này. Hỗ trợ chuỗi số. `,c.jsx(n.code,{children:`format()`}),` dùng mã như `,c.jsx(n.code,{children:`square-meter`}),` và `,c.jsx(n.code,{children:`kilometer-per-hour`}),`; mã không biết trả đầu vào dạng văn bản. Tùy chọn là đối tượng thường, không phải ref.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoUnitRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('vi-VN')
const value = /*#__PURE__*/ ref(0)
const units = /*#__PURE__*/ new GeoUnitRef(locale)
const temperature = /*#__PURE__*/ units.celsius(value)
locale.value = 'en-US'
const generic = /*#__PURE__*/ units.format(value, ref('celsius'))
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vị-trí`,children:`Vị trí`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): ComputedRef<string>`}),` — Trả locale chuẩn đã phân giải dưới dạng computed ref.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`chuyển-đổi-tổng-quát`,children:`Chuyển đổi tổng quát`}),`
`,c.jsx(n.h4,{id:`format`,children:c.jsx(n.code,{children:`format`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`format( value: RefOrNormal<NumberOrString>, unit: RefOrNormal<string>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Chọn đơn vị nguồn hệ mét theo phản ứng và giao chuyển đổi, định dạng cho `,c.jsx(n.code,{children:`GeoUnit`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Giá trị để định dạng; hỗ trợ ref theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: RefOrNormal<string>`}),` — Mã đơn vị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ units.format(value, ref('meter'), { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-đơn-vị`,children:`Phương thức đơn vị`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`millimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng milimét; đổi sang `,c.jsx(n.code,{children:`inch`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`centimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng xentimét; đổi sang `,c.jsx(n.code,{children:`inch`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`meter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng mét; đổi sang `,c.jsx(n.code,{children:`foot`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilometer( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng kilômét; đổi sang `,c.jsx(n.code,{children:`mile`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`squareMeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng mét vuông; đổi sang `,c.jsx(n.code,{children:`square-foot`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`hectare( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng hecta; đổi sang `,c.jsx(n.code,{children:`acre`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`gram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng gam; đổi sang `,c.jsx(n.code,{children:`ounce`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilogram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng kilôgam; đổi sang `,c.jsx(n.code,{children:`pound`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`tonne( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng tấn; đổi sang `,c.jsx(n.code,{children:`ton`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`milliliter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng mililít; đổi sang `,c.jsx(n.code,{children:`fluid-ounce`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`liter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng lít; đổi sang `,c.jsx(n.code,{children:`gallon`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`celsius( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng độ C; đổi sang `,c.jsx(n.code,{children:`fahrenheit`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilometerPerHour( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Định dạng kilômét/giờ; đổi sang `,c.jsx(n.code,{children:`mile-per-hour`}),` khi cấu hình khu vực yêu cầu.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};