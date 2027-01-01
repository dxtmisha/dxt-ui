import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/flags/Trạng thái (state)`}),`
`,c.jsx(t.h1,{id:`trạng-thái-state`,children:`Trạng thái (state)`}),`
`,c.jsxs(t.p,{children:[`Cờ `,c.jsx(t.code,{children:`_state: true`}),` cho phép gắn nhãn rõ ràng một nút là một trạng thái (pseudo-class). Điều này là cần thiết nếu tên nút không được trình phân tích cú pháp tự động nhận dạng. Các thuộc tính sẽ được tự động bọc trong một bộ chọn trạng thái (`,c.jsx(t.code,{children:`&:name { ... }`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Cấu hình đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "my-custom-state": {
      "_state": true,
      "opacity": "0.5"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  &:my-custom-state {
    opacity: 0.5;
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};