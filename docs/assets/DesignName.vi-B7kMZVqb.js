import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/DesignName`}),`
`,c.jsx(n.h1,{id:`lớp-designname`,children:`Lớp DesignName`}),`
`,c.jsxs(n.p,{children:[`Tiện ích đặt tên BEM cho thành phần thiết kế. Hàm khởi tạo lấy hai phần đầu của `,c.jsx(n.code,{children:`design.component`}),`, chuẩn hóa từng phần và lưu tên thiết kế cùng tên lớp thành phần.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tên được lưu`}),` — trạng thái độc lập cho từng đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiện ích BEM`}),` — biến thể dùng `,c.jsx(n.code,{children:`--`}),`, phần tử dùng `,c.jsx(n.code,{children:`__`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biến CSS`}),` — thuộc tính hệ thống chứa phần `,c.jsx(n.code,{children:`-sys-`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(name: string)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên thành phần có tiền tố thiết kế, như d1.button.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Các phần tên có thể chứa số và `,c.jsx(n.code,{children:`undefined`}),`. Phép nối giữ `,c.jsx(n.code,{children:`0`}),`, chuyển `,c.jsx(n.code,{children:`undefined`}),` thành phần rỗng và giữ hậu tố phân cách khi không có phần tên. Mỗi phần nguồn dùng `,c.jsx(n.code,{children:`toCamelCase`}),`; ví dụ `,c.jsx(n.code,{children:`d1.buttonGroup`}),` trở thành `,c.jsx(n.code,{children:`d1-buttonGroup`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'

const naming = /*#__PURE__*/ new DesignName('d1.buttonGroup')
naming.getName() // 'd1-buttonGroup'
naming.getStatusClass('size', 0) // 'd1-buttonGroup--size--0'
naming.getSubClass('label') // 'd1-buttonGroup__label'
naming.getStyle('width') // '--d1-buttonGroup-sys-width'
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tên-cơ-sở`,children:`Tên cơ sở`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDesign(): string`}),` — Trả về phần tên đầu tiên đã chuẩn hóa.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Trả về tên lớp thành phần đã chuẩn hóa.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bem-và-biến-css`,children:`BEM và biến CSS`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStatusClass(...names: (string | number | undefined)[]): string`}),` — Nối các phần biến thể bằng `,c.jsx(n.code,{children:`--`}),` sau tên thành phần.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSubClass(...names: (string | number | undefined)[]): string`}),` — Nối các phần phần tử bằng `,c.jsx(n.code,{children:`__`}),` sau tên thành phần.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStyle(...names: (string | number | undefined)[]): string`}),` — Tạo tên biến CSS với tiền tố `,c.jsx(n.code,{children:`--`}),` và không gian tên `,c.jsx(n.code,{children:`-sys-`}),`.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};