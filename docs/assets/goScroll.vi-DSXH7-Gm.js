import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/goScroll - Thay đổi cuộn nhanh`}),`
`,c.jsx(n.h1,{id:`goscroll`,children:c.jsx(n.code,{children:`goScroll`})}),`
`,c.jsx(n.p,{children:`Nhanh chóng điều chỉnh vị trí cuộn dọc của vùng chứa đến phần tử mục tiêu nếu phần tử nằm ngoài vùng nhìn thấy (scroll-into-view), hoặc căn giữa phần tử mục tiêu so với một phần tử tham chiếu. Thao tác cuộn được cô lập trong phạm vi vùng chứa và không ảnh hưởng đến cuộn trang của cửa sổ bên ngoài.`}),`
`,c.jsxs(n.p,{children:[`Hàm không thực hiện thao tác khi chạy SSR, thiếu phần tử mục tiêu hoặc vùng chứa, bộ chọn không khớp vùng chứa, hoặc vùng chứa không tràn theo chiều dọc. `,c.jsx(n.code,{children:`indent`}),` chỉ áp dụng khi cuộn đến đường biên mà không truyền `,c.jsx(n.code,{children:`elementCenter`}),`; chế độ căn giữa dùng phần tử tham chiếu mà không thêm khoảng đệm này.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`target?: string | HTMLElement | null`}),` — Bộ chọn CSS để tìm phần tử vùng chứa tổ tiên gần nhất qua `,c.jsx(n.code,{children:`closest`}),` hoặc trực tiếp phần tử vùng chứa có thanh cuộn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementTo?: HTMLElement | null`}),` — Phần tử mục tiêu cần cuộn đến để hiển thị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementCenter?: HTMLElement | null`}),` — (Tùy chọn) Phần tử tham chiếu để căn giữa phần tử mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`indent?: number`}),` — (Tùy chọn) Khoảng đệm bổ sung tính bằng pixel từ đường biên. Mặc định là `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`}),` — Thực hiện hành động cuộn và không trả về giá trị.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScroll } from '@dxtmisha/functional-basic'

const container = document.querySelector<HTMLElement>('.container')
const target = document.querySelector<HTMLElement>('.target')

// Cách 1: Tìm vùng chứa qua bộ chọn CSS bằng closest
goScroll('.container', target)

// Cách 2: Truyền trực tiếp phần tử vùng chứa cùng với khoảng đệm
if (container && target) {
  goScroll(container, target, null, 16)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};