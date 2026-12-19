import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isMetaKey - Kiểm tra nhấn phím bổ trợ/phím meta`}),`
`,c.jsx(n.h1,{id:`ismetakey`,children:c.jsx(n.code,{children:`isMetaKey`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem sự kiện bàn phím có chứa các phím bổ trợ/phím meta đang hoạt động (Command, Alt/Option, Control) hay không. Hàm này hữu ích để lọc các sự kiện bàn phím khi bạn muốn bỏ qua các tổ hợp phím bổ trợ (ví dụ: CMD+C, CTRL+V, ALT+TAB).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | MouseEvent | Event | null`}),` — đối tượng sự kiện bàn phím hoặc chuột.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu bất kỳ phím nào trong số `,c.jsx(n.code,{children:`metaKey`}),`, `,c.jsx(n.code,{children:`altKey`}),` hoặc `,c.jsx(n.code,{children:`ctrlKey`}),` được nhấn, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Các thuộc tính sự kiện được hỗ trợ:`}),`
Hàm kiểm tra các thuộc tính sự kiện sau:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`metaKey`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`altKey`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`ctrlKey`})}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isMetaKey } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isMetaKey(event)) {
    // Bỏ qua tổ hợp phím bổ trợ
    return
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};