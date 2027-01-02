import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isEnter - Kiểm tra nhấn phím Enter hoặc Space`}),`
`,c.jsx(t.h1,{id:`isenter`,children:c.jsx(t.code,{children:`isEnter`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem phím được nhấn có phải là `,c.jsx(t.code,{children:`Enter`}),` hoặc `,c.jsx(t.code,{children:`Space`}),` (phím kích hoạt WAI-ARIA) bên ngoài các phần tử nhập văn bản hay không. Hàm được thiết kế để kích hoạt bằng bàn phím cho các phần tử tương tác (nút bấm, liên kết, thẻ).`]}),`
`,c.jsxs(t.p,{children:[`Nếu tiêu điểm nằm bên trong một trường nhập liệu (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`contenteditable`}),`), hàm sẽ trả về `,c.jsx(t.code,{children:`false`}),` để tránh xung đột với thao tác nhập văn bản thông thường, trừ khi được ghi đè rõ ràng bằng tham số `,c.jsx(t.code,{children:`isInputElement`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | null`}),` — đối tượng sự kiện bàn phím.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInputElement?: boolean`}),` — cờ ghi đè rõ ràng: `,c.jsx(t.code,{children:`true`}),` để coi là trường nhập liệu (trả về `,c.jsx(t.code,{children:`false`}),`), `,c.jsx(t.code,{children:`false`}),` để cho phép kích hoạt ngay cả bên trong phần tử nhập liệu. Nếu bỏ qua, sẽ tự động xác định qua `,c.jsx(t.code,{children:`isInput(event.target)`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu phím `,c.jsx(t.code,{children:`Enter`}),` hoặc `,c.jsx(t.code,{children:`Space`}),` được nhấn bên ngoài trường nhập liệu (hoặc khi được cho phép rõ ràng), ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Các thuộc tính sự kiện được hỗ trợ:`}),`
Hàm kiểm tra các thuộc tính sự kiện sau:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key`}),`: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`' '`}),`, `,c.jsx(t.code,{children:`'Spacebar'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code`}),`: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`'NumpadEnter'`}),`, `,c.jsx(t.code,{children:`'Space'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyCode`}),`: `,c.jsx(t.code,{children:`13`}),`, `,c.jsx(t.code,{children:`32`})]}),`
`,c.jsxs(t.li,{children:[`Bảo vệ khi đang gõ IME: nếu `,c.jsx(t.code,{children:`event.isComposing === true`}),`, hàm luôn trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isEnter } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isEnter(event)) {
    console.log('Đã nhấn Enter hoặc Space')
    // Thực hiện hành động
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};