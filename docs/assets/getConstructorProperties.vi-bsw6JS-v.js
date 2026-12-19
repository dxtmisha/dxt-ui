import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/getConstructorProperties - Lấy thuộc tính hàm dựng`}),`
`,c.jsx(n.h1,{id:`getconstructorproperties`,children:c.jsx(n.code,{children:`getConstructorProperties`})}),`
`,c.jsxs(n.p,{children:[`Hàm trả về các thuộc tính của các hàm dựng được chỉ định bằng cách đọc các tệp `,c.jsx(n.code,{children:`properties.json`}),` của chúng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: string[]`}),` — danh sách tên các hàm dựng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`PropertyList`}),` — một đối tượng trong đó các khóa là tên hàm dựng và các giá trị là các thuộc tính của chúng.`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm lặp qua các tên được cung cấp và xây dựng đường dẫn đến tệp `,c.jsx(n.code,{children:`properties.json`}),` cho mỗi hàm dựng. Nó sử dụng phương thức `,c.jsx(n.code,{children:`PropertiesFile.readFile`}),` để tải dữ liệu.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getConstructorProperties } from '@dxtmisha/scripts'

const properties = getConstructorProperties(['Button', 'Input'])
// { Button: { ... }, Input: { ... } }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};