import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/color/paletteVar - Biến bảng màu`}),`
`,c.jsx(n.h1,{id:`palettevar`,children:c.jsx(n.code,{children:`paletteVar`})}),`
`,c.jsx(n.p,{children:`Mixin thiết lập một biến CSS được chỉ định bằng cách tạo chuỗi tìm kiếm qua các biến bảng màu được cung cấp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$name: String`}),` — tên của biến CSS cần thiết lập (ví dụ: '--local-color').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$palette: List | String`}),` — danh sách tên biến bảng màu để tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$color: Color | String`}),` — màu dự phòng nếu không có biến bảng màu nào được xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$opacity: Number | null`}),` [null] — mức độ mờ tùy chọn [0..1].`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$important: Boolean`}),` [false] — nếu `,c.jsx(n.code,{children:`true`}),`, thêm `,c.jsx(n.code,{children:`!important`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.custom-component {
  @include styles.paletteVar('--my-color', ('theme-primary', 'sys-primary'), #0000ff);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};