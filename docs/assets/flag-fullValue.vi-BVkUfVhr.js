import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/flags/Giá trị đầy đủ (fullValue)`}),`
`,c.jsx(t.h1,{id:`giá-trị-đầy-đủ-fullvalue`,children:`Giá trị đầy đủ (fullValue)`}),`
`,c.jsxs(t.p,{children:[`Cờ `,c.jsx(t.code,{children:`_fullValue: true`}),` vô hiệu hóa bất kỳ việc phân tích cú pháp giá trị nào bởi trình biên dịch. Giá trị được chuyển đến SCSS chính xác "như hiện tại" mà không thêm đơn vị (`,c.jsx(t.code,{children:`px`}),`) hoặc giải quyết các tham chiếu `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Cấu hình đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "width": {
      "value": "calc(100% - 20px)",
      "_fullValue": true
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  width: calc(100% - 20px);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};