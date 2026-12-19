import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/isEventStopped - Kiểm tra sự kiện đã dừng`}),`
`,c.jsx(n.h1,{id:`iseventstopped`,children:c.jsx(n.code,{children:`isEventStopped`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem sự kiện DOM đã bị dừng bởi trình xử lý bên ngoài thông qua `,c.jsx(n.code,{children:`defaultPrevented`}),` hoặc qua `,c.jsx(n.code,{children:`eventStopPropagation`}),` hay chưa.`]}),`
`,c.jsxs(n.p,{children:[`Khác với việc chỉ kiểm tra `,c.jsx(n.code,{children:`event.defaultPrevented`}),`, `,c.jsx(n.code,{children:`isEventStopped`}),` cũng trả về `,c.jsx(n.code,{children:`true`}),` cho các sự kiện không thể hủy (như `,c.jsx(n.code,{children:`input`}),` hoặc `,c.jsx(n.code,{children:`animationstart`}),`) đã được truyền vào `,c.jsx(n.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — đối tượng sự kiện DOM cần kiểm tra; trả về `,c.jsx(n.code,{children:`false`}),` nếu bị bỏ qua hoặc nullish.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu sự kiện đã bị dừng hoặc bị hủy mặc định, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eventStopPropagation, isEventStopped } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};