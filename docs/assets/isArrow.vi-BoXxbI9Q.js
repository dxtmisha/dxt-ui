import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isArrow - Kiểm tra nhấn phím mũi tên`}),`
`,c.jsx(n.h1,{id:`isarrow`,children:c.jsx(n.code,{children:`isArrow`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem phím được nhấn hoặc chuỗi tên phím có phải là một trong các phím mũi tên điều hướng (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),` hoặc `,c.jsx(n.code,{children:`ArrowRight`}),`) hay không. Hàm này hữu ích khi xử lý điều hướng bàn phím 1D/2D với hỗ trợ khả năng truy cập (a11y), bảo vệ bộ gõ IME và tương thích với các trình duyệt cũ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | string | null`}),` — đối tượng sự kiện bàn phím hoặc chuỗi tên phím.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu khớp với phím mũi tên điều hướng (và không đang trong phiên nhập IME đối với đối tượng sự kiện), ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Các giá trị và thuộc tính sự kiện được hỗ trợ:`}),`
Hàm kiểm tra các giá trị sau để đảm bảo khả năng tương thích tối đa:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Chuỗi / `,c.jsx(n.code,{children:`event.key`}),` / `,c.jsx(n.code,{children:`event.code`}),`: `,c.jsx(n.code,{children:`'ArrowUp'`}),`, `,c.jsx(n.code,{children:`'ArrowDown'`}),`, `,c.jsx(n.code,{children:`'ArrowLeft'`}),`, `,c.jsx(n.code,{children:`'ArrowRight'`})]}),`
`,c.jsxs(n.li,{children:[`Thuộc tính cũ `,c.jsx(n.code,{children:`event.keyCode`}),`: `,c.jsx(n.code,{children:`37`}),` (Trái), `,c.jsx(n.code,{children:`38`}),` (Lên), `,c.jsx(n.code,{children:`39`}),` (Phải), `,c.jsx(n.code,{children:`40`}),` (Xuống)`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isArrow } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isArrow(event)) {
    event.preventDefault()
    // Thực hiện điều hướng theo hướng mũi tên
  }
}

// Hoặc kiểm tra trực tiếp chuỗi hướng
isArrow('ArrowRight') // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};