import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/rules - Quy tắc hệ thống và Hàm trợ giúp`}),`
`,c.jsx(n.h1,{id:`quy-tắc-hệ-thống-rules`,children:`Quy tắc hệ thống (Rules)`}),`
`,c.jsxs(n.p,{children:[`Thư viện `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` cung cấp các hàm hỗ trợ cấp thấp để kiểm tra kiểu dữ liệu, duyệt cấu trúc dữ liệu dạng cây (Sass map), xử lý chuỗi và trích xuất bộ chọn (selectors).`]}),`
`,c.jsx(n.h2,{id:`hàm-trợ-giúp`,children:`Hàm trợ giúp`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-css--selector`,children:`Thuộc tính CSS & Selector`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCustomVar($value): Boolean`}),` — Kiểm tra xem một giá trị có được định dạng dưới dạng CSS Custom Property hay không (ví dụ: bắt đầu bằng `,c.jsx(n.code,{children:`var(`}),` và kết thúc bằng `,c.jsx(n.code,{children:`)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstSelector($selector: &): String`}),` — Trích xuất tên của bộ chọn (selector) đơn giản đầu tiên từ ngữ cảnh lồng nhau hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bản-đồ--dữ-liệu-sass-maps`,children:`Bản đồ & Dữ liệu (Sass Maps)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapItem($map, $index, $default: null): Any`}),` — Duyệt đệ quy qua một cấu trúc bản đồ lồng nhau bằng danh sách các khóa hoặc lấy giá trị bằng một khóa duy nhất. Trả về `,c.jsx(n.code,{children:`$default`}),` nếu không tìm thấy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMapByIndex($map, $index, $default: null): Any`}),` — Lấy trực tiếp giá trị từ bản đồ bằng khóa của nó, trả về `,c.jsx(n.code,{children:`$default`}),` nếu khóa không tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMapItem($map, $index, $value): Map`}),` — Hợp nhất hoặc thiết lập một cặp khóa-giá trị trong bản đồ và trả về bản đồ đã cập nhật.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xử-lý-chuỗi`,children:`Xử lý Chuỗi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`strToList($value, $separator: '.'): List`}),` — Tách một chuỗi thành danh sách các chuỗi con bằng ký tự phân tách được chỉ định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`strReplace($value, $pattern, $replacement): String`}),` — Thay thế đệ quy tất cả các lần xuất hiện của một chuỗi tìm kiếm bằng chuỗi thay thế trong chuỗi đích.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};