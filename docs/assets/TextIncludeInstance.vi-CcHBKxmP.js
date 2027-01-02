import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/TextIncludeInstance - Kho văn bản cách ly theo yêu cầu`}),`
`,c.jsx(t.h1,{id:`lớp-textincludeinstance`,children:`Lớp TextIncludeInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`TextIncludeInstance`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` cung cấp kho lưu trữ phản hồi cách ly theo yêu cầu (`,c.jsx(t.code,{children:`shallowRef<TextList>`}),`) cho các văn bản UI mặc định của thành phần, được `,c.jsx(t.code,{children:`TextInclude`}),` sử dụng thông qua `,c.jsx(t.code,{children:`ServerStorage`}),` để ngăn rò rỉ bản dịch giữa các yêu cầu SSR.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kho phản hồi cách ly theo yêu cầu`}),` — lưu toàn bộ 44 nhãn mặc định của thành phần trong `,c.jsx(t.code,{children:`shallowRef<TextList>`}),`, hỗ trợ bản địa hóa an toàn cho từng yêu cầu SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hàm phân giải động`}),` — hỗ trợ cả chuỗi tĩnh lẫn hàm `,c.jsx(t.code,{children:`() => string`}),` thông qua `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cập nhật không phá hủy`}),` — `,c.jsx(t.code,{children:`initText()`}),` hợp nhất ghi đè cục bộ qua `,c.jsx(t.code,{children:`getObjectNoUndefined`}),`, giữ nguyên khóa hiện có khi gặp `,c.jsx(t.code,{children:`undefined`}),` và chặn các khóa gây ô nhiễm prototype (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tra cứu thuộc tính riêng an toàn`}),` — `,c.jsx(t.code,{children:`getGlobalText()`}),` xác thực khóa qua `,c.jsx(t.code,{children:`hasKey()`}),`, ngăn truy cập các thuộc tính kế thừa từ `,c.jsx(t.code,{children:`Object.prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`đọc-và-cập-nhật-văn-bản`,children:`Đọc và cập nhật văn bản`}),`
`,c.jsx(t.h4,{id:`getglobaltext`,children:c.jsx(t.code,{children:`getGlobalText`})}),`
`,c.jsxs(t.p,{children:[`Trả về chuỗi văn bản từ kho của thực thể theo khóa `,c.jsx(t.code,{children:`TextIndex`}),`, tự động gọi hàm phân giải nếu giá trị là hàm.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: TextIndex`}),` — Khóa văn bản (ví dụ `,c.jsx(t.code,{children:`'cancel'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'search'`}),` hoặc khóa tùy chỉnh).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Chuỗi văn bản đã phân giải, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tồn tại hoặc rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TextIncludeInstance } from '@dxtmisha/constructor'

const registry = new TextIncludeInstance()
const cancelLabel = registry.getGlobalText('cancel') // 'Cancel'
`})}),`
`,c.jsx(t.h4,{id:`inittext`,children:c.jsx(t.code,{children:`initText`})}),`
`,c.jsxs(t.p,{children:[`Hợp nhất các giá trị văn bản ghi đè vào `,c.jsx(t.code,{children:`list.value`}),` một cách không phá hủy (giữ nguyên mặc định khác và bỏ qua các mục `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`texts?: Readonly<Partial<TextList>>`}),` — Từ điển cục bộ gồm chuỗi tĩnh hoặc hàm `,c.jsx(t.code,{children:`() => string`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`registry.initText({
  cancel: 'Hủy',
  loading: () => 'Đang tải dữ liệu...'
})
`})}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly list: ShallowRef<TextList>`}),` — Tham chiếu phản hồi `,c.jsx(t.code,{children:`shallowRef`}),` lưu từ điển văn bản hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`textvalue`,children:`TextValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | (() => string) | undefined`}),` — Chuỗi văn bản tĩnh hoặc hàm getter động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`textlist`,children:`TextList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<TextIndex, TextValue>`}),` — Từ điển ánh xạ các khóa `,c.jsx(t.code,{children:`TextIndex`}),` tiêu chuẩn (và khóa chuỗi tùy chỉnh) tới `,c.jsx(t.code,{children:`TextValue`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};