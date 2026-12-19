import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/GeoFlagRef - Quản lý cờ quốc gia phản ứng`}),`
`,c.jsx(n.h1,{id:`lớp-geoflagref`,children:`Lớp GeoFlagRef`}),`
`,c.jsxs(n.p,{children:[`Lớp bọc phản ứng cho `,c.jsx(n.code,{children:`GeoFlag`}),`, cung cấp dữ liệu quốc gia, ngôn ngữ và mã biểu tượng cờ. Đối tượng cơ sở theo ref mã được truyền hoặc vị trí `,c.jsx(n.code,{children:`GeoRef`}),` hiện tại.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mã phản ứng`}),` — kết quả computed đã lưu theo thay đổi mã.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tra cứu cụ thể`}),` — mã truyền cho phương thức ưu tiên hơn mã tra cứu của hàm dựng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Danh mục`}),` — hỗ trợ danh sách lọc và tên bằng ngôn ngữ bản địa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( code?: RefOrNormal<string | undefined> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getCode()`}),` trả chuỗi tại thời điểm gọi. Getter khác trả computed ref. `,c.jsx(n.code,{children:`getFlag()`}),` trả mã biểu tượng như `,c.jsx(n.code,{children:`f-vn`}),`, không phải URL ảnh. Bỏ qua mảng mã sẽ lấy danh mục cơ sở; mảng rỗng cho danh sách rỗng. Thứ tự danh mục và xử lý mã không biết do `,c.jsx(n.code,{children:`GeoFlag`}),` quyết định.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoFlagRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const code = /*#__PURE__*/ ref('vi-VN')
const flags = /*#__PURE__*/ new GeoFlagRef(code)
const icon = /*#__PURE__*/ flags.getFlag()
const countries = /*#__PURE__*/ flags.getList(ref(['VN', 'US']))
code.value = 'en-US'
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`mã-hiện-tại`,children:`Mã hiện tại`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Trả mã cơ sở hiện tại dưới dạng chuỗi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tra-cứu-một-mục`,children:`Tra cứu một mục`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`get(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(n.p,{children:`Trả dữ liệu quốc gia cho mã cụ thể hoặc mã cơ sở hiện tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.get(code)
`})}),`
`,c.jsx(n.h4,{id:`getflag`,children:c.jsx(n.code,{children:`getFlag`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getFlag(code?: RefOrNormal<string | undefined>): ComputedRef<string | undefined>`})}),`
`,c.jsx(n.p,{children:`Trả mã biểu tượng cờ cho mã cụ thể hoặc mã cơ sở hiện tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<string | undefined>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getFlag(code)
`})}),`
`,c.jsx(n.h4,{id:`getlanguage`,children:c.jsx(n.code,{children:`getLanguage`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getLanguage(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(n.p,{children:`Trả dữ liệu ngôn ngữ cho mã cụ thể hoặc mã cơ sở hiện tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Mã locale, quốc gia hoặc ngôn ngữ; hỗ trợ ref theo chữ ký.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Kết quả computed; đọc qua .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getLanguage(code)
`})}),`
`,c.jsx(n.h3,{id:`danh-mục`,children:`Danh mục`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getList(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Trả mục cờ quốc gia, có thể lọc bằng mã phản ứng.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getListLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Trả mục cờ ngôn ngữ, có thể lọc bằng mã phản ứng.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNational(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Trả tên quốc gia bằng ngôn ngữ bản địa.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNationalLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Trả tên ngôn ngữ bằng ngôn ngữ bản địa.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};