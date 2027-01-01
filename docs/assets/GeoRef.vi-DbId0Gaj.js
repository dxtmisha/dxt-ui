import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/GeoRef - Trình quản lý địa lý phản ứng`}),`
`,c.jsx(t.h1,{id:`lớp-georef`,children:`Lớp GeoRef`}),`
`,c.jsxs(t.p,{children:[`Facade phản ứng tĩnh cho ngữ cảnh địa lý hiện tại. Lưu shallow ref tới `,c.jsx(t.code,{children:`Geo.get()`}),` và các phép chiếu computed qua `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ref dùng chung`}),` — getter dùng lại ref đã lưu trong ngữ cảnh hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cập nhật locale`}),` — `,c.jsx(t.code,{children:`set()`}),` thay mục địa lý và cập nhật phép chiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngữ cảnh SSR`}),` — quyền sở hữu bộ nhớ đệm theo `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Dữ liệu quốc gia khác locale được yêu cầu: `,c.jsx(t.code,{children:`en-VN`}),` có ngôn ngữ quốc gia `,c.jsx(t.code,{children:`vi`}),` và ngôn ngữ vị trí `,c.jsx(t.code,{children:`en`}),`. `,c.jsx(t.code,{children:`getFirstDay()`}),` trả ký hiệu như `,c.jsx(t.code,{children:`Mo`}),` hoặc `,c.jsx(t.code,{children:`Su`}),`, không phải mã số. `,c.jsx(t.code,{children:`setValueDefault()`}),` cấu hình dự phòng; cookie locale hiện có có thể được ưu tiên. Khởi tạo lưu trữ yêu cầu trước SSR và đọc ref trong ngữ cảnh sở hữu.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoRef } from '@dxtmisha/functional'

const country = /*#__PURE__*/ GeoRef.getCountry()
const language = /*#__PURE__*/ GeoRef.getLocationLanguage()
GeoRef.set('en-VN')
country.value // 'VN'
language.value // 'en'
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`ngữ-cảnh-hiện-tại`,children:`Ngữ cảnh hiện tại`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): Ref<GeoItemFull>`}),` — Trả ref mục địa lý đã lưu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getCountry(): ComputedRef<string>`}),` — Trả mã quốc gia.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLanguage(): ComputedRef<string>`}),` — Trả ngôn ngữ trong dữ liệu quốc gia.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStandard(): ComputedRef<string>`}),` — Trả mã locale chuẩn.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstDay(): ComputedRef<string>`}),` — Trả ký hiệu ngày đầu tuần từ dữ liệu quốc gia.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocation(): ComputedRef<string>`}),` — Trả locale vị trí hiện tại.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocationCountry(): ComputedRef<string>`}),` — Trả phần quốc gia của vị trí được yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocationLanguage(): ComputedRef<string>`}),` — Trả phần ngôn ngữ của vị trí được yêu cầu.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-locale`,children:`Cấu hình locale`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`set(code: string): void`})}),`
`,c.jsx(t.p,{children:`Đặt locale Geo hiện tại có lưu trữ và thay mục phản ứng.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Mã locale, quốc gia hoặc ngôn ngữ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`GeoRef.set('vi-VN')
`})}),`
`,c.jsx(t.h4,{id:`setvaluedefault`,children:c.jsx(t.code,{children:`setValueDefault`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`})}),`
`,c.jsx(t.p,{children:`Đặt mã hoặc hàm dự phòng Geo và làm mới mục phản ứng từ Geo.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string | (() => string | undefined)`}),` — Mã locale dự phòng hoặc hàm tạo mã.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`GeoRef.setValueDefault(() => 'vi-VN')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};