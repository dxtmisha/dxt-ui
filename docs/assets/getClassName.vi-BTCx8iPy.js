import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getClassName - Lấy tên Class từ Props`}),`
`,c.jsx(t.h1,{id:`getclassname`,children:c.jsx(t.code,{children:`getClassName`})}),`
`,c.jsxs(t.p,{children:[`Một hàm tiện ích trích xuất và chuẩn hóa thuộc tính `,c.jsx(t.code,{children:`class`}),` từ một đối tượng thuộc tính cho trước bằng cách sử dụng `,c.jsx(t.code,{children:`normalizeClass`}),` của Vue. Hỗ trợ chuỗi, đối tượng và mảng, trả về chuỗi lớp đã chuẩn hóa hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu rỗng hoặc bị thiếu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T | unknown`}),` — Đối tượng thuộc tính của thành phần, có thể chứa thuộc tính `,c.jsx(t.code,{children:`class`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — Tên lớp đã chuẩn hóa dưới dạng chuỗi nếu nó tồn tại và không rỗng, nếu không thì trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Trả về 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Trả về 'active' (cú pháp đối tượng)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Trả về 'c1 c2' (cú pháp mảng)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Trả về undefined vì 'class' bị thiếu hoặc rỗng
const className4 = getClassName({ otherProp: 1 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};