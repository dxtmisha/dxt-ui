import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isPrototypeKey - Kiểm tra khóa gây ô nhiễm prototype`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};