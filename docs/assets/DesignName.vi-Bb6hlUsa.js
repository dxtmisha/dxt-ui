import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignName`}),`
`,c.jsx(t.h1,{id:`lớp-designname`,children:`Lớp DesignName`}),`
`,c.jsxs(t.p,{children:[`Tiện ích đặt tên BEM cho thành phần thiết kế. Hàm khởi tạo lấy hai phần đầu của `,c.jsx(t.code,{children:`design.component`}),`, chuẩn hóa từng phần và lưu tên thiết kế cùng tên lớp thành phần.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tên được lưu`}),` — trạng thái độc lập cho từng đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiện ích BEM`}),` — biến thể dùng `,c.jsx(t.code,{children:`--`}),`, phần tử dùng `,c.jsx(t.code,{children:`__`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biến CSS`}),` — thuộc tính hệ thống chứa phần `,c.jsx(t.code,{children:`-sys-`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(name: string)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên thành phần có tiền tố thiết kế, như d1.button.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Các phần tên có thể chứa số và `,c.jsx(t.code,{children:`undefined`}),`. Phép nối giữ `,c.jsx(t.code,{children:`0`}),`, chuyển `,c.jsx(t.code,{children:`undefined`}),` thành phần rỗng và giữ hậu tố phân cách khi không có phần tên. Mỗi phần nguồn dùng `,c.jsx(t.code,{children:`toCamelCase`}),`; ví dụ `,c.jsx(t.code,{children:`d1.buttonGroup`}),` trở thành `,c.jsx(t.code,{children:`d1-buttonGroup`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'

const naming = /*#__PURE__*/ new DesignName('d1.buttonGroup')
naming.getName() // 'd1-buttonGroup'
naming.getStatusClass('size', 0) // 'd1-buttonGroup--size--0'
naming.getSubClass('label') // 'd1-buttonGroup__label'
naming.getStyle('width') // '--d1-buttonGroup-sys-width'
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`tên-cơ-sở`,children:`Tên cơ sở`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDesign(): string`}),` — Trả về phần tên đầu tiên đã chuẩn hóa.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Trả về tên lớp thành phần đã chuẩn hóa.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bem-và-biến-css`,children:`BEM và biến CSS`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStatusClass(...names: (string | number | undefined)[]): string`}),` — Nối các phần biến thể bằng `,c.jsx(t.code,{children:`--`}),` sau tên thành phần.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSubClass(...names: (string | number | undefined)[]): string`}),` — Nối các phần phần tử bằng `,c.jsx(t.code,{children:`__`}),` sau tên thành phần.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStyle(...names: (string | number | undefined)[]): string`}),` — Tạo tên biến CSS với tiền tố `,c.jsx(t.code,{children:`--`}),` và không gian tên `,c.jsx(t.code,{children:`-sys-`}),`.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};