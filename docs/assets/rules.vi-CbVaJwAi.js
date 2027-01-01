import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/rules - Quy tắc hệ thống và Hàm trợ giúp`}),`
`,c.jsx(t.h1,{id:`quy-tắc-hệ-thống-rules`,children:`Quy tắc hệ thống (Rules)`}),`
`,c.jsxs(t.p,{children:[`Thư viện `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` cung cấp các hàm hỗ trợ cấp thấp để kiểm tra kiểu dữ liệu, duyệt cấu trúc dữ liệu dạng cây (Sass map), xử lý chuỗi và trích xuất bộ chọn (selectors).`]}),`
`,c.jsx(t.h2,{id:`hàm-trợ-giúp`,children:`Hàm trợ giúp`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-css--selector`,children:`Thuộc tính CSS & Selector`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCustomVar($value): Boolean`}),` — Kiểm tra xem một giá trị có được định dạng dưới dạng CSS Custom Property hay không (ví dụ: bắt đầu bằng `,c.jsx(t.code,{children:`var(`}),` và kết thúc bằng `,c.jsx(t.code,{children:`)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstSelector($selector: &): String`}),` — Trích xuất tên của bộ chọn (selector) đơn giản đầu tiên từ ngữ cảnh lồng nhau hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bản-đồ--dữ-liệu-sass-maps`,children:`Bản đồ & Dữ liệu (Sass Maps)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapItem($map, $index, $default: null): Any`}),` — Duyệt đệ quy qua một cấu trúc bản đồ lồng nhau bằng danh sách các khóa hoặc lấy giá trị bằng một khóa duy nhất. Trả về `,c.jsx(t.code,{children:`$default`}),` nếu không tìm thấy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapByIndex($map, $index, $default: null): Any`}),` — Lấy trực tiếp giá trị từ bản đồ bằng khóa của nó, trả về `,c.jsx(t.code,{children:`$default`}),` nếu khóa không tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMapItem($map, $index, $value): Map`}),` — Hợp nhất hoặc thiết lập một cặp khóa-giá trị trong bản đồ và trả về bản đồ đã cập nhật.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xử-lý-chuỗi`,children:`Xử lý Chuỗi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`strToList($value, $separator: '.'): List`}),` — Tách một chuỗi thành danh sách các chuỗi con bằng ký tự phân tách được chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`strReplace($value, $pattern, $replacement): String`}),` — Thay thế đệ quy tất cả các lần xuất hiện của một chuỗi tìm kiếm bằng chuỗi thay thế trong chuỗi đích.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};