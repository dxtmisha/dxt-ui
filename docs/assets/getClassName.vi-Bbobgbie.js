import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/getClassName - Lấy tên Class từ Props`}),`
`,c.jsx(n.h1,{id:`getclassname`,children:c.jsx(n.code,{children:`getClassName`})}),`
`,c.jsxs(n.p,{children:[`Một hàm tiện ích trích xuất và chuẩn hóa thuộc tính `,c.jsx(n.code,{children:`class`}),` từ một đối tượng thuộc tính cho trước bằng cách sử dụng `,c.jsx(n.code,{children:`normalizeClass`}),` của Vue. Hỗ trợ chuỗi, đối tượng và mảng, trả về chuỗi lớp đã chuẩn hóa hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu rỗng hoặc bị thiếu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T | unknown`}),` — Đối tượng thuộc tính của thành phần, có thể chứa thuộc tính `,c.jsx(n.code,{children:`class`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — Tên lớp đã chuẩn hóa dưới dạng chuỗi nếu nó tồn tại và không rỗng, nếu không thì trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Trả về 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Trả về 'active' (cú pháp đối tượng)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Trả về 'c1 c2' (cú pháp mảng)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Trả về undefined vì 'class' bị thiếu hoặc rỗng
const className4 = getClassName({ otherProp: 1 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};