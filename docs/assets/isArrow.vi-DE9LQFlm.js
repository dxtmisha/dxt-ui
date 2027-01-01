import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isArrow - Kiểm tra nhấn phím mũi tên`}),`
`,c.jsx(t.h1,{id:`isarrow`,children:c.jsx(t.code,{children:`isArrow`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem phím được nhấn hoặc chuỗi tên phím có phải là một trong các phím mũi tên điều hướng (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),` hoặc `,c.jsx(t.code,{children:`ArrowRight`}),`) hay không. Hàm này hữu ích khi xử lý điều hướng bàn phím 1D/2D với hỗ trợ khả năng truy cập (a11y), bảo vệ bộ gõ IME và tương thích với các trình duyệt cũ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | string | null`}),` — đối tượng sự kiện bàn phím hoặc chuỗi tên phím.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu khớp với phím mũi tên điều hướng (và không đang trong phiên nhập IME đối với đối tượng sự kiện), ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Các giá trị và thuộc tính sự kiện được hỗ trợ:`}),`
Hàm kiểm tra các giá trị sau để đảm bảo khả năng tương thích tối đa:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Chuỗi / `,c.jsx(t.code,{children:`event.key`}),` / `,c.jsx(t.code,{children:`event.code`}),`: `,c.jsx(t.code,{children:`'ArrowUp'`}),`, `,c.jsx(t.code,{children:`'ArrowDown'`}),`, `,c.jsx(t.code,{children:`'ArrowLeft'`}),`, `,c.jsx(t.code,{children:`'ArrowRight'`})]}),`
`,c.jsxs(t.li,{children:[`Thuộc tính cũ `,c.jsx(t.code,{children:`event.keyCode`}),`: `,c.jsx(t.code,{children:`37`}),` (Trái), `,c.jsx(t.code,{children:`38`}),` (Lên), `,c.jsx(t.code,{children:`39`}),` (Phải), `,c.jsx(t.code,{children:`40`}),` (Xuống)`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isArrow } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isArrow(event)) {
    event.preventDefault()
    // Thực hiện điều hướng theo hướng mũi tên
  }
}

// Hoặc kiểm tra trực tiếp chuỗi hướng
isArrow('ArrowRight') // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};