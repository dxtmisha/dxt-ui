import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isEventStopped - Kiểm tra sự kiện đã dừng`}),`
`,c.jsx(t.h1,{id:`iseventstopped`,children:c.jsx(t.code,{children:`isEventStopped`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem sự kiện DOM đã bị dừng bởi trình xử lý bên ngoài thông qua `,c.jsx(t.code,{children:`defaultPrevented`}),` hoặc qua `,c.jsx(t.code,{children:`eventStopPropagation`}),` hay chưa.`]}),`
`,c.jsxs(t.p,{children:[`Khác với việc chỉ kiểm tra `,c.jsx(t.code,{children:`event.defaultPrevented`}),`, `,c.jsx(t.code,{children:`isEventStopped`}),` cũng trả về `,c.jsx(t.code,{children:`true`}),` cho các sự kiện không thể hủy (như `,c.jsx(t.code,{children:`input`}),` hoặc `,c.jsx(t.code,{children:`animationstart`}),`) đã được truyền vào `,c.jsx(t.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — đối tượng sự kiện DOM cần kiểm tra; trả về `,c.jsx(t.code,{children:`false`}),` nếu bị bỏ qua hoặc nullish.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu sự kiện đã bị dừng hoặc bị hủy mặc định, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eventStopPropagation, isEventStopped } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isSpecialInput(event)) {
    eventStopPropagation(event)
  }
})

input.addEventListener('input', (event) => {
  if (isEventStopped(event)) {
    return
  }

  console.log('Xử lý nhập liệu thông thường')
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};