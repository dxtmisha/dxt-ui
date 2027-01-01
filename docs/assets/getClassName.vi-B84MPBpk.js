import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getClassName - Lấy tên Class từ Props`}),`
`,c.jsx(r.h1,{id:`getclassname`,children:c.jsx(r.code,{children:`getClassName`})}),`
`,c.jsxs(r.p,{children:[`Một hàm tiện ích trích xuất và chuẩn hóa thuộc tính `,c.jsx(r.code,{children:`class`}),` từ một đối tượng thuộc tính cho trước bằng cách sử dụng `,c.jsx(r.code,{children:`normalizeClass`}),` của Vue. Hỗ trợ chuỗi, đối tượng và mảng, trả về chuỗi lớp đã chuẩn hóa hoặc `,c.jsx(r.code,{children:`undefined`}),` nếu rỗng hoặc bị thiếu.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`props?: T | unknown`}),` — Đối tượng thuộc tính của thành phần, có thể chứa thuộc tính `,c.jsx(r.code,{children:`class`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`string | undefined`}),` — Tên lớp đã chuẩn hóa dưới dạng chuỗi nếu nó tồn tại và không rỗng, nếu không thì trả về `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Trả về 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Trả về 'active' (cú pháp đối tượng)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Trả về 'c1 c2' (cú pháp mảng)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Trả về undefined vì 'class' bị thiếu hoặc rỗng
const className4 = getClassName({ otherProp: 1 })
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};