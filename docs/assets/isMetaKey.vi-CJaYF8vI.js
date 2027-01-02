import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isMetaKey - Kiểm tra nhấn phím bổ trợ/phím meta`}),`
`,c.jsx(t.h1,{id:`ismetakey`,children:c.jsx(t.code,{children:`isMetaKey`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem sự kiện bàn phím có chứa các phím bổ trợ/phím meta đang hoạt động (Command, Alt/Option, Control) hay không. Hàm này hữu ích để lọc các sự kiện bàn phím khi bạn muốn bỏ qua các tổ hợp phím bổ trợ (ví dụ: CMD+C, CTRL+V, ALT+TAB).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | MouseEvent | Event | null`}),` — đối tượng sự kiện bàn phím hoặc chuột.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu bất kỳ phím nào trong số `,c.jsx(t.code,{children:`metaKey`}),`, `,c.jsx(t.code,{children:`altKey`}),` hoặc `,c.jsx(t.code,{children:`ctrlKey`}),` được nhấn, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Các thuộc tính sự kiện được hỗ trợ:`}),`
Hàm kiểm tra các thuộc tính sự kiện sau:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`metaKey`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`altKey`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`ctrlKey`})}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isMetaKey } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isMetaKey(event)) {
    // Bỏ qua tổ hợp phím bổ trợ
    return
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};