import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/flags/Trạng thái (state)`}),`
`,c.jsx(r.h1,{id:`trạng-thái-state`,children:`Trạng thái (state)`}),`
`,c.jsxs(r.p,{children:[`Cờ `,c.jsx(r.code,{children:`_state: true`}),` cho phép gắn nhãn rõ ràng một nút là một trạng thái (pseudo-class). Điều này là cần thiết nếu tên nút không được trình phân tích cú pháp tự động nhận dạng. Các thuộc tính sẽ được tự động bọc trong một bộ chọn trạng thái (`,c.jsx(r.code,{children:`&:name { ... }`}),`).`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Cấu hình đầu vào (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "my-custom-state": {
      "_state": true,
      "opacity": "0.5"
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`.button {
  &:my-custom-state {
    opacity: 0.5;
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};