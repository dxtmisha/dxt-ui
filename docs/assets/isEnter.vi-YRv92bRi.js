import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isEnter - Kiểm tra nhấn phím Enter hoặc Space`}),`
`,c.jsx(n.h1,{id:`isenter`,children:c.jsx(n.code,{children:`isEnter`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem phím được nhấn có phải là `,c.jsx(n.code,{children:`Enter`}),` hoặc `,c.jsx(n.code,{children:`Space`}),` (phím kích hoạt WAI-ARIA) bên ngoài các phần tử nhập văn bản hay không. Hàm được thiết kế để kích hoạt bằng bàn phím cho các phần tử tương tác (nút bấm, liên kết, thẻ).`]}),`
`,c.jsxs(n.p,{children:[`Nếu tiêu điểm nằm bên trong một trường nhập liệu (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`contenteditable`}),`), hàm sẽ trả về `,c.jsx(n.code,{children:`false`}),` để tránh xung đột với thao tác nhập văn bản thông thường, trừ khi được ghi đè rõ ràng bằng tham số `,c.jsx(n.code,{children:`isInputElement`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | null`}),` — đối tượng sự kiện bàn phím.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInputElement?: boolean`}),` — cờ ghi đè rõ ràng: `,c.jsx(n.code,{children:`true`}),` để coi là trường nhập liệu (trả về `,c.jsx(n.code,{children:`false`}),`), `,c.jsx(n.code,{children:`false`}),` để cho phép kích hoạt ngay cả bên trong phần tử nhập liệu. Nếu bỏ qua, sẽ tự động xác định qua `,c.jsx(n.code,{children:`isInput(event.target)`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu phím `,c.jsx(n.code,{children:`Enter`}),` hoặc `,c.jsx(n.code,{children:`Space`}),` được nhấn bên ngoài trường nhập liệu (hoặc khi được cho phép rõ ràng), ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Các thuộc tính sự kiện được hỗ trợ:`}),`
Hàm kiểm tra các thuộc tính sự kiện sau:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key`}),`: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`' '`}),`, `,c.jsx(n.code,{children:`'Spacebar'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code`}),`: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`'NumpadEnter'`}),`, `,c.jsx(n.code,{children:`'Space'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyCode`}),`: `,c.jsx(n.code,{children:`13`}),`, `,c.jsx(n.code,{children:`32`})]}),`
`,c.jsxs(n.li,{children:[`Bảo vệ khi đang gõ IME: nếu `,c.jsx(n.code,{children:`event.isComposing === true`}),`, hàm luôn trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isEnter } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isEnter(event)) {
    console.log('Đã nhấn Enter hoặc Space')
    // Thực hiện hành động
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};