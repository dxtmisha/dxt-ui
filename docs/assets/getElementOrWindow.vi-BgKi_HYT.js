import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementOrWindow - Truy xuất Element hoặc Window`}),`
`,c.jsx(t.h1,{id:`getelementorwindow`,children:c.jsx(t.code,{children:`getElementOrWindow`})}),`
`,c.jsxs(t.p,{children:[`Tiện ích này tương tự như `,c.jsx(t.code,{children:`getElement`}),`, nhưng có một điểm khác biệt đáng kể: nếu đối tượng toàn cục `,c.jsx(t.code,{children:`window`}),` được truyền vào dưới dạng một tham số, hàm sẽ trả về chính xác đối tượng đó. (Trái ngược với `,c.jsx(t.code,{children:`getElement`}),`, khi `,c.jsx(t.code,{children:`getElement`}),` sẽ trả về `,c.jsx(t.code,{children:`document.body`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Nếu truyền vào một chuỗi hoặc một phần tử khác, hàm sẽ hoạt động giống hệt như tiện ích `,c.jsx(t.code,{children:`getElement`}),` tiêu chuẩn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Một bộ chọn để tìm kiếm, một nút `,c.jsx(t.code,{children:`Element`}),`, đối tượng `,c.jsx(t.code,{children:`Window`}),`, hoặc `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`E | undefined`}),` — Phần tử được tìm thấy, phần tử được truyền vào ban đầu, bản thân đối tượng `,c.jsx(t.code,{children:`window`}),` (nếu đối tượng này được truyền vào), hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không có phần tử nào khớp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementOrWindow } from '@dxtmisha/functional-basic'

// Việc truyền vào Window sẽ trả về Window (ngược lại, getElement sẽ trả về document.body)
const win = getElementOrWindow(window)

// Tìm kiếm bình thường bằng bộ chọn
const btn = getElementOrWindow('.submit-btn')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};