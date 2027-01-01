import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/flags/Biến (var)`}),`
`,c.jsx(r.h1,{id:`biến-var`,children:`Biến (var)`}),`
`,c.jsxs(r.p,{children:[`Cờ `,c.jsx(r.code,{children:`_var: true`}),` buộc trình biên dịch tạo một biến CSS riêng cho nút đó, ngay cả khi nó đã là một thuộc tính tiêu chuẩn. Điều này hữu ích cho việc ghi đè động qua JS hoặc hỗ trợ kề thừa.`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Cấu hình đầu vào (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "padding": {
      "value": "16px",
      "_var": true
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`.button {
  --button-padding: 16px;
  padding: var(--button-padding);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};