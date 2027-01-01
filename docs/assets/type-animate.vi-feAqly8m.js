import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Hoạt ảnh (animate)`}),`
`,c.jsx(t.h1,{id:`hoạt-ảnh-animate`,children:`Hoạt ảnh (animate)`}),`
`,c.jsxs(t.p,{children:[`Type cấu trúc `,c.jsx(t.code,{children:`animate`}),` được trưng dụng để tạo ra các quy tắc mã nguồn `,c.jsx(t.code,{children:`@keyframes`}),` thuần túy của CSS. Mỗi thuộc tính đối tượng lồng bên trong sẽ được Compiler diễn giải thành một khung hình riêng biệt (frame), với các khóa đại diện cho tỷ lệ phần trăm (`,c.jsx(t.code,{children:`0%`}),`, `,c.jsx(t.code,{children:`50%`}),`, `,c.jsx(t.code,{children:`100%`}),`) hoặc từ khóa điều hướng (`,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`to`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Định danh của hoạt ảnh được thiết lập tự động dựa trên cấp độ phân cấp (ghép nối cùng tiền tố của cha), đảm bảo tính duy nhất và cô lập của mã định danh bên trong hệ sinh thái `,c.jsx(t.code,{children:`dxt-ui`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@keyframes button-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.button {
  &--loading {
    animation-name: button-fade;
    animation-duration: 0.3s;
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};