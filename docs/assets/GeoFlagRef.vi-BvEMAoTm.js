import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/GeoFlagRef - Quản lý cờ quốc gia phản ứng`}),`
`,c.jsx(t.h1,{id:`lớp-geoflagref`,children:`Lớp GeoFlagRef`}),`
`,c.jsxs(t.p,{children:[`Lớp bọc phản ứng cho `,c.jsx(t.code,{children:`GeoFlag`}),`, cung cấp dữ liệu quốc gia, ngôn ngữ và mã biểu tượng cờ. Đối tượng cơ sở theo ref mã được truyền hoặc vị trí `,c.jsx(t.code,{children:`GeoRef`}),` hiện tại.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mã phản ứng`}),` — kết quả computed đã lưu theo thay đổi mã.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tra cứu cụ thể`}),` — mã truyền cho phương thức ưu tiên hơn mã tra cứu của hàm dựng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Danh mục`}),` — hỗ trợ danh sách lọc và tên bằng ngôn ngữ bản địa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( code?: RefOrNormal<string | undefined> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getCode()`}),` trả chuỗi tại thời điểm gọi. Getter khác trả computed ref. `,c.jsx(t.code,{children:`getFlag()`}),` trả mã biểu tượng như `,c.jsx(t.code,{children:`f-vn`}),`, không phải URL ảnh. Bỏ qua mảng mã sẽ lấy danh mục cơ sở; mảng rỗng cho danh sách rỗng. Thứ tự danh mục và xử lý mã không biết do `,c.jsx(t.code,{children:`GeoFlag`}),` quyết định.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoFlagRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const code = /*#__PURE__*/ ref('vi-VN')
const flags = /*#__PURE__*/ new GeoFlagRef(code)
const icon = /*#__PURE__*/ flags.getFlag()
const countries = /*#__PURE__*/ flags.getList(ref(['VN', 'US']))
code.value = 'en-US'
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`mã-hiện-tại`,children:`Mã hiện tại`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Trả mã cơ sở hiện tại dưới dạng chuỗi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tra-cứu-một-mục`,children:`Tra cứu một mục`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`get(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(t.p,{children:`Trả dữ liệu quốc gia cho mã cụ thể hoặc mã cơ sở hiện tại.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.get(code)
`})}),`
`,c.jsx(t.h4,{id:`getflag`,children:c.jsx(t.code,{children:`getFlag`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getFlag(code?: RefOrNormal<string | undefined>): ComputedRef<string | undefined>`})}),`
`,c.jsx(t.p,{children:`Trả mã biểu tượng cờ cho mã cụ thể hoặc mã cơ sở hiện tại.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComputedRef<string | undefined>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getFlag(code)
`})}),`
`,c.jsx(t.h4,{id:`getlanguage`,children:c.jsx(t.code,{children:`getLanguage`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getLanguage(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(t.p,{children:`Trả dữ liệu ngôn ngữ cho mã cụ thể hoặc mã cơ sở hiện tại.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getLanguage(code)
`})}),`
`,c.jsx(t.h3,{id:`danh-mục`,children:`Danh mục`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getList(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Trả mục cờ quốc gia, có thể lọc bằng mã phản ứng.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getListLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Trả mục cờ ngôn ngữ, có thể lọc bằng mã phản ứng.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNational(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Trả tên quốc gia bằng ngôn ngữ bản địa.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNationalLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Trả tên ngôn ngữ bằng ngôn ngữ bản địa.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};