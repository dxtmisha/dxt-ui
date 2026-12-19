import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/GeoRef - Trình quản lý địa lý phản ứng`}),`
`,c.jsx(n.h1,{id:`lớp-georef`,children:`Lớp GeoRef`}),`
`,c.jsxs(n.p,{children:[`Facade phản ứng tĩnh cho ngữ cảnh địa lý hiện tại. Lưu shallow ref tới `,c.jsx(n.code,{children:`Geo.get()`}),` và các phép chiếu computed qua `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ref dùng chung`}),` — getter dùng lại ref đã lưu trong ngữ cảnh hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cập nhật locale`}),` — `,c.jsx(n.code,{children:`set()`}),` thay mục địa lý và cập nhật phép chiếu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngữ cảnh SSR`}),` — quyền sở hữu bộ nhớ đệm theo `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Dữ liệu quốc gia khác locale được yêu cầu: `,c.jsx(n.code,{children:`en-VN`}),` có ngôn ngữ quốc gia `,c.jsx(n.code,{children:`vi`}),` và ngôn ngữ vị trí `,c.jsx(n.code,{children:`en`}),`. `,c.jsx(n.code,{children:`getFirstDay()`}),` trả ký hiệu như `,c.jsx(n.code,{children:`Mo`}),` hoặc `,c.jsx(n.code,{children:`Su`}),`, không phải mã số. `,c.jsx(n.code,{children:`setValueDefault()`}),` cấu hình dự phòng; cookie locale hiện có có thể được ưu tiên. Khởi tạo lưu trữ yêu cầu trước SSR và đọc ref trong ngữ cảnh sở hữu.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoRef } from '@dxtmisha/functional'

const country = /*#__PURE__*/ GeoRef.getCountry()
const language = /*#__PURE__*/ GeoRef.getLocationLanguage()
GeoRef.set('en-VN')
country.value // 'VN'
language.value // 'en'
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`ngữ-cảnh-hiện-tại`,children:`Ngữ cảnh hiện tại`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): Ref<GeoItemFull>`}),` — Trả ref mục địa lý đã lưu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getCountry(): ComputedRef<string>`}),` — Trả mã quốc gia.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLanguage(): ComputedRef<string>`}),` — Trả ngôn ngữ trong dữ liệu quốc gia.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStandard(): ComputedRef<string>`}),` — Trả mã locale chuẩn.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstDay(): ComputedRef<string>`}),` — Trả ký hiệu ngày đầu tuần từ dữ liệu quốc gia.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocation(): ComputedRef<string>`}),` — Trả locale vị trí hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocationCountry(): ComputedRef<string>`}),` — Trả phần quốc gia của vị trí được yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocationLanguage(): ComputedRef<string>`}),` — Trả phần ngôn ngữ của vị trí được yêu cầu.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-locale`,children:`Cấu hình locale`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`set(code: string): void`})}),`
`,c.jsx(n.p,{children:`Đặt locale Geo hiện tại có lưu trữ và thay mục phản ứng.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Mã locale, quốc gia hoặc ngôn ngữ.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`GeoRef.set('vi-VN')
`})}),`
`,c.jsx(n.h4,{id:`setvaluedefault`,children:c.jsx(n.code,{children:`setValueDefault`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`})}),`
`,c.jsx(n.p,{children:`Đặt mã hoặc hàm dự phòng Geo và làm mới mục phản ứng từ Geo.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string | (() => string | undefined)`}),` — Mã locale dự phòng hoặc hàm tạo mã.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`GeoRef.setValueDefault(() => 'vi-VN')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};