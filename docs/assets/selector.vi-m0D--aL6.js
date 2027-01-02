import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/selector - Bộ chọn trạng thái`}),`
`,c.jsx(t.h1,{id:`bộ-chọn-trạng-thái-selectors`,children:`Bộ chọn trạng thái (Selectors)`}),`
`,c.jsxs(t.p,{children:[`Thư viện `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` cung cấp các mixin hỗ trợ để quản lý các trạng thái tương tác của phần tử (hover, active, focus, disabled, readonly), đồng thời tự động lọc các phần tử đang hoạt động (enabled) để ngăn chặn các hiệu ứng hover/active áp dụng cho phần tử bị vô hiệu hóa, chỉ đọc hoặc đang tải.`]}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(t.h3,{id:`trạng-thái-tương-tác`,children:`Trạng thái Tương tác`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hover($parent: &)`}),` — Áp dụng hiệu ứng hover `,c.jsx(t.code,{children:`:hover`}),` chỉ khi phần tử đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active($parent: &)`}),` — Áp dụng hiệu ứng nhấn `,c.jsx(t.code,{children:`:active`}),` chỉ khi phần tử đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus($parent: &)`}),` — Áp dụng hiệu ứng tiêu điểm `,c.jsx(t.code,{children:`:focus`}),` chỉ khi phần tử đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bộ-chọn-trạng-thái-cơ-bản`,children:`Bộ chọn Trạng thái Cơ bản`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector($name, $parent: &)`}),` — Áp dụng pseudo-class hoặc modifier class trạng thái tương ứng (ví dụ: đối với `,c.jsx(t.code,{children:`focus`}),` sẽ tự động thiết lập `,c.jsx(t.code,{children:`:focus`}),`, `,c.jsx(t.code,{children:`:focus-within`}),` và class `,c.jsx(t.code,{children:`--focus`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabled($parent: &)`}),` — Giới hạn phạm vi kiểu dáng chỉ áp dụng cho các phần tử đang hoạt động (loại trừ `,c.jsx(t.code,{children:`:disabled`}),`, `,c.jsx(t.code,{children:`--disabled`}),`, `,c.jsx(t.code,{children:`--readonly`}),` và `,c.jsx(t.code,{children:`--loading`}),` bằng bộ lọc `,c.jsx(t.code,{children:`:not`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabledSelector($name, $parent: &)`}),` — Kết hợp tiện ích kiểm tra hoạt động `,c.jsx(t.code,{children:`enabled`}),` với bộ chọn pseudo-class `,c.jsx(t.code,{children:`selector`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled($parent: &)`}),` — Định dạng kiểu dáng cho trạng thái bị vô hiệu hóa (áp dụng cho thuộc tính `,c.jsx(t.code,{children:`:disabled`}),` và các BEM modifier class `,c.jsx(t.code,{children:`--disabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly($parent: &)`}),` — Định dạng kiểu dáng cho trạng thái chỉ đọc (áp dụng cho BEM modifier class `,c.jsx(t.code,{children:`--readonly`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};