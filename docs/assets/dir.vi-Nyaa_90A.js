import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/dir - Hướng văn bản LTR và RTL`}),`
`,c.jsx(t.h1,{id:`hệ-thống-hướng-văn-bản`,children:`Hệ thống hướng văn bản`}),`
`,c.jsxs(t.p,{children:[`Thư viện `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` cung cấp một hệ thống tinh tế để hỗ trợ văn bản và bố cục đa hướng (LTR và RTL) sử dụng CSS Custom Properties (biến CSS). Thay vì sao chép các quy tắc CSS hoặc chỉ dựa vào các thuộc tính tĩnh, tiện ích này tự động quản lý căn lề, khoảng cách (margin, padding), vị trí (position) và các hiệu ứng dịch chuyển (transform) một cách linh hoạt ngay trong trình duyệt.`]}),`
`,c.jsx(t.p,{children:`Cách tiếp cận RTL truyền thống yêu cầu viết các thuộc tính ghi đè thủ công (ví dụ như hoán đổi margin-left và margin-right). Tiện ích này giải quyết vấn đề bằng cách ánh xạ các hướng vật lý sang các biến CSS để tự động cập nhật khi hướng văn bản thay đổi.`}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsx(t.p,{children:`Hệ thống hướng văn bản được xây dựng trên việc hoán đổi biến động:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ biến gốc`}),`: Mặc định (chế độ LTR), thư viện thiết lập các biến ở cấp độ `,c.jsx(t.code,{children:`html`}),` để xác định các giá trị như `,c.jsx(t.code,{children:`--d-dir: 1`}),` (hệ số nhân dịch chuyển), các từ khóa căn lề (`,c.jsx(t.code,{children:`--d-dir-start: flex-start`}),`) và cờ hoạt động (`,c.jsx(t.code,{children:`--d-dir-left: 1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động hoán đổi`}),`: Đối với phần tử con, các khoảng cách vật lý được ánh xạ với các biến CSS động (ví dụ: `,c.jsx(t.code,{children:`--d-dir-margin-left`}),` nhận giá trị của `,c.jsx(t.code,{children:`var(--sys-margin-left)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoán đổi khi RTL`}),`: Khi chế độ RTL được kích hoạt (qua `,c.jsx(t.code,{children:`html[dir="rtl"]`}),` hoặc class `,c.jsx(t.code,{children:`.dir-rtl`}),`), hệ thống thay đổi cờ hướng (`,c.jsx(t.code,{children:`--d-dir`}),` thành `,c.jsx(t.code,{children:`-1`}),`, `,c.jsx(t.code,{children:`--d-dir-start`}),` thành `,c.jsx(t.code,{children:`flex-end`}),`) và hoán đổi các biến trên phần tử con (ví dụ: `,c.jsx(t.code,{children:`--d-dir-margin-left`}),` nhận giá trị của `,c.jsx(t.code,{children:`var(--sys-margin-right)`}),`).`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`khởi-tạo-hệ-thống-initdir`,children:[`Khởi tạo hệ thống (`,c.jsx(t.code,{children:`initDir`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Để khởi chạy hệ thống hướng văn bản, mixin `,c.jsx(t.code,{children:`initDir`}),` cần được gọi ở cấp độ toàn cục (thường là trong tệp khởi tạo CSS/SCSS toàn cục):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

@include styles.initDir;
`})}),`
`,c.jsxs(t.p,{children:[`Mixin này định nghĩa các biến LTR trên phần tử `,c.jsx(t.code,{children:`html`}),` theo mặc định, thiết lập các thuộc tính hướng hoạt động trên tất cả phần tử con (`,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`*::before`}),`, `,c.jsx(t.code,{children:`*::after`}),`), và cấu hình bộ lắng nghe tự động áp dụng mixin `,c.jsx(t.code,{children:`dirToRtl`}),` khi thuộc tính `,c.jsx(t.code,{children:`[dir="rtl"]`}),` hoặc class `,c.jsx(t.code,{children:`.dir-rtl`}),` được thêm vào tài liệu.`]}),`
`,c.jsx(t.h2,{id:`các-function`,children:`Các Function`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(): String`}),` — Trả về hệ số nhân hướng (`,c.jsx(t.code,{children:`1`}),` trong LTR, `,c.jsx(t.code,{children:`-1`}),` trong RTL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDirLeft(): String`}),` — Trả về `,c.jsx(t.code,{children:`1`}),` trong LTR, `,c.jsx(t.code,{children:`0`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDirRight(): String`}),` — Trả về `,c.jsx(t.code,{children:`0`}),` trong LTR, `,c.jsx(t.code,{children:`1`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirLeft(): String`}),` — Trả về `,c.jsx(t.code,{children:`left`}),` trong LTR, `,c.jsx(t.code,{children:`right`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirRight(): String`}),` — Trả về `,c.jsx(t.code,{children:`right`}),` trong LTR, `,c.jsx(t.code,{children:`left`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirLeftAuto(): String`}),` — Trả về `,c.jsx(t.code,{children:`auto`}),` trong LTR, `,c.jsx(t.code,{children:`unset`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirRightAuto(): String`}),` — Trả về `,c.jsx(t.code,{children:`unset`}),` trong LTR, `,c.jsx(t.code,{children:`auto`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirFlexLeft(): String`}),` — Trả về `,c.jsx(t.code,{children:`flex-start`}),` trong LTR, `,c.jsx(t.code,{children:`flex-end`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirFlexRight(): String`}),` — Trả về `,c.jsx(t.code,{children:`flex-end`}),` trong LTR, `,c.jsx(t.code,{children:`flex-start`}),` trong RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToLeft($left, $right): String`}),` — Trả về giá trị chuyển tiếp từ thuộc tính bên trái LTR sang bên phải RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToRight($left, $right): String`}),` — Trả về giá trị chuyển tiếp từ thuộc tính bên phải LTR sang bên trái RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirOrder($value): String`}),` — Tính toán giá trị order động dựa trên hướng hiển thị.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-mixin`,children:`Các Mixin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDir()`}),` — Khởi tạo các biến hướng văn bản cho chế độ LTR và RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToRtl()`}),` — Áp dụng các quy tắc, giá trị biến và hoán đổi thuộc tính cho RTL.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};