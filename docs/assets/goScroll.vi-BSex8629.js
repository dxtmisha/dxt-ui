import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/goScroll - Thay đổi cuộn nhanh`}),`
`,c.jsx(t.h1,{id:`goscroll`,children:c.jsx(t.code,{children:`goScroll`})}),`
`,c.jsx(t.p,{children:`Nhanh chóng điều chỉnh vị trí cuộn dọc của vùng chứa đến phần tử mục tiêu nếu phần tử nằm ngoài vùng nhìn thấy (scroll-into-view), hoặc căn giữa phần tử mục tiêu so với một phần tử tham chiếu. Thao tác cuộn được cô lập trong phạm vi vùng chứa và không ảnh hưởng đến cuộn trang của cửa sổ bên ngoài.`}),`
`,c.jsxs(t.p,{children:[`Hàm không thực hiện thao tác khi chạy SSR, thiếu phần tử mục tiêu hoặc vùng chứa, bộ chọn không khớp vùng chứa, hoặc vùng chứa không tràn theo chiều dọc. `,c.jsx(t.code,{children:`indent`}),` chỉ áp dụng khi cuộn đến đường biên mà không truyền `,c.jsx(t.code,{children:`elementCenter`}),`; chế độ căn giữa dùng phần tử tham chiếu mà không thêm khoảng đệm này.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`target?: string | HTMLElement | null`}),` — Bộ chọn CSS để tìm phần tử vùng chứa tổ tiên gần nhất qua `,c.jsx(t.code,{children:`closest`}),` hoặc trực tiếp phần tử vùng chứa có thanh cuộn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementTo?: HTMLElement | null`}),` — Phần tử mục tiêu cần cuộn đến để hiển thị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementCenter?: HTMLElement | null`}),` — (Tùy chọn) Phần tử tham chiếu để căn giữa phần tử mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`indent?: number`}),` — (Tùy chọn) Khoảng đệm bổ sung tính bằng pixel từ đường biên. Mặc định là `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`}),` — Thực hiện hành động cuộn và không trả về giá trị.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScroll } from '@dxtmisha/functional-basic'

const container = document.querySelector<HTMLElement>('.container')
const target = document.querySelector<HTMLElement>('.target')

// Cách 1: Tìm vùng chứa qua bộ chọn CSS bằng closest
goScroll('.container', target)

// Cách 2: Truyền trực tiếp phần tử vùng chứa cùng với khoảng đệm
if (container && target) {
  goScroll(container, target, null, 16)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};