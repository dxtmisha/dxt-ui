import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isPrototypeKey - Kiểm tra khóa gây ô nhiễm prototype`}),`
`,c.jsx(n.h1,{id:`isprototypekey`,children:c.jsx(n.code,{children:`isPrototypeKey`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem khóa thuộc tính có thuộc các khóa gây nguy hiểm `,c.jsx(n.strong,{children:`Prototype Pollution`}),` hay không (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsx(n.p,{children:`Được sử dụng để bảo vệ các đối tượng JavaScript khỏi việc thay đổi chuỗi prototype khi gộp đệ quy, gán động thuộc tính phần tử DOM hoặc phân tích cú pháp dữ liệu bên ngoài.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — khóa thuộc tính cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu khóa là `,c.jsx(n.code,{children:`'__proto__'`}),`, `,c.jsx(n.code,{children:`'constructor'`}),`, hoặc `,c.jsx(n.code,{children:`'prototype'`}),`, ngược lại trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isPrototypeKey } from '@dxtmisha/functional-basic'

isPrototypeKey('__proto__') // true
isPrototypeKey('constructor') // true
isPrototypeKey('prototype') // true

isPrototypeKey('id') // false
isPrototypeKey('toString') // false
isPrototypeKey(123) // false

// Mẫu thiết lập thuộc tính an toàn:
function safeSet(target: Record<string, unknown>, key: string, value: unknown) {
  if (isPrototypeKey(key)) {
    return
  }

  target[key] = value
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};