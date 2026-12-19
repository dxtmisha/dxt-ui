import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/selector - Bộ chọn trạng thái`}),`
`,c.jsx(n.h1,{id:`bộ-chọn-trạng-thái-selectors`,children:`Bộ chọn trạng thái (Selectors)`}),`
`,c.jsxs(n.p,{children:[`Thư viện `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` cung cấp các mixin hỗ trợ để quản lý các trạng thái tương tác của phần tử (hover, active, focus, disabled, readonly), đồng thời tự động lọc các phần tử đang hoạt động (enabled) để ngăn chặn các hiệu ứng hover/active áp dụng cho phần tử bị vô hiệu hóa, chỉ đọc hoặc đang tải.`]}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsx(n.h3,{id:`trạng-thái-tương-tác`,children:`Trạng thái Tương tác`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hover($parent: &)`}),` — Áp dụng hiệu ứng hover `,c.jsx(n.code,{children:`:hover`}),` chỉ khi phần tử đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active($parent: &)`}),` — Áp dụng hiệu ứng nhấn `,c.jsx(n.code,{children:`:active`}),` chỉ khi phần tử đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus($parent: &)`}),` — Áp dụng hiệu ứng tiêu điểm `,c.jsx(n.code,{children:`:focus`}),` chỉ khi phần tử đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bộ-chọn-trạng-thái-cơ-bản`,children:`Bộ chọn Trạng thái Cơ bản`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector($name, $parent: &)`}),` — Áp dụng pseudo-class hoặc modifier class trạng thái tương ứng (ví dụ: đối với `,c.jsx(n.code,{children:`focus`}),` sẽ tự động thiết lập `,c.jsx(n.code,{children:`:focus`}),`, `,c.jsx(n.code,{children:`:focus-within`}),` và class `,c.jsx(n.code,{children:`--focus`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabled($parent: &)`}),` — Giới hạn phạm vi kiểu dáng chỉ áp dụng cho các phần tử đang hoạt động (loại trừ `,c.jsx(n.code,{children:`:disabled`}),`, `,c.jsx(n.code,{children:`--disabled`}),`, `,c.jsx(n.code,{children:`--readonly`}),` và `,c.jsx(n.code,{children:`--loading`}),` bằng bộ lọc `,c.jsx(n.code,{children:`:not`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabledSelector($name, $parent: &)`}),` — Kết hợp tiện ích kiểm tra hoạt động `,c.jsx(n.code,{children:`enabled`}),` với bộ chọn pseudo-class `,c.jsx(n.code,{children:`selector`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled($parent: &)`}),` — Định dạng kiểu dáng cho trạng thái bị vô hiệu hóa (áp dụng cho thuộc tính `,c.jsx(n.code,{children:`:disabled`}),` và các BEM modifier class `,c.jsx(n.code,{children:`--disabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly($parent: &)`}),` — Định dạng kiểu dáng cho trạng thái chỉ đọc (áp dụng cho BEM modifier class `,c.jsx(n.code,{children:`--readonly`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};