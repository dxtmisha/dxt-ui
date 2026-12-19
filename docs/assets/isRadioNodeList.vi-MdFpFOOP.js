import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isRadioNodeList - Kiểm tra đối tượng RadioNodeList`}),`
`,c.jsx(n.h1,{id:`isradionodelist`,children:c.jsx(n.code,{children:`isRadioNodeList`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem giá trị được cung cấp có phải là một thể hiện của `,c.jsx(n.code,{children:`RadioNodeList`}),` hay không (ví dụ kết quả từ `,c.jsx(n.code,{children:`form.elements.namedItem(name)`}),` khi nhiều điều khiển biểu mẫu dùng chung thuộc tính `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Kiểm tra an toàn `,c.jsx(n.code,{children:`typeof RadioNodeList === 'function'`}),` trước khi thực hiện `,c.jsx(n.code,{children:`value instanceof RadioNodeList`}),`, giúp trả về `,c.jsx(n.code,{children:`false`}),` mà không phát sinh lỗi trong môi trường SSR hoặc nơi không có hàm khởi tạo toàn cục `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào thuộc bất kỳ kiểu nào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`value is RadioNodeList`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`value`}),` là một thể hiện `,c.jsx(n.code,{children:`RadioNodeList`}),`, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Hoạt động như một TypeScript type guard thu hẹp kiểu của `,c.jsx(n.code,{children:`value`}),` về `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRadioNodeList } from '@dxtmisha/functional-basic'

const control = form.elements.namedItem('tier')

if (isRadioNodeList(control)) {
  console.log(control.value, control.length)
}

console.log(isRadioNodeList(document.querySelectorAll('input'))) // false
console.log(isRadioNodeList(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};