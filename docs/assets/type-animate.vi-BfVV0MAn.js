import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/types/Hoạt ảnh (animate)`}),`
`,c.jsx(n.h1,{id:`hoạt-ảnh-animate`,children:`Hoạt ảnh (animate)`}),`
`,c.jsxs(n.p,{children:[`Type cấu trúc `,c.jsx(n.code,{children:`animate`}),` được trưng dụng để tạo ra các quy tắc mã nguồn `,c.jsx(n.code,{children:`@keyframes`}),` thuần túy của CSS. Mỗi thuộc tính đối tượng lồng bên trong sẽ được Compiler diễn giải thành một khung hình riêng biệt (frame), với các khóa đại diện cho tỷ lệ phần trăm (`,c.jsx(n.code,{children:`0%`}),`, `,c.jsx(n.code,{children:`50%`}),`, `,c.jsx(n.code,{children:`100%`}),`) hoặc từ khóa điều hướng (`,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`to`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Định danh của hoạt ảnh được thiết lập tự động dựa trên cấp độ phân cấp (ghép nối cùng tiền tố của cha), đảm bảo tính duy nhất và cô lập của mã định danh bên trong hệ sinh thái `,c.jsx(n.code,{children:`dxt-ui`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "fade": {
      "_type": "animate",
      "from": { "opacity": "0" },
      "to": { "opacity": "1" }
    },
    
    "~loading": {
      "animation-name": "button-fade",
      "animation-duration": "0.3s"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@keyframes button-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.button {
  &--loading {
    animation-name: button-fade;
    animation-duration: 0.3s;
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};