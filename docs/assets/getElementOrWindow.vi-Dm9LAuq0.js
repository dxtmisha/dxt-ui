import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementOrWindow - Truy xuất Element hoặc Window`}),`
`,c.jsx(n.h1,{id:`getelementorwindow`,children:c.jsx(n.code,{children:`getElementOrWindow`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích này tương tự như `,c.jsx(n.code,{children:`getElement`}),`, nhưng có một điểm khác biệt đáng kể: nếu đối tượng toàn cục `,c.jsx(n.code,{children:`window`}),` được truyền vào dưới dạng một tham số, hàm sẽ trả về chính xác đối tượng đó. (Trái ngược với `,c.jsx(n.code,{children:`getElement`}),`, khi `,c.jsx(n.code,{children:`getElement`}),` sẽ trả về `,c.jsx(n.code,{children:`document.body`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Nếu truyền vào một chuỗi hoặc một phần tử khác, hàm sẽ hoạt động giống hệt như tiện ích `,c.jsx(n.code,{children:`getElement`}),` tiêu chuẩn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Một bộ chọn để tìm kiếm, một nút `,c.jsx(n.code,{children:`Element`}),`, đối tượng `,c.jsx(n.code,{children:`Window`}),`, hoặc `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`E | undefined`}),` — Phần tử được tìm thấy, phần tử được truyền vào ban đầu, bản thân đối tượng `,c.jsx(n.code,{children:`window`}),` (nếu đối tượng này được truyền vào), hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không có phần tử nào khớp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementOrWindow } from '@dxtmisha/functional-basic'

// Việc truyền vào Window sẽ trả về Window (ngược lại, getElement sẽ trả về document.body)
const win = getElementOrWindow(window)

// Tìm kiếm bình thường bằng bộ chọn
const btn = getElementOrWindow('.submit-btn')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};