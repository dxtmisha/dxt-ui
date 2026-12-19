import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/TextIncludeInstance - Kho văn bản cách ly theo yêu cầu`}),`
`,c.jsx(n.h1,{id:`lớp-textincludeinstance`,children:`Lớp TextIncludeInstance`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`TextIncludeInstance`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` cung cấp kho lưu trữ phản hồi cách ly theo yêu cầu (`,c.jsx(n.code,{children:`shallowRef<TextList>`}),`) cho các văn bản UI mặc định của thành phần, được `,c.jsx(n.code,{children:`TextInclude`}),` sử dụng thông qua `,c.jsx(n.code,{children:`ServerStorage`}),` để ngăn rò rỉ bản dịch giữa các yêu cầu SSR.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kho phản hồi cách ly theo yêu cầu`}),` — lưu toàn bộ 44 nhãn mặc định của thành phần trong `,c.jsx(n.code,{children:`shallowRef<TextList>`}),`, hỗ trợ bản địa hóa an toàn cho từng yêu cầu SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hàm phân giải động`}),` — hỗ trợ cả chuỗi tĩnh lẫn hàm `,c.jsx(n.code,{children:`() => string`}),` thông qua `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cập nhật không phá hủy`}),` — `,c.jsx(n.code,{children:`initText()`}),` hợp nhất ghi đè cục bộ qua `,c.jsx(n.code,{children:`getObjectNoUndefined`}),`, giữ nguyên khóa hiện có khi gặp `,c.jsx(n.code,{children:`undefined`}),` và chặn các khóa gây ô nhiễm prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tra cứu thuộc tính riêng an toàn`}),` — `,c.jsx(n.code,{children:`getGlobalText()`}),` xác thực khóa qua `,c.jsx(n.code,{children:`hasKey()`}),`, ngăn truy cập các thuộc tính kế thừa từ `,c.jsx(n.code,{children:`Object.prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`đọc-và-cập-nhật-văn-bản`,children:`Đọc và cập nhật văn bản`}),`
`,c.jsx(n.h4,{id:`getglobaltext`,children:c.jsx(n.code,{children:`getGlobalText`})}),`
`,c.jsxs(n.p,{children:[`Trả về chuỗi văn bản từ kho của thực thể theo khóa `,c.jsx(n.code,{children:`TextIndex`}),`, tự động gọi hàm phân giải nếu giá trị là hàm.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: TextIndex`}),` — Khóa văn bản (ví dụ `,c.jsx(n.code,{children:`'cancel'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'search'`}),` hoặc khóa tùy chỉnh).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Chuỗi văn bản đã phân giải, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tồn tại hoặc rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TextIncludeInstance } from '@dxtmisha/constructor'

const registry = new TextIncludeInstance()
const cancelLabel = registry.getGlobalText('cancel') // 'Cancel'
`})}),`
`,c.jsx(n.h4,{id:`inittext`,children:c.jsx(n.code,{children:`initText`})}),`
`,c.jsxs(n.p,{children:[`Hợp nhất các giá trị văn bản ghi đè vào `,c.jsx(n.code,{children:`list.value`}),` một cách không phá hủy (giữ nguyên mặc định khác và bỏ qua các mục `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`texts?: Readonly<Partial<TextList>>`}),` — Từ điển cục bộ gồm chuỗi tĩnh hoặc hàm `,c.jsx(n.code,{children:`() => string`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`registry.initText({
  cancel: 'Hủy',
  loading: () => 'Đang tải dữ liệu...'
})
`})}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly list: ShallowRef<TextList>`}),` — Tham chiếu phản hồi `,c.jsx(n.code,{children:`shallowRef`}),` lưu từ điển văn bản hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`textvalue`,children:`TextValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | (() => string) | undefined`}),` — Chuỗi văn bản tĩnh hoặc hàm getter động.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`textlist`,children:`TextList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<TextIndex, TextValue>`}),` — Từ điển ánh xạ các khóa `,c.jsx(n.code,{children:`TextIndex`}),` tiêu chuẩn (và khóa chuỗi tùy chỉnh) tới `,c.jsx(n.code,{children:`TextValue`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};